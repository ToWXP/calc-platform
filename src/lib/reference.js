import { loadedChapters } from '../content/book.js'
import { isCommand } from '../content/commands.js'
import { splitTerm } from '../content/parse.js'
import { hasAll, plans } from './match.js'

// "sudo tune2fs -m 1" stă la tune2fs, "sudo -i" la sudo, "mkfs.ext4" la mkfs
function baseOf(term) {
  const words = term.replace(/^sudo (?:-u \w+ )?(?=[a-z])/, '').split(/[\s/]/)
  const word = isCommand(words[0]) ? words[0] : 'sudo'
  return word.replace(/^mkfs\..*/, 'mkfs')
}

// Rânduri din gdb, care seamănă cu comenzi de shell
const IN_GDB = new Set(['break cauta.c:11', 'continue / quit'])

// Ce șterge sau suprascrie date fără cale de întoarcere
export const DESTROYS = /^(?:sudo )?(?:fdisk|gdisk|parted|mkfs|mkswap|userdel -r|rsync -av --delete)|^find .*(?:-delete|-exec rm)/

let groups

// Comenzile explicate în capitole, grupate după numele programului.
// O comandă care apare de mai multe ori are o singură intrare, cu toate secțiunile.
export function reference() {
  if (groups) return groups
  const entries = new Map()
  const add = (sec, term, desc) => {
    const key = term.replace(/\s+/g, ' ')
    const entry = entries.get(key)
    if (!entry) entries.set(key, { term: key, desc: desc || '', base: baseOf(key), secs: [sec] })
    else {
      if (!entry.secs.includes(sec)) entry.secs.push(sec)
      entry.desc ||= desc || ''
    }
  }
  const walk = (sec, blocks) => {
    for (const b of blocks) {
      if (b.type === 'rows') b.items.forEach(r => r.code && isCommand(r.term) && !IN_GDB.has(r.term) && add(sec, r.term, r.desc))
      if (b.type === 'list') {
        for (const it of b.items) {
          const t = splitTerm(it.text)
          if (t?.code && isCommand(t.term)) add(sec, t.term, t.desc)
          walk(sec, it.children)
        }
      }
    }
  }
  for (const ch of loadedChapters()) for (const sec of ch.sections) walk(sec, sec.blocks)

  const byBase = new Map()
  for (const e of entries.values()) {
    if (!byBase.has(e.base)) byBase.set(e.base, [])
    byBase.get(e.base).push(e)
  }
  groups = [...byBase].sort(([a], [b]) => a.localeCompare(b)).map(([base, list]) => ({ base, list }))
  return groups
}

// Când se caută chiar un nume de comandă, grupul ei apare întreg
export function filterReference(query, chapter) {
  const inScope = reference()
    .map(g => ({ ...g, list: g.list.filter(e => chapter == null || e.secs.some(s => s.chapter === chapter)) }))
    .filter(g => g.list.length)
  if (!query.trim()) return inScope
  for (const plan of plans(query)) {
    const named = inScope.filter(g => g.base === query.trim().toLowerCase())
    const found = inScope
      .map(g => ({ ...g, list: g.list.filter(e => hasAll(`${e.term} ${e.desc}`, plan)) }))
      .filter(g => g.list.length && !named.some(x => x.base === g.base))
    if (named.length || found.length) return [...named, ...found]
  }
  return []
}
