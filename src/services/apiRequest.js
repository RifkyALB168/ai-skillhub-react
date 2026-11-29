import { getApiErrorMessage } from '../utils/getApiErrorMessage'

export async function apiRequest(path, options = {}) {
  let response
  try {
    response = await fetch(path, {
      ...options,
      headers: { 'Content-Type': 'application/json', ...options.headers },
    })
  } catch {
    throw new Error('Tidak dapat terhubung ke backend. Pastikan server NestJS berjalan.')
  }
  const data = await response.json().catch(() => null)
  if (!response.ok) {
    const err = new Error(getApiErrorMessage(data))
    err.status = response.status
    throw err
  }
  return data
}
