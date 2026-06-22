import { AppStatusPanel } from '@/presentation/components/organisms/AppStatusPanel'
import {
  getAppStatusError,
  useAppStatus,
} from '@/presentation/hooks/use-app-status'

export function HomePage() {
  const { data, error, isLoading, isFetching, refetch } = useAppStatus()

  return (
    <main className="mx-auto flex min-h-screen max-w-5xl flex-col justify-center px-6 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold tracking-tight text-text">
          Contract Builder
        </h1>
        <p className="mt-2 max-w-2xl text-base text-text-muted">
          Frontend scaffold with clean architecture, atomic design, TanStack
          Router, React Query, and Axios.
        </p>
      </div>

      <AppStatusPanel
        status={data}
        error={getAppStatusError(error)}
        isLoading={isLoading}
        isFetching={isFetching}
        onRefresh={() => {
          void refetch()
        }}
      />
    </main>
  )
}
