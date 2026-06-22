---
name: frontend-clean-architecture
description: >-
  Enforces clean architecture layer boundaries, dependency direction, and file
  placement for this React + TypeScript repo. Use when adding features, refactoring,
  choosing where code belongs, or reviewing imports across domain, data, and
  presentation layers.
---

# Frontend Clean Architecture

## Layer map

| Layer | Path | Contains |
|-------|------|----------|
| App | `src/app/` | Bootstrap, providers, router wiring, query client |
| Routes | `src/routes/` | TanStack file routes — thin mounts only |
| Domain | `src/domain/` | Entities, repository interfaces (ports), use cases |
| Data | `src/data/` | Axios client, DTOs, mappers, repository implementations |
| Presentation | `src/presentation/` | Atomic components, hooks, pages |
| Shared | `src/shared/` | Env config, generic types, utilities |

## Dependency rules

1. **Domain** imports nothing from `data/` or `presentation/`.
2. **Data** implements domain ports and is the **only** layer that calls Axios.
3. **Presentation hooks** call use cases and TanStack Query; components stay presentational.
4. **Routes** import `presentation/pages/*` only — no business logic in route files.
5. **Use cases** receive repository interfaces via parameters or composition root in `src/data/`.

## Where does this code go?

| Concern | Location |
|---------|----------|
| Business model / invariants | `domain/entities/` |
| External data contract (API shape) | `data/dto/` |
| API → entity mapping | `data/mappers/` |
| Port interface | `domain/repositories/` |
| Port implementation | `data/repositories/` |
| Application orchestration | `domain/use-cases/` |
| Server state / side effects wiring | `presentation/hooks/` |
| UI composition | `presentation/components/` (atomic tiers) |
| Full screen layout | `presentation/pages/` |
| HTTP client / interceptors | `data/http/axios-client.ts` |
| Env vars | `shared/config/env.ts` |

## Adding a feature checklist

```
- [ ] Entity + repository interface in domain
- [ ] Use case in domain/use-cases
- [ ] DTO + mapper + repository impl in data
- [ ] Hook in presentation/hooks (one concern per hook)
- [ ] Components in correct atomic tier
- [ ] Page composes hook + components
- [ ] Route file mounts page only
- [ ] No domain imports from data or presentation
```

## Naming conventions

- Entities: `kebab-case.ts` exporting a PascalCase type (`app-status.ts` → `AppStatus`)
- Repository interfaces: `*-repository.ts` with `*Repository` interface
- Use cases: verb phrase files (`get-app-status.ts` → `getAppStatusUseCase`)
- Hooks: `use-*` files (`use-app-status.ts` → `useAppStatus`)
- Repository impls: `*.repository.ts` exporting `*Repository` object or class

## Example flow (reference)

```
Route → Page → Hook → UseCase(RepositoryPort) → RepositoryImpl → Axios
```

See the App Status feature:

- `domain/entities/app-status.ts`
- `domain/use-cases/get-app-status.ts`
- `data/repositories/app-status.repository.ts`
- `presentation/hooks/use-app-status.ts`
- `presentation/pages/HomePage.tsx`

## Anti-patterns

- Axios or `httpClient` imported outside `src/data/`
- Use cases importing React or TanStack Query
- Business logic inside JSX or atom components
- Route files fetching data or calling repositories directly
- Skipping repository interfaces and calling Axios from hooks

## Related skills

- UI components: `atomic-design-ui`
- Hook patterns: `presentation-hooks`
- Visual/UX direction: `canva-inspired-ux`
