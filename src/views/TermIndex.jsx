import Loading from '../components/Loading.jsx'
import { chapters, useBook } from '../content/book.js'
import { toSection } from '../lib/route.js'
import { buildIndex } from '../lib/search.js'

let groups

export default function TermIndex() {
  const { value: book, error } = useBook()
  if (book) groups ||= buildIndex()
  return (
    <div className="paper index">
      <h1 tabIndex={-1}>Index de termeni</h1>
      <p>Termenii cheie din toate capitolele. Numerele trimit la secțiunea în care e explicat termenul.</p>
      {!book && <Loading error={error} />}
      <div className="index-groups">
        {groups?.map(([letter, terms]) => (
          <section key={letter}>
            <h2>{letter}</h2>
            <ul>
              {terms.map(({ term, refs }) => (
                <li key={term}>
                  {term}
                  {refs.map(({ sec, t }) => (
                    <a key={sec.ref} href={toSection(sec, t)} title={`${chapters[sec.chapter].title}: ${sec.title}`}
                      aria-label={`${term}, secțiunea ${sec.ref}`}>{sec.ref}</a>
                  ))}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  )
}
