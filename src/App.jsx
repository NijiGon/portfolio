import { useEffect, useRef, useState } from 'react'
import { gsap, useGSAP, still, toggleMotion } from './gsap.js'
import { profile } from './data.js'
import { sections } from './sections.js'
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
      if (still) {
        swap()
        gsap.set(bands, { xPercent: -130 })
        return
      }
      if (target === shown) {
        // Went back before the swap happened: send the bands away.
        if (interrupted) wipe.current = gsap
          .timeline()
          .to(bands, { xPercent: 130, duration: 0.3 })
          .to('.wipe-title, .wipe-star', { opacity: 0, duration: 0.2 }, 0)
          .set('.wipe-star', { scale: 0, opacity: 1 })
        return
      }
      wipe.current = gsap
        .timeline()
        .fromTo(bands, { xPercent: -130 }, { xPercent: 0, duration: 0.3, ease: 'power3.in', stagger: 0.06 })
        .fromTo('.wipe-title', { scale: 4, opacity: 0, rotation: 25 }, { scale: 1, opacity: 1, rotation: -8, duration: 0.22, ease: 'power4.in' }, 0.12)
        .fromTo('.wipe-star', { scale: 0, rotation: 0 }, { scale: 1, rotation: 220, duration: 0.7, ease: 'power2.out' }, 0.1)
        .add(swap, 0.45)
        .to('.wipe-title', { xPercent: 160, opacity: 0, duration: 0.25, ease: 'power3.in' }, 0.6)
        .to('.wipe-star', { scale: 0, duration: 0.25 }, 0.6)
        .set('.wipe-title', { xPercent: 0 })
        .to(bands, { xPercent: 130, duration: 0.35, ease: 'power3.out', stagger: 0.06 }, 0.62)
        // impact: the new screen takes the hit
        .fromTo('.stage', { x: -18, y: 10 }, { x: 0, y: 0, duration: 0.4, ease: 'elastic.out(1.4, 0.2)', clearProps: 'transform', immediateRender: false }, 0.8)
    },
    // `shown` is left out on purpose: the swap inside the timeline must not restart it.
    { dependencies: [target], scope: root },
  )

  return (
    <div ref={root} className="app">
      <div className="backdrop" aria-hidden="true" />
      <Chaos />
      <div className="stage">
        {shown === 'menu' ? (
          <Menu key="menu" initial={previous.current} />
        ) : (
          <Screen key={shown} id={shown} />
        )}
      </div>
      <button type="button" className="motion" onClick={toggleMotion}>
        Motion: {still ? 'off' : 'on'}
      </button>
      <div className="wipe" aria-hidden="true">
        <i />
        <i />
        <i />
        <span className="wipe-star star-shape" />
        <span className="wipe-title">{sections.find((s) => s.id === target)?.label ?? 'Menu'}</span>
      </div>
    </div>
  )
}
