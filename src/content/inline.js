import { COMMANDS, AMBIGUOUS, PHRASES } from './commands.js'

const esc = s => s.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&')
const plain = [...COMMANDS].filter(c => !AMBIGUOUS.has(c)).map(esc).sort((a, b) => b.length - a.length).join('|')
const any = [...COMMANDS].map(esc).sort((a, b) => b.length - a.length).join('|')

const phrases = [...PHRASES].sort((a, b) => b.length - a.length).map(esc).join('|')

const NOT_AFTER = String.raw`(?<![\p{L}\d_./+\-*)])`
const NOT_BEFORE = String.raw`(?![\p{L}\d_/+\-]|\.\w)`
const KEY = String.raw`(?:Ctrl|Alt|Shift|Super)\+(?:(?:Ctrl|Alt|Shift)\+)?(?:F\d+|Tab|săgeți|[A-Z.])(?![\p{L}\d])`
const OPTION = String.raw`-{1,2}[A-Za-z][\w=\-]*`
const PATH = String.raw`(?:~|\.{1,2})?/[A-Za-z@*][\w.\-@*/]*[\w*/]|(?:~|\.{1,2})/[\w.\-/]*[\w/]`

// Ordinea contează: prima alternativă care se potrivește câștigă.
const TOKENS = new RegExp([
  `(?<key>(?<![\\p{L}\\d+])${KEY})`,
  '(?<code>' + [
    `${NOT_AFTER}(?:${phrases})(?![\\p{L}\\d])`,
    // comandă urmată de opțiuni: ls -lh, egrep -c '(vmx|svm)' /proc/cpuinfo
    `${NOT_AFTER}(?:${any})(?: ${OPTION})+(?: (?:${PATH}|[A-Z](?![\\p{L}\\d\\-])|'[^']*'))*`,
    `(?<=(?:[Cc]omanda|[Cc]omenzile|Opțiuni) )(?:${any})${NOT_BEFORE}`,
    `(?<=Valoarea |cu )nice\\b|\\bsu(?= necesită)`,
    // username:x:UID:GID...
    String.raw`\b\w+:x:\S*(?: \w+:\S+)?`,
    `${NOT_AFTER}(?:${plain})${NOT_BEFORE}`,
    `${NOT_AFTER}(?:${PATH})`,
    String.raw`\$(?:[A-Z_]\w*|[?$#@]|\d(?!\d)(?:\.{3})?)`,
    String.raw`\b[a-z_]+\(\)`,
    `(?<![\\p{L}\\d_\\-])${OPTION}(?= \\()`,
    String.raw`\bSIG[A-Z]+\b`,
    String.raw`${NOT_AFTER}\.(?:deb|rpm|so|dll|a|o|s|ko|desktop|service|target|socket|timer|mount|vdi|vmdk|vhd)\b`,
    String.raw`#(?:include|define)\b`,
    String.raw`(?<![\d.])\d{1,3}(?:\.\d{1,3}){3}(?:/\d+)?(?![\d.]\d)`,
    // drwxr-xr-x
    String.raw`(?<![\w\-])[d\-]?[r\-][w\-][xsS\-][r\-][w\-][xsS\-][r\-][w\-][xtT\-](?![\w\-])`,
  ].join('|') + ')',
].join('|'), 'gu')

// Împarte un text în bucăți: { t: 'text' | 'code' | 'key', s }
export function tokenize(text) {
  const out = []
  let at = 0
  for (const m of text.matchAll(TOKENS)) {
    if (m.index > at) out.push({ t: 'text', s: text.slice(at, m.index) })
    out.push({ t: m.groups.key ? 'key' : 'code', s: m[0] })
    at = m.index + m[0].length
  }
  if (at < text.length) out.push({ t: 'text', s: text.slice(at) })
  return out
}

export const plainText = b => {
  switch (b.type) {
    case 'code': return b.text
    case 'table': return [b.head, ...b.rows].map(r => r.join(' ')).join('\n')
    case 'rows': return b.items.map(r => (r.desc ? `${r.term} → ${r.desc}` : r.term)).join('\n')
    case 'list':
    case 'steps': return b.items.map(it => [it.text, ...it.children.map(plainText)].join('\n')).join('\n')
    default: return b.text
  }
}
