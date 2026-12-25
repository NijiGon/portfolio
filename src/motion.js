import { gsap } from './gsap.js'

// Each word rocks on its own beat. Moving the whole word lets the GPU do it without redrawing.
export function jitter(selector) {
  gsap.utils.toArray(selector).forEach((word, i) => {
    gsap.to(word, {
      rotation: i % 2 ? 2 : -2,
      scale: 1.03,
      duration: 0.7 + (i % 3) * 0.15,
      delay: 1.2,
      ease: 'sine.inOut',
      yoyo: true,
      repeat: -1,
    })
  })
}

// The insignia: it slams together, then never quite holds still.
export function animateInsignia() {
  const q = gsap.utils.toArray
  if (!q('.ins-back').length) return
  // Transform origins are points in the drawing's own coordinates.
  const at = (x, y) => ({ svgOrigin: `${x} ${y}` })

  // Entrance: the pieces arrive from different directions.
  gsap
    .timeline({ delay: 0.15 })
    .from('.ins-back', { scale: 0, rotation: -200, ...at(300, 300), duration: 0.7, ease: 'back.out(1.7)' })
    .from('.ins-flame-red', { scale: 0, ...at(200, 440), duration: 0.5, ease: 'back.out(2.4)' }, 0.2)
    .from('.ins-flame-white', { scale: 0, ...at(220, 400), duration: 0.5, ease: 'back.out(2.4)' }, 0.3)
    .from('.ins-beret', { y: -260, rotation: -50, ...at(290, 170), duration: 0.55, ease: 'bounce.out' }, 0.35)
    .from('.ins-glasses', { x: 340, rotation: 30, opacity: 0, ...at(300, 310), duration: 0.45, ease: 'back.out(2)' }, 0.55)
    .from('.ins-bow', { scale: 0, rotation: 180, ...at(305, 488), duration: 0.45, ease: 'back.out(3)' }, 0.75)

  const forever = (target, vars) => gsap.to(target, { repeat: -1, yoyo: true, ease: 'sine.inOut', delay: 1.3, ...vars })
  // Spikes rock, flames lick at different speeds so they never line up.
  forever('.ins-back', { rotation: 5, scale: 1.04, ...at(300, 300), duration: 1.1 })
  forever('.ins-flame-red', { scaleX: 1.07, scaleY: 0.95, skewX: -5, ...at(200, 440), duration: 0.34 })
  forever('.ins-flame-white', { scaleX: 0.95, scaleY: 1.08, skewX: 5, ...at(220, 400), duration: 0.27 })
  forever('.ins-tassel', { rotation: -13, ...at(255, 68), duration: 0.55 })
  forever('.ins-bow', { rotation: 7, ...at(305, 488), duration: 0.8 })

  // Embers break off and fly outward.
  q('.ins-ember').forEach((ember, i) => {
    const box = ember.getBBox()
    gsap.fromTo(
      ember,
      { x: 0, y: 0, scale: 1.3, opacity: 1, transformOrigin: '50% 50%' },
      {
        x: (box.x + box.width / 2 - 300) * 0.35,
        y: (box.y + box.height / 2 - 300) * 0.35,
        scale: 0,
        opacity: 0,
        rotation: i % 2 ? 140 : -140,
        duration: 0.9 + (i % 3) * 0.25,
        delay: 1.2 + i * 0.22,
        repeat: -1,
        ease: 'power1.out',
      },
    )
  })

  // Every few seconds: light crosses the lenses, the beret tips, the glasses get pushed up.
  gsap
    .timeline({ repeat: -1, repeatDelay: 1.8, delay: 1.8 })
    .fromTo('.ins-glint', { x: -110 }, { x: 110, duration: 0.55, ease: 'power2.inOut', immediateRender: false })
    .to('.ins-beret', { y: -26, rotation: -9, ...at(290, 170), duration: 0.18, ease: 'power2.out' }, 0.35)
    .to('.ins-beret', { y: 0, rotation: 0, duration: 0.5, ease: 'bounce.out' })
    .to('.ins-glasses', { y: -14, rotation: -4, ...at(300, 310), duration: 0.12, yoyo: true, repeat: 1 }, 0.55)
    .set('.ins-glint', { x: 0 }, '+=0.3')
}

