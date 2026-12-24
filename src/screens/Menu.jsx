import { useRef, useState } from 'react'
import { gsap, useGSAP, reducedMotion } from '../gsap.js'
import { profile } from '../data.js'
import { sections } from '../sections.js'
import Ransom from '../components/Ransom.jsx'
import Silhouette from '../components/Silhouette.jsx'

export default function Menu({ initial }) {
  const root = useRef(null)
  const links = useRef([])
  const [active, setActive] = useState(() => Math.max(0, sections.findIndex((s) => s.id === initial)))

  useGSAP(
    () => {
      if (reducedMotion()) return
      gsap
        .timeline({ delay: 0.15 })
        .from('.hero-name .letter', { scale: 3, opacity: 0, duration: 0.3, ease: 'back.out(2)', stagger: 0.03 })
        .from('.hero-role', { xPercent: -120, duration: 0.3, ease: 'power4.out' }, '-=0.15')
        .from('.menu li', { x: -400, opacity: 0, duration: 0.4, ease: 'back.out(1.6)', stagger: 0.06 }, '-=0.2')
        .from('.silhouette', { yPercent: 40, opacity: 0, duration: 0.5, ease: 'power3.out' }, 0.2)
      gsap.to('.star', { rotation: 360, duration: 40, ease: 'none', repeat: -1 })
    },
    { scope: root },
  )

  // Snap a jolt onto whichever item becomes active.
  useGSAP(
    () => {
      if (reducedMotion()) return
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
      <div className="star" aria-hidden="true" />
      <header>
        <h1 className="hero-name">
          <Ransom text={profile.name} />
        </h1>
        <p className="hero-role">{profile.role} · LV {profile.level}</p>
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
                <span className="label">{s.label}</span>
                <span className="plain">{s.plain}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <Silhouette />
      <p className="hint">{profile.tagline} <span>↑↓ select · Enter confirm · Esc back</span></p>
    </main>
  )
}
