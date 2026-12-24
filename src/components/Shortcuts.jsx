import { useEffect, useRef } from 'react'
import { toData } from '../lib/route.js'
import { useStore } from '../lib/store.js'

const LIST = [
  ['În capitol', [
    [['j'], 'secțiunea următoare'],
    [['k'], 'secțiunea anterioară'],
    [['n'], 'capitolul următor'],
    [['p'], 'capitolul anterior'],
    [['m'], 'bifează sau debifează secțiunea ca învățată'],
    [['Esc'], 'înapoi la cuprins'],
  ]],
  ['La recapitulare', [
    [['Spațiu'], 'arată răspunsul'],
    [['1', '2', '3'], 'nu știam, cu greu, știam'],
  ]],
  ['Oriunde', [
    [['/'], 'căutare'],
    [['?'], 'lista aceasta'],
  ]],
]

export default function Shortcuts({ onClose }) {
  const dialog = useRef()
  const { keys } = useStore()
  useEffect(() => { dialog.current.showModal() }, [])

  return (
    <dialog ref={dialog} className="shortcuts paper" aria-labelledby="scurtaturi" onClose={onClose}
      onClick={e => { if (e.target === dialog.current) dialog.current.close() }}>
      <div>
        <h2 id="scurtaturi">Scurtături de tastatură</h2>
        {!keys && <p>Cele cu o singură literă sau cifră sunt oprite.</p>}
        {LIST.map(([title, rows]) => (
          <section key={title}>
            <h3>{title}</h3>
            <dl>
              {rows.map(([names, text]) => (
                <div key={text}><dt>{names.map(n => <kbd key={n}>{n}</kbd>)}</dt><dd>{text}</dd></div>
              ))}
            </dl>
          </section>
        ))}
        <p className="actions">
          <button type="button" className="button" onClick={() => dialog.current.close()}>Închide</button>
          <a href={toData} onClick={() => dialog.current.close()}>{keys ? 'Oprește-le' : 'Pornește-le'}</a>
        </p>
      </div>
    </dialog>
  )
}