export function idleFigure() {
  animateInsignia()
  gsap.to('.silhouette', { y: -10, rotation: 2, duration: 1.7, ease: 'sine.inOut', yoyo: true, repeat: -1 })
}

// Sends everything except `keep` off the page, then calls `done`.
export function leave(stage, keep, done) {
  const parts = [...stage.querySelectorAll('header h1, .hero-role, .subtitle, .reveal, .menu li, .screen-nav a, .hint, .silhouette')]
    // Skip the travelling element and whatever holds it; its neighbours only fade.
    .filter((el) => el !== keep && !el.contains(keep) && !(el.matches('.silhouette') && el.closest('.reveal')))
  const tl = gsap.timeline({ onComplete: done })
  tl.to(parts, {
    x: (i) => (i % 2 ? 160 : -160),
    opacity: 0,
    scale: 0.9,
    duration: 0.3,
    ease: 'power2.in',
    stagger: { amount: 0.12 },
    overwrite: 'auto',
  })
  const around = keep?.closest('.menu li')?.querySelectorAll('.slash, .plain')
  if (around?.length) tl.to(around, { opacity: 0, duration: 0.25 }, 0)
}

// A lookalike of the clicked thing that outlives it, so its look can dissolve into the new one.
export function makeGhost(source) {
  const rect = source.getBoundingClientRect()
  const look = getComputedStyle(source)
  const ghost = source.cloneNode(true)
  ghost.removeAttribute('data-morph')
  ghost.removeAttribute('href')
  ghost.setAttribute('aria-hidden', 'true')
  ghost.classList.add('ghost')
  // Copy what the element was getting from its surroundings.
  for (const name of ['font', 'color', 'background', 'border', 'boxShadow', 'padding', 'textTransform', 'letterSpacing', 'whiteSpace']) {
    ghost.style[name] = look[name]
  }
  ghost.style.setProperty('--face', look.getPropertyValue('--face') || '#fff')
  const width = source.offsetWidth
  const height = source.offsetHeight
  Object.assign(ghost.style, {
    width: `${width}px`,
    height: `${height}px`,
    left: `${rect.left + rect.width / 2 - width / 2}px`,
    top: `${rect.top + rect.height / 2 - height / 2}px`,
  })
  document.body.append(ghost)
  return ghost
}

// Starts `el` exactly where the clicked thing was, then lets it travel home, changing look on the way.
// `tilt` is the rotation of el's parent, so the offset is measured in the right direction.
export function arrive(el, { rect, ghost }, tilt = 0) {
  const home = el.getBoundingClientRect()
  const dx = rect.left + rect.width / 2 - (home.left + home.width / 2)
  const dy = rect.top + rect.height / 2 - (home.top + home.height / 2)
  const a = (-tilt * Math.PI) / 180
  const grow = gsap.utils.clamp(0.25, 2.5, rect.width / home.width)
  const travel = { duration: 0.85, ease: 'power3.inOut' }
  const fade = { duration: 0.45, ease: 'sine.inOut' }

  gsap.from(el, { x: dx * Math.cos(a) - dy * Math.sin(a), y: dx * Math.sin(a) + dy * Math.cos(a), scale: grow, ...travel })
  gsap.from(el, { opacity: 0, delay: 0.2, ...fade })
  // The old look rides along the same path and dissolves as the new one appears.
  gsap.to(ghost, { x: -dx, y: -dy, scale: 1 / grow, ...travel, onComplete: () => ghost.remove() })
  gsap.to(ghost, { opacity: 0, delay: 0.3, ...fade })
}
