import { useEffect, useRef } from 'react'
import { sections } from '../sections.js'
import { play } from '../sound.js'

const rows = [
  ['↑ ↓  or  W S', 'Move through the menu'],
  ['Enter', 'Open the selected item'],
  [`1 – ${sections.length}`, 'Jump straight to a screen'],
  ['← →  or  A D', 'Previous or next screen'],
  ['Esc  or  Backspace', 'Back to the menu'],
  ['Tab', 'Move between links and buttons'],
  ['G', 'Start or stop the guide'],
  ['C', 'Download my CV'],
  ['M', 'Sound on or off'],
  ['F', 'Motion on or off'],
  ['?', 'Show or hide this list'],
]

// A native dialog: the browser traps focus in it and closes it on Esc.
export default function Keys({ onClose }) {
  const dialog = useRef(null)

  useEffect(() => {
    dialog.current.showModal()
    play('tourOpen')
  }, [])

  return (
    <dialog
      ref={dialog}
      className="keys-help"
      aria-labelledby="keys-title"
      onClose={onClose}
      onKeyDown={(e) => {
        e.stopPropagation()
        if (e.key === '?') dialog.current.close()
      }}
      onClick={(e) => e.target === dialog.current && dialog.current.close()}
    >
      <div>
        <h2 id="keys-title">Keyboard</h2>
        <dl>
          {rows.map(([key, does]) => (
            <div key={key}>
              <dt>{key}</dt>
              <dd>{does}</dd>
            </div>
          ))}
        </dl>
        <button type="button" onClick={() => dialog.current.close()} autoFocus>
          Close
        </button>
      </div>
    </dialog>
  )
}
