# HomeMadeDeck

HomeMadeDeck turns an old iOS device (iOS 12 or later) on your local network into a Steam Deck style launcher for macOS apps and Shortcuts.

The project has two parts:

- **Web app** (`web/`): the launcher UI you open on your iOS device.
- **Mac bridge** (`mac-bridge/`): a small native Swift server that runs on your Mac and launches apps/Shortcuts when you tap a slot.

## Prerequisites

Before you start, make sure you have:

- **A Mac** on the same local network as your iOS device.
- **Node.js and npm** installed (Node 18 or newer is a good baseline). Check with:

  ```bash
  node -v
  npm -v
  ```

- **Xcode Command Line Tools** (needed to build the Swift bridge). Install with:

  ```bash
  xcode-select --install
  ```

- **An old iOS device** with Safari (iOS 12+ baseline).

## Quick start on Mac

### 1. Install and start the web app

From the repo root:

```bash
cd web
npm install
npm run dev
```

The dev server starts on port `5173` and is configured to listen on your local network.

To open it from your iOS device, you will need your Mac’s local IP address (next step).

> For iOS 12 testing, prefer the production build instead of dev mode:
>
> ```bash
> cd web
> npm run build
> npm run preview
> ```
>
> Preview runs on port `4173` by default.

### 2. Find your Mac’s local IP address

On your Mac, you can find it in **System Settings > Network**, or run:

```bash
ipconfig getifaddr en0
```

If `en0` does not return anything, try `en1`, or check the active network interface in System Settings.

Example IP: `192.168.1.20`

### 3. Open the web app on your iOS device

On your iOS device (connected to the same Wi-Fi/network), open Safari and go to:

- Dev server: `http://<your-mac-ip>:5173/`
- Preview server: `http://<your-mac-ip>:4173/`

Example: `http://192.168.1.20:5173/`

If it does not load, check that your Mac firewall allows incoming connections for Node/Vite.

### 4. Build and run the Mac bridge

The web app cannot launch Mac apps directly from another device. The bridge runs on your Mac and receives launch requests from the web app.

In a new terminal, from the repo root:

```bash
cd mac-bridge
swift build -c release
HMD_BRIDGE_PORT=9998 \
HMD_BRIDGE_TOKEN="your-secret-token" \
HMD_ALLOWED_ORIGIN="*" \
.build/release/HomeMadeDeckBridge
```

Replace `your-secret-token` with a real token you choose. Keep this token private and only use the bridge on your local network.

The bridge will listen on `http://0.0.0.0:9998` by default.

### 5. Configure the bridge in the web app

On the iOS device, open the app and go to **Settings**:

1. Enable **Mac bridge**.
2. Set **Bridge URL** to your Mac LAN address, for example `http://192.168.1.20:9998`.
3. Set **Bridge token** to the same token you used when starting the bridge.
4. Tap **Test connection**.

Once connected, tapping an app or shortcut slot should launch it on your Mac.

## Add to Home Screen (PWA)

You can install the web app on your iOS home screen for a more app-like experience:

1. Build and serve the web app from `web/`:

   ```bash
   cd web
   npm run build
   npm run preview
   ```

2. Open `http://<your-mac-ip>:4173/` in Safari on your iOS device.
3. Tap **Share** > **Add to Home Screen**.
4. Launch HomeMadeDeck from the home screen.

## Features

- **Launch screen**: Brief welcome screen before the deck loads.
- **Landing deck**: Compact 4x5 grid (up to 20 slots) per profile, with side drawer navigation.
- **Configuration**: Assign macOS apps or Shortcuts to slots, then Save or Cancel.
- **Profiles**: Add, switch, and manage profiles.
- **Settings**: Notifications, dark mode, Mac bridge config, import/export, and reset options.

## Common issues

- **iOS device cannot reach the web app**: Confirm both devices are on the same network, use your Mac’s LAN IP (not `localhost`), and allow incoming connections if macOS Firewall prompts.
- **Bridge test fails**: Check that the bridge is running, the Bridge URL uses your Mac IP and port `9998`, and the token matches exactly.
- **`Find My` or another app does not launch**: Make sure the slot type is `macOS App`, and the target matches the app name macOS recognizes. For Find My, use `FindMy`. You can test on your Mac with `open -a "FindMy"`.
- **iOS 12 behaves oddly in dev mode**: Use `npm run build && npm run preview` instead of `npm run dev`.

## Config and storage

- App config is stored in browser `localStorage` (`homemadedeck-state-v1`).
- Use **Settings > Import / Export** to back up or move profiles/config as JSON.
- Bridge settings (URL, token, enabled) are stored in this config.

## Development notes

- Web app commands run from `web/`.
- Legacy browser support is configured via `@vitejs/plugin-legacy` in `web/vite.config.ts`.
- Screenshots: `cd web && npm run screenshots:install && npm run screenshots` (output in `web/screenshots/`).
- The old standalone file is kept as `web/index.standalone.html` for reference.
- See `mac-bridge/README.md` for bridge API details.
