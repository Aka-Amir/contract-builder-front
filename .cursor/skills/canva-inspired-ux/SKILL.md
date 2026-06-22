---
name: canva-inspired-ux
description: >-
  Guides Canva-inspired product UX and visual design for this contract builder
  frontend. Use when designing marketing pages, editor layouts, panels, toolbars,
  onboarding flows, or styling that should feel creative, approachable, and
  canvas-first — while obeying clean architecture and atomic design.
---

# Canva-Inspired UX

## Product principles (not a pixel clone)

Design for a **creative, approachable, canvas-first** experience:

1. **Canvas-first** — the workspace is the hero; chrome stays visually quiet.
2. **Friendly density** — compact toolbars and panels; generous canvas breathing room.
3. **Clear primary actions** — one obvious CTA per region (purple primary, restrained secondary).
4. **Panel-based tooling** — left = assets/tools, right = properties/inspector, top = document actions.
5. **Progressive disclosure** — show essentials first; advanced controls on expand/tabs/hover.
6. **Accessible by default** — WCAG AA contrast, visible focus rings, reduced motion respect.

All UI work must follow `frontend-clean-architecture`, `atomic-design-ui`, and `presentation-hooks`.

## Design tokens

Use Tailwind v4 tokens defined in `src/index.css` `@theme`:

| Token | Usage |
|-------|--------|
| `bg-bg` | App background |
| `bg-surface` | Cards, panels, modals |
| `bg-surface-muted` | Subtle fills, hover states |
| `border-border` | Dividers, panel edges |
| `text-text` | Primary copy |
| `text-text-muted` | Secondary copy, hints |
| `bg-primary` / `hover:bg-primary-hover` | Primary CTAs |
| `text-accent` / `bg-accent` | Highlights, links, active indicators |
| `shadow-panel` | Floating panels and dropdowns |
| `rounded-md` / `rounded-lg` | Controls vs panels |

Extend tokens in `@theme` rather than scattering hex values in components.

## Layout patterns

### Marketing / home

- Wide headline, short supporting copy, single primary CTA
- Light background, white elevated cards
- Illustration or product preview as focal point (future)

### Editor shell (future)

```
┌──────────────────────────────────────────────┐
│ TopBar: logo · doc name · share · export     │
├──────────┬───────────────────────┬───────────┤
│ Left     │                       │ Right     │
│ Sidebar  │       Canvas          │ Inspector │
│ (tools)  │                       │ (props)   │
└──────────┴───────────────────────┴───────────┘
```

Implement as **templates** with slot props; data from **pages + hooks**.

## Interaction guidelines

- **Hover**: subtle background shift on `surface-muted`, never layout shift
- **Active tool**: accent indicator or primary tint, not heavy borders everywhere
- **Loading**: inline spinners in panels; skeleton blocks for lists
- **Errors**: concise message + retry action inside the affected panel
- **Empty states**: short headline, one-line guidance, single CTA

## Typography

- Page titles: `text-3xl font-semibold tracking-tight`
- Section titles: `text-lg font-semibold`
- Body: `text-sm` or `text-base` with `text-text-muted` for secondary
- Labels in inspector: `text-xs font-medium text-text-muted`

## Motion

- Transitions: `transition` on color/opacity, ~150–200ms
- Panel open/close: slide or fade, not both aggressively
- Respect `prefers-reduced-motion` for non-essential animation

## Component styling checklist

```
- [ ] Uses @theme tokens, not arbitrary colors
- [ ] Primary action obvious within its region
- [ ] Focus ring visible on interactive elements
- [ ] Panel uses border-border + shadow-panel + rounded-lg
- [ ] Secondary text uses text-text-muted
- [ ] Layout matches atomic tier responsibilities
```

## Anti-patterns

- Cluttered toolbars with equal-weight buttons
- Dark chrome competing with the canvas
- Modal stacks for simple property edits (prefer inspector panel)
- Business logic in styled components
- Breaking architecture to "move faster" on UI

## Reference in repo

- Token source: `src/index.css`
- Example card/panel styling: `presentation/components/organisms/AppStatusPanel.tsx`
- Example page layout: `presentation/pages/HomePage.tsx`
