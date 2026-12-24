import { useRef, useState } from 'react'
import { gsap, useGSAP, still } from '../gsap.js'
import { profile } from '../data.js'
import { sections } from '../sections.js'
import { cut } from '../components/Cut.jsx'
import Ransom from '../components/Ransom.jsx'
import Silhouette from '../components/Silhouette.jsx'
import { jitter, idleFigure, arrive } from '../motion.js'

export default function Menu({ initial, morph }) {
  const root = useRef(null)
  const links = useRef([])
  const [active, setActive] = useState(() => Math.max(0, sections.findIndex((s) => s.id === initial)))

  useGSAP(
    () => {
      if (still) return
      const landing = morph && root.current.querySelector(`[data-morph="${morph.id}"]`)
      if (landing) {
        arrive(landing, morph.rect, -5)
        gsap.from(landing.parentElement.querySelectorAll('.plain, .slash'), { opacity: 0, delay: 0.45, duration: 0.25 })
        // The selected label is black; keep it white while it crosses the dark background.
        gsap.from(landing.querySelectorAll('.cut'), { color: '#fff', delay: 0.5, duration: 0.2 })
      }
      const others = gsap.utils.toArray('.menu li').filter((li) => !li.contains(landing))
      gsap
        .timeline({ delay: 0.05 })
        .from('.hero-name .letter', { scale: 3, opacity: 0, duration: 0.3, ease: 'back.out(2)', stagger: 0.03 })
        .from('.hero-role', { xPercent: -120, duration: 0.3, ease: 'power4.out' }, '-=0.15')
        .from(others, { x: -400, opacity: 0, duration: 0.4, ease: 'back.out(1.6)', stagger: 0.06 }, '-=0.2')
        .from('.silhouette', { yPercent: 40, opacity: 0, duration: 0.5, ease: 'power3.out' }, 0.2)
      jitter('.hero-name .letter')
      gsap.to('.menu li', { x: 14, duration: 0.9, ease: 'sine.inOut', yoyo: true, repeat: -1, stagger: 0.12, delay: 1 })
      gsap.to('.hero-role', { rotation: 3, scale: 1.05, duration: 0.6, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 1 })
      idleFigure()
    },
    { scope: root },
  )

  // Snap a jolt onto whichever item becomes active.
  useGSAP(
    () => {
      if (still) return
      gsap.fromTo(links.current[active]?.querySelector('.slash'), { scaleX: 0 }, { scaleX: 1, duration: 0.22, ease: 'power4.out' })
    },
    { dependencies: [active], scope: root },
  )

  const onKeyDown = (e) => {
    const step = { ArrowDown: 1, ArrowUp: -1 }[e.key]
    if (!step) return
    e.preventDefault()
    const next = (active + step + sections.length) % sections.length
    setActive(next)
    links.current[next].focus()
  }

  return (
    <main ref={root} className="menu-screen" onKeyDown={onKeyDown}>
      <header>
        <h1 className="hero-name">
          <Ransom text={profile.name} />
        </h1>
        <p className="hero-role">{profile.role}</p>
      </header>

      <nav aria-label="Main menu">
        <ul className="menu">
          {sections.map((s, i) => (
            <li key={s.id} style={{ '--i': i }}>
              <a
                ref={(el) => (links.current[i] = el)}
                href={`#/${s.id}`}
                className={i === active ? 'active' : ''}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
              >
                <span className="slash" aria-hidden="true" />
                <span className="label" data-morph={s.id}>
                  <span className="sr-only">{s.label}</span>
                  <span aria-hidden="true">
                    {[...s.label].map((c, n) => {
                      if (c === ' ') return <span key={n} className="gap" />
                      const look = cut(c, n, i)
                      return (
                        <span key={n} className={`cut ${look.face}`} style={{ rotate: `${look.tilt}deg` }}>
                          {look.text}
                        </span>
                      )
                    })}
                  </span>
                </span>
                <span className="plain">{s.plain}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <Silhouette />
      <p className="hint">{profile.tagline}</p>
    </main>
  )
}
