import { useEffect, useLayoutEffect, useMemo, useRef } from 'react'
import Header from './components/Header.jsx'
import { chapters } from './content/book.js'
import { clearHighlight, highlight } from './lib/highlight.js'
import { go, parseHash, replace, toChapter, toContents, toSection, useHash } from './lib/route.js'
import Chapter from './views/Chapter.jsx'
import Contents from './views/Contents.jsx'
import Search from './views/Search.jsx'
import TermIndex from './views/TermIndex.jsx'

const SITE = 'Utilizarea Sistemelor de Operare'

function titleOf(route, chapter) {
  if (chapter) {
    const s = chapter.sections[route.section - 1]
    return s ? `${s.ref} ${s.title} | ${chapter.title}` : `${chapter.num}. ${chapter.title} | USO`
  }
  if (route.page === 'search') return route.q ? `Caută: ${route.q} | USO` : 'Caută | USO'
  if (route.page === 'index') return 'Index de termeni | USO'
  return `USO | ${SITE}`
}

// Duce pagina la secțiunea sau termenul din adresă
function scrollToRoute(route) {
  const section = route.section && document.getElementById(`sectiunea-${route.section}`)
  const hit = section && route.t ? highlight(section, route.t) : null
  if (hit && hit.tagName !== 'H2') hit.scrollIntoView({ block: 'center' })
  else if (section) section.scrollIntoView()
  else window.scrollTo(0, 0)
}

export default function App() {
  const hash = useHash()
  const route = useMemo(() => parseHash(hash), [hash])
  const chapter = route.page === 'chapter' ? chapters[route.chapter] : null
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

  useLayoutEffect(() => {
    clearHighlight()
    const y = window.history.state?.y
    const place = () => {
      scrollToRoute(route)
      if (y != null) window.scrollTo(0, y)
    }
    place()
    // Fonturile încărcate mai târziu schimbă înălțimea textului, așa că poziția
    // se așază din nou, dacă cititorul n-a început deja să deruleze
    let waiting = document.fonts.status === 'loading'
    const stop = () => { waiting = false }
    const inputs = ['wheel', 'touchstart', 'pointerdown', 'keydown']
    if (waiting) {
      inputs.forEach(n => window.addEventListener(n, stop, { once: true, passive: true }))
      document.fonts.ready.then(() => { if (waiting) place() })
    }
    if (!first.current && route.page !== 'search') {
      const heading = document.getElementById(`titlu-${route.section}`) || document.querySelector('main h1')
      heading?.focus({ preventScroll: true })
    }
    first.current = false
    return () => {
      stop()
      inputs.forEach(n => window.removeEventListener(n, stop))
    }
  }, [route])

  useEffect(() => {
    const onKey = e => {
      if (e.key !== 'Escape' || e.defaultPrevented || !chapter) return
      if (route.t) replace(toSection(chapter.sections[route.section - 1] || chapter.sections[0]), { keepScroll: true })
      else go(toContents)
    }
    // Un link către adresa curentă nu declanșează hashchange, dar trebuie să deruleze
    const onClick = e => {
      const a = e.target.closest?.('a[href^="#/"]')
      if (a && a.getAttribute('href') === window.location.hash) scrollToRoute(route)
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('click', onClick)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('click', onClick)
    }
  }, [route, chapter])

  let view
  if (chapter) view = <Chapter key={chapter.num} chapter={chapter} />
  else if (route.page === 'contents') view = <Contents />
  else if (route.page === 'index') view = <TermIndex />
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
      <footer className="site-foot">Material didactic pentru studenți. {SITE}.</footer>
    </>
  )
}
