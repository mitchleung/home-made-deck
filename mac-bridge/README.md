# HomeMadeDeck Mac Bridge

A small native macOS HTTP bridge that lets the HomeMadeDeck webapp (running on another device on your LAN) launch macOS apps or Shortcuts on this Mac.

## What it does

- Listens on a configurable port (default `9998`)
- Requires a shared token/secret via `X-Token` header
- Supports CORS for webapp requests
- Endpoints:
  - `GET /health` — health check (no auth required)
  - `POST /launch` — launch an app or shortcut (auth required)

## Build

Requires macOS 13+ with Xcode Command Line Tools / Swift toolchain.

```bash
cd mac-bridge
swift build -c release
```

Binary will be at:

```bash
.build/release/HomeMadeDeckBridge
```

## Run

```bash
HMD_BRIDGE_PORT=9998 \
HMD_BRIDGE_TOKEN="your-secret-token" \
HMD_ALLOWED_ORIGIN="*" \
.build/release/HomeMadeDeckBridge
```

Environment variables:

- `HMD_BRIDGE_PORT` — port to listen on (default `9998`)
- `HMD_BRIDGE_TOKEN` — shared secret required in `X-Token` header (default `change-me`; **change this**)
- `HMD_ALLOWED_ORIGIN` — CORS origin, e.g. `*` or `http://192.168.1.20:9999`

## API

### Health check

```bash
curl http://localhost:9998/health
```

### Launch app

```bash
curl -X POST http://localhost:9998/launch \
  -H "Content-Type: application/json" \
  -H "X-Token: your-secret-token" \
  -d '{"type":"app","target":"Safari"}'
```

### Launch Shortcut

```bash
curl -X POST http://localhost:9998/launch \
  -H "Content-Type: application/json" \
  -H "X-Token: your-secret-token" \
  -d '{"type":"shortcut","target":"Movie Mode"}'
```

## Logging

The bridge logs timestamped request info to stdout, including client IP, method/path, launch command (`type` and `target`), and success/error. Tokens are not logged.

## Security notes

- Run only on a trusted local network. Do **not** expose this port to the internet.
- Set a strong `HMD_BRIDGE_TOKEN`.
- macOS may prompt for Automation permissions the first time you launch apps/shortcuts.
- Consider adding an allowlist if you want tighter control over which targets can be launched.

## Webapp integration

From the HomeMadeDeck webapp, configure bridge URL/token in Settings and call:

```js
await fetch(`${bridgeUrl}/launch`, {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "X-Token": bridgeToken
  },
  body: JSON.stringify({ type: slot.type, target: slot.target })
});
```
