import { useRef } from 'react'
import { gsap, useGSAP, still } from '../gsap.js'

// A slashing ribbon and spinning stars that follow the mouse, or a finger on touch screens.
const RIBBON = 240 // how long the slash lingers, in ms
const STAR = 560

export default function Trail() {
  const canvas = useRef(null)

  useGSAP(() => {
    if (still) return
    const el = canvas.current
    const pen = el.getContext('2d')
    let points = []
    let stars = []
    let travelled = 0
    let drawn = false

    const resize = () => {
      const scale = Math.min(window.devicePixelRatio, 2)
      el.width = el.clientWidth * scale
      el.height = el.clientHeight * scale
      pen.setTransform(scale, 0, 0, scale, 0, 0)
    }

    const move = (x, y) => {
      const t = performance.now()
      const last = points[points.length - 1]
      const step = last ? Math.hypot(x - last.x, y - last.y) : 0
      // A jump (a new touch, or the mouse coming back) starts a fresh slash.
      if (step > 160 || (last && t - last.t > RIBBON)) points = []
      points.push({ x, y, t })
      travelled += step > 160 ? 0 : step
      if (travelled > 34) {
        travelled = 0
        stars.push({
          x: x + gsap.utils.random(-10, 10),
          y: y + gsap.utils.random(-10, 10),
          vx: gsap.utils.random(-0.04, 0.04),
          vy: gsap.utils.random(0.01, 0.07),
          size: gsap.utils.random(7, 15),
          turn: gsap.utils.random(0, 6.28),
          spin: gsap.utils.random(-0.012, 0.012),
          colour: stars.length % 2 ? '#fff' : '#e5001f',
          t,
        })
      }
    }

    // One side of the ribbon out, the other back, with every other point jutting further.
    const ribbon = (now, width, colour) => {
      if (points.length < 2) return
      const left = []
      const right = []
      points.forEach((p, i) => {
        const before = points[i - 1] ?? p
        const after = points[i + 1] ?? p
        const angle = Math.atan2(after.y - before.y, after.x - before.x) + Math.PI / 2
        const half = width * Math.max(0, 1 - (now - p.t) / RIBBON) * (i % 2 ? 1.6 : 0.65)
        left.push([p.x + Math.cos(angle) * half, p.y + Math.sin(angle) * half])
        right.unshift([p.x - Math.cos(angle) * half, p.y - Math.sin(angle) * half])
      })
      pen.beginPath()
      ;[...left, ...right].forEach(([x, y], i) => (i ? pen.lineTo(x, y) : pen.moveTo(x, y)))
      pen.closePath()
      pen.fillStyle = colour
      pen.fill()
    }

    const draw = () => {
      const now = performance.now()
      points = points.filter((p) => now - p.t < RIBBON)
      stars = stars.filter((s) => now - s.t < STAR)
      if (!points.length && !stars.length && !drawn) return
      pen.clearRect(0, 0, el.clientWidth, el.clientHeight)
      drawn = points.length > 0 || stars.length > 0
      ribbon(now, 18, '#0b0b0b')
      ribbon(now, 12, '#e5001f')
      ribbon(now, 4, '#fff')
      stars.forEach((s) => {
        const age = now - s.t
        const size = s.size * (1 - age / STAR)
        pen.save()
        pen.translate(s.x + s.vx * age, s.y + s.vy * age)
        pen.rotate(s.turn + s.spin * age)
        pen.beginPath()
        for (let i = 0; i < 10; i++) {
          const r = i % 2 ? size * 0.45 : size
          pen.lineTo(Math.sin((i * Math.PI) / 5) * r, -Math.cos((i * Math.PI) / 5) * r)
        }
        pen.closePath()
        pen.lineWidth = 3
        pen.strokeStyle = '#0b0b0b'
        pen.stroke()
        pen.fillStyle = s.colour
        pen.fill()
        pen.restore()
      })
    }

    // Fingers are followed with touch events, which carry on while the page scrolls.
    const mouse = (e) => e.pointerType !== 'touch' && move(e.clientX, e.clientY)
    const finger = (e) => move(e.touches[0].clientX, e.touches[0].clientY)

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', mouse)
    window.addEventListener('touchstart', finger, { passive: true })
    window.addEventListener('touchmove', finger, { passive: true })
    gsap.ticker.add(draw)
    return () => {
      gsap.ticker.remove(draw)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', mouse)
      window.removeEventListener('touchstart', finger)
      window.removeEventListener('touchmove', finger)
    }
  })

  return <canvas ref={canvas} className="trail" aria-hidden="true" />
}
