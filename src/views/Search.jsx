import { useDeferredValue, useMemo } from 'react'
import Loading from '../components/Loading.jsx'
import { chapters, useBook } from '../content/book.js'
import { toChapter, toIndex, toSection } from '../lib/route.js'
import { count } from '../lib/repeat.js'
import { excerpt, search } from '../lib/search.js'

function Excerpt({ unit, plan }) {
  const { parts, before, after } = excerpt(unit.text, plan)
  return (
    <p className={unit.code ? 'excerpt code' : 'excerpt'}>
      {before && '… '}
      {parts.map((p, i) => (p.hit ? <mark key={i}>{p.s}</mark> : <span key={i}>{p.s}</span>))}
      {after && ' …'}
    </p>
  )
}

function onArrows(e) {
  if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return
  const links = [...document.querySelectorAll('.result a')]
  const at = links.indexOf(document.activeElement)
  if (at < 0) return
  e.preventDefault()
  if (e.key === 'ArrowUp' && at === 0) document.querySelector('.search input').focus()
  else links[Math.min(links.length - 1, at + (e.key === 'ArrowDown' ? 1 : -1))].focus()
}

export default function Search({ query }) {
  const q = useDeferredValue(query.trim())
  const { value: book, error } = useBook()
  const found = useMemo(() => search(book ? q : ''), [book, q])
  const total = found.sections.length + found.chapters.length

  return (
    <div className="paper results" onKeyDown={onArrows}>
      <h1 tabIndex={-1}>Căutare</h1>
      <p role="status" className="results-status">
        {!q ? 'Scrie o comandă, un termen sau câteva cuvinte. Diacriticele nu contează.'
          : !book ? ''
            : total ? `Găsit în ${count(found.sections.length, 'loc', 'locuri').replace(/^o loc/, 'un loc')}`
              : `Nimic pentru „${q}”.`}
      </p>
      {q && !book && <Loading error={error} />}
      {q && book && !total && (
        <p>Încearcă un cuvânt mai scurt sau vezi <a href={toIndex}>indexul de termeni</a>.</p>
      )}
      <ol>
        {found.chapters.map(c => (
          <li key={`c${c.num}`} className="result">
            <h2><a href={toChapter(c.num)}>Capitolul {c.num}: {c.title}</a></h2>
            <p className="excerpt">{c.summary}</p>
          </li>
        ))}
        {found.sections.map(({ sec, hits }) => (
          <li key={`${sec.chapter}-${sec.slug}`} className="result">
            <h2>
              <a href={toSection(sec, q)}>{sec.ref && <span className="section-num">{sec.ref}</span>} {sec.title}</a>
              <small>{chapters[sec.chapter].title}</small>
            </h2>
            {hits.slice(0, 2).map((h, i) => <Excerpt key={i} unit={h} plan={found.plan} />)}
          </li>
        ))}
      </ol>
    </div>
  )
}
