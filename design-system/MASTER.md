# HomeMadeDeck Design System

**Product**: HomeMadeDeck — turn an old iOS device on the local network into a one-tap Steam Deck-style launcher for Mac apps and Shortcuts.  
**Mood**: Focused, motivating, tactile, fast.  
**Stack**: React + Tailwind CSS + Vite (iOS 12 compatible build).  
**Design direction**: Compact app shell. The deck grid is the primary surface; navigation and secondary actions live in the side menu.

---

## 1. Design Principles

1. **Grid first** — On the landing page, the 4x5 deck occupies most of the viewport. Chrome stays compact.
2. **One navigation home** — All menu/link items are grouped in the side drawer. Top bar contains only context and the menu trigger.
3. **Readable at arm's length** — Minimum text size 12px for rare metadata; default secondary text 13–14px; primary labels 14–16px+.
4. **Touch-ready** — Minimum 44x44px tap targets, visible focus, no hover-only behavior.
5. **Consistent surfaces** — Same card radius, border, surface colors, spacing, and control styles across every page.
6. **Subtle energy** — Background atmosphere and small transitions add life without stealing attention from the deck.

---

## 2. Color Tokens

### Dark Theme (default)
| Token | Value | Use |
|---|---|---|
| `--bg` | `#0A0E17` | App background |
| `--bg-elevated` | `#111827` | Cards, panels, drawer |
| `--bg-subtle` | `#161D2F` | Inputs, muted surfaces |
| `--fg` | `#F8FAFC` | Primary text |
| `--fg-muted` | `#A8B3CF` | Secondary text (readable on dark surfaces) |
| `--fg-dim` | `#7C879F` | Tertiary metadata, only with sufficient size/weight |
| `--primary` | `#FF6B35` | Primary action, active state |
| `--primary-hover` | `#E55A2B` | Primary hover/pressed |
| `--primary-soft` | `rgba(255,107,53,0.14)` | Selected/active background |
| `--secondary` | `#4A90E2` | Secondary accent/info |
| `--success` | `#38A169` | Success/ready |
| `--danger` | `#E53E3E` | Destructive |
| `--border` | `#30363D` | Default border |
| `--border-strong` | `#455064` | Hover/focus border |
| `--ring` | `rgba(255,107,53,0.72)` | Focus ring |

### Light Theme
| Token | Value | Use |
|---|---|---|
| `--bg` | `#F3F5F8` | App background |
| `--bg-elevated` | `#FFFFFF` | Cards, panels, drawer |
| `--bg-subtle` | `#F8FAFC` | Inputs, muted surfaces |
| `--fg` | `#111827` | Primary text |
| `--fg-muted` | `#4B5563` | Secondary text |
| `--fg-dim` | `#6B7280` | Tertiary metadata |
| `--border` | `#D1D5DB` | Default border |
| `--border-strong` | `#9CA3AF` | Hover/focus border |

**Contrast rule**: Normal text >= 4.5:1 against its background. UI component boundaries/focus >= 3:1 where applicable.

---

## 3. Typography

- **Heading**: `Inter`, system-ui, sans-serif.
- **Body**: `Inter`, system-ui, sans-serif. (Use one family for compact consistency; avoid loading multiple families.)
- **Scale**:
  - Page title: 20–24px / 600
  - Section title: 18–20px / 600
  - Body: 15–16px / 400–500
  - Secondary: 13–14px / 400–500
  - Micro/metadata: 12px / 500 minimum, used sparingly
- **Line height**: 1.2 for headings, 1.45–1.6 for body.
- **Numeric/readability**: Keep slot counts, slot numbers, status, and form labels at >= 12px; prefer 13px.

---

## 4. Layout & Spacing

### Spacing scale (4px base)
`4, 8, 12, 16, 20, 24, 32, 40`.

