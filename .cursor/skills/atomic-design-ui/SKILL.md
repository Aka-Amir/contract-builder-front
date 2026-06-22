---
name: atomic-design-ui
description: >-
  Defines atomic design component tiers and placement rules for this repo.
  Use when creating or modifying UI components, layouts, design system pieces,
  or deciding whether code belongs in atoms, molecules, organisms, templates, or pages.
---

# Atomic Design UI

## Tier definitions

| Tier | Path | Responsibility |
|------|------|----------------|
| Atoms | `presentation/components/atoms/` | Smallest UI primitives: Button, Text, Badge, Icon, Input |
| Molecules | `presentation/components/molecules/` | Small compositions of atoms with a single purpose |
| Organisms | `presentation/components/organisms/` | Rich UI sections; receive data via props |
| Templates | `presentation/components/templates/` | Page/region layouts without domain data |
| Pages | `presentation/pages/` | Screen compositions; wire hooks → organisms |

Routes in `src/routes/` are **not** pages — they only mount pages.

## Rules

1. **Atoms and molecules** are presentational — no Axios, use cases, or React Query.
2. **Organisms** compose lower tiers and accept props; they do not fetch data.
3. **Templates** define layout regions (sidebar, canvas, inspector) with slots/children.
4. **Pages** call hooks and pass results to organisms/templates.
5. Prefer composition over prop drilling beyond two levels — extract a molecule or organism.
6. Use Tailwind utility classes and `@theme` tokens from `src/index.css` — avoid hard-coded hex in components when a token exists.

## Future editor regions (Canva-like)

When building the design editor, map regions to templates:

| Region | Template name | Purpose |
|--------|---------------|---------|
| Top bar | `EditorTopBarTemplate` | Project title, share, export |
| Left panel | `EditorLeftSidebarTemplate` | Elements, uploads, templates |
| Center | `EditorCanvasTemplate` | Canvas-first workspace |
| Right panel | `EditorInspectorTemplate` | Properties, layers, alignment |

Templates hold layout only; pages supply hook data to child organisms.

## Component checklist

```
- [ ] Correct tier chosen
- [ ] Props typed explicitly (no implicit any)
- [ ] No data fetching in atoms/molecules/organisms
- [ ] Uses design tokens (bg-surface, text-muted, primary, etc.)
- [ ] Accessible: focus states, aria labels on interactive atoms
- [ ] Exported as named function components
```

## File example

```
atoms/Button.tsx
atoms/Text.tsx
molecules/StatusSummary.tsx
organisms/AppStatusPanel.tsx
pages/HomePage.tsx
```

## Anti-patterns

- Page-level JSX duplicated across routes instead of a page component
- Organism calling `useQuery` directly — move to a hook on the page
- God components mixing layout, fetching, and formatting
- Atoms with business-specific naming tied to one feature (prefer generic primitives)

## Related skills

- Architecture boundaries: `frontend-clean-architecture`
- Hook ownership: `presentation-hooks`
- Visual language: `canva-inspired-ux`
