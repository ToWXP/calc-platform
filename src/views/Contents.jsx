import { CheckIcon } from '../components/Icons.jsx'
import { allSections, chapters } from '../content/book.js'
import { readLast } from '../lib/lastRead.js'
import { learnedIn, nextToLearn } from '../lib/progress.js'
import { count, plan } from '../lib/repeat.js'
import { toChapter, toPractice, toSection } from '../lib/route.js'
import { useStore } from '../lib/store.js'

// Ce e de făcut acum: unde ai rămas, ce urmează, ce e de repetat
function Resume({ learned, cards }) {
  const last = readLast()
  const lastSection = last && chapters[last.chapter]?.sections[last.section - 1]
  const done = allSections.filter(s => learned[s.ref]).length
  const upNext = done > 0 ? nextToLearn(learned, last) : null
  const due = plan(cards).due.length
  if (!lastSection && !done && !due) return null
  return (
    <ul className="resume">
      {lastSection && (
        <li>
          Ai rămas la <a href={toSection(lastSection)}>{lastSection.ref} {lastSection.title}</a>
          <span> ({chapters[last.chapter].title})</span>
        </li>
      )}
      {done > 0 && (
        <li>
          Ai învățat {done} din {allSections.length} de secțiuni
          {upNext && upNext !== lastSection && <>; urmează <a href={toSection(upNext)}>{upNext.ref} {upNext.title}</a></>}
        </li>
      )}
      {due > 0 && <li>Azi ai de repetat <a href={toPractice()}>{count(due, 'întrebare', 'întrebări')}</a></li>}
    </ul>
  )
}

export default function Contents() {
  const { learned, cards } = useStore()

  return (
    <div className="paper contents">
      <header className="title-page">
        <h1 tabIndex={-1}>Utilizarea Sistemelor de Operare</h1>
        <p>Cursul pe capitole, cu exemple, exerciții și întrebări de recapitulare.</p>
        <Resume learned={learned} cards={cards} />
      </header>

      <ol className="chapters">
        {chapters.map(ch => {
          const done = learnedIn(ch, learned)
          return (
            <li key={ch.num}>
              <span className="chapter-num" aria-hidden="true">{ch.num}</span>
              <div>
                <h2><a href={toChapter(ch.num)}><span className="sr">Capitolul {ch.num}: </span>{ch.title}</a></h2>
                <p>{ch.summary}</p>
                {done > 0 && <p className="progress">{done === ch.sections.length ? 'Învățat' : `${done} din ${ch.sections.length} învățate`}</p>}
              </div>
              <ol className="chapter-sections" aria-label={`Secțiunile capitolului ${ch.num}`}>
                {ch.sections.map(s => (
                  <li key={s.num}>
                    <a href={toSection(s)}>
                      <span>{s.ref}</span>
                      <span>{s.title}{learned[s.ref] && <><CheckIcon /><span className="sr"> (învățată)</span></>}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
