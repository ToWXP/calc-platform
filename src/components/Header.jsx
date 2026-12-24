import { useEffect, useRef, useState } from 'react'
import { go, replace, toContents, toIndex, toSearch } from '../lib/route.js'
import { SearchIcon } from './Icons.jsx'

export default function Header({ route }) {
  const input = useRef()
  const onSearch = route.page === 'search'
  const [query, setQuery] = useState(onSearch ? route.q : '')

  // Înapoi/Înainte și linkurile schimbă interogarea din adresă
  useEffect(() => setQuery(onSearch ? route.q : ''), [onSearch, route.q])

  useEffect(() => {
    const onKey = e => {
      const typing = e.target.closest?.('input, textarea, select, [contenteditable]')
      if (e.key === '/' && !typing && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault()
        input.current.focus()
        input.current.select()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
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
          <a href={toContents} aria-current={route.page === 'contents' ? 'page' : undefined}>Cuprins</a>
          <a href={toIndex} aria-current={route.page === 'index' ? 'page' : undefined}>Index</a>
        </nav>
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
