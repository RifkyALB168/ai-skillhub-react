export function summarizeSkills(skills) {
  const categories = new Set()
  let totalFavorit = 0

  for (const skill of skills) {
    categories.add(skill.category)
    totalFavorit += skill.favs
  }

  return { totalSkill: skills.length, totalKategori: categories.size, totalFavorit }
}
