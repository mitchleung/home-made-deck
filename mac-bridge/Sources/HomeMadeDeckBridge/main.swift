import Foundation
import Network

struct BridgeConfig {
    let port: UInt16
    let token: String
    let allowedOrigin: String

    static func load() -> BridgeConfig {
        let env = ProcessInfo.processInfo.environment
        let port = UInt16(env["HMD_BRIDGE_PORT"] ?? "9998") ?? 9998
        let token = env["HMD_BRIDGE_TOKEN"] ?? "change-me"
        let allowedOrigin = env["HMD_ALLOWED_ORIGIN"] ?? "*"
        return BridgeConfig(port: port, token: token, allowedOrigin: allowedOrigin)
    }
}

struct LaunchRequest: Decodable {
    let type: String
    let target: String
}

final class HomeMadeDeckBridge {
    private let config: BridgeConfig
    private var listener: NWListener?

    init(config: BridgeConfig) {
        self.config = config
    }

    func start() throws {
        setbuf(stdout, nil)
        let params = NWParameters.tcp
        params.allowLocalEndpointReuse = true
        guard let port = NWEndpoint.Port(rawValue: config.port) else {
            throw NSError(domain: "HomeMadeDeckBridge", code: 1, userInfo: [NSLocalizedDescriptionKey: "Invalid port"])
        }
        let listener = try NWListener(using: params, on: port)
        self.listener = listener

        listener.stateUpdateHandler = { state in
            switch state {
            case .ready:
                print("[\(Self.timestamp())] HomeMadeDeckBridge listening on 0.0.0.0:\(self.config.port)")
                print("[\(Self.timestamp())] Health: http://localhost:\(self.config.port)/health")
                print("[\(Self.timestamp())] Token auth: \(self.config.token == "change-me" ? "DEFAULT (change HMD_BRIDGE_TOKEN!)" : "enabled")")
            case .failed(let error):
                print("[\(Self.timestamp())] Listener failed: \(error)")
                exit(1)
            default:
                break
            }
        }

        listener.newConnectionHandler = { [weak self] connection in
            self?.handle(connection: connection)
        }

        listener.start(queue: .global(qos: .userInitiated))
        dispatchMain()
    }

    private func handle(connection: NWConnection) {
        connection.start(queue: .global(qos: .userInitiated))
        receiveRequest(on: connection, accumulated: Data())
    }

