export type AppStatusDto = {
  status: 'ok' | 'degraded' | 'down'
  version: string
  checked_at: string
}
