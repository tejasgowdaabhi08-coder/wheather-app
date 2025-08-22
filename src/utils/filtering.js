import { normalizeToC } from './units'

export const temperatureToMood = (temp, units) => {
  const c = normalizeToC(temp, units)
  if (c < 10) return 'COLD'
  if (c > 25) return 'HOT'
  return 'COOL'
}

const depressing = [
  'crisis','recession','unemployment','death','tragedy','crime',
  'violence','layoffs','inflation','accident','collapse','famine','drought'
]
const fear = [
  'fear','threat','risk','warning','terror','attack','outbreak','war',
  'disaster','scarcity','panic','security','danger'
]
const happyWin = [
  'win','wins','victory','champion','record','growth','award',
  'celebration','happy','innovation','breakthrough','surge','milestone'
]

export const moodToKeywords = (mood) => {
  if (mood === 'COLD') return depressing
  if (mood === 'HOT') return fear
  return happyWin
}

export const filterArticlesByKeywords = (text, keywords) => {
  const lower = (text || '').toLowerCase()
  return keywords.some(k => lower.includes(k.toLowerCase()))
}

export const buildNewsQuery = (keywords) => '(' + keywords.map(k => `"${k}"`).join(' OR ') + ')'
