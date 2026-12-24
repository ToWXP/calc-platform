import { useEffect, useRef, useState } from 'react'
import Blocks from '../components/Blocks.jsx'
import { DownIcon } from '../components/Icons.jsx'
import { chapters } from '../content/book.js'
import { saveLast } from '../lib/lastRead.js'
import { toChapter, toSection } from '../lib/route.js'
import { locateTerm } from '../lib/search.js'

// Secțiunea aflată acum în partea de sus a ferestrei
function useCurrentSection(chapter) {
  const [current, setCurrent] = useState(1)
  useEffect(() => {
    let frame = 0
    const measure = () => {
      frame = 0
      let n = 1
      for (const s of chapter.sections) {
        const el = document.getElementById(`sectiunea-${s.num}`)
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.35) n = s.num
      }
      setCurrent(n)
      saveLast(chapter.num, n)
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
  }, [chapter])
  return current
}

const SectionLinks = ({ chapter, current, onPick }) => (
  <ol>
    {chapter.sections.map(s => (
      <li key={s.num}>
        <a href={toSection(s)} aria-current={s.num === current ? 'location' : undefined} onClick={onPick}>
          <span>{s.ref}</span> {s.title}
        </a>
      </li>
    ))}
  </ol>
)

export default function Chapter({ chapter }) {
  const current = useCurrentSection(chapter)
  const menu = useRef()
  const prev = chapters[chapter.num - 1]
  const next = chapters[chapter.num + 1]
  const now = chapter.sections[current - 1]
  const closeMenu = () => { menu.current.open = false }

  return (
    <div className="reader">
      <nav className="outline" aria-label="Secțiunile capitolului">
        <p>{chapter.num}. {chapter.title}</p>
        <SectionLinks chapter={chapter} current={current} />
      </nav>

      <details className="outline-menu" ref={menu}
        onKeyDown={e => { if (e.key === 'Escape' && menu.current.open) { e.stopPropagation(); closeMenu(); menu.current.firstChild.focus() } }}>
        <summary><span>{now.ref}</span> <b>{now.title}</b> <DownIcon /></summary>
        <nav aria-label="Secțiunile capitolului">
          <SectionLinks chapter={chapter} current={current} onPick={closeMenu} />
        </nav>
      </details>

      <article className="paper chapter">
        <header>
          <p className="chapter-label">Capitolul {chapter.num}</p>
          <h1 tabIndex={-1}>{chapter.title}</h1>
          <p className="chapter-summary">{chapter.summary}</p>
        </header>

        {chapter.sections.map(s => (
          <section key={s.num} id={`sectiunea-${s.num}`} aria-labelledby={`titlu-${s.num}`}>
            <h2 id={`titlu-${s.num}`} tabIndex={-1}>
              <a className="section-num" href={toSection(s)} title="Link către această secțiune">{s.ref}</a> {s.title}
            </h2>
            <Blocks blocks={s.blocks} />
          </section>
        ))}

        <section className="key-terms" aria-labelledby="termeni">
          <h2 id="termeni">Termeni cheie</h2>
          <ul>
            {chapter.keyTerms.map(t => {
              const place = locateTerm(chapter, t)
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

        <nav className="turn" aria-label="Capitolul anterior și următor">
          {prev ? <a href={toChapter(prev.num)} rel="prev"><small>Capitolul {prev.num}</small>{prev.title}</a> : <span />}
          {next && <a href={toChapter(next.num)} rel="next"><small>Capitolul {next.num}</small>{next.title}</a>}
        </nav>
      </article>
    </div>
  )
}
