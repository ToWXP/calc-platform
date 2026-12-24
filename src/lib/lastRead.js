// Ultima secțiune citită, ținută doar în browserul cititorului.
const KEY = 'uso-ultima-sectiune'

export function readLast() {
  try {
    const v = JSON.parse(localStorage.getItem(KEY))
    return Number.isInteger(v?.chapter) && Number.isInteger(v?.section) ? v : null
  } catch {
    return null
  }
}

export function saveLast(chapter, section) {
  try {
    localStorage.setItem(KEY, JSON.stringify({ chapter, section }))
  } catch { /* stocarea poate fi dezactivată */ }
}

export function clearLast() {
  try {
    localStorage.removeItem(KEY)
  } catch { /* nu e nimic de șters */ }
}
