---
name: presentation-hooks
description: >-
  Defines presentation hook conventions for this repo: one hook per logic concern,
  TanStack Query integration, and use-case orchestration. Use when adding fetching,
  mutations, form state, editor interactions, or moving logic out of components.
---

# Presentation Hooks

## Core rule

**One hook per concern.** Each hook owns a single slice of UI logic or server state.

Examples:

- `useAppStatus` — health check query
- `useCreateProject` — create mutation
- `useCanvasSelection` — local editor selection state
- `useKeyboardShortcuts` — editor shortcut bindings

## Location

All hooks live in `src/presentation/hooks/`.

File naming: `use-kebab-case.ts` exporting `usePascalCase`.

## Responsibilities

Hooks **may**:

- Call domain use cases with repository instances from `src/data/`
- Use TanStack Query (`useQuery`, `useMutation`, `useQueryClient`)
- Manage local UI state (`useState`, `useReducer`, `useCallback`)
- Compose other hooks when each remains a distinct concern

Hooks **must not**:

- Import Axios or `httpClient` directly
- Contain JSX
- Implement business rules that belong in use cases
- Duplicate query keys across unrelated hooks without shared constants

## Standard query hook pattern

```ts
import { useQuery } from '@tanstack/react-query'
import { appStatusRepository } from '@/data'
import { getAppStatusUseCase } from '@/domain/use-cases/get-app-status'

export function useAppStatus() {
  return useQuery({
    queryKey: ['app-status'],
    queryFn: () => getAppStatusUseCase(appStatusRepository),
    staleTime: 30_000,
    retry: 1,
  })
}
```

## Standard mutation hook pattern

```ts
import { useMutation, useQueryClient } from '@tanstack/react-query'

export function useUpdateProject() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (input: UpdateProjectInput) =>
      updateProjectUseCase(projectRepository, input),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['projects'] })
    },
  })
}
```

## Page wiring

Pages call hooks and pass data/callbacks to organisms:

```tsx
export function HomePage() {
  const { data, error, isLoading, refetch } = useAppStatus()

  return (
    <AppStatusPanel
      status={data}
      error={normalizeError(error)}
      isLoading={isLoading}
      onRefresh={() => void refetch()}
    />
  )
}
```

## Query key conventions

- Use kebab-case array segments: `['app-status']`, `['projects', projectId]`
- Colocate keys in the hook file or a adjacent `*-keys.ts` if shared
- Invalidate the narrowest key that refreshes the affected UI

## Anti-patterns

- Fat components with inline `useQuery`
- One mega-hook handling unrelated concerns
- Hooks importing from `data/http/` instead of repositories
- Business validation duplicated in hooks instead of use cases

## Related skills

- Layer placement: `frontend-clean-architecture`
- Component tiers: `atomic-design-ui`
