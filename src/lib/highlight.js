import { plans, hasAll, rangesIn } from './match.js'

const BLOCK = 'p, li, h2, h3, summary, dt, dd, td, th, pre, div'

// Găsește textul căutat în secțiune, îl evidențiază și întoarce elementul la
// care trebuie derulat. Folosește CSS Custom Highlight, deci nu schimbă DOM-ul.
export function highlight(root, query) {
  clearHighlight()
  if (!root || !query) return null

  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
  const nodes = []
  let text = ''
  let block = null
  while (walker.nextNode()) {
    const node = walker.currentNode
    if (node.parentElement.closest('button, .section-tools, textarea')) continue
    const own = node.parentElement.closest(BLOCK)
    if (block && own !== block) text += '\n'
    block = own
    nodes.push({ node, start: text.length })
    text += node.data
  }

  const plan = plans(query).find(p => hasAll(text, p))
  if (!plan) return null
  const at = pos => {
    let i = nodes.length - 1
    while (i > 0 && nodes[i].start > pos) i--
    return [nodes[i].node, Math.min(pos - nodes[i].start, nodes[i].node.length)]
  }
  const ranges = rangesIn(text, plan).map(([a, b]) => {
    const r = document.createRange()
    r.setStart(...at(a))
    const [end, offset] = at(b - 1)
    r.setEnd(end, offset + 1)
    return r
  })

  // Locul unde termenul e explicat, dacă există, altfel prima apariție
  const within = where => ranges.find(r => r.startContainer.parentElement.closest(where))
  const target = within('.term, td:first-child') || within('h2, h3') || ranges[0]
  const el = target.startContainer.parentElement.closest(BLOCK) || root
  // Textul poate fi într-o rezolvare sau într-un răspuns închis
  const closed = el.closest('details:not([open])')
  if (closed && !el.closest('summary')) closed.open = true
  if (window.CSS?.highlights) CSS.highlights.set('gasit', new Highlight(...ranges))
  else el.dataset.gasit = ''
  return el
}

export function clearHighlight() {
  window.CSS?.highlights?.delete('gasit')
  document.querySelectorAll('[data-gasit]').forEach(el => delete el.dataset.gasit)
}
