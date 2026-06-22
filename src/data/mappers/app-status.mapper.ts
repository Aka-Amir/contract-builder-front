import type { AppStatus } from '@/domain/entities/app-status'
import type { AppStatusDto } from '@/data/dto/app-status.dto'

export function mapAppStatusDtoToEntity(dto: AppStatusDto): AppStatus {
  return {
    status: dto.status,
    version: dto.version,
    checkedAt: new Date(dto.checked_at),
  }
}
