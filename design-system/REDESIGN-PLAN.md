# HomeMadeDeck Compact Redesign Plan

## Brief
- Keep UI compact and consistent across all pages.
- Landing page: deck grid occupies most screen real estate.
- All menu/link items grouped into a side menu.
- Keep all numbers and small text highly readable.
- React + Tailwind, realistic sample data, fully responsive.
- Follow design system in `design-system/MASTER.md`.

## Design Direction
- **App shell**: compact sticky top bar + overlay side drawer + content area.
- **Navigation**: side drawer is the only primary nav. Items: Deck, Configure, Manage Profiles, Add Profile, Settings. Each has label, description, active state.
- **Landing**: remove large hero/header clutter. Show compact context bar (active profile, ready count) and profile pills. Give remaining height to 4x5 deck grid.
- **Consistency**: shared spacing, surface, border, radius, typography, focus ring, button/input styles.
- **Readability**: metadata/counts >= 12px; secondary text 13-14px; labels 14-16px; strong contrast.

## Page Plans

### Launch
- Simple centered splash with brand, short value line, subtle loading indicator.
- Auto-advance preserved. Reduced-motion friendly.

### Landing (Deck)
- Top bar: menu, "HomeMadeDeck" title, active profile/ready count subtitle. No extra nav buttons.
- Main: profile pills row (compact) + short hint + deck grid filling available space.
- Slots: large tap targets, readable label/target/type, empty slots open configuration.

### Configuration
- Top bar: menu, back, title "Configure Deck", profile context, Save/Cancel actions.
- Compact two-column desktop layout: grid selector + slot editor. Stacks on mobile.
- Slot numbers/counts readable.

### Manage Profiles
- Top bar with menu/back/add action.
- Profile cards with icon, name, active badge, configured count, set active/delete actions.

### Add Profile
- Top bar with menu/back.
- Compact form card: name, icon picker, color picker, preview, create/cancel.

### Settings
- Top bar with menu/back.
- Grouped cards: Preferences, Mac Bridge, Import/Export, Reset, About.
- Toggles/inputs readable, 44px targets.

## Implementation Checklist
- [x] Update tokens/CSS/Tailwind for consistent compact system.
- [x] Refactor `TopBar` for compact shell and optional actions.
- [x] Refactor `SideMenu` as primary nav with all links.
- [x] Redesign `LandingPage` for grid-dominant layout.
- [x] Redesign all secondary pages to shared compact layout.
- [x] Ensure 320/768/1440 responsiveness.
- [x] Keep realistic sample data.
- [x] Run tests/screenshots and fix issues.
