import { useEffect, useRef, useState } from 'react'
import { CheckIcon, CopyIcon } from './Icons.jsx'

export default function CopyButton({ text, label, showText = false }) {
  const [state, setState] = useState('')
  const timer = useRef()
  useEffect(() => () => clearTimeout(timer.current), [])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setState('Copiat')
    } catch {
      setState('Nu s-a putut copia')
    }
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setState(''), 1800)
  }

  return (
    <button type="button" className="copy" onClick={copy} title="Copiază" aria-label={label} data-done={state || undefined}>
      {state === 'Copiat' ? <CheckIcon /> : <CopyIcon />}
      <span className={showText || state ? 'copy-text' : 'sr'} role="status">{state || (showText ? 'Copiază' : '')}</span>
    </button>
  )
}
