import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import Header from './components/Header.jsx'
import Shortcuts from './components/Shortcuts.jsx'
import { chapters, loadBook, useChapter } from './content/book.js'
import { clearHighlight, highlight } from './lib/highlight.js'
import { onKey } from './lib/keys.js'
import { go, parseHash, replace, toChapter, toContents, toData, toSection, useHash } from './lib/route.js'
import Chapter from './views/Chapter.jsx'
import Commands from './views/Commands.jsx'
import Contents from './views/Contents.jsx'
import Data from './views/Data.jsx'
import Practice from './views/Practice.jsx'
import Search from './views/Search.jsx'
import TermIndex from './views/TermIndex.jsx'

const SITE = 'Utilizarea Sistemelor de Operare'

function titleOf(route, chapter) {
  if (chapter) {
    const extra = { exercitii: 'Exerciții', intrebari: 'Întrebări' }[route.slug]
    if (extra) return `${extra} | ${chapter.num}. ${chapter.title}`
    const s = chapter.sections.find(x => x.slug === route.slug)
    return s ? `${s.ref} ${s.title} | ${chapter.title}` : `${chapter.num}. ${chapter.title} | USO`
  }
  if (route.page === 'search') return route.q ? `Caută: ${route.q} | USO` : 'Caută | USO'
  const names = { index: 'Index de termeni', practice: 'Recapitulare', commands: 'Comenzi', data: 'Notele și datele tale' }
  if (names[route.page]) return `${names[route.page]} | USO`
  return `USO | ${SITE}`
}

// Duce pagina la secțiunea sau termenul din adresă
function scrollToRoute(route) {
  const section = route.slug && document.getElementById(route.slug)
  const hit = section && route.t ? highlight(section, route.t) : null
  if (hit && hit.tagName !== 'H2') hit.scrollIntoView({ block: 'center' })
  else if (section) section.scrollIntoView()
  else window.scrollTo(0, 0)
}

export default function App() {
  const hash = useHash()
  const route = useMemo(() => parseHash(hash), [hash])
  const chapter = route.page === 'chapter' ? chapters[route.chapter] : null
  const { value: book, error } = useChapter(chapter ? chapter.num : null)
  const waiting = Boolean(chapter) && !book && !error
  const [help, setHelp] = useState(false)
  const first = useRef(true)

  useEffect(() => { document.title = titleOf(route, chapter) }, [route, chapter])

  // Poziția din pagină se ține în istoricul browserului, pentru Înapoi și Reîncarcă
  useEffect(() => {
    window.history.scrollRestoration = 'manual'
    let timer
    const save = () => {
      clearTimeout(timer)
      timer = setTimeout(() => window.history.replaceState({ y: window.scrollY }, ''), 150)
    }
    window.addEventListener('scroll', save, { passive: true })
    return () => window.removeEventListener('scroll', save)
  }, [])

  // Restul capitolelor se încarcă în fundal, pentru căutare
  useEffect(() => {
    if (navigator.connection?.saveData) return undefined
    const later = window.requestIdleCallback || (f => setTimeout(f, 1500))
    const cancel = window.cancelIdleCallback || clearTimeout
    const id = later(() => loadBook().catch(() => {}))
    return () => cancel(id)
  }, [])

  useLayoutEffect(() => {
    if (waiting) return undefined
    clearHighlight()
    const y = window.history.state?.y
    const place = () => {
      scrollToRoute(route)
      if (y != null) window.scrollTo(0, y)
    }
    place()
    // Fonturile încărcate mai târziu schimbă înălțimea textului, așa că poziția
    // se așază din nou, dacă cititorul n-a început deja să deruleze
    let pending = document.fonts.status === 'loading'
    const stop = () => { pending = false }
    const inputs = ['wheel', 'touchstart', 'pointerdown', 'keydown']
    if (pending) {
      inputs.forEach(n => window.addEventListener(n, stop, { once: true, passive: true }))
      document.fonts.ready.then(() => { if (pending) place() })
    }
    if (!first.current && route.page !== 'search' && route.page !== 'commands') {
      const heading = document.getElementById(`titlu-${route.slug}`) || document.querySelector('main h1')
      heading?.focus({ preventScroll: true })
    }
    first.current = false
    return () => {
      stop()
      inputs.forEach(n => window.removeEventListener(n, stop))
    }
  }, [route, waiting])

  useEffect(() => onKey({ '?': () => setHelp(true) }), [])

  useEffect(() => {
    const onEscape = e => {
      if (e.key !== 'Escape' || e.defaultPrevented || !chapter || document.querySelector('dialog[open]')) return
      if (e.target.closest?.('textarea')) { e.target.blur(); return }
      if (route.t) replace(toSection({ chapter: chapter.num, slug: route.slug || 'sectiunea-1' }), { keepScroll: true })
      else go(toContents)
    }
    // Un link către adresa curentă nu declanșează hashchange, dar trebuie să deruleze
    const onClick = e => {
      const a = e.target.closest?.('a[href^="#/"]')
      if (a && a.getAttribute('href') === window.location.hash) scrollToRoute(route)
    }
    window.addEventListener('keydown', onEscape)
    window.addEventListener('click', onClick)
    return () => {
      window.removeEventListener('keydown', onEscape)
      window.removeEventListener('click', onClick)
    }
  }, [route, chapter])

  let view
  if (chapter) view = <Chapter key={chapter.num} chapter={chapter} book={book} error={error} />
  else if (route.page === 'contents') view = <Contents />
  else if (route.page === 'index') view = <TermIndex />
  else if (route.page === 'practice') view = <Practice key={route.scope ?? 'toate'} scope={route.scope} />
  else if (route.page === 'commands') view = <Commands query={route.q} scope={route.scope} />
  else if (route.page === 'data') view = <Data />
  else if (route.page === 'search') view = <Search query={route.q} />
  else {
    view = (
      <div className="paper results">
        <h1 tabIndex={-1}>Pagina nu există</h1>
        <p>
          Capitolele merg de la 0 la {chapters.length - 1}. Alege unul din <a href={toContents}>cuprins</a> sau
          începe cu <a href={toChapter(0)}>{chapters[0].title}</a>.
        </p>
      </div>
    )
  }

  return (
    <>
      <a className="skip" href="#continut" onClick={e => { e.preventDefault(); document.querySelector('main h1').focus() }}>
        Sari la conținut
      </a>
      <Header route={route} />
      <main id="continut">{view}</main>
      <footer className="site-foot">
        <p>Material didactic pentru studenți.</p>
        <p>
          <a href={toData}>Notele și datele tale</a>
          <button type="button" className="link" onClick={() => setHelp(true)}>Scurtături de tastatură</button>
        </p>
      </footer>
      {help && <Shortcuts onClose={() => setHelp(false)} />}
    </>
  )
}
