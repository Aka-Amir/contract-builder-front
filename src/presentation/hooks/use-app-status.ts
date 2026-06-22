import { useQuery } from '@tanstack/react-query'
import { appStatusRepository } from '@/data'
import { getAppStatusUseCase } from '@/domain/use-cases/get-app-status'
import type { HttpError } from '@/data/http/axios-client'

export function useAppStatus() {
  return useQuery({
    queryKey: ['app-status'],
    queryFn: () => getAppStatusUseCase(appStatusRepository),
    staleTime: 30_000,
    retry: 1,
  })
}

export type UseAppStatusResult = ReturnType<typeof useAppStatus>

export function getAppStatusError(error: unknown): HttpError | null {
  if (!error || typeof error !== 'object') {
    return null
  }

  if ('message' in error && typeof error.message === 'string') {
    return error as HttpError
  }

  return null
}
