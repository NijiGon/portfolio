import { useRef } from 'react'
import { gsap, useGSAP, still } from '../gsap.js'
import { shouts } from '../data.js'

const kinds = ['star-shape', 'shard', 'slab', 'ring']
// Fixed pseudo-random spread, so the layout is the same on every render.
const bits = Array.from({ length: 30 }, (_, i) => ({
  kind: kinds[i % kinds.length],
  left: (i * 61.8) % 100,
  top: (i * 38.2 + 7) % 100,
  size: 14 + ((i * 29) % 46),
}))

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
      gsap.to('.burst', { rotation: 360, duration: 45, ease: 'none', repeat: -1 })
      gsap.fromTo('.tape.top > div', { xPercent: 0 }, { xPercent: -100, duration: 22, ease: 'none', repeat: -1 })
      gsap.fromTo('.tape.bottom > div', { xPercent: -100 }, { xPercent: 0, duration: 18, ease: 'none', repeat: -1 })

      gsap.utils.toArray('.bit').forEach((bit) => {
        gsap.to(bit, {
          x: 'random(-90, 90)',
          y: 'random(-120, 120)',
          rotation: 'random(-360, 360)',
          scale: 'random(0.5, 1.5)',
          duration: gsap.utils.random(2, 5),
          ease: 'sine.inOut',
          repeat: -1,
          yoyo: true,
          repeatRefresh: false,
        })
      })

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
        window.removeEventListener('pointermove', move)
        window.removeEventListener('pointerdown', burst)
        document.querySelectorAll('.spark').forEach((s) => s.remove())
      }
    },
    { scope: root },
  )

  return (
    <div ref={root} className="chaos" aria-hidden="true">
      <div className="burst" />
      {[0, 1, 2].map((layer) => (
        <div className="depth" key={layer}>
          {bits
            .filter((_, i) => i % 3 === layer)
            .map((b, i) => (
              <span key={i} className={`bit ${b.kind}`} style={{ left: `${b.left}%`, top: `${b.top}%`, '--size': `${b.size}px` }} />
            ))}
        </div>
      ))}
      <Tape className="top" />
      <Tape className="bottom" />
    </div>
  )
}
