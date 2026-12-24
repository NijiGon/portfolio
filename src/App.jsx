import { useEffect, useRef, useState } from 'react'
import { gsap, useGSAP, reducedMotion } from './gsap.js'
import { profile } from './data.js'
import { sections } from './sections.js'
import Menu from './screens/Menu.jsx'
import Screen from './screens/Screen.jsx'

const fromHash = () => {
  const id = window.location.hash.replace(/^#\/?/, '')
  return sections.some((s) => s.id === id) ? id : 'menu'
}

export default function App() {
  const root = useRef(null)
  const [target, setTarget] = useState(fromHash) // where the URL points
  const [shown, setShown] = useState(target) // what is rendered (lags behind during the wipe)
  const previous = useRef('menu')

  useEffect(() => {
    const onHash = () => setTarget(fromHash())
    const onKey = (e) => {
      if (e.key === 'Escape' && fromHash() !== 'menu') window.location.hash = '/'
    }
    window.addEventListener('hashchange', onHash)
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('hashchange', onHash)
      window.removeEventListener('keydown', onKey)
    }
  }, [])

  useEffect(() => {
    const section = sections.find((s) => s.id === shown)
    document.title = section ? `${section.plain} | ${profile.name}` : `${profile.name} | ${profile.role}`
    window.scrollTo(0, 0)
  }, [shown])

  // Three slanted bands cover the page, the screen swaps underneath, then they leave.
  const wipe = useRef(null)

  useGSAP(() => gsap.set('.wipe i', { xPercent: -130, visibility: 'visible' }), { scope: root })

  useGSAP(
    () => {
      const bands = gsap.utils.toArray('.wipe i')
      const interrupted = wipe.current?.isActive()
      wipe.current?.kill()
      const swap = () => {
        setShown((current) => {
          if (current !== target) previous.current = current
          return target
        })
      }
      if (reducedMotion()) {
        swap()
        gsap.set(bands, { xPercent: -130 })
        return
      }
      if (target === shown) {
        // Went back before the swap happened: send the bands away.
        if (interrupted) wipe.current = gsap.timeline().to(bands, { xPercent: 130, duration: 0.3 })
        return
      }
      wipe.current = gsap
        .timeline()
        .fromTo(bands, { xPercent: -130 }, { xPercent: 0, duration: 0.3, ease: 'power3.in', stagger: 0.06 })
        .add(swap)
        .to(bands, { xPercent: 130, duration: 0.35, ease: 'power3.out', stagger: 0.06 }, '+=0.05')
    },
    // `shown` is left out on purpose: the swap inside the timeline must not restart it.
    { dependencies: [target], scope: root },
  )

  return (
    <div ref={root} className="app">
      <div className="backdrop" aria-hidden="true" />
      {shown === 'menu' ? (
        <Menu key="menu" initial={previous.current} />
      ) : (
        <Screen key={shown} id={shown} />
      )}
      <div className="wipe" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
    </div>
  )
}
