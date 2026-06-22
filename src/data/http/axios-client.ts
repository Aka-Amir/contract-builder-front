import axios, { type AxiosError, type AxiosInstance } from 'axios'
import { env } from '@/shared/config/env'

export type HttpError = {
  message: string
  status?: number
  code?: string
}

function normalizeError(error: AxiosError): HttpError {
  return {
    message: error.message || 'Request failed',
    status: error.response?.status,
    code: error.code,
  }
}

function createHttpClient(): AxiosInstance {
  const client = axios.create({
    baseURL: env.apiUrl,
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
    },
    timeout: 15_000,
  })

  client.interceptors.request.use((config) => {
    // Placeholder for auth token wiring.
    // const token = getAccessToken()
    // if (token) config.headers.Authorization = `Bearer ${token}`
    return config
  })

  client.interceptors.response.use(
    (response) => response,
    (error: AxiosError) => Promise.reject(normalizeError(error)),
  )

  return client
}

export const httpClient = createHttpClient()
