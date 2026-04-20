# Design Brief

**Purpose:** Bus transit platform enabling real-time route planning, community-driven ratings/reviews, and multilingual notifications. Users need trust (social proof via reviews), speed (route planning + traffic), and control (preferences, language, theme).

**Tone & Aesthetic:** Modern transit-focused. Clean hierarchy, structured card layouts, accessible. Not minimalist (needs to surface traffic/ratings), not ornate. Think professional SaaS meets transit app clarity.

**Differentiation:** Integrated notification center and route planner as first-class UI zones. Dark mode optimized for evening commutes. Explicit localization UI (language selector). Review/rating cards emphasize trust and community feedback.

## Palette

| Token | Light | Dark | Purpose |
|-------|-------|------|---------|
| Primary | `0.58 0.13 255` (Blue) | `0.72 0.12 255` (Bright Blue) | CTAs, route highlights, selected states |
| Secondary | `0.65 0.15 180` (Teal) | `0.55 0.14 180` (Teal) | Alternative routes, secondary actions |
| Accent | `0.62 0.16 28` (Orange) | `0.67 0.18 28` (Warm Orange) | Alerts, promotions, warnings |
| Destructive | `0.55 0.22 25` (Red) | `0.62 0.20 25` (Bright Red) | Cancellations, errors, critical states |
| Success | Chart-3 derived | Chart-3 derived | Confirmations, on-time routes |
| Muted | `0.92 0 0` | `0.25 0 0` | Secondary text, disabled states |
| Border | `0.88 0 0` | `0.28 0 0` | Dividers, input borders |
| Background | `0.99 0 0` | `0.125 0 0` | Page background (light/dark) |
| Card | `0.97 0 0` | `0.17 0 0` | Elevated surfaces (route cards, notification items) |

## Typography

| Use | Font | Scale | Weight |
|-----|------|-------|--------|
| Display (Headers) | Figtree | 2xl–4xl | 600–700 |
| Body (Content) | DM Sans | base–lg | 400–500 |
| Mono (Codes, times) | JetBrains Mono | xs–sm | 500 |

## Structural Zones

| Zone | Treatment | Purpose |
|------|-----------|---------|
| Header | `bg-card` + `border-b border-border` | Navigation, theme/language toggles, prominent above content |
| Sidebar | `bg-sidebar` + `border-r border-sidebar-border` | Primary navigation, collapsible on mobile |
| Content | `bg-background` | Main route planning, notification list, review display |
| Card (Route/Notification) | `bg-card` + `border border-border` + `shadow-md` hover | Elevated surfaces with breathing room |
| Footer | `bg-muted/10` + `border-t border-border` | Legal, links, secondary info |

## Components & Patterns

- **Route Cards:** Display start/destination, ETA, traffic status, saved indicator. Hover state includes shadow lift.
- **Notification Items:** Event type badge (booking/cancellation/reminder/promo), timestamp, action buttons. Unread state via accent left-border.
- **Star Ratings:** 5-star display with average score and review count. Read-only on route detail.
- **Review Cards:** Author avatar, name, date, star rating, text, edit/delete buttons (owner only). Min 20 chars enforced.
- **Language Selector:** Dropdown in header. Flags optional; text labels sufficient. Live preview on selection.
- **Theme Toggle:** Sun/moon icon button in header. Instant switch; persisted via next-themes.

## Spacing & Rhythm

- **Padding:** Cards use `p-4`. Content sections use `px-6 py-4`. Compact list items use `p-3`.
- **Gaps:** Section gaps = `gap-4`. Card list gaps = `gap-3`.
- **Border Radius:** Cards/inputs = `rounded-lg`. Badges = `rounded-full`.

## Motion & Interaction

- **Smooth transition:** All interactive elements use `transition-smooth` (0.3s cubic-bezier).
- **Hover states:** Cards lift (+shadow-md), text brightens. Routes highlight primary color on hover.
- **Focus rings:** Input focus uses `ring-2 ring-ring ring-offset-2`.
- **Loading:** Pulse animation on pending routes/notifications (via tailwindcss-animate).

## Constraints

- **Contrast:** Light mode foreground on background = 0.84 L diff (AA++). Dark mode = 0.86 L diff (AA++).
- **Mobile-first:** All layouts start at `sm` breakpoint; scale up via `md:` and `lg:`.
- **Accessibility:** All interactive elements must have visible focus rings. Alt text on images. ARIA labels on icon buttons.
- **Dark mode:** Preserves all information; no color-only contrast. Backgrounds are pure (#000 equiv) for deep immersion on transit.

## Signature Detail

**Wayfinding clarity:** Route planning page uses a three-column grid (on desktop) — left sidebar for filters/language/preferences, center for map/route display, right for alternative routes. Mobile collapses to stacked sections. Notification center mirrors this: left = filter by type, center = notification stream, right = detail panel. This consistent structure makes both complex interfaces feel effortless.
