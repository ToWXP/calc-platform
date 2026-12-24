import { useEffect, useMemo, useRef, useState } from 'react'
import Blocks, { Inline } from '../components/Blocks.jsx'
import Loading from '../components/Loading.jsx'
import { chapters, useBook } from '../content/book.js'
import { onKey } from '../lib/keys.js'
import { count, grade, GRADES, next, plan, session, sessionSize, when } from '../lib/repeat.js'
import { go, toContents, toPractice } from '../lib/route.js'
import { getStore, isSaved, today, useStore } from '../lib/store.js'

const asked = n => count(n, 'întrebare', 'întrebări')

function Start({ scope, onStart }) {
  const { cards } = useStore()
  const p = plan(cards, scope)
  const size = sessionSize(p)
  const fresh = size - p.due.length
  const upcoming = p.all.map(id => cards[id]?.d).filter(d => d > today()).sort((a, b) => a - b)[0]

  return (
    <>
      <p className="intro">Întrebările pe care le știi revin tot mai rar, până la trei luni, iar cele greșite revin a doua zi.</p>
      <p className="field">
        <label htmlFor="din">Din</label>
        <select id="din" value={scope ?? ''} onChange={e => go(toPractice(e.target.value))}>
          <option value="">toate capitolele</option>
          {chapters.filter(c => c.questions.length).map(c => <option key={c.num} value={c.num}>{c.num}. {c.title}</option>)}
        </select>
      </p>
      <dl className="counts">
        <div><dt>De repetat azi</dt><dd>{p.due.length}</dd></div>
        <div><dt>Neîncepute</dt><dd>{p.fresh.length}</dd></div>
      </dl>
      {size > 0 ? (
        <p className="actions">
          <button type="button" className="button" onClick={() => onStart(false)}>Începe: {asked(size)}</button>
          {fresh > 0 && p.due.length > 0 && <span>{p.due.length} de repetat și {fresh} noi</span>}
        </p>
      ) : (
        <p>Pentru azi ai terminat{upcoming ? `; următoarele întrebări revin ${when(upcoming)}` : ''}.</p>
      )}
      {size < p.all.length && (
        <p>
          <button type="button" className="link" onClick={() => onStart(true)}>
            {scope == null ? `Parcurge toate cele ${p.all.length} de întrebări` : 'Parcurge toate întrebările capitolului'}
          </button>, indiferent de programare.
        </p>
      )}
      {!isSaved() && <p role="alert">Browserul nu permite salvarea, deci programarea se pierde la închiderea paginii.</p>}
    </>
  )
}

function Ask({ question, place, total, onGrade, onStop }) {
  const [shown, setShown] = useState(false)
  const [card] = useState(() => getStore().cards[question.id])
  const heading = useRef()
  const answer = useRef()
  const chapter = chapters[question.chapter]

  useEffect(() => { heading.current.focus() }, [])
  useEffect(() => { if (shown) answer.current.focus({ preventScroll: true }) }, [shown])

  useEffect(() => onKey(shown
    ? { 1: () => onGrade(0), 2: () => onGrade(1), 3: () => onGrade(2) }
    : {}))
  // Spațiu și Enter arată răspunsul oriunde ar fi focusul, mai puțin pe un buton sau link
  useEffect(() => {
    const listen = e => {
      if (shown || (e.key !== ' ' && e.key !== 'Enter') || e.target.closest?.('a, button, input, select, dialog')) return
      e.preventDefault()
      setShown(true)
    }
    window.addEventListener('keydown', listen)
    return () => window.removeEventListener('keydown', listen)
  }, [shown])

  return (
    <div className="ask">
      <p className="ask-place">
        <span>{place} din {total}</span>
        <span>{chapter.num}. {chapter.title}</span>
        <button type="button" className="link" onClick={onStop}>Oprește</button>
      </p>
      <h2 ref={heading} tabIndex={-1}><Inline text={question.q} /></h2>
      {!shown && <button type="button" className="button" onClick={() => setShown(true)}>Arată răspunsul</button>}
      {shown && (
        <>
          <div className="answer" ref={answer} tabIndex={-1}><Blocks blocks={question.answer} /></div>
          <div className="grades" role="group" aria-label="Cât de bine ai știut?">
            {GRADES.map((label, g) => (
              <button key={label} type="button" className="button" onClick={() => onGrade(g)}>
                {label}<small>{when(next(card, g).d)}</small>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  )
}

function Done({ log, scope, onAgain }) {
  const { cards } = useStore()
  const left = sessionSize(plan(cards, scope))
  const heading = useRef()
  useEffect(() => { heading.current.focus() }, [])
  const known = log.filter(x => x.grade === 2).length
  const missed = log.filter(x => x.grade === 0)
  return (
    <>
      <h2 ref={heading} tabIndex={-1}>{log.length ? 'Gata' : 'Oprit'}</h2>
      {log.length > 0 && <p>Ai răspuns la {asked(log.length)}, dintre care ai știut {known}.</p>}
      {missed.length > 0 && (
        <>
          <p>De recitit:</p>
          <ul className="bullets">
            {missed.map(({ question }) => (
              <li key={question.id}><a href={`#/capitol-${question.chapter}/intrebari?t=${encodeURIComponent(question.q.replace(/`/g, ''))}`}><Inline text={question.q} /></a></li>
            ))}
          </ul>
        </>
      )}
      <p className="actions">
        {left > 0 && <button type="button" className="button" onClick={onAgain}>Continuă: {asked(left)}</button>}
        <a href={toContents}>Înapoi la cuprins</a>
      </p>
    </>
  )
}

export default function Practice({ scope }) {
  const { value: book, error } = useBook()
  const byId = useMemo(() => new Map((book || []).flatMap(c => c.questions).map(q => [q.id, q])), [book])
  const [queue, setQueue] = useState(null)
  const [at, setAt] = useState(0)
  const [log, setLog] = useState([])
  const valid = scope == null || chapters[scope] ? scope : null

  const start = everything => {
    setQueue(session(getStore().cards, valid, everything))
    setAt(0)
    setLog([])
  }
  const answer = value => {
    const question = byId.get(queue[at])
    grade(question.id, value)
    // Se notează prima încercare; o întrebare greșită revine la sfârșit, o dată
    if (!log.some(x => x.question === question)) {
      setLog([...log, { question, grade: value }])
      if (value === 0 && queue.length > 1) setQueue([...queue, question.id])
    }
    setAt(at + 1)
  }

  let view
  if (!book) view = <Loading error={error} />
  else if (!queue) view = <Start scope={valid} onStart={start} />
  else if (at < queue.length) {
    view = (
      <Ask key={at} question={byId.get(queue[at])} place={at + 1} total={queue.length}
        onGrade={answer} onStop={() => setQueue(queue.slice(0, at))} />
    )
  } else view = <Done log={log} scope={valid} onAgain={() => start(false)} />

  return (
    <div className="paper practice">
      <h1 tabIndex={-1}>Recapitulare</h1>
      {view}
    </div>
  )
}
