import { useSyncExternalStore } from 'react'

// Adresele paginilor (după #, ca să meargă pe GitHub Pages):
//   #/                          cuprins
//   #/capitol-4                 capitolul 4
//   #/capitol-4/sectiunea-3     secțiunea 4.3;  ?t=nice evidențiază un termen
//   #/capitol-4/exercitii       exercițiile capitolului; la fel, /intrebari
//   #/recapitulare?capitol=4    întrebări de recapitulare
//   #/comenzi?q=tar&capitol=2   comenzile din capitole
//   #/index                     indexul de termeni
//   #/cauta?q=chmod             căutare
//   #/date                      note, export, import, ștergere

const query = params => {
  const qs = Object.entries(params).filter(([, v]) => v !== '' && v != null).map(([k, v]) => `${k}=${encodeURIComponent(v)}`)
  return qs.length ? `?${qs.join('&')}` : ''
}

export const toContents = '#/'
export const toIndex = '#/index'
export const toData = '#/date'
export const toChapter = n => `#/capitol-${n}`
export const toSection = (sec, t) => `#/capitol-${sec.chapter}/${sec.slug}${query({ t })}`
export const toSearch = q => `#/cauta${query({ q })}`
export const toPractice = capitol => `#/recapitulare${query({ capitol })}`
export const toCommands = (q, capitol) => `#/comenzi${query({ q, capitol })}`

const chapterIn = params => (/^\d{1,2}$/.test(params.get('capitol') || '') ? Number(params.get('capitol')) : null)

export function parseHash(hash) {
  const [path, qs = ''] = hash.replace(/^#\/?/, '').split('?')
  const params = new URLSearchParams(qs)
  if (!path) return { page: 'contents' }
  if (path === 'index') return { page: 'index' }
  if (path === 'date') return { page: 'data' }
  if (path === 'cauta') return { page: 'search', q: params.get('q') || '' }
  if (path === 'recapitulare') return { page: 'practice', scope: chapterIn(params) }
  if (path === 'comenzi') return { page: 'commands', q: params.get('q') || '', scope: chapterIn(params) }
  const m = path.match(/^capitol-(\d+)(?:\/(sectiunea-\d+|exercitii|intrebari))?\/?$/)
  if (m) return { page: 'chapter', chapter: Number(m[1]), slug: m[2] || null, t: params.get('t') || '' }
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