### App Shell
- **Top bar**: compact, sticky, backdrop blur. Height just enough for 44px controls. Contains menu button, page/context title, optional small status. No crowded action clusters.
- **Side drawer**: primary navigation. Contains all app links/menu items: Deck, Configure, Manage Profiles, Add Profile, Settings. Includes active state, descriptions, close button, overlay, Esc to close.
- **Main content**: `max-w-[1600px]` for wide screens, small horizontal padding on mobile, vertical padding compact.

### Landing / Deck
- Deck grid uses `flex-1/min-h-0` so it fills available viewport below compact header.
- 4x5 grid at desktop; 4 columns tablet; 2 columns narrow mobile. Gaps 8–12px.
- Profile selector is compact (horizontal pills/tabs). Secondary text is short and readable.
- Empty slots are visible but subdued.

### Content Pages
- Configuration: split grid/editor; editor remains readable and compact.
- Manage/Add/Settings: centered content column with consistent card sections.

### Breakpoints
- 320px: minimum supported, no horizontal overflow.
- 640px: small tablet/large phone.
- 768px: tablet.
- 1024px+: desktop.
- 1440px: wide desktop, grid gets breathing room but still fills screen.

---

## 5. Components

### Top Bar
- Left: menu button (44x44 target), title/subtitle.
- Right: optional contextual action only when essential; otherwise empty. Prefer side menu for navigation.
- Subtitle: 13px muted, single line truncate.

### Side Menu Drawer
- Width: `min(20rem, calc(100vw-2rem))`.
- Sections: brand header, primary nav list, optional footer/help text.
- Each item: label + short description, 44px+ height, clear active state.

### Deck Slot Button
- Entire card is a button. Radius 12–16px. Border 1px.
- Filled: elevated surface, strong label, muted target text, type badge.
- Empty: dashed/subtle border, "Add action" affordance.
- Hover/focus: border highlight, subtle lift on pointer devices; no lift required on touch.

### Buttons
- Primary: `--primary` bg, white text, hover `--primary-hover`.
- Secondary: transparent/subtle bg, border, muted text to fg.
- Danger: red border/text, subtle red hover bg.
- All: 44px min tap height where possible, visible focus ring.

### Inputs / Selects
- Bg `--bg-subtle`, border `--border`, text `--fg`, placeholder `--fg-muted`.
- Focus: 2px ring `--primary`, border/ring visible.
- Labels: 13–14px, medium weight.

### Cards / Sections
- Bg `--bg-elevated`, border `--border`, radius 16px, padding 16–20px.
- Section heading + short helper text.

### Toast
- Bottom center, status role, polite live region, dismiss button.

---

## 6. Motion & Interaction

- Default transitions: 150–200ms for color/border/opacity; 200ms for small transforms.
- Avoid layout-thrashing animations. Animate transform/opacity only.
- Respect `prefers-reduced-motion`: disable non-essential animation and background drift.
- Launch screen: short, simple fade/scale or static; no blocking delight.

---

## 7. Accessibility

- Landmarks: header, nav (`aria-label="Primary"`), main (`id="main-content"`).
- Skip link present and visible on focus.
- Icon-only buttons have `aria-label`.
- Menu button updates `aria-expanded`/controls where appropriate; drawer has dialog/nav semantics and Esc closes.
- Form inputs have visible labels.
- Touch targets >= 44x44px; spacing >= 8px where possible.
- No color-only meaning; status includes text/icons/labels.

---

## 8. Responsive Rules

- 320px: no horizontal scroll; grid 2 columns; controls stack; text remains readable.
- 768px: grid 4 columns; side menu overlays.
- 1440px: grid 5 columns; content max width constrained; deck still dominant.

---

## 9. Content / Data

- Use realistic sample profiles and slots (apps and shortcuts) so every screen looks populated.
- Empty states are helpful and actionable.
- Keep copy short and plain. Buttons are verb-first.

---

## 10. Implementation Notes

- Keep token source in `web/src/index.css` and Tailwind theme extensions.
- Prefer reusable shell primitives: `AppShell`, `TopBar`, `SideMenu`, `PageHeader` patterns.
- Avoid page-specific color hacks; use semantic classes/tokens.
- Test at 320/768/1440 after layout changes.
