// swift-tools-version: 5.9
import PackageDescription

let package = Package(
    name: "HomeMadeDeckBridge",
    platforms: [
        .macOS(.v13)
    ],
    targets: [
        .executableTarget(
            name: "HomeMadeDeckBridge",
            path: "Sources/HomeMadeDeckBridge"
        )
    ]
)
