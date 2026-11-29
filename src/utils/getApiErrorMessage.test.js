import { describe, expect, it } from 'vitest'
import { getApiErrorMessage } from './getApiErrorMessage'

const fallback = 'Permintaan gagal. Pastikan server NestJS berjalan.'

describe('getApiErrorMessage', () => {
  it('mengembalikan pesan teks dari API', () => {
    const data = { message: 'Email sudah terdaftar.' }

    const message = getApiErrorMessage(data)

    expect(message).toBe('Email sudah terdaftar.')
  })

  it('menggabungkan pesan validasi sesuai urutannya', () => {
    const data = { message: ['Email wajib diisi.', 'Kata sandi terlalu pendek.'] }

    const message = getApiErrorMessage(data)

    expect(message).toBe('Email wajib diisi. Kata sandi terlalu pendek.')
  })

  it.each([null, {}, { message: 500 }, { message: '  ' }, { message: [] }])(
    'mengembalikan pesan umum jika payload %j tidak punya pesan yang dapat ditampilkan',
    (data) => {
      const message = getApiErrorMessage(data)

      expect(message).toBe(fallback)
    },
  )

  it('mengabaikan elemen array yang kosong atau bukan teks', () => {
    const data = { message: [null, '  ', 'Kata sandi salah.', 500] }

    const message = getApiErrorMessage(data)

    expect(message).toBe('Kata sandi salah.')
  })
})
