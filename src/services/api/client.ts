import axios from 'axios'

export const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || '/api/v1'
).replace(/\/+$/, '')

export const API_ORIGIN = API_BASE_URL.startsWith('http')
  ? new URL(API_BASE_URL).origin
  : ''

export function resolveMediaUrl(url: string): string {
  if (!url) return url
  if (url.startsWith('http://') || url.startsWith('https://')) return url
  if (url.startsWith('/api/v1/')) {
    return `${API_BASE_URL}${url.slice('/api/v1'.length)}`
  }
  if (url.startsWith('/') && API_ORIGIN) {
    return `${API_ORIGIN}${url}`
  }
  return url
}

function rewriteMediaUrlsDeep(value: unknown): unknown {
  if (typeof value === 'string') {
    return value.startsWith('/api/v1/media/') ? resolveMediaUrl(value) : value
  }
  if (Array.isArray(value)) {
    return value.map(rewriteMediaUrlsDeep)
  }
  if (value && typeof value === 'object') {
    const out: Record<string, unknown> = {}
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
      out[k] = rewriteMediaUrlsDeep(v)
    }
    return out
  }
  return value
}

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
  withCredentials: true,
  withXSRFToken: true,
  xsrfCookieName: 'XSRF-TOKEN',
  xsrfHeaderName: 'X-XSRF-TOKEN',
})

apiClient.interceptors.response.use((response) => {
  if (response.data && API_BASE_URL !== '/api/v1') {
    response.data = rewriteMediaUrlsDeep(response.data)
  }
  return response
})

export async function ensureCsrfCookie(): Promise<void> {
  await axios.get(`${API_ORIGIN}/sanctum/csrf-cookie`, {
    withCredentials: true,
  })
}
