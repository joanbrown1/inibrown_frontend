import axios from 'axios'

const baseURL = import.meta.env.VITE_API_BASE_URL ?? '/api/v1'

export const apiClient = axios.create({
  baseURL,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
  withCredentials: true,
  withXSRFToken: true,
  xsrfCookieName: 'XSRF-TOKEN',
  xsrfHeaderName: 'X-XSRF-TOKEN',
})

const sanctumBaseUrl = baseURL.startsWith('http')
  ? new URL(baseURL).origin
  : ''

export async function ensureCsrfCookie(): Promise<void> {
  await axios.get(`${sanctumBaseUrl}/sanctum/csrf-cookie`, {
    withCredentials: true,
  })
}
