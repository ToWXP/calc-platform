import { useEffect, useState } from 'react'
import contents from 'virtual:cuprins'
import { parse, splitTerm } from './parse.js'
import { plainText, unmark } from './inline.js'
import { splitChapter } from './source.js'

// Fragmentele de text în care se caută: câte unul pentru fiecare paragraf,
// element de listă, comandă sau rând de tabel.
function unitsOf(blocks) {
  const out = []
  const add = (text, term, code = false) => out.push({ text: unmark(text), term: term && unmark(term), code })
  for (const b of blocks) {
    if (b.type === 'code') b.text.split('\n').filter(l => l.trim()).forEach(l => out.push({ text: l.trim(), term: null, code: true }))
    else if (b.type === 'table') [b.head, ...b.rows].forEach(r => add(r.filter(Boolean).join(' · '), r[0]))
    else if (b.type === 'rows') b.items.forEach(r => add(r.desc ? `${r.term} → ${r.desc}` : r.term, r.term, r.code))
    else if (b.type === 'list' || b.type === 'steps') {
      for (const it of b.items) {
        const t = splitTerm(it.text)
        add(it.text, t?.term, Boolean(t?.code))
        out.push(...unitsOf(it.children))
      }
    } else add(plainText(b), splitTerm(b.text)?.term)
  }
  return out
}

// Cuprinsul, disponibil de la început
export const chapters = contents.map((c, num) => ({
  num,
  title: c.title,
  summary: c.summary,
  exercises: c.exercises,
  questions: c.questions,
  sections: c.sections.map((title, i) => ({ chapter: num, num: i + 1, ref: `${num}.${i + 1}`, slug: `sectiunea-${i + 1}`, title })),
}))

export const allSections = chapters.flatMap(c => c.sections)
export const sectionByRef = new Map(allSections.map(s => [s.ref, s]))

function build(num, source) {
  const raw = splitChapter(source, num)
  const extra = (slug, title, list, blocksOf) =>
    list.length ? [{ chapter: num, num: slug, ref: '', slug, title, units: list.flatMap(x => unitsOf(blocksOf(x))) }] : []
  const exercises = raw.exercises.map(x => ({
    title: x.title,
    task: parse(x.task, { prose: true }),
    solution: parse(x.solution, { prose: true }),
  }))
  const questions = raw.questions.map(x => ({ ...x, chapter: num, answer: parse(x.a, { prose: true }) }))
  return {
    ...chapters[num],
    keyTerms: raw.keyTerms,
    sections: raw.sections.map((s, i) => {
      const blocks = parse(s.text)
      return { ...chapters[num].sections[i], blocks, units: unitsOf(blocks) }
    }),
    exercises,
    questions,
    extras: [
      ...extra('exercitii', 'Exerciții', exercises, x => [{ type: 'para', text: x.title }, ...x.task, ...x.solution]),
      ...extra('intrebari', 'Întrebări', questions, x => [{ type: 'para', text: x.q }, ...x.answer]),
    ],
  }
}

// Textul capitolelor, câte un fișier pentru fiecare
const files = Object.entries(import.meta.glob('../chapters/*.md', { query: '?raw', import: 'default' }))
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([, load]) => load)

const ready = []
const pending = new Map()

export function loadChapter(num) {
  if (!pending.has(num)) {
    pending.set(num, files[num]().then(
      source => (ready[num] = build(num, source)),
      error => { pending.delete(num); throw error },
    ))
  }
  return pending.get(num)
}
export const loadBook = () => Promise.all(chapters.map(c => loadChapter(c.num)))

export const loadedChapters = () => ready.filter(Boolean)
export const isComplete = () => loadedChapters().length === chapters.length

// { value, error }: value e null cât timp textul se încarcă
function useLoaded(read, load, key) {
  const [, refresh] = useState(0)
  const [error, setError] = useState(null)
  const value = read()
  useEffect(() => {
    if (read()) return undefined
    let live = true
    setError(null)
    load().then(() => live && refresh(n => n + 1), e => live && setError(e))
    return () => { live = false }
  }, [key])
  return { value, error }
}
export const useChapter = num =>
  useLoaded(() => (num == null ? null : ready[num] || null), () => (num == null ? Promise.resolve() : loadChapter(num)), num)
export const useBook = () => useLoaded(() => (isComplete() ? ready : null), loadBook, 'toate')
