import { allSections } from '../content/book.js'

export const learnedIn = (chapter, learned) => chapter.sections.filter(s => learned[s.ref]).length

// Prima secțiune neînvățată de la locul unde ai rămas încolo, apoi de la început
export function nextToLearn(learned, last) {
  const at = last ? allSections.findIndex(s => s.chapter === last.chapter && s.num === last.section) : 0
  const from = Math.max(at, 0)
  return [...allSections.slice(from), ...allSections.slice(0, from)].find(s => !learned[s.ref]) || null
}
