import { getStore } from './store.js'

export const isTyping = el => Boolean(el?.closest?.('input:not([type=checkbox]), textarea, select, [contenteditable]'))

// Scurtături cu o singură tastă: { j: funcție }. Nu se activează cât timp se
// scrie, cu un dialog deschis sau dacă cititorul le-a oprit.
export function onKey(actions) {
  const listen = e => {
    if (e.ctrlKey || e.metaKey || e.altKey || e.defaultPrevented) return
    if (!getStore().keys || isTyping(e.target) || document.querySelector('dialog[open]')) return
    const action = Object.hasOwn(actions, e.key) && actions[e.key]
    if (!action) return
    e.preventDefault()
    action()
  }
  window.addEventListener('keydown', listen)
  return () => window.removeEventListener('keydown', listen)
}
