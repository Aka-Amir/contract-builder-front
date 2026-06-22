export type AppStatus = {
  status: 'ok' | 'degraded' | 'down'
  version: string
  checkedAt: Date
}
