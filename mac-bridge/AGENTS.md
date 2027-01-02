# Mac Bridge (mac-bridge)

Native macOS Swift HTTP bridge that lets the webapp launch macOS apps and Shortcuts.

## Commands
- `swift build -c release` - build release binary
- `HMD_BRIDGE_PORT=9998 HMD_BRIDGE_TOKEN="your-secret-token" HMD_ALLOWED_ORIGIN="*" .build/release/HomeMadeDeckBridge` - run bridge

## API
- `GET /health` - health check, no auth
- `GET /ping` - auth required (`X-Token` or `Authorization: Bearer`), verifies token
- `POST /launch` - auth required (`X-Token` or `Authorization: Bearer`), JSON `{ "type": "app"|"shortcut", "target": "..." }`
- `app` runs `/usr/bin/open -a "<target>"`
- `shortcut` runs `/usr/bin/shortcuts run "<target>"`

## Conventions
- Keep LAN-only; do not expose to internet.
- Do not log tokens/secrets. Log client IP, request path, and launch command/result.
- CORS is controlled by `HMD_ALLOWED_ORIGIN`.

_Drafted by /sync from the introducing change, worth a quick human pass._
