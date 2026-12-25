import { useEffect, useRef, useState } from 'react'
import { gsap, useGSAP, still } from './gsap.js'
import { profile } from './data.js'
import { sections } from './sections.js'
import { leave, makeGhost } from './motion.js'
import { listen, play } from './sound.js'
import { DateStamp, Prompts } from './components/Hud.jsx'
import Tour from './components/Tour.jsx'
import Trail from './components/Trail.jsx'
import Keys from './components/Keys.jsx'
import { listenKeys } from './keys.js'
import Chaos from './components/Chaos.jsx'
import Menu from './screens/Menu.jsx'
import Screen from './screens/Screen.jsx'

const fromHash = () => {
  const id = window.location.hash.replace(/^#\/?/, '')
  return sections.some((s) => s.id === id) ? id : 'menu'
}

export default function App() {
  const root = useRef(null)
  const [target, setTarget] = useState(fromHash) // where the URL points
  // What is on the page. `morph` remembers where the travelling title set off from.
  const [view, setView] = useState({ id: target, from: 'menu', morph: null })
  const targetRef = useRef(target)
  const shownRef = useRef(target)
  const busy = useRef(false)
  // The walkthrough runs on a first visit, and again whenever the Guide button asks.
  const [tour, setTour] = useState(() => (localStorage.getItem('tour') === 'done' ? null : { fromStart: false }))
  useEffect(listen, [])
  const [help, setHelp] = useState(false)
  useEffect(() => listenKeys(() => setHelp(true)), [])
  const closeTour = () => {
    play('tourClose')
    localStorage.setItem('tour', 'done')
    setTour(null)
  }

  useEffect(() => {
    const onHash = () => setTarget(fromHash())
    window.addEventListener('hashchange', onHash)
    return () => {
      window.removeEventListener('hashchange', onHash)
    }
  }, [])

  useEffect(() => {
    const section = sections.find((s) => s.id === view.id)
    document.title = section ? `${section.plain} | ${profile.name}` : `${profile.name} | ${profile.role}`
  }, [view.id])

  const { contextSafe } = useGSAP({ scope: root })

  // The page stays put: old content leaves, one element stays behind and travels to its new place.
  const change = contextSafe(() => {
    const next = targetRef.current
    const current = shownRef.current
    if (next === current) return
    // Menu item or nav button for the next screen, or (going back) the title of this one.
    const key = next === 'menu' ? current : next
    const source = still ? null : root.current.querySelector(`.stage [data-morph="${key}"]`)

    // A lookalike left over from an interrupted change has nowhere to go.
    document.querySelectorAll('.ghost').forEach((ghost) => ghost.remove())

    const swap = () => {
      // If the URL moved on while content was leaving, the travelling element no longer matches.
      const morph = source && targetRef.current === next && { id: key, rect: source.getBoundingClientRect(), ghost: makeGhost(source) }
      shownRef.current = targetRef.current
      window.scrollTo(0, 0)
      setView({ id: shownRef.current, from: current, morph: morph || null })
      busy.current = false
    }

    if (still) return swap()
    busy.current = true
    leave(root.current.querySelector('.stage'), source, swap)
  })

  useGSAP(
    () => {
      targetRef.current = target
      if (!busy.current) change()
    },
    { dependencies: [target] },
  )

  // Catch a URL change that arrived while the last one was still swapping.
  useEffect(() => {
    if (!busy.current && targetRef.current !== shownRef.current) change()
  }, [view])

  return (
    <div ref={root} className="app">
      <div className="backdrop" aria-hidden="true" />
      <Chaos screen={target} />
      <div className="stage">
        {view.id === 'menu' ? (
          <Menu key="menu" initial={view.from} morph={view.morph} />
        ) : (
          <Screen key={view.id} id={view.id} morph={view.morph} />
        )}
      </div>
      <DateStamp />
      <div className="grain" aria-hidden="true" />
      {help && <Keys onClose={() => setHelp(false)} />}
      <Trail />
      <Prompts onKeys={() => setHelp(true)} inMenu={view.id === 'menu'} touring={Boolean(tour)} onGuide={() => {
          if (tour) return closeTour()
          play('tourOpen')
          setTour({ fromStart: true })
        }} />
      {tour && <Tour screen={target} fromStart={tour.fromStart} onClose={closeTour} />}
    </div>
  )
}
