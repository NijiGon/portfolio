import { gsap } from './gsap.js'

// Ransom letters wobble, each at its own pace. yPercent and skewX are untouched by the entrances.
export function jitter(selector) {
  gsap.utils.toArray(selector).forEach((letter) => {
    gsap.to(letter, {
      yPercent: gsap.utils.random(-9, 9),
      skewX: gsap.utils.random(-9, 9),
      duration: gsap.utils.random(0.2, 0.45),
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

// Starts `el` exactly where the clicked thing was, then lets it travel home.
// `tilt` is the rotation of el's parent, so the offset is measured in the right direction.
export function arrive(el, rect, tilt = 0) {
  const home = el.getBoundingClientRect()
  const dx = rect.left + rect.width / 2 - (home.left + home.width / 2)
  const dy = rect.top + rect.height / 2 - (home.top + home.height / 2)
  const a = (-tilt * Math.PI) / 180
  gsap.from(el, {
    x: dx * Math.cos(a) - dy * Math.sin(a),
    y: dx * Math.sin(a) + dy * Math.cos(a),
    scale: gsap.utils.clamp(0.25, 2.5, rect.width / home.width),
    duration: 0.7,
    ease: 'power3.inOut',
  })
}