    private func receiveRequest(on connection: NWConnection, accumulated: Data) {
        connection.receive(minimumIncompleteLength: 1, maximumLength: 64 * 1024) { [weak self] data, _, isComplete, error in
            guard let self = self else { return }
            if let error = error {
                print("[\(Self.timestamp())] Receive error from \(self.remoteAddress(connection)): \(error)")
                connection.cancel()
                return
            }

            var buffer = accumulated
            if let data = data { buffer.append(data) }

            guard let request = HTTPRequest.parse(from: buffer) else {
                if isComplete {
                    self.send(connection: connection, status: 400, body: #"{"ok":false,"message":"Bad request"}"#)
                } else {
                    self.receiveRequest(on: connection, accumulated: buffer)
                }
                return
            }

            self.route(request: request, connection: connection)
        }
    }

    private func route(request: HTTPRequest, connection: NWConnection) {
        let remote = remoteAddress(connection)
        let origin = request.header("origin") ?? "-"
        let userAgent = request.header("user-agent") ?? "-"
        let contentLength = request.header("content-length") ?? "0"
        print("[\(Self.timestamp())] [DEBUG] Received API call: remote=\(remote) method=\(request.method) path=\(request.path) origin=\(origin) contentLength=\(contentLength) userAgent=\"\(userAgent)\"")

        if request.method == "OPTIONS" {
            send(connection: connection, status: 204, body: "")
            return
        }

        if request.method == "GET" && request.path == "/health" {
            let body = #"{"ok":true,"service":"HomeMadeDeckBridge"}"#
            send(connection: connection, status: 200, body: body, contentType: "application/json")
            return
        }

        if request.method == "GET" && request.path == "/ping" {
            let providedToken = request.header("x-token") ?? request.header("authorization")?.replacingOccurrences(of: "Bearer ", with: "")
            guard providedToken == config.token else {
                print("[\(Self.timestamp())] \(remote) unauthorized ping")
                send(connection: connection, status: 401, body: #"{"ok":false,"message":"Unauthorized"}"#)
                return
            }
            print("[\(Self.timestamp())] \(remote) ping authenticated")
            send(connection: connection, status: 200, body: #"{"ok":true,"message":"Authenticated"}"#, contentType: "application/json")
            return
        }

        guard request.method == "POST", request.path == "/launch" else {
            send(connection: connection, status: 404, body: #"{"ok":false,"message":"Not found"}"#)
            return
        }

        let providedToken = request.header("x-token") ?? request.header("authorization")?.replacingOccurrences(of: "Bearer ", with: "")
        guard providedToken == config.token else {
            print("[\(Self.timestamp())] \(remote) unauthorized launch attempt")
            send(connection: connection, status: 401, body: #"{"ok":false,"message":"Unauthorized"}"#)
            return
        }

        guard let bodyData = request.body.data(using: .utf8),
              let launch = try? JSONDecoder().decode(LaunchRequest.self, from: bodyData) else {
            print("[\(Self.timestamp())] \(remote) invalid launch JSON")
            send(connection: connection, status: 400, body: #"{"ok":false,"message":"Invalid JSON body"}"#)
            return
        }

        let target = launch.target.trimmingCharacters(in: .whitespacesAndNewlines)
        let type = launch.type.trimmingCharacters(in: .whitespacesAndNewlines).lowercased()
        guard !target.isEmpty else {
            print("[\(Self.timestamp())] \(remote) missing target")
            send(connection: connection, status: 400, body: #"{"ok":false,"message":"Missing target"}"#)
            return
        }

        print("[\(Self.timestamp())] \(remote) command: type=\(type) target=\"\(target)\"")

        do {
            switch type {
            case "shortcut":
                try runCommand("/usr/bin/shortcuts", ["run", target])
                print("[\(Self.timestamp())] \(remote) success: shortcut \"\(target)\"")
                send(connection: connection, status: 200, body: #"{"ok":true,"message":"Shortcut launched"}"#)
            case "app":
                try runCommand("/usr/bin/open", ["-a", target])
                print("[\(Self.timestamp())] \(remote) success: app \"\(target)\"")
                send(connection: connection, status: 200, body: #"{"ok":true,"message":"App launched"}"#)
            default:
                print("[\(Self.timestamp())] \(remote) invalid type \"\(type)\"")
                send(connection: connection, status: 400, body: #"{"ok":false,"message":"type must be app or shortcut"}"#)
            }
        } catch {
            let msg = String(describing: error).replacingOccurrences(of: "\"", with: "'")
            print("[\(Self.timestamp())] \(remote) error: \(msg)")
            send(connection: connection, status: 500, body: #"{"ok":false,"message":"\#(msg)"}"#)
        }
    }

    private func runCommand(_ command: String, _ args: [String]) throws {
        let process = Process()
        process.executableURL = URL(fileURLWithPath: command)
        process.arguments = args
        let errPipe = Pipe()
        process.standardError = errPipe
        process.standardOutput = Pipe()
        try process.run()
        process.waitUntilExit()
        if process.terminationStatus != 0 {
            let errData = errPipe.fileHandleForReading.readDataToEndOfFile()
            let err = String(data: errData, encoding: .utf8)?.trimmingCharacters(in: .whitespacesAndNewlines)
            throw NSError(domain: "HomeMadeDeckBridge", code: Int(process.terminationStatus), userInfo: [NSLocalizedDescriptionKey: err ?? "Command failed"])
        }
    }

    private func send(connection: NWConnection, status: Int, body: String, contentType: String = "application/json") {
        let reason = HTTPRequest.reasonPhrase(for: status)
        let bodyData = Data(body.utf8)
        var headers = "HTTP/1.1 \(status) \(reason)\r\n"
        headers += "Content-Type: \(contentType); charset=utf-8\r\n"
        headers += "Content-Length: \(bodyData.count)\r\n"
        headers += "Connection: close\r\n"
        headers += "Access-Control-Allow-Origin: \(config.allowedOrigin)\r\n"
        headers += "Access-Control-Allow-Methods: GET, POST, OPTIONS\r\n"
        headers += "Access-Control-Allow-Headers: Content-Type, X-Token, Authorization\r\n"
        headers += "\r\n"
        var response = Data(headers.utf8)
        response.append(bodyData)

        connection.send(content: response, completion: .contentProcessed { _ in
            connection.cancel()
        })
    }

    private func remoteAddress(_ connection: NWConnection) -> String {
        switch connection.endpoint {
        case .hostPort(let host, let port):
            return "\(host):\(port)"
        default:
            return String(describing: connection.endpoint)
        }
    }

    private static func timestamp() -> String {
        let f = ISO8601DateFormatter()
        f.formatOptions = [.withInternetDateTime, .withFractionalSeconds]
        return f.string(from: Date())
    }
}

struct HTTPRequest {
    let method: String
    let path: String
    let headers: [String: String]
    let body: String

    static func parse(from data: Data) -> HTTPRequest? {
        guard let raw = String(data: data, encoding: .utf8) else { return nil }
        guard let headerEnd = raw.range(of: "\r\n\r\n") else { return nil }
        let headerPart = String(raw[..<headerEnd.lowerBound])
        let bodyPart = String(raw[headerEnd.upperBound...])

        var lines = headerPart.components(separatedBy: "\r\n")
        guard !lines.isEmpty else { return nil }
        let requestLine = lines.removeFirst().split(separator: " ")
        guard requestLine.count >= 2 else { return nil }
        let method = String(requestLine[0]).uppercased()
        let fullPath = String(requestLine[1])
        let path = fullPath.split(separator: "?").first.map(String.init) ?? fullPath

        var headers: [String: String] = [:]
        for line in lines {
            guard let idx = line.firstIndex(of: ":") else { continue }
            let key = line[..<idx].trimmingCharacters(in: .whitespaces).lowercased()
            let value = line[line.index(after: idx)...].trimmingCharacters(in: .whitespaces)
            headers[key] = value
        }

        if let contentLength = headers["content-length"], let len = Int(contentLength) {
            let bodyData = Data(bodyPart.utf8)
            if bodyData.count < len { return nil }
            let trimmed = String(decoding: bodyData.prefix(len), as: UTF8.self)
            return HTTPRequest(method: method, path: path, headers: headers, body: trimmed)
        }

        return HTTPRequest(method: method, path: path, headers: headers, body: bodyPart)
    }

    func header(_ name: String) -> String? {
        headers[name.lowercased()]
    }

    static func reasonPhrase(for status: Int) -> String {
        switch status {
        case 200: return "OK"
        case 204: return "No Content"
        case 400: return "Bad Request"
        case 401: return "Unauthorized"
        case 404: return "Not Found"
        case 500: return "Internal Server Error"
        default: return "OK"
        }
    }
}

let config = BridgeConfig.load()
let bridge = HomeMadeDeckBridge(config: config)
do {
    try bridge.start()
} catch {
    print("[\(ISO8601DateFormatter().string(from: Date()))] Failed to start bridge: \(error)")
    exit(1)
}
