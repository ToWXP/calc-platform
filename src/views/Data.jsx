import { useRef, useState } from 'react'
import { chapters, sectionByRef } from '../content/book.js'
import { clearLast } from '../lib/lastRead.js'
import { count } from '../lib/repeat.js'
import { toSection } from '../lib/route.js'
import {
  dropDamaged, exportText, isSaved, parseImport, readDamaged, replaceAll, reset, setKeys, setNote, useStore,
} from '../lib/store.js'

function download(text, name) {
  const url = URL.createObjectURL(new Blob([text], { type: 'application/json' }))
  const a = Object.assign(document.createElement('a'), { href: url, download: name })
  document.body.append(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
const stamp = () => {
  const d = new Date()
  return [d.getFullYear(), d.getMonth() + 1, d.getDate()].map(n => String(n).padStart(2, '0')).join('-')
}

const describe = data => {
  const [learned, notes, cards] = [data.learned, data.notes, data.cards].map(x => Object.keys(x).length)
  return [
    learned && count(learned, 'secțiune învățată', 'secțiuni învățate'),
    notes && count(notes, 'notă', 'note'),
    cards && count(cards, 'întrebare exersată', 'întrebări exersate'),
  ].filter(Boolean).join(', ')
}

const inOrder = ([a], [b]) => a.localeCompare(b, 'en', { numeric: true })

export default function Data() {
  const store = useStore()
  const notes = Object.entries(store.notes).sort(inOrder)
  const [incoming, setIncoming] = useState(null)
  const [asking, setAsking] = useState(false)
  const [message, setMessage] = useState('')
  const [removed, setRemoved] = useState(null)
  const file = useRef()
  const damaged = readDamaged()

  const read = async e => {
    const [chosen] = e.target.files
    e.target.value = ''
    if (!chosen) return
    const data = parseImport(await chosen.text())
    setMessage(data ? '' : `„${chosen.name}” nu e un fișier exportat de aici.`)
    setIncoming(data)
  }

  return (
    <div className="paper data">
      <h1 tabIndex={-1}>Notele și datele tale</h1>
      <p className="intro">Se păstrează numai în browserul acesta. {describe(store) && `Ai acum ${describe(store)}.`}</p>
      {!isSaved() && <p role="alert" className="warning">Browserul nu permite salvarea, deci tot ce faci se pierde la închiderea paginii.</p>}

      <section>
        <h2>Note</h2>
        {notes.length === 0 && !removed && <p>Nu ai scris nicio notă. Sub fiecare secțiune e un loc pentru una.</p>}
        <ul className="notes">
          {notes.map(([ref, text]) => {
            const sec = sectionByRef.get(ref)
            return (
              <li key={ref}>
                <h3>{sec ? <a href={toSection(sec)}>{ref} {sec.title}</a> : <>Secțiunea {ref}, care nu mai există</>}</h3>
                {sec && <small>{chapters[sec.chapter].title}</small>}
                <p>{text}</p>
                <button type="button" className="link" onClick={() => { setNote(ref, ''); setRemoved([ref, text]) }}>
                  Șterge<span className="sr"> nota de la {ref}</span>
                </button>
              </li>
            )
          })}
        </ul>
        {removed && (
          <p role="status">
            Nota de la {removed[0]} a fost ștearsă.{' '}
            <button type="button" className="link" onClick={() => { setNote(...removed); setRemoved(null) }}>Pune-o la loc</button>
          </p>
        )}
      </section>

      <section>
        <h2>Mutarea pe alt calculator</h2>
        <p>Exportă un fișier aici și importă-l în celălalt browser. E bun și ca o copie de rezervă.</p>
        <p className="actions">
          <button type="button" className="button" onClick={() => download(exportText(), `uso-${stamp()}.json`)}>Exportă</button>
          <button type="button" className="button" onClick={() => file.current.click()}>Importă…</button>
          <input ref={file} type="file" accept=".json,application/json" hidden aria-label="Fișier de importat" onChange={read} />
        </p>
        {incoming && (
          <div className="confirm" role="alert">
            <p>{describe(incoming) ? `Fișierul conține ${describe(incoming)}.` : 'Fișierul e gol.'} Înlocuiește datele de acum?</p>
            <p className="actions">
              <button type="button" className="button" onClick={() => { replaceAll(incoming); setIncoming(null); setMessage('Datele au fost importate.') }}>Înlocuiește</button>
              <button type="button" className="link" onClick={() => setIncoming(null)}>Renunță</button>
            </p>
          </div>
        )}
        <p role="status">{message}</p>
      </section>

      {damaged && (
        <section>
          <h2>Date care nu s-au putut citi</h2>
          <p>Ce era salvat era deteriorat. Textul original a fost pus deoparte, ca să-l poți recupera.</p>
          <p className="actions">
            <button type="button" className="button" onClick={() => download(damaged, `uso-deteriorat-${stamp()}.txt`)}>Descarcă-l</button>
            <button type="button" className="link" onClick={dropDamaged}>Șterge-l</button>
          </p>
        </section>
      )}

      <section>
        <h2>Tastatură</h2>
        <label className="learned">
          <input type="checkbox" checked={store.keys} onChange={e => setKeys(e.target.checked)} />
          Folosește scurtăturile cu o singură tastă
        </label>
      </section>

      <section>
        <h2>Ștergere</h2>
        {!asking && <button type="button" className="button" onClick={() => setAsking(true)}>Șterge tot…</button>}
        {asking && (
          <div className="confirm" role="alert">
            <p>Se șterg {describe(store) || 'toate datele'} și locul unde ai rămas. Nu se poate anula, deci exportă întâi dacă vrei să le păstrezi.</p>
            <p className="actions">
              <button type="button" className="button" onClick={() => { reset(); clearLast(); setAsking(false); setRemoved(null) }}>Șterge tot</button>
              <button type="button" className="link" onClick={() => setAsking(false)}>Renunță</button>
            </p>
          </div>
        )}
      </section>
    </div>
  )
}
