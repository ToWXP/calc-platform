// Citirea unei sesiuni de terminal: care rânduri sunt comenzi și care rezultat.

const PROMPT = /^(?:(?:\(\.venv\) )?\$ |[\w-]+@[\w-]+:\S*[$#] |\(gdb\) |Command \(m for help\): )/

export const promptOf = line => line.match(PROMPT)?.[0] || ''

const openQuote = text => (text.replace(/\\"/g, '').match(/"/g) || []).length % 2 === 1

// rows: rândurile care țin de o comandă; text: comenzile de shell, de copiat
export function commandsIn(text) {
  const rows = new Set()
  const out = []
  let more = false
  let quoted = false
  text.split('\n').forEach((line, i) => {
    const prompt = promptOf(line)
    if (!prompt && !more) return
    rows.add(i)
    const command = line.slice(prompt.length)
    if (openQuote(command)) quoted = !quoted
    more = quoted || command.endsWith('\\')
    // răspunsurile date lui fdisk sau gdb nu sunt comenzi de shell
    if (!prompt || /[$#] $/.test(prompt)) out.push(command)
  })
  return { rows, text: out.join('\n') }
}
