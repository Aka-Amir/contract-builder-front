import type { AppStatus } from '@/domain/entities/app-status'

export interface AppStatusRepository {
  getStatus(): Promise<AppStatus>
}
