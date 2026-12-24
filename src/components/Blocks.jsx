import { Fragment, memo } from 'react'
import { isCommand } from '../content/commands.js'
import { sectionByRef } from '../content/book.js'
import { tokenize } from '../content/inline.js'
import { splitTerm } from '../content/parse.js'
import { commandsIn, promptOf } from '../content/terminal.js'
import { toSection } from '../lib/route.js'
import CopyButton from './CopyButton.jsx'

const Ref = ({ to }) => {
  const sec = sectionByRef.get(to)
  return sec ? <a className="ref-link" href={toSection(sec)} title={sec.title}>{to}</a> : to
}

export const Inline = ({ text }) =>
  tokenize(text).map((x, i) =>
    x.t === 'ref' ? <Ref key={i} to={x.s} /> : x.t === 'code' ? <code key={i} className={x.s.length <= 18 ? 'short-code' : undefined}>{x.s}</code>
      : x.t === 'key' ? <kbd key={i}>{x.s}</kbd>
        : <Fragment key={i}>{x.s}</Fragment>)

// Comanda sau termenul explicat. "su (switch user)" are cod doar la început,
// iar "wc -l / -w" și "chmod 4755 fișier sau chmod u+s fișier" sunt variante.
export function Term({ term, code }) {
  if (!code) return <span className="term"><Inline text={term} /></span>
  const named = term.match(/^(\S+) (\([a-z ]+\))$/)
  if (named) return <span className="term"><code>{named[1]}</code> {named[2]}</span>
  return (
    <span className="term">
      {term.split(/( sau | \/ )/).map((part, i) => (i % 2 ? <i key={i}>{part}</i> : <code key={i}>{part}</code>))}
    </span>
  )
}

const canCopy = r => r.code && isCommand(r.term) && !/ sau | \/ |systemctl \w+\//.test(r.term)

const widthOf = items => {
  const longest = Math.max(0, ...items.filter(r => r.desc).map(r => r.term.length))
  return longest <= 15 ? 'short' : longest <= 27 ? 'mid' : 'long'
}

const Rows = ({ items }) => (
  <ul className={`rows ${widthOf(items)}`}>
    {items.map((r, i) => (
      <li key={i} className={!r.desc ? 'alone' : r.children?.length > 0 ? 'deep' : undefined}>
        <Term term={r.term} code={r.code} />
        {r.desc && (
          <div className="desc">
            <Inline text={r.desc} />
            {r.children?.length > 0 && <Blocks blocks={r.children} />}
          </div>
        )}
        {canCopy(r) && <CopyButton text={r.term} label={`Copiază ${r.term}`} />}
      </li>
    ))}
  </ul>
)

function Item({ text }) {
  const t = splitTerm(text)
  return t ? <><Term {...t} /> — <Inline text={t.desc} /></> : <Inline text={text} />
}

function List({ items }) {
  const terms = items.map(it => splitTerm(it.text))
  const asRows = items.length > 1 && terms.every(t => t && (t.code || t.term.length <= 27))
  if (asRows) return <Rows items={items.map((it, i) => ({ ...terms[i], children: it.children }))} />
  return (
    <ul className="bullets">
      {items.map((it, i) => <li key={i}><Item text={it.text} /><Blocks blocks={it.children} /></li>)}
    </ul>
  )
}

const Steps = ({ items, start }) => (
  <ol className="steps" start={start}>
    {items.map((it, i) => <li key={i}><Item text={it.text} /><Blocks blocks={it.children} /></li>)}
  </ol>
)

function Cell({ text }) {
  if (text === '/') return <code>/</code>
  const parts = text.split(', ')
  if (parts.length > 1 && parts.every(p => isCommand(p))) {
    return parts.map((p, i) => <Fragment key={i}>{i > 0 && ', '}<code>{p}</code></Fragment>)
  }
  return <Inline text={text} />
}

const Table = ({ head, rows }) => (
  <div className="table-wrap">
    <table>
      <thead><tr>{head.map((c, i) => <th key={i} scope="col">{c}</th>)}</tr></thead>
      <tbody>
        {rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j}><Cell text={c} /></td>)}</tr>)}
      </tbody>
    </table>
  </div>
)

// Într-un Makefile rețetele încep cu Tab, nu cu spații, așa că Tab-ul se vede.
const CodeLine = ({ text }) => {
  const m = text.match(/^(\t*)(.*?)((?:^|\s+)#(?!!)\s.*)?$/)
  return <>{m[1] && <span className="tab">{m[1]}</span>}{m[2]}{m[3] && <span className="comment">{m[3]}</span>}{'\n'}</>
}

// O sesiune de terminal: comenzile se deosebesc de rezultat și se copiază singure
function Terminal({ text }) {
  const commands = commandsIn(text)
  let inside = false
  return (
    <div className="listing terminal">
      <pre><code>
        {text.split('\n').map((line, i) => {
          const prompt = promptOf(line)
          inside = prompt ? true : inside && commands.rows.has(i)
          const rest = prompt ? line.slice(prompt.length) : line
          return (
            <Fragment key={i}>
              {prompt && <span className="prompt">{prompt}</span>}
              {inside ? <b><CodeLine text={rest} /></b> : `${rest}\n`}
            </Fragment>
          )
        })}
      </code></pre>
      {commands.text && <CopyButton text={commands.text} label="Copiază comenzile, fără rezultat" showText />}
    </div>
  )
}

const Code = ({ text, lang }) => (lang === 'terminal' ? <Terminal text={text} /> : (
  <div className="listing">
    <pre><code>{text.split('\n').map((l, i) => <CodeLine key={i} text={l} />)}</code></pre>
    <CopyButton text={text} label="Copiază codul" showText />
  </div>
))

function Para({ text, lead }) {
  const t = splitTerm(text)
  // O frază întreagă care se termină cu ":" rămâne text obișnuit
  const heading = lead && !t && text.length <= 64
  return (
    <p className={lead ? (heading ? 'lead heading' : 'lead') : undefined}>
      {t ? <Item text={text} /> : <Inline text={text} />}
    </p>
  )
}

function Note({ text }) {
  const m = text.match(/^([^\s:]+(?: \S+)?:) (.+)$/)
  return <p className="note">{m ? <><span className="term">{m[1]}</span> <Inline text={m[2]} /></> : <Inline text={text} />}</p>
}

const Head = ({ text }) => <h3><Inline text={text} /></h3>

const Warning = ({ text }) => {
  const [, word, rest] = text.match(/^(\S+:) (.*)$/) || [null, 'Atenție:', text]
  return <p className="warning"><strong>{word}</strong> <Inline text={rest} /></p>
}

const KINDS = { head: Head, warning: Warning, para: Para, note: Note, code: Code, table: Table, rows: Rows, list: List, steps: Steps }

const Blocks = memo(({ blocks }) =>
  blocks.map((b, i) => {
    const Kind = KINDS[b.type]
    return <Kind key={i} {...b} />
  }))

export default Blocks
