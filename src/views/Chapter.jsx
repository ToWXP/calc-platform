import { Fragment, useEffect, useRef, useState } from 'react'
import Blocks, { Inline } from '../components/Blocks.jsx'
import { CheckIcon, DownIcon } from '../components/Icons.jsx'
import Loading from '../components/Loading.jsx'
import SectionTools from '../components/SectionTools.jsx'
import { chapters } from '../content/book.js'
import { saveLast } from '../lib/lastRead.js'
import { learnedIn } from '../lib/progress.js'
import { go, replace, toChapter, toPractice, toSection } from '../lib/route.js'
import { locateTerm } from '../lib/search.js'
import { onKey } from '../lib/keys.js'
import { getStore, setLearned, useStore } from '../lib/store.js'

// Opririle din capitol: secțiunile, apoi exercițiile și întrebările
const stopsOf = chapter => [
  ...chapter.sections,
  ...(chapter.exercises ? [{ chapter: chapter.num, slug: 'exercitii', title: 'Exerciții' }] : []),
  ...(chapter.questions.length ? [{ chapter: chapter.num, slug: 'intrebari', title: 'Întrebări' }] : []),
]

// Oprirea aflată acum în partea de sus a ferestrei
function useCurrent(stops, chapterNum, ready) {
  const [current, setCurrent] = useState(stops[0].slug)
  useEffect(() => {
    if (!ready) return undefined
    let frame = 0
    const measure = () => {
      frame = 0
      let now = stops[0]
      for (const s of stops) {
        const el = document.getElementById(s.slug)
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.35) now = s
      }
      setCurrent(now.slug)
      if (now.num) saveLast(chapterNum, now.num)
    }
    const onScroll = () => { frame ||= requestAnimationFrame(measure) }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [chapterNum, ready])
  return current
}

const StopLinks = ({ stops, current, learned, onPick }) => (
  <ol>
    {stops.map(s => (
      <li key={s.slug}>
        <a href={toSection(s)} aria-current={s.slug === current ? 'location' : undefined} onClick={onPick}>
          <span>{s.ref}</span>
          <span>{s.title}</span>
          {learned[s.ref] && <><CheckIcon /><span className="sr"> (învățată)</span></>}
        </a>
      </li>
    ))}
  </ol>
)

const Section = ({ sec }) => (
  <section id={sec.slug} aria-labelledby={`titlu-${sec.slug}`}>
    <h2 id={`titlu-${sec.slug}`} tabIndex={-1}>
      <a className="section-num" href={toSection(sec)} title="Link către această secțiune">{sec.ref}</a> {sec.title}
    </h2>
    <Blocks blocks={sec.blocks} />
    <SectionTools sec={sec} />
  </section>
)

function Exercises({ list }) {
  const box = useRef()
  const [all, setAll] = useState(false)
  const toggle = () => {
    box.current.querySelectorAll('details').forEach(d => { d.open = !all })
    setAll(!all)
  }
  return (
    <section id="exercitii" className="exercises" aria-labelledby="titlu-exercitii" ref={box}>
      <h2 id="titlu-exercitii" tabIndex={-1}>Exerciții</h2>
      <p className="section-intro">
        Încearcă întâi singur, într-un terminal.{' '}
        <button type="button" className="link" onClick={toggle}>{all ? 'Închide rezolvările' : 'Deschide toate rezolvările'}</button>
      </p>
      <ol>
        {list.map((x, i) => (
          <li key={x.title}>
            <h3><span>{i + 1}.</span> <Inline text={x.title} /></h3>
            <Blocks blocks={x.task} />
            <details className="solution">
              <summary>Rezolvare</summary>
              <div><Blocks blocks={x.solution} /></div>
            </details>
          </li>
        ))}
      </ol>
    </section>
  )
}

const Questions = ({ chapter, list }) => (
  <section id="intrebari" className="questions" aria-labelledby="titlu-intrebari">
    <h2 id="titlu-intrebari" tabIndex={-1}>Întrebări</h2>
    <p className="section-intro">
      Răspunde în gând, apoi apasă pe întrebare. Ca să le repeți la intervale, <a href={toPractice(chapter)}>exersează-le la recapitulare</a>.
    </p>
    {list.map(x => (
      <details key={x.id}>
        <summary><span><Inline text={x.q} /></span></summary>
        <div><Blocks blocks={x.answer} /></div>
      </details>
    ))}
  </section>
)

