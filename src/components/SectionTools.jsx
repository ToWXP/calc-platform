import { useEffect, useRef, useState } from 'react'
import { isSaved, setLearned, setNote, useStore } from '../lib/store.js'

// Sub fiecare secțiune: bifa „am învățat” și nota proprie
export default function SectionTools({ sec }) {
  const store = useStore()
  const stored = store.notes[sec.ref] || ''
  const [text, setText] = useState(stored)
  const [open, setOpen] = useState(Boolean(stored))
  const field = useRef()

  // Nota schimbată din altă filă sau printr-un import
  useEffect(() => {
    if (document.activeElement === field.current) return
    setText(stored)
    if (stored) setOpen(true)
  }, [stored])

  // Câmpul crește odată cu textul
  useEffect(() => {
    const el = field.current
    if (!el) return
    el.style.height = 'auto'
    el.style.height = `${el.scrollHeight + 2}px`
  }, [text, open])

  const change = e => {
    setText(e.target.value)
    setNote(sec.ref, e.target.value)
  }
  const start = () => {
    setOpen(true)
    requestAnimationFrame(() => field.current?.focus())
  }

  return (
    <div className="section-tools">
      <label className="learned">
        <input type="checkbox" checked={Boolean(store.learned[sec.ref])} onChange={e => setLearned(sec.ref, e.target.checked)} />
        Am învățat secțiunea<span className="sr"> {sec.ref}</span>
      </label>
      {!open && <button type="button" className="link" onClick={start}>Scrie o notă<span className="sr"> la secțiunea {sec.ref}</span></button>}
      {open && (
        <label className={text.trim() ? 'own-note' : 'own-note blank'}>
          Nota mea
          <textarea ref={field} value={text} rows={2} maxLength={20000} onChange={change}
            onBlur={() => { if (!text.trim()) setOpen(false) }} />
        </label>
      )}
      {!isSaved() && <p role="alert">Browserul nu permite salvarea. Ce bifezi sau scrii aici se pierde la închiderea paginii.</p>}
    </div>
  )
}
