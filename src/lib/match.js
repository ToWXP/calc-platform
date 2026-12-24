// Potrivirea textului pentru căutare și evidențiere: fără diacritice, fără
// diferență între majuscule și minuscule, de la început de cuvânt.

// Păstrează lungimea, ca pozițiile găsite să fie valabile și în textul original.
export const fold = s =>
  Array.from(s, c => {
    const f = c.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
    return f.length === c.length ? f : c
  }).join('')

const esc = s => s.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&')

function pattern(word, { loose, exact }) {
  const w = exact ? word : fold(word)
  const starts = !loose && /^[\p{L}\d]/u.test(w) ? '(?<![\\p{L}\\d])' : ''
  // "ls", "cp", "at": doar cuvântul întreg
  const ends = !loose && w.length <= 3 && /[\p{L}\d]$/u.test(w) ? '(?![\\p{L}\\d])' : ''
  return { re: new RegExp(starts + esc(w) + ends, 'gu'), exact }
}

// Variantele de căutare, de la cea mai strictă la cea mai largă. Fiecare e o
// listă de cuvinte care trebuie găsite toate.
export function plans(query) {
  const q = query.trim().replace(/\s+/g, ' ')
  if (!q) return []
  const words = q.split(' ')
  const acronym = /^[A-Z][A-Z\d-]+$/.test(q)
  return [
    acronym && [pattern(q, { exact: true })],
    [pattern(q, {})],
    words.length > 1 && words.map(w => pattern(w, {})),
    q.length > 2 && [pattern(q, { loose: true })],
    words.length > 1 && words.map(w => pattern(w, { loose: true })),
  ].filter(Boolean)
}

export function rangesIn(text, plan) {
  const folded = fold(text)
  const out = []
  for (const { re, exact } of plan) {
    for (const m of (exact ? text : folded).matchAll(re)) out.push([m.index, m.index + m[0].length])
  }
  return out.sort((a, b) => a[0] - b[0])
}

export const hasAll = (text, plan) => {
  const folded = fold(text)
  return plan.every(({ re, exact }) => (exact ? text : folded).search(re) >= 0)
}
