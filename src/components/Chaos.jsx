import { useRef } from 'react'
import { gsap, useGSAP, still } from '../gsap.js'
import { shouts } from '../data.js'
import Stars from './Stars.jsx'

function Tape({ className }) {
  const words = [...shouts, ...shouts].map((w, i) => <span key={i}>{w} ★</span>)
  // Two identical halves, so moving by -50% loops without a seam.
  return (
    <div className={`tape ${className}`}>
      <div>{words}</div>
      <div>{words}</div>
    </div>
  )
}

export default function Chaos() {
  const root = useRef(null)

  useGSAP(
    (context, contextSafe) => {
      if (still) return
      gsap.fromTo('.tape.top > div', { xPercent: 0 }, { xPercent: -100, duration: 22, ease: 'none', repeat: -1 })
      gsap.fromTo('.tape.bottom > div', { xPercent: -100 }, { xPercent: 0, duration: 18, ease: 'none', repeat: -1 })

      // Neighbours turn opposite ways, each at its own speed.
      const spins = gsap.utils.toArray('.spin').map((star, i) =>
        gsap.to(star, { rotation: i % 2 ? 360 : -360, duration: 9 + ((i * 7) % 16), ease: 'none', repeat: -1 }),
      )

      // Safety net: time the frames once the page has settled. A device that can't keep up
      // gets still stars, so everything else stays smooth.
      let frames = 0
      let start = 0
      const watch = (time) => {
        if (document.hidden || time < 2.5) return
        if (!start) start = time
        frames++
        if (time - start < 2.5) return
        gsap.ticker.remove(watch)
        const fps = frames / (time - start)
        if (fps < 45) {
          // Stopping is not enough: drop each star's own layer too.
          spins.forEach((spin) => spin.kill())
          gsap.set('.spin', { clearProps: 'transform' })
        }
        root.current.dataset.stars = fps < 45 ? 'still' : 'spinning'
      }
      gsap.ticker.add(watch)

      // Parallax: nearer layers chase the pointer further.
      const movers = gsap.utils.toArray('.depth').map((layer, i) => ({
        x: gsap.quickTo(layer, 'x', { duration: 0.6, ease: 'power3' }),
        y: gsap.quickTo(layer, 'y', { duration: 0.6, ease: 'power3' }),
        force: (i + 1) * 28,
      }))
      const move = contextSafe((e) => {
        const dx = e.clientX / window.innerWidth - 0.5
        const dy = e.clientY / window.innerHeight - 0.5
        movers.forEach((m) => {
          m.x(-dx * m.force)
          m.y(-dy * m.force)
        })
      })

      // Stars burst out of every click or tap.
      const burst = contextSafe((e) => {
        for (let i = 0; i < 9; i++) {
          const spark = document.createElement('i')
          spark.className = 'spark star-shape'
          document.body.append(spark)
          const angle = (i / 9) * Math.PI * 2
          gsap.fromTo(
            spark,
            { x: e.clientX, y: e.clientY, scale: 1.4 },
            {
              x: e.clientX + Math.cos(angle) * gsap.utils.random(50, 120),
              y: e.clientY + Math.sin(angle) * gsap.utils.random(50, 120),
              rotation: 260,
              scale: 0,
              duration: 0.55,
              ease: 'power3.out',
              onComplete: () => spark.remove(),
              onInterrupt: () => spark.remove(),
            },
          )
        }
      })

      window.addEventListener('pointermove', move)
      window.addEventListener('pointerdown', burst)
      return () => {
        gsap.ticker.remove(watch)
        window.removeEventListener('pointermove', move)
        window.removeEventListener('pointerdown', burst)
        document.querySelectorAll('.spark').forEach((s) => s.remove())
      }
    },
    { scope: root },
  )

  return (
    <div ref={root} className="chaos" aria-hidden="true">
      <Stars />
      <Tape className="top" />
      <Tape className="bottom" />
    </div>
  )
}
