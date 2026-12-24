import { gsap } from './gsap.js'

// Ransom letters twitch like stop motion. yPercent and skewX are untouched by the entrances.
export function jitter(selector) {
  gsap.to(selector, {
    yPercent: 'random(-9, 9)',
    skewX: 'random(-9, 9)',
    duration: 0.14,
    ease: 'steps(1)',
    repeat: -1,
    repeatRefresh: true,
    stagger: { each: 0.05, repeat: -1, repeatRefresh: true },
    delay: 1.2,
  })
}

// The masked figure bobs and blinks.
export function idleFigure() {
  gsap.to('.figure', { y: -12, duration: 1.4, ease: 'sine.inOut', yoyo: true, repeat: -1 })
  gsap.to('.eyes', { scaleY: 0.05, transformOrigin: '50% 50%', duration: 0.08, yoyo: true, repeat: -1, repeatDelay: 2.2 })
}
