# Agent guide

This repository uses **clean architecture**, **atomic design**, and **presentation hooks**. Before adding features or UI, read the relevant project skill under [`.cursor/skills/`](.cursor/skills/).

## Skills index

| Skill | Use when |
|-------|----------|
| [`frontend-clean-architecture`](.cursor/skills/frontend-clean-architecture/SKILL.md) | Placing code, adding features, reviewing layer imports |
| [`atomic-design-ui`](.cursor/skills/atomic-design-ui/SKILL.md) | Creating or changing UI components |
| [`presentation-hooks`](.cursor/skills/presentation-hooks/SKILL.md) | Fetching, mutations, forms, editor state |
| [`canva-inspired-ux`](.cursor/skills/canva-inspired-ux/SKILL.md) | Visual design and Canva-like UX patterns |

## Quick rules

1. Domain never imports from data or presentation.
2. Only `src/data/` talks to Axios.
3. One hook per logic concern in `presentation/hooks/`.
4. Routes mount pages; pages wire hooks to components.
5. Use design tokens from `src/index.css` for styling.
