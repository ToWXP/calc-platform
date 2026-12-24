import { useSyncExternalStore } from 'react'

// Tot ce ține de cititor: secțiuni învățate, note, repetarea întrebărilor.
// Stă doar în browser, într-o singură intrare din localStorage:
//   learned  { "4.3": ziua }            secțiuni bifate
//   notes    { "4.3": "text" }
//   cards    { "4-1x2y3z": { b, d } }   treapta și ziua în care revine întrebarea
//   keys     false                      scurtăturile cu o singură tastă sunt oprite
const KEY = 'uso-date'
const DAMAGED = 'uso-date-deteriorate'
const VERSION = 1
const NOTE_MAX = 20000

const REF = /^\d{1,2}\.\d{1,2}$/
const CARD = /^\d{1,2}-[a-z\d]{1,8}$/

const isObject = v => v !== null && typeof v === 'object' && !Array.isArray(v)
const isDay = v => Number.isInteger(v) && v > 0 && v < 100000

export const empty = () => ({ learned: {}, notes: {}, cards: {}, keys: true })

// Zilele se numără după ora locală, nu UTC
export const today = () => {
  const now = new Date()
  return Math.floor((now.getTime() - now.getTimezoneOffset() * 60000) / 864e5)
}

const pick = (value, key, ok, read = v => v) =>
  isObject(value) ? Object.fromEntries(Object.entries(value).filter(([k, v]) => key.test(k) && ok(v)).map(([k, v]) => [k, read(v)])) : {}

// Păstrează numai ce are forma așteptată
export function clean(raw) {
  if (!isObject(raw)) return empty()
  return {
    learned: pick(raw.learned, REF, isDay),
    notes: pick(raw.notes, REF, v => typeof v === 'string' && v.trim() !== '', v => v.slice(0, NOTE_MAX)),
    cards: pick(raw.cards, CARD, v => isObject(v) && Number.isInteger(v.b) && v.b >= 1 && v.b <= 6 && isDay(v.d), ({ b, d }) => ({ b, d })),
    keys: raw.keys !== false,
  }
}

let saved = true
let damaged = false

function read() {
  let text
  try {
    text = localStorage.getItem(KEY)
  } catch {
    saved = false
    return null
  }
  if (text === null) return empty()
  try {
    const value = JSON.parse(text)
    if (!isObject(value)) throw new Error('formă necunoscută')
    return clean(value)
  } catch {
    // Datele de necitit se pun deoparte, ca să nu fie suprascrise
    damaged = true
    try { localStorage.setItem(DAMAGED, text) } catch { /* nu mai e loc */ }
    try { localStorage.removeItem(KEY) } catch { /* rămâne cum e */ }
    return empty()
  }
}

let state = read() || empty()
const listeners = new Set()
const notify = () => listeners.forEach(f => f())
const subscribe = f => {
  listeners.add(f)
  return () => listeners.delete(f)
}

function write(next) {
  state = next
  try {
    localStorage.setItem(KEY, JSON.stringify({ v: VERSION, ...next }))
    saved = true
  } catch {
    saved = false
  }
  notify()
}

// Se pornește de la ce e salvat acum, ca două file deschise să nu se încurce
export function update(change) {
  const base = (saved && read()) || state
  write({ ...base, ...change(base) })
}

window.addEventListener('storage', e => {
  if (e.key !== KEY && e.key !== null) return
  state = read() || state
  notify()
})

export const useStore = () => useSyncExternalStore(subscribe, () => state)
export const getStore = () => state
export const isSaved = () => saved
export const wasDamaged = () => damaged
export const readDamaged = () => {
  try { return localStorage.getItem(DAMAGED) } catch { return null }
}
export const dropDamaged = () => {
  damaged = false
  try { localStorage.removeItem(DAMAGED) } catch { /* nu e nimic de șters */ }
  notify()
}

const without = (object, key) => Object.fromEntries(Object.entries(object).filter(([k]) => k !== key))

export const setLearned = (ref, on) =>
  update(s => ({ learned: on ? { ...s.learned, [ref]: today() } : without(s.learned, ref) }))

export const setNote = (ref, text) =>
  update(s => ({ notes: text.trim() ? { ...s.notes, [ref]: text.slice(0, NOTE_MAX) } : without(s.notes, ref) }))

export const setKeys = on => update(() => ({ keys: on }))

export const exportText = () => JSON.stringify({ app: 'uso', v: VERSION, ...state }, null, 2)

// Întoarce datele dintr-un fișier exportat sau null dacă nu e unul
export function parseImport(text) {
  try {
    const value = JSON.parse(text)
    if (!isObject(value) || value.app !== 'uso') return null
    return clean(value)
  } catch {
    return null
  }
}
export const replaceAll = data => write(data)
export const reset = () => write(empty())
