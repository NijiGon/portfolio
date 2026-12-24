import { useEffect, useRef } from 'react'
import { gsap, useGSAP, reducedMotion } from '../gsap.js'
import { sections } from '../sections.js'
import Ransom from '../components/Ransom.jsx'
import { About, Skills, Projects, Experience, Contact } from './content.jsx'

const bodies = { about: About, skills: Skills, projects: Projects, experience: Experience, contact: Contact }

export default function Screen({ id }) {
  const root = useRef(null)
  const heading = useRef(null)
  const index = sections.findIndex((s) => s.id === id)
  const section = sections[index]
  const next = sections[(index + 1) % sections.length]
  const Body = bodies[id]

  useEffect(() => heading.current.focus({ preventScroll: true }), [])

  useGSAP(
    () => {
      if (reducedMotion()) return
      gsap
        .timeline({ delay: 0.25 })
        .from('h1 .letter', { y: -80, opacity: 0, duration: 0.3, ease: 'back.out(3)', stagger: 0.035 })
        .from('.subtitle', { x: -60, opacity: 0, duration: 0.25 }, '-=0.2')
        .from('.reveal', { x: 120, opacity: 0, skewX: -12, duration: 0.45, ease: 'power4.out', stagger: 0.08 }, '-=0.15')
        .from('.bar i', { scaleX: 0, duration: 0.6, ease: 'power3.out', stagger: { amount: 0.4 } }, '-=0.4')
    },
    { scope: root },
  )

  return (
    <main ref={root} className="screen">
      <header>
        <h1 ref={heading} tabIndex={-1}>
          <Ransom text={section.label} />
        </h1>
        <p className="subtitle">{section.plain}</p>
      </header>
      <Body />
      <nav className="screen-nav" aria-label="Screen">
        <a href="#/">◄ Menu</a>
        <a href={`#/${next.id}`}>{next.plain} ►</a>
      </nav>
    </main>
  )
}
