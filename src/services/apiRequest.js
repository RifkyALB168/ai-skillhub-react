import { getApiErrorMessage } from '../utils/getApiErrorMessage'

const apiBaseUrl = (import.meta.env.VITE_API_BASE_URL ?? '').trim().replace(/\/+$/, '')

export async function apiRequest(path, options = {}) {
  let response
  try {
    response = await fetch(apiBaseUrl + path, {
      ...options,
      headers: { 'Content-Type': 'application/json', ...options.headers },
    })
  } catch {
    throw new Error('Tidak dapat terhubung ke server. Coba lagi sebentar.')
  }
  const data = await response.json().catch(() => null)
  if (!response.ok) {
    const err = new Error(getApiErrorMessage(data))
    err.status = response.status
    throw err
  }
  return data
}
