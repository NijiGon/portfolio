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

// The masked figure bobs and blinks.
export function idleFigure() {
  gsap.to('.silhouette', { y: -12, duration: 1.4, ease: 'sine.inOut', yoyo: true, repeat: -1 })
  gsap.to('.eyes', { scaleY: 0.05, transformOrigin: '50% 50%', duration: 0.08, yoyo: true, repeat: -1, repeatDelay: 2.2 })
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
