import { Button } from '@/presentation/components/atoms/Button'
import { Spinner } from '@/presentation/components/atoms/Spinner'
import { Text } from '@/presentation/components/atoms/Text'
import { StatusSummary } from '@/presentation/components/molecules/StatusSummary'
import type { AppStatus } from '@/domain/entities/app-status'
import type { HttpError } from '@/data/http/axios-client'

type AppStatusPanelProps = {
  status?: AppStatus
  error?: HttpError | null
  isLoading: boolean
  isFetching: boolean
  onRefresh: () => void
}

export function AppStatusPanel({
  status,
  error,
  isLoading,
  isFetching,
  onRefresh,
}: AppStatusPanelProps) {
  return (
    <section className="w-full max-w-xl rounded-lg border border-border bg-surface p-6 shadow-panel">
      <div className="mb-4 flex items-start justify-between gap-4">
        <div>
          <Text as="h2" className="text-lg font-semibold">
            Application status
          </Text>
          <Text tone="muted" className="mt-1 text-sm">
            Example feature wired through clean architecture layers.
          </Text>
        </div>
        <Button variant="secondary" onClick={onRefresh} disabled={isFetching}>
          {isFetching ? 'Refreshing…' : 'Refresh'}
        </Button>
      </div>

      {isLoading ? <Spinner label="Checking API health…" /> : null}

      {!isLoading && error ? (
        <div className="rounded-md border border-danger/20 bg-danger/5 p-4">
          <Text tone="danger" className="text-sm font-medium">
            Unable to reach the API
          </Text>
          <Text tone="muted" className="mt-1 text-sm">
            {error.message}
          </Text>
        </div>
      ) : null}

      {!isLoading && status ? <StatusSummary status={status} /> : null}
    </section>
  )
}
