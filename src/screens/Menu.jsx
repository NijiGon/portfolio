import { useEffect, useRef, useState } from 'react'
import { helpOpen } from '../keys.js'
import { gsap, useGSAP, still } from '../gsap.js'
import { profile } from '../data.js'
import { sections } from '../sections.js'
import { Badge } from '../components/Icon.jsx'
import Lettering from '../components/Lettering.jsx'
import Avatar from '../components/Avatar.jsx'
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
        arrive(landing, morph, -4)
        gsap.from(landing.parentElement.querySelectorAll('.plain, .slash'), { opacity: 0, delay: 0.45, duration: 0.25 })
      }
      const others = gsap.utils.toArray('.menu li').filter((li) => !li.contains(landing))
      gsap
        .timeline({ delay: 0.05 })
        .from('.hero-name .letter', { scale: 3, transformOrigin: '50% 50%', opacity: 0, duration: 0.3, ease: 'back.out(2)', stagger: 0.03 })
        .from('.hero-role', { xPercent: -120, duration: 0.3, ease: 'power4.out' }, '-=0.15')
        .from(others, { x: -400, opacity: 0, duration: 0.4, ease: 'back.out(1.6)', stagger: 0.06 }, '-=0.2')
        .from('.silhouette', { yPercent: 40, opacity: 0, duration: 0.5, ease: 'power3.out' }, 0.2)
      jitter('.hero-name .word-art')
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

  // Listens on the window, so the arrows work before anything has been clicked or focused.
  useEffect(() => {
    const onKey = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey || helpOpen()) return
      if (e.key === 'Enter') {
        // A focused link handles Enter itself, and the guide uses it while it is up.
        const free = !e.target.closest?.('a, button') && !document.documentElement.classList.contains('touring')
        if (free) links.current[active].click()
        return
      }
      const step = { ArrowDown: 1, s: 1, S: 1, ArrowUp: -1, w: -1, W: -1 }[e.key]
      if (!step) return
      e.preventDefault()
      const next = (active + step + sections.length) % sections.length
      setActive(next)
      links.current[next].focus()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [active])

  return (
    <main ref={root} className="menu-screen">
      <header>
        <h1 className="hero-name">
          <Lettering text={profile.name} />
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
                <Badge name={s.icon} />
                <span className="label" data-morph={s.id}>
                  <Lettering text={s.label} />
                </span>
                <span className="plain">{s.plain}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <Avatar />
      <p className="hint">{profile.tagline}</p>
    </main>
  )
}
