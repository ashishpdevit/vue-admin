import { useAuthStore } from '@/stores/auth'

export class HttpError extends Error {
  constructor(message, { status, data, url, method } = {}) {
    super(message)
    this.name = 'HttpError'
    this.status = status
    this.data = data
    this.url = url
    this.method = method
  }
}

const DEFAULT_TIMEOUT = Number.parseInt(import.meta.env.VITE_API_TIMEOUT ?? '15000', 10)
const BASE_URL = (import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:3000').replace(/\/$/, '')

const resolveUrl = (path, params) => {
  const url = new URL(path, `${BASE_URL}/`)
  if (params && typeof params === 'object') {
    Object.entries(params).forEach(([key, value]) => {
      if (value === undefined || value === null || value === '') return
      url.searchParams.set(key, value)
    })
  }
  return url.toString()
}

const buildHeaders = (headers = {}) => {
  const merged = new Headers(headers)
  if (!merged.has('Accept')) merged.set('Accept', 'application/json')
  return merged
}

const attachAuth = (headers) => {
  try {
    const store = useAuthStore()
    if (store?.token && !headers.has('Authorization')) {
      headers.set('Authorization', `Bearer ${store.token}`)
    }
  } catch (error) {
    // Store may be unavailable outside of the app lifecycle. Ignore.
  }
}

const mergeSignals = (timeout, externalSignal) => {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeout)

  if (externalSignal) {
    if (externalSignal.aborted) controller.abort()
    else externalSignal.addEventListener('abort', () => controller.abort(), { once: true })
  }

  return { signal: controller.signal, clear: () => clearTimeout(timer) }
}

export const httpRequest = async (path, options = {}) => {
  const {
    method = 'GET',
    params,
    body,
    timeout = DEFAULT_TIMEOUT,
    headers,
    signal,
  } = options

  const requestHeaders = buildHeaders(headers)
  const payload = body instanceof FormData ? body : body != null ? JSON.stringify(body) : undefined

  if (!(body instanceof FormData) && body != null && !requestHeaders.has('Content-Type')) {
    requestHeaders.set('Content-Type', 'application/json')
  }

  attachAuth(requestHeaders)

  const { signal: resolvedSignal, clear } = mergeSignals(timeout, signal)

  try {
    const response = await fetch(resolveUrl(path, params), {
      method,
      headers: requestHeaders,
      body: payload,
      signal: resolvedSignal,
    })

    const contentType = response.headers.get('Content-Type') ?? ''
    const isJson = contentType.includes('application/json')
    const data = isJson ? await response.json().catch(() => null) : await response.text().catch(() => null)

    if (!response.ok) {
      const message = (isJson && data?.message) || response.statusText || 'Request failed'
      throw new HttpError(message, {
        status: response.status,
        data,
        url: response.url,
        method,
      })
    }

    return data
  } finally {
    clear()
  }
}
