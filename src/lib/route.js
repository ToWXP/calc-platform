import { useSyncExternalStore } from 'react'

// Adresele paginilor (după #, ca să meargă pe GitHub Pages):
//   #/                          cuprins
//   #/capitol-4                 capitolul 4
//   #/capitol-4/sectiunea-3     secțiunea 4.3;  ?t=nice evidențiază un termen
//   #/index                     indexul de termeni
//   #/cauta?q=chmod             căutare

export const toContents = '#/'
export const toIndex = '#/index'
export const toChapter = n => `#/capitol-${n}`
export const toSection = (sec, t) =>
  `#/capitol-${sec.chapter}/sectiunea-${sec.num}${t ? `?t=${encodeURIComponent(t)}` : ''}`
export const toSearch = q => `#/cauta${q ? `?q=${encodeURIComponent(q)}` : ''}`

export function parseHash(hash) {
  const [path, qs = ''] = hash.replace(/^#\/?/, '').split('?')
  const params = new URLSearchParams(qs)
  if (!path) return { page: 'contents' }
  if (path === 'index') return { page: 'index' }
  if (path === 'cauta') return { page: 'search', q: params.get('q') || '' }
  const m = path.match(/^capitol-(\d+)(?:\/sectiunea-(\d+))?\/?$/)
  if (m) return { page: 'chapter', chapter: Number(m[1]), section: m[2] ? Number(m[2]) : null, t: params.get('t') || '' }
  return { page: 'missing' }
}

const listeners = new Set()
const notify = () => listeners.forEach(f => f())
window.addEventListener('hashchange', notify)

const subscribe = f => {
  listeners.add(f)
  return () => listeners.delete(f)
}
export const useHash = () => useSyncExternalStore(subscribe, () => window.location.hash)

export const go = hash => { window.location.hash = hash }

export function replace(hash, { keepScroll = false } = {}) {
  window.history.replaceState(keepScroll ? { y: window.scrollY } : null, '', hash)
  notify()
}
