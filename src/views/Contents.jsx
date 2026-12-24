import { chapters } from '../content/book.js'
import { readLast } from '../lib/lastRead.js'
import { toChapter, toSection } from '../lib/route.js'

export default function Contents() {
  const last = readLast()
  const lastSection = last && chapters[last.chapter]?.sections[last.section - 1]

  return (
    <div className="paper contents">
      <header className="title-page">
        <h1 tabIndex={-1}>Utilizarea Sistemelor de Operare</h1>
        <p>Rezumatele cursului, pe capitole.</p>
        {lastSection && (
          <p className="resume">
            Ai rămas la <a href={toSection(lastSection)}>{lastSection.ref} {lastSection.title}</a>
            <span> ({chapters[last.chapter].title})</span>
          </p>
        )}
      </header>

      <ol className="chapters">
        {chapters.map(ch => (
          <li key={ch.num}>
            <span className="chapter-num" aria-hidden="true">{ch.num}</span>
            <div>
              <h2><a href={toChapter(ch.num)}><span className="sr">Capitolul {ch.num}: </span>{ch.title}</a></h2>
              <p>{ch.summary}</p>
            </div>
            <ol className="chapter-sections" aria-label={`Secțiunile capitolului ${ch.num}`}>
              {ch.sections.map(s => (
                <li key={s.num}><a href={toSection(s)}><span>{s.ref}</span> {s.title}</a></li>
              ))}
            </ol>
          </li>
        ))}
      </ol>
    </div>
  )
}
