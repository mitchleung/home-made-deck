# Frontend (src)

Vite + React + TypeScript + Tailwind CSS webapp for HomeMadeDeck.

## Commands

Run these from `web/`:

- `npm install` - install dependencies
- `npm run dev` - start Vite dev server (modern browsers; for iOS 12 use build+preview)
- `npm run build` - typecheck and production build (includes legacy output for iOS 12/Safari 12)
- `npm run preview` - serve production build locally

## Structure
- `main.tsx` - app entry
- `App.tsx` - thin React binder: routing, side menu, confirmations, toasts, storage/bridge/transfer edges
- `types.ts` - shared TypeScript types
- `data/defaultState.ts` - default profiles/settings and empty slot factory
- `lib/deckStore.ts` - deep deck state module (transitions, invariants, subscribe/commands)
- `lib/storage.ts` - localStorage load/save
- `lib/bridge.ts` - Mac bridge launch/test calls
- `lib/transfer.ts` - JSON import/export for profile or full config
- `lib/clone.ts` - JSON clone helper for iOS 12 compatibility
- `components/` - shared UI (TopBar, SideMenu, Toggle, Toast)
- `pages/` - Launch, Landing, Configuration, AddProfile, ManageProfiles, Settings

## UI layout
- Compact layout with side drawer menu for navigation.
- Landing page deck grid is the primary focus and occupies most screen space.
- Keep small text readable (12px minimum).

## Conventions
- Keep UI readable on small screens and old iOS devices; preserve focus styles and labels.
- Store app state in browser `localStorage` (`homemadedeck-state-v1`).
- Bridge calls go to `POST /launch` with `X-Token`; use Settings to configure URL/token.
- Avoid browser APIs missing on iOS 12 unless polyfilled/fallback exists.

## Agent skills
- Declined: `ofershap/tailwind-best-practices` (optional extra; existing React, Tailwind, Playwright, and web testing skills already cover this stack)

_Drafted by /sync from the introducing change, worth a quick human pass._
