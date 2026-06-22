import type { AppStatusDto } from '@/data/dto/app-status.dto'
import { httpClient } from '@/data/http/axios-client'
import { mapAppStatusDtoToEntity } from '@/data/mappers/app-status.mapper'
import type { AppStatusRepository } from '@/domain/repositories/app-status-repository'

export const appStatusRepository: AppStatusRepository = {
  async getStatus() {
    const response = await httpClient.get<AppStatusDto>('/health')
    return mapAppStatusDtoToEntity(response.data)
  },
}
