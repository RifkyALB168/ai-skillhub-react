import { describe, expect, it } from 'vitest'
import { summarizeSkills } from './summarizeSkills'

describe('summarizeSkills', () => {
  it('menghitung jumlah skill, kategori, dan favorit', () => {
    const skills = [
      { category: 'Design', favs: 4 },
      { category: 'Research', favs: 6 },
    ]

    const summary = summarizeSkills(skills)

    expect(summary).toEqual({ totalSkill: 2, totalKategori: 2, totalFavorit: 10 })
  })

  it('menghitung satu kategori untuk beberapa skill dengan kategori sama', () => {
    const skills = [
      { category: 'Design', favs: 0 },
      { category: 'Design', favs: 3 },
    ]

    const summary = summarizeSkills(skills)

    expect(summary).toEqual({ totalSkill: 2, totalKategori: 1, totalFavorit: 3 })
  })

  it('mengembalikan seluruh hitungan nol untuk daftar kosong', () => {
    const skills = []

    const summary = summarizeSkills(skills)

    expect(summary).toEqual({ totalSkill: 0, totalKategori: 0, totalFavorit: 0 })
  })

  it('membaca daftar tanpa mengubah input', () => {
    const skill = Object.freeze({ category: 'Data', favs: 8 })
    const skills = Object.freeze([skill])

    const summary = summarizeSkills(skills)

    expect(summary.totalFavorit).toBe(8)
    expect(skills).toEqual([{ category: 'Data', favs: 8 }])
  })
})
