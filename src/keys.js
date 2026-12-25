// Site-wide keyboard shortcuts. The list shown to visitors is in components/Keys.jsx.
import { sections } from './sections.js'

const buttons = { g: '.guide', m: '.sound', f: '.fx', c: '.cv' }
const current = () => window.location.hash.replace(/^#\/?/, '')
export const helpOpen = () => Boolean(document.querySelector('.keys-help[open]'))
export const go = (id) => (window.location.hash = id ? `/${id}` : '/')

export function listenKeys(openHelp) {
  const onKey = (e) => {
    // Leave browser and system shortcuts alone. The help panel handles its own keys.
    if (e.ctrlKey || e.metaKey || e.altKey || helpOpen()) return
    const key = e.key.length === 1 ? e.key.toLowerCase() : e.key
    const at = sections.findIndex((s) => s.id === current())
    const step = { ArrowRight: 1, d: 1, ArrowLeft: -1, a: -1 }[key]

    if (key === '?') openHelp()
    else if (sections[Number(key) - 1]) go(sections[Number(key) - 1].id)
    else if ((key === 'Escape' || key === 'Backspace') && at >= 0) go('')
    else if (step && at >= 0) go(sections[(at + step + sections.length) % sections.length].id)
    else if (buttons[key] && !e.repeat) document.querySelector(buttons[key])?.click()
    else return
    e.preventDefault()
  }
  window.addEventListener('keydown', onKey)
  return () => window.removeEventListener('keydown', onKey)
}
