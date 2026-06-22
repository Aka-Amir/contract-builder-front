const DEFAULT_API_URL = 'http://localhost:3000/api'

function readApiUrl(): string {
  const value = import.meta.env.VITE_API_URL

  if (typeof value === 'string' && value.trim().length > 0) {
    return value.trim()
  }

  return DEFAULT_API_URL
}

export const env = {
  apiUrl: readApiUrl(),
  isDev: import.meta.env.DEV,
} as const
