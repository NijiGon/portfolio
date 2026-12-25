import { useEffect, useRef } from 'react'
import { gsap, useGSAP, still } from '../gsap.js'
import { sections } from '../sections.js'
import Lettering from '../components/Lettering.jsx'
import { jitter, idleFigure, arrive } from '../motion.js'
import { About, Skills, Projects, Experience, Contact } from './content.jsx'

const bodies = { about: About, skills: Skills, projects: Projects, experience: Experience, contact: Contact }

export default function Screen({ id, morph }) {
  const root = useRef(null)
  const heading = useRef(null)
  const index = sections.findIndex((s) => s.id === id)
  const section = sections[index]
  const next = sections[(index + 1) % sections.length]
  const Body = bodies[id]

  useEffect(() => heading.current.focus({ preventScroll: true }), [])

  useGSAP(
    () => {
      if (still) return
      const travelling = morph?.id === id
      if (travelling) arrive(root.current.querySelector('.title'), morph.rect)
      const tl = gsap.timeline({ delay: 0.05 })
      if (!travelling) tl.from('h1 .letter', { y: -80, opacity: 0, duration: 0.3, ease: 'back.out(3)', stagger: 0.035 })
      tl.from('.subtitle', { x: -60, opacity: 0, duration: 0.25 }, travelling ? 0.3 : '-=0.2')
        .from('.reveal', {
          x: (i) => (i % 2 ? 500 : -500),
          opacity: 0,
          skewX: (i) => (i % 2 ? -25 : 25),
          duration: 0.5,
          ease: 'back.out(1.4)',
          stagger: { amount: 0.45 },
        }, '-=0.15')
        .from('.screen-nav a', { y: 60, opacity: 0, duration: 0.35, ease: 'power3.out', stagger: 0.06 }, '-=0.35')

      jitter('h1 .word-art')
      // Everything keeps breathing after it lands. Uses y and rotation so it never fights the entrance.
      gsap.utils.toArray('.float').forEach((el, i) => {
        gsap.to(el, {
          y: gsap.utils.random(-4, 4),
          rotation: gsap.utils.random(-0.6, 0.6),
          duration: gsap.utils.random(0.9, 1.8),
          delay: 1 + i * 0.07,
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1,
        })
      })
      if (root.current.querySelector('.silhouette')) idleFigure()
      if (root.current.querySelector('.stamp')) {
        gsap.to('.stamp', { rotation: 360, duration: 0.8, ease: 'back.inOut(2)', repeat: -1, repeatDelay: 2.5, stagger: 0.4, delay: 1.5 })
      }
    },
    { scope: root },
  )

  return (
    <main ref={root} className="screen">
      <header>
        <h1 ref={heading} tabIndex={-1}>
          <span className="title" data-morph={id}>
            <Lettering text={section.label} />
          </span>
        </h1>
        <p className="subtitle">{section.plain}</p>
      </header>
      <Body />
      <nav className="screen-nav" aria-label="Screen">
        <a href="#/">◄ Menu</a>
        <a href={`#/${next.id}`} data-morph={next.id}>{next.plain} ►</a>
      </nav>
    </main>
  )
}