// chapter vine din cuprins și există mereu; book e textul, null până se încarcă
export default function Chapter({ chapter, book, error }) {
  const store = useStore()
  const stops = stopsOf(chapter)
  const current = useCurrent(stops, chapter.num, Boolean(book))
  const [said, setSaid] = useState('')
  const menu = useRef()
  const prev = chapters[chapter.num - 1]
  const following = chapters[chapter.num + 1]
  const at = Math.max(0, stops.findIndex(s => s.slug === current))
  const now = stops[at]
  const done = learnedIn(chapter, store.learned)
  const closeMenu = () => { menu.current.open = false }

  useEffect(() => onKey({
    j: () => jump(1),
    k: () => jump(-1),
    n: () => following && go(toChapter(following.num)),
    p: () => prev && go(toChapter(prev.num)),
    m: () => {
      if (!now.ref) return
      const on = !getStore().learned[now.ref]
      setLearned(now.ref, on)
      setSaid(`${now.ref} ${on ? 'e bifată ca învățată' : 'nu mai e bifată'}`)
    },
  }))

  const jump = step => {
    // Deasupra începutului secțiunii curente, „înapoi” duce întâi la începutul ei
    const top = document.getElementById(now.slug)?.getBoundingClientRect().top ?? 0
    const target = step < 0 && top < -40 ? now : stops[at + step]
    if (!target || !document.getElementById(target.slug)) return
    replace(toSection(target))
    document.getElementById(target.slug).scrollIntoView()
  }

  useEffect(() => {
    if (!said) return undefined
    const timer = setTimeout(() => setSaid(''), 2500)
    return () => clearTimeout(timer)
  }, [said])

  return (
    <div className="reader">
      <nav className="outline" aria-label="Secțiunile capitolului">
        <p>{chapter.num}. {chapter.title}</p>
        <StopLinks stops={stops} current={current} learned={store.learned} />
        {done > 0 && <p className="outline-progress">{done} din {chapter.sections.length} învățate</p>}
      </nav>

      <details className="outline-menu" ref={menu}
        onKeyDown={e => { if (e.key === 'Escape' && menu.current.open) { e.stopPropagation(); closeMenu(); menu.current.firstChild.focus() } }}>
        <summary><span>{now.ref}</span> <b>{now.title}</b> <DownIcon /></summary>
        <nav aria-label="Secțiunile capitolului">
          <StopLinks stops={stops} current={current} learned={store.learned} onPick={closeMenu} />
        </nav>
      </details>

      <article className="paper chapter">
        <header>
          <p className="chapter-label">Capitolul {chapter.num}</p>
          <h1 tabIndex={-1}>{chapter.title}</h1>
          <p className="chapter-summary">{chapter.summary}</p>
        </header>

        {!book && <Loading error={error} />}
        {book && (
          <Fragment>
            {book.sections.map(s => <Section key={s.num} sec={s} />)}
            {book.exercises.length > 0 && <Exercises list={book.exercises} />}
            {book.questions.length > 0 && <Questions chapter={chapter.num} list={book.questions} />}

            <section className="key-terms" aria-labelledby="termeni">
              <h2 id="termeni">Termeni cheie</h2>
              <ul>
                {book.keyTerms.map(t => {
                  const place = locateTerm(book, t)
                  return (
                    <li key={t}>
                      {place
                        ? <a href={toSection(place.sec, place.t)}><span>{t}</span><i /><span className="ref">{place.sec.ref}</span></a>
                        : <span>{t}</span>}
                    </li>
                  )
                })}
              </ul>
            </section>
          </Fragment>
        )}

        <nav className="turn" aria-label="Capitolul anterior și următor">
          {prev ? <a href={toChapter(prev.num)} rel="prev"><small>Capitolul {prev.num}</small>{prev.title}</a> : <span />}
          {following && <a href={toChapter(following.num)} rel="next"><small>Capitolul {following.num}</small>{following.title}</a>}
        </nav>
      </article>
      <p className="said" role="status">{said}</p>
    </div>
  )
}
