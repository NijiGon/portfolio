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

export default function Chaos({ screen }) {
  const root = useRef(null)

  // The black wedge is a fixture too: wide behind the menu, drawn back on the other screens.
  useGSAP(
    () => {
      // On tall screens the wedge sits along the bottom, so it draws down instead of sideways.
      const away = screen === 'menu' ? 0 : 1
      const tall = window.innerHeight > window.innerWidth
      gsap.to('.wedge', { xPercent: tall ? 0 : -30 * away, yPercent: tall ? 14 * away : 0, duration: still ? 0 : 0.8, ease: 'power3.inOut', overwrite: true })
    },
    { dependencies: [screen], scope: root },
  )

  useGSAP(
    (context, contextSafe) => {
      if (still) return
      gsap.fromTo('.tape.bottom > div', { xPercent: -100 }, { xPercent: 0, duration: 18, ease: 'none', repeat: -1 })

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

      window.addEventListener('pointerdown', burst)
      return () => {
        window.removeEventListener('pointerdown', burst)
        document.querySelectorAll('.spark').forEach((s) => s.remove())
      }
    },
    { scope: root },
  )

  return (
    <div ref={root} className="chaos" aria-hidden="true">
      <Stars screen={screen} />
      <div className="wedge" />
      <Tape className="bottom" />
    </div>
  )
}
