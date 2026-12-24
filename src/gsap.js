import gsap from 'gsap'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(useGSAP)

const saved = localStorage.getItem('motion')
// Read once: the toggle reloads the page, so every animation starts from a clean state.
export const still = saved ? saved === 'off' : window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function toggleMotion() {
  localStorage.setItem('motion', still ? 'on' : 'off')
  window.location.reload()
}

export { gsap, useGSAP }
