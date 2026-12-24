import { chapters } from '../content/book.js'
import { today, update } from './store.js'

// Repetare la intervale: o întrebare știută urcă o treaptă și revine mai târziu,
// una greșită coboară la prima treaptă și revine a doua zi.
const DAYS = [0, 1, 3, 7, 16, 35, 90]
const TOP = DAYS.length - 1
const NEW_PER_SESSION = 10

export const GRADES = ['Nu știam', 'Cu greu', 'Știam']

// Unde ajunge cardul după răspuns. O întrebare exersată înainte de termen
// își păstrează programarea, dacă n-a fost greșită.
export function next(card, grade, now = today()) {
  if (grade === 0) return { b: 1, d: now + DAYS[1] }
  if (card && card.d > now) return card
  const b = grade === 1 ? card?.b || 1 : Math.min(TOP, (card?.b || 1) + 1)
  return { b, d: now + DAYS[b] }
}

export const grade = (id, value) => update(s => ({ cards: { ...s.cards, [id]: next(s.cards[id], value) } }))

const idsOf = chapter => (chapter == null ? chapters : [chapters[chapter]]).flatMap(c => c.questions)

// { due, fresh, all }: de repetat azi, neîncepute, toate
export function plan(cards, chapter = null, now = today()) {
  const all = idsOf(chapter)
  return {
    due: all.filter(id => cards[id]?.d <= now),
    fresh: all.filter(id => !cards[id]),
    all,
  }
}

const shuffle = list => {
  const out = [...list]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]]
  }
  return out
}

export function session(cards, chapter, everything) {
  const { due, fresh, all } = plan(cards, chapter)
  return shuffle(everything ? all : [...due, ...fresh.slice(0, NEW_PER_SESSION)])
}
export const sessionSize = ({ due, fresh }) => due.length + Math.min(fresh.length, NEW_PER_SESSION)

export function when(day, now = today()) {
  const n = day - now
  return n <= 0 ? 'azi' : n === 1 ? 'mâine' : `peste ${count(n, 'zi', 'zile')}`
}

// 1 secțiune, 4 secțiuni, 20 de secțiuni
export const count = (n, one, many) =>
  n === 1 ? `o ${one}` : `${n} ${n % 100 >= 20 || (n > 0 && n % 100 === 0) ? 'de ' : ''}${many}`
