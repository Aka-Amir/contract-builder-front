import { Badge } from '@/presentation/components/atoms/Badge'
import { Text } from '@/presentation/components/atoms/Text'
import type { AppStatus } from '@/domain/entities/app-status'

type StatusRowProps = {
  label: string
  value: string
}

function StatusRow({ label, value }: StatusRowProps) {
  return (
    <div className="flex items-center justify-between gap-4 py-2">
      <Text tone="muted" className="text-sm">
        {label}
      </Text>
      <Text className="text-sm font-medium">{value}</Text>
    </div>
  )
}

type StatusSummaryProps = {
  status: AppStatus
}

function statusTone(status: AppStatus['status']) {
  if (status === 'ok') return 'success'
  if (status === 'degraded') return 'warning'
  return 'danger'
}

export function StatusSummary({ status }: StatusSummaryProps) {
  return (
    <div className="divide-y divide-border">
      <div className="flex items-center justify-between pb-3">
        <Text className="text-base font-semibold">API status</Text>
        <Badge label={status.status.toUpperCase()} tone={statusTone(status.status)} />
      </div>
      <StatusRow label="Version" value={status.version} />
      <StatusRow label="Checked at" value={status.checkedAt.toLocaleString()} />
    </div>
  )
}
