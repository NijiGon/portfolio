import { useEffect, useRef, useState } from 'react'
import { gsap, useGSAP, still } from '../gsap.js'
import { sections } from '../sections.js'
import { animateInsignia } from '../motion.js'
import { play } from '../sound.js'
import { helpOpen } from '../keys.js'
import Avatar from './Avatar.jsx'

// The walkthrough: Matthew's insignia leads the visitor round the site in dialogue boxes.
const lines = [
  ['menu', "Hey, I'm Matthew. Welcome to my portfolio. Give me a minute and I'll show you around."],
  ['menu', 'This is the menu. Pick any screen yourself, or press Next and I will lead the way.'],
  ['about', "My profile. Short version: I build back-end systems, mostly in .NET, with Angular up front."],
  ['skills', 'My stats. The big ones are what I reach for first.'],
  ['projects', 'Requests I have taken on. The ones marked GitHub have code you can read.'],
  ['experience', 'My record at work: message queues moved, services upgraded, security gaps closed. The details are all here.'],
  ['contact', 'Last stop, my calling card. My GitHub is here and you can download my CV. The Guide button replays this tour.'],
]
const steps = lines.filter(([screen]) => screen === 'menu' || sections.some((s) => s.id === screen))
const stepFor = (screen) => Math.max(0, steps.findLastIndex(([s]) => s === screen))
const go = (screen) => (window.location.hash = screen === 'menu' ? '/' : `/${screen}`)

export default function Tour({ screen, fromStart, onClose }) {
  // A first visit to a link like #/experience starts there rather than dragging the visitor away.
  const [step, setStep] = useState(() => (fromStart || screen === 'menu' ? 0 : stepFor(screen)))
  const [typed, setTyped] = useState(0)
  const root = useRef(null)
  const nextButton = useRef(null)
  const [, text] = steps[step]
  const count = still ? text.length : Math.min(typed, text.length)
  const talking = count < text.length
  const last = step === steps.length - 1

  // If the visitor picks a screen themselves, talk about that one.
  useEffect(() => {
    if (steps[step][0] !== screen) {
      setTyped(0)
      setStep(stepFor(screen))
    }
  }, [screen])

  useEffect(() => {
    if (fromStart) go(steps[0][0])
    document.documentElement.classList.add('touring')
    return () => document.documentElement.classList.remove('touring')
  }, [])

  useEffect(() => nextButton.current.focus({ preventScroll: true }), [step])

  // A voice blip for every other letter typed.
  useEffect(() => {
    if (talking && count % 2 === 1) play('talk')
  }, [count])

  const next = () => {
    play('tourNext')
    if (talking) return setTyped(text.length) // first press finishes the sentence
    if (last) return onClose()
    setTyped(0)
    setStep(step + 1)
    go(steps[step + 1][0])
  }

  const back = () => {
    if (step === 0) return
    play('tourNext')
    setTyped(0)
    setStep(step - 1)
    go(steps[step - 1][0])
  }

  // Esc skips the tour; → / Enter / Space move on and ← goes back, wherever focus is.
  useEffect(() => {
    const onKey = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey || helpOpen()) return
      const onControl = e.target.closest?.('a, button')
      if (e.key === 'Escape') onClose()
      else if (e.key === 'ArrowRight') next()
      else if (e.key === 'ArrowLeft') back()
      else if ((e.key === 'Enter' || e.key === ' ') && !onControl) next()
      else return
      // Handled here, so the same key doesn't also switch screens behind the guide.
      e.preventDefault()
      e.stopPropagation()
    }
    window.addEventListener('keydown', onKey, true)
    return () => window.removeEventListener('keydown', onKey, true)
  })

  // Entrance, once.
  useGSAP(
    () => {
      if (still) return
      gsap.from('.tour-box', { y: 90, opacity: 0, skewX: -12, duration: 0.45, ease: 'back.out(1.6)' })
      animateInsignia()
    },
    { scope: root },
  )

  // Type the line out, nodding along while "speaking".
  useGSAP(
    () => {
      if (still) return
      const pen = { at: 0 }
      gsap.to(pen, {
        at: text.length,
        duration: text.length * 0.024,
        delay: 0.2,
        ease: 'none',
        // Never go backwards: "Next" may already have finished the sentence.
        onUpdate: () => setTyped((now) => Math.max(now, Math.round(pen.at))),
      })
      gsap.from('.tour-box', { scale: 1.04, duration: 0.3, ease: 'back.out(3)' })
    },
    { dependencies: [step], scope: root, revertOnUpdate: true },
  )

  useGSAP(
    () => {
      if (still || !talking) return
      gsap.to('.tour-face', { y: -9, rotation: 'random(-7, 7)', scale: 1.06, duration: 0.14, ease: 'sine.inOut', yoyo: true, repeat: -1, repeatRefresh: true })
    },
    { dependencies: [talking], scope: root, revertOnUpdate: true },
  )

  return (
    <section ref={root} className="tour" data-screen={screen} aria-label="Guided tour">
      <div className="tour-face" aria-hidden="true">
        <Avatar />
      </div>
      <div className="tour-box">
        <span className="tour-name">Matthew</span>
        <p aria-hidden="true">
          {text.slice(0, count)}
          {/* The rest is there, unseen, so the box doesn't resize while typing. */}
          <span className="unsaid">{text.slice(count)}</span>
        </p>
        <p className="sr-only" aria-live="polite">{text}</p>
        <div className="tour-actions">
          <span className="tour-count">{step + 1} / {steps.length}</span>
          {!last && (
            <button type="button" className="tour-skip" onClick={onClose}>
              Skip tour
            </button>
          )}
          <button type="button" className="tour-next" ref={nextButton} onClick={next}>
            {last && !talking ? 'Done' : 'Next ▼'}
          </button>
        </div>
      </div>
    </section>
  )
}
