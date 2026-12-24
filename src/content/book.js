import { chapters as raw } from '../chaptersData.js'
import { parse, splitTerm } from './parse.js'
import { plainText } from './inline.js'

// Fragmentele de text în care se caută: câte unul pentru fiecare paragraf,
// element de listă, comandă sau rând de tabel.
function unitsOf(blocks) {
  const out = []
  const add = (text, term, code = false) => out.push({ text, term, code })
  for (const b of blocks) {
    if (b.type === 'code') b.text.split('\n').filter(l => l.trim()).forEach(l => add(l.trim(), null, true))
    else if (b.type === 'table') [b.head, ...b.rows].forEach(r => add(r.filter(Boolean).join(' · '), r[0]))
    else if (b.type === 'rows') b.items.forEach(r => add(r.desc ? `${r.term} → ${r.desc}` : r.term, r.term, r.code))
    else if (b.type === 'list' || b.type === 'steps') {
      for (const it of b.items) {
        const t = splitTerm(it.text)
        out.push({ text: it.text, term: t?.term, code: Boolean(t?.code) })
        out.push(...unitsOf(it.children))
      }
    } else add(plainText(b), splitTerm(b.text)?.term)
  }
  return out
}

export const chapters = raw.map(ch => ({
  num: Number(ch.num),
  title: ch.label,
  summary: ch.summary,
  keyTerms: ch.keyTerms,
  sections: ch.sections.map((s, i) => {
    const blocks = parse(s.content)
    return {
      chapter: Number(ch.num),
      num: i + 1,
      ref: `${ch.num}.${i + 1}`,
      title: s.title.replace(/^\d+\.\s*/, ''),
      blocks,
      units: unitsOf(blocks),
    }
  }),
}))

export const allSections = chapters.flatMap(c => c.sections)
