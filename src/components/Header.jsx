import { useEffect, useRef, useState } from 'react'
import { go, replace, toCommands, toContents, toIndex, toPractice, toSearch } from '../lib/route.js'
import { onKey } from '../lib/keys.js'
import { DownIcon, SearchIcon } from './Icons.jsx'

const PAGES = [
  ['contents', toContents, 'Cuprins'],
  ['practice', toPractice(), 'Recapitulare'],
  ['commands', toCommands(), 'Comenzi'],
  ['index', toIndex, 'Index'],
]

const Links = ({ page, onPick }) => PAGES.map(([name, href, text]) => (
  <a key={name} href={href} aria-current={page === name ? 'page' : undefined} onClick={onPick}>{text}</a>
))

export default function Header({ route }) {
  const input = useRef()
  const menu = useRef()
  const onSearch = route.page === 'search'
  const [query, setQuery] = useState(onSearch ? route.q : '')

  // Înapoi/Înainte și linkurile schimbă interogarea din adresă
  useEffect(() => setQuery(onSearch ? route.q : ''), [onSearch, route.q])

  useEffect(() => onKey({ '/': () => { input.current.focus(); input.current.select() } }), [])
  useEffect(() => {
    const outside = e => { if (!menu.current.contains(e.target)) menu.current.open = false }
    window.addEventListener('pointerdown', outside)
    return () => window.removeEventListener('pointerdown', outside)
  }, [])

  const change = value => {
    setQuery(value)
    if (onSearch) replace(toSearch(value))
    else if (value.trim()) go(toSearch(value))
  }

  const onKeyDown = e => {
    const results = document.querySelectorAll('.result a')
    if (e.key === 'ArrowDown' && results.length) {
      e.preventDefault()
      results[0].focus()
    } else if (e.key === 'Escape') {
      e.stopPropagation()
      if (query) change('')
      else input.current.blur()
    }
  }

  const submit = e => {
    e.preventDefault()
    if (onSearch) document.querySelector('.result a')?.click()
  }

  return (
    <header className="site-head">
      <div className="head-in">
        <a className="brand" href={toContents}>
          <b>USO</b>{route.page !== 'contents' && <span>Utilizarea Sistemelor de Operare</span>}
        </a>
        <nav aria-label="Pagini">
          <Links page={route.page} />
        </nav>
        <details className="menu" ref={menu}
          onKeyDown={e => { if (e.key === 'Escape' && menu.current.open) { e.stopPropagation(); menu.current.open = false; menu.current.firstChild.focus() } }}>
          <summary>Meniu <DownIcon /></summary>
          <nav aria-label="Pagini"><Links page={route.page} onPick={() => { menu.current.open = false }} /></nav>
        </details>
        <form className="search" role="search" onSubmit={submit}>
          <SearchIcon />
          <input ref={input} type="search" value={query} placeholder="Caută în capitole"
            aria-label="Caută în toate capitolele" aria-keyshortcuts="/" autoComplete="off" autoCorrect="off"
            autoCapitalize="off" spellCheck="false" enterKeyHint="search"
            onChange={e => change(e.target.value)} onKeyDown={onKeyDown} />
          <kbd aria-hidden="true">/</kbd>
        </form>
      </div>
    </header>
  )
}
