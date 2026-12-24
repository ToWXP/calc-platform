import { useEffect, useState } from 'react'

// Cât timp vine textul unui capitol. Mesajul apare doar dacă durează.
export default function Loading({ error }) {
  const [slow, setSlow] = useState(false)
  useEffect(() => {
    const timer = setTimeout(() => setSlow(true), 400)
    return () => clearTimeout(timer)
  }, [])
  if (error) {
    return (
      <div className="loading" role="alert">
        <p>Textul nu s-a putut încărca. Verifică legătura la Internet, apoi încearcă din nou.</p>
        <button type="button" className="button" onClick={() => window.location.reload()}>Încarcă din nou</button>
      </div>
    )
  }
  return <p className="loading" role="status">{slow ? 'Se încarcă textul…' : ''}</p>
}
