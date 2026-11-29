# HomeMadeDeck Mac Bridge

A small native macOS HTTP bridge that lets the HomeMadeDeck web app launch macOS apps and Shortcuts on your Mac.

## Requirements

- macOS 13+
- Swift / Xcode Command Line Tools

## Build

```bash
cd mac-bridge
swift build -c release
```

## Run

```bash
HMD_BRIDGE_PORT=9998 \
HMD_BRIDGE_TOKEN="your-secret-token" \
HMD_ALLOWED_ORIGIN="*" \
.build/release/HomeMadeDeckBridge
```

Environment variables:

- `HMD_BRIDGE_PORT` - port to listen on (default `9998`)
- `HMD_BRIDGE_TOKEN` - shared secret required for `/launch`
- `HMD_ALLOWED_ORIGIN` - CORS allow origin (default `*`; set a specific origin if you want tighter control)

## API

### `GET /health`

No auth required. Returns:

```json
{ "ok": true, "service": "HomeMadeDeckBridge" }
```

### `POST /launch`

Auth required via `X-Token` header (or `Authorization: Bearer <token>`).

Body:

```json
{ "type": "app", "target": "Safari" }
```

- `type: "app"` runs `/usr/bin/open -a "<target>"`
- `type: "shortcut"` runs `/usr/bin/shortcuts run "<target>"`

## Security

- Keep this bridge on your local network only.
- Do not expose it to the internet.
- Use a real token, not `change-me`.
- The bridge logs client IP, request path, and launch command/result, but not tokens.
