// Transformă textul unei secțiuni din src/chapters în blocuri.
//
//   paragraf               un rând lipit de marginea din stânga
//   • element              listă;  "  - element" pentru sub-listă
//   1. element             listă numerotată
//   | a | b |              tabel, primul rând e capul de tabel (\| pentru o bară verticală)
//     comandă → explicație rând indentat cu cel puțin două spații
//   ~~~bash ... ~~~        cod redat exact cum e scris
//   ~~~terminal ... ~~~    sesiune de terminal: rândurile cu $ sunt comenzi, restul e rezultatul
//   ### titlu              subtitlu în secțiune
//   > Atenție: text        avertisment
//
// Rândurile indentate imediat sub un element de listă țin de acel element.

import { isCommand } from './commands.js'

const isBlank = l => l.trim() === ''
const isIndented = l => /^ {2,}\S/.test(l)
const FENCE = /^\s*~~~(\w*)\s*$/
const BULLET = /^• (.*)/
const DASH = /^\s+- (.*)/
const NUMBER = /^(\d+)\. (.*)/
const HEAD = /^### (.*)/
const WARNING = /^> (.*)/

const looksLikeCode = s =>
  isCommand(s) || /^[~./$#\\@{*'"!([]|^\w+=|^\w+\(\)$|\.tar\.xz$/.test(s)

// Poziția primei linii de dialog care nu e între paranteze
function dashAt(text) {
  let depth = 0
  for (let k = 0; k < text.length; k++) {
    if (text[k] === '(') depth++
    else if (text[k] === ')') depth--
    else if (depth === 0 && text.startsWith(' — ', k)) return k
  }
  return -1
}

// "comandă → text", "comandă    (text)", "termen — text", "x = text"
export function splitRow(line) {
  const text = line.trim()
  let m = text.match(/^(.+?)\s*→\s*(.+)$/)
  if (m) return { term: m[1].trim(), desc: m[2], code: true }
  m = text.match(/^(\S.*?) {2,}\((.+)\)$/)
  if (m) return { term: m[1], desc: m[2], code: true }
  const term = splitTerm(text)
  if (term) return term
  m = text.match(/^([^\s:]+(?: \$2 \.\.\.)?) = (.+)$/)
  if (m) return { term: m[1], desc: m[2], code: true }
  if (looksLikeCode(text)) return { term: text, desc: null, code: true }
  return null
}

// "termen — explicație" la începutul unui paragraf sau element de listă
export function splitTerm(text) {
  const at = dashAt(text)
  if (at < 1 || at > 70) return null
  const term = text.slice(0, at).trim()
  if (/[.:;] /.test(term)) return null
  return { term, desc: text.slice(at + 3).trim(), code: looksLikeCode(term) }
}

export const splitCells = row =>
  row.trim().replace(/^\|/, '').replace(/\|$/, '').split(/(?<!\\)\|/).map(c => c.trim().replace(/\\\|/g, '|'))

// prose: textul nu folosește rândurile scurte terminate în ":" ca subtitluri
export function parse(content, { prose = false } = {}) {
  const lines = content.split('\n')
  let i = 0

  const takeFence = () => {
    const lang = lines[i].match(FENCE)[1]
    const code = []
    for (i++; i < lines.length && !FENCE.test(lines[i]); i++) code.push(lines[i])
    i++
    const pad = Math.min(...code.filter(l => !isBlank(l)).map(l => l.match(/^ */)[0].length))
    return { type: 'code', lang, text: code.map(l => l.slice(pad)).join('\n') }
  }

  // Un grup de rânduri indentate: comenzi, sub-liste sau precizări
  const takeIndented = () => {
    const out = []
    while (i < lines.length && isIndented(lines[i])) {
      if (FENCE.test(lines[i])) { out.push(takeFence()); continue }
      const dash = lines[i].match(DASH)
      const row = dash ? null : splitRow(lines[i])
      const type = dash ? 'list' : row ? 'rows' : 'note'
      const item = dash ? { text: dash[1], children: [] } : row || { text: lines[i].trim() }
      const last = out[out.length - 1]
      if (last?.type === type && type !== 'note') last.items.push(item)
      else out.push(type === 'note' ? { type, text: item.text } : { type, items: [item] })
      i++
    }
    return out
  }

  const takeList = (re, type) => {
    const items = []
    const start = type === 'steps' ? Number(lines[i].match(re)[1]) : undefined
    while (i < lines.length) {
      // liniile goale dintre elemente nu întrerup lista
      let j = i
      while (j < lines.length && isBlank(lines[j])) j++
      if (j >= lines.length || !re.test(lines[j])) break
      i = j + 1
      const m = lines[j].match(re)
      items.push({ text: m[m.length - 1].trim(), children: takeIndented() })
    }
    return { type, items, start }
  }

  const blocks = []
  while (i < lines.length) {
    const line = lines[i]
    if (isBlank(line)) { i++; continue }
    if (FENCE.test(line)) { blocks.push(takeFence()); continue }
    if (HEAD.test(line)) { blocks.push({ type: 'head', text: line.match(HEAD)[1] }); prose = true; i++; continue }
    if (WARNING.test(line)) { blocks.push({ type: 'warning', text: line.match(WARNING)[1] }); i++; continue }
    if (BULLET.test(line)) { blocks.push(takeList(BULLET, 'list')); continue }
    if (NUMBER.test(line)) { blocks.push(takeList(NUMBER, 'steps')); continue }
    if (line.trim().startsWith('|')) {
      const rows = []
      for (; i < lines.length && lines[i].trim().startsWith('|'); i++) {
        if (!/^\s*\|(\s*:?-{3,}:?\s*\|)+\s*$/.test(lines[i])) rows.push(splitCells(lines[i]))
      }
      blocks.push({ type: 'table', head: rows[0], rows: rows.slice(1) })
      continue
    }
    if (isIndented(line)) { blocks.push(...takeIndented()); continue }
    const text = line.trim()
    // Un paragraf scurt terminat în ":" sau "?" e titlul a ceea ce urmează.
    // După primul subtitlu adevărat (###) e doar o frază.
    blocks.push({ type: 'para', text, lead: !prose && /[:?]$/.test(text) })
    i++
  }
  return blocks
}
