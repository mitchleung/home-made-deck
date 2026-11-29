# HomeMadeDeck

HomeMadeDeck turns an old iOS device (iOS 12+ baseline) on your local network into a Steam Deck style launcher for macOS apps and Shortcuts.

## Stack

- Web app: Vite + React + TypeScript + Tailwind CSS (`web/`)
- Mac bridge: native Swift HTTP server (`mac-bridge/`)

## Commands

Run web app commands from `web/`:

- `npm install` - install frontend dependencies
- `npm run dev` - start Vite dev server
- `npm run build` - typecheck and production build (includes legacy output for iOS 12/Safari 12)
- `npm run preview` - serve production build locally
- `npm run screenshots` - capture Playwright screenshots at 320px, 768px, and 1440px
- `npm run screenshots:install` - install Playwright Chromium

Mac bridge:

- `cd mac-bridge && swift build -c release` - build Mac bridge

## Structure

- `web/` - Vite React webapp (UI, state, storage, bridge calls, tests)
- `mac-bridge/` - native macOS Swift bridge for launching apps/Shortcuts
- `design-system/` - design system and redesign plan

## Conventions

- Keep UI readable on small screens and old iOS devices; preserve focus styles and 44px touch targets.
- App state lives in browser `localStorage` (`homemadedeck-state-v1`).
- Bridge calls go to `POST /launch` with `X-Token`; configure URL/token in Settings.
- Avoid browser APIs missing on iOS 12 unless polyfilled/fallback exists.
- Design direction: compact app shell, side drawer navigation, landing deck grid fills most screen space.

## Context files

- [web/src/AGENTS.md](web/src/AGENTS.md): Frontend app structure, commands, and UI conventions.
- [mac-bridge/AGENTS.md](mac-bridge/AGENTS.md): Native Mac bridge commands, API, and safety conventions.
- [design-system/MASTER.md](design-system/MASTER.md): Visual design system and UI tokens.
- [design-system/REDESIGN-PLAN.md](design-system/REDESIGN-PLAN.md): Compact redesign plan and page checklist.
