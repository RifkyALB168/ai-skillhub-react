const fallback = 'Permintaan gagal. Pastikan server NestJS berjalan.'

export function getApiErrorMessage(data) {
  const message = data?.message
  if (Array.isArray(message)) {
    return message
      .filter((item) => typeof item === 'string' && item.trim())
      .join(' ') || fallback
  }
  return typeof message === 'string' && message.trim() ? message : fallback
}
