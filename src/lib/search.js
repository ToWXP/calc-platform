import { chapters, isComplete, loadedChapters } from '../content/book.js'
import { fold, plans, hasAll, rangesIn } from './match.js'

function scoreSection(sec, plan, query = '') {
  let score = hasAll(sec.title, plan) ? 60 : 0
  const hits = []
  for (const u of sec.units) {
    if (!plan.some(p => hasAll(u.text, [p]))) continue
    const whole = hasAll(u.text, plan)
    let s = whole ? 10 : 2
    if (u.term && hasAll(u.term, plan)) s += rangesIn(u.term, plan)[0][0] === 0 ? 25 : 12
    // "ls -l" în explicația comenzii ls
    else if (whole && u.code && fold(query).startsWith(`${fold(u.term || '')} `)) s += 30
    hits.push({ ...u, s })
  }
  hits.sort((a, b) => b.s - a.s)
  if (hits.length) score += hits[0].s + Math.min(hits.length, 8)
  return { sec, score, hits }
}

const sectionMatches = (sec, plan) =>
  plan.every(p => hasAll(sec.title, [p]) || sec.units.some(u => hasAll(u.text, [p])))

const sectionsOf = list => list.flatMap(c => c.sections)

// Rezultatele pentru o interogare, cele mai potrivite întâi. Exercițiile și
// întrebările unui capitol vin după secțiunile la fel de potrivite.
export function search(query) {
  for (const plan of plans(query)) {
    const inChapters = chapters.filter(c => hasAll(c.title, plan))
    const sections = loadedChapters().flatMap(c => [...c.sections, ...c.extras])
      .filter(sec => sectionMatches(sec, plan))
      .map(sec => scoreSection(sec, plan, query.trim()))
      .sort((a, b) => b.score - (b.sec.ref ? 0 : 8) - a.score + (a.sec.ref ? 0 : 8))
    if (inChapters.length || sections.length) return { plan, chapters: inChapters, sections }
  }
  return { plan: [], chapters: [], sections: [] }
}

// Ce se caută în text pentru un termen cheie, când termenul apare altfel
// (articulat, la plural) sau când e explicat în altă parte decât unde apare mai des.
// "0:kernel" e valabil doar în capitolul 0.
const WORDING = {
  'cale absolută': 'calea absolută',
  'cale relativă': 'calea relativă',
  'bibliotecă statică': 'biblioteci statice',
  'bibliotecă dinamică': 'biblioteci dinamice',
  'licență MIT': 'MIT',
  'modul kernel': 'module kernel',
  'cheie publică': 'cheia publică',
  'cheie privată': 'cheia privată',
  MHz: 'Frecvența',
  '0:hardware': 'Hardware (componente fizice)',
  '0:sistem de operare': 'Sistemul de operare este',
  '0:kernel': 'kernel (nucleu)',
  '0:GNU/Linux': 'se numește GNU/Linux',
  '0:mașină virtuală': 'Mașină virtuală (cap. 14)',
  '2:fișier': 'Fișier (file)',
  '2:director': 'Director (folder',
  '6:Makefile': 'fișier Makefile',
  '6:merge': 'git merge',
  '7:grep': "grep 'pattern' fișier",
  '8:PCIe': 'Plăci de extensie (PCIe)',
  '11:Internet': 'Internetul este',
  '11:ip': 'ip addr show',
  '11:IPv4': 'Adresare IPv4',
  '11:IPv6': 'IPv6: 128 biți',
  '12:Ed25519': 'ECC/Ed25519',
  '12:cheie privată': 'Cheia privată: SECRETĂ',
  '12:certificat': 'Certificate X.509',
  '14:guest': 'guest / mașina virtuală',
  '14:host': 'host / mașina fizică',
  '15:ARM': 'ARM Cortex-A72',
}

const best = (sections, plan) =>
  sections
    .filter(sec => sectionMatches(sec, plan))
    .map(sec => scoreSection(sec, plan))
    .sort((a, b) => b.score - a.score)[0]?.sec

const cache = new Map()

// Unde e explicat un termen cheie: { sec, t }, cu t textul de evidențiat.
export function locateTerm(chapter, term) {
  const key = `${chapter.num}|${term}`
  if (!cache.has(key)) {
    const t = WORDING[`${chapter.num}:${term}`] || WORDING[term] || term
    const options = plans(t).slice(0, 2)
    const sec =
      options.map(p => best(chapter.sections, p)).find(Boolean) ||
      options.map(p => best(sectionsOf(loadedChapters()), p)).find(Boolean)
    const place = sec ? { sec, t } : null
    // Cât timp lipsesc capitole, un rezultat gol nu e definitiv
    if (!place && !isComplete()) return null
    cache.set(key, place)
  }
  return cache.get(key)
}

// Indexul de la sfârșitul cărții: litera -> termeni -> secțiuni
export function buildIndex() {
  const entries = new Map()
  for (const ch of loadedChapters()) {
    for (const term of ch.keyTerms) {
      const key = /^[A-Z\d]{2,}$/.test(term) ? term : fold(term)
      if (!entries.has(key)) entries.set(key, { term, refs: [] })
      const place = locateTerm(ch, term)
      const refs = entries.get(key).refs
      if (place && !refs.some(r => r.sec === place.sec)) refs.push(place)
    }
  }
  const bare = t => fold(t).replace(/^[^a-z\d]+/, '')
  const list = [...entries.values()].sort((a, b) => bare(a.term).localeCompare(bare(b.term), 'ro') || a.term.localeCompare(b.term))
  const groups = new Map()
  for (const e of list) {
    const first = bare(e.term)[0]
    const letter = first && e.term[0] !== '$' ? first.toUpperCase() : 'Semne'
    if (!groups.has(letter)) groups.set(letter, [])
    groups.get(letter).push(e)
  }
  return [...groups].sort(([a], [b]) => (a === 'Semne') - (b === 'Semne') || a.localeCompare(b))
}

// Bucata de text din jurul primei potriviri
export function excerpt(text, plan, max = 170) {
  let ranges = rangesIn(text, plan)
  let from = 0
  let to = text.length
  if (text.length > max) {
    from = Math.max(0, (ranges[0]?.[0] ?? 0) - 50)
    if (from) from = text.indexOf(' ', from) + 1 || from
    if (from > (ranges[0]?.[0] ?? 0)) from = ranges[0][0]
    to = Math.min(text.length, from + max)
    if (to < text.length) to = Math.max(text.lastIndexOf(' ', to), ranges[0]?.[1] ?? 0)
  }
  const parts = []
  let at = from
  for (const [a, b] of ranges) {
    if (a < at || b > to) continue
    if (a > at) parts.push({ s: text.slice(at, a) })
    parts.push({ s: text.slice(a, b), hit: true })
    at = b
  }
  if (at < to) parts.push({ s: text.slice(at, to) })
  return { parts, before: from > 0, after: to < text.length }
}
