import type { AppStatus } from '@/domain/entities/app-status'
import type { AppStatusRepository } from '@/domain/repositories/app-status-repository'

export async function getAppStatusUseCase(
  repository: AppStatusRepository,
): Promise<AppStatus> {
  return repository.getStatus()
}
