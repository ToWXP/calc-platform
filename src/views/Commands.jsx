import { useDeferredValue, useMemo } from 'react'
import { Inline, Term } from '../components/Blocks.jsx'
import CopyButton from '../components/CopyButton.jsx'
import Loading from '../components/Loading.jsx'
import { chapters, useBook } from '../content/book.js'
import { DESTROYS, filterReference } from '../lib/reference.js'
import { count } from '../lib/repeat.js'
import { replace, toCommands, toSection } from '../lib/route.js'

const List = ({ groups }) => groups.map(({ base, list }) => (
  <section key={base}>
    <h2>{base}</h2>
    <ul className="rows">
      {list.map(e => (
        <li key={e.term}>
          <Term term={e.term} code />
          <div className="desc">{e.desc && <Inline text={e.desc} />}{DESTROYS.test(e.term) && <strong>Atenție: poate șterge date.</strong>}</div>
          <span className="where">
            {e.secs.map(s => <a key={s.ref} href={toSection(s, e.term)} title={`${chapters[s.chapter].title}: ${s.title}`}>{s.ref}</a>)}
          </span>
          <CopyButton text={e.term} label={`Copiază ${e.term}`} />
        </li>
      ))}
    </ul>
  </section>
))

export default function Commands({ query, scope }) {
  const { value: book, error } = useBook()
  const q = useDeferredValue(query)
  const groups = useMemo(() => (book ? filterReference(q, scope) : []), [book, q, scope])
  const total = groups.reduce((n, g) => n + g.list.length, 0)
  const listed = useMemo(() => <List groups={groups} />, [groups])
  const set = (text, chapter) => replace(toCommands(text, chapter), { keepScroll: true })

  return (
    <div className="paper commands">
      <h1 tabIndex={-1}>Comenzi</h1>
      <p className="intro">Comenzile explicate în capitole, cu trimitere la secțiunea fiecăreia.</p>
      <form className="filter" role="search" onSubmit={e => e.preventDefault()}>
        <p className="field">
          <label htmlFor="filtru">Caută</label>
          <input id="filtru" type="search" value={query} autoComplete="off" autoCapitalize="off" autoCorrect="off" spellCheck="false"
            placeholder="tar, porturi, permisiuni" onChange={e => set(e.target.value, scope)} />
        </p>
        <p className="field">
          <label htmlFor="din">În</label>
          <select id="din" value={scope ?? ''} onChange={e => set(query, e.target.value)}>
            <option value="">toate capitolele</option>
            {chapters.map(c => <option key={c.num} value={c.num}>{c.num}. {c.title}</option>)}
          </select>
        </p>
      </form>
      {!book ? <Loading error={error} /> : (
        <>
          <p role="status" className="results-status">
            {total ? count(total, 'comandă', 'comenzi') : 'Nicio comandă nu se potrivește.'}
          </p>
          {listed}
        </>
      )}
    </div>
  )
}
