// Every sound is synthesized here: no audio files, nothing borrowed from the game.
export const muted = () => localStorage.getItem('sound') === 'off'

let context, master, noise

// A short tone that can slide in pitch.
function tone(ctx, out, t, { from, to = from, length, type = 'square', volume = 0.3 }) {
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()
  osc.type = type
  osc.frequency.setValueAtTime(from, t)
  osc.frequency.exponentialRampToValueAtTime(to, t + length)
  gain.gain.setValueAtTime(0.0001, t)
  gain.gain.exponentialRampToValueAtTime(volume, t + 0.006)
  gain.gain.exponentialRampToValueAtTime(0.0001, t + length)
  osc.connect(gain).connect(out)
  osc.start(t)
  osc.stop(t + length + 0.02)
}

// A swipe of filtered noise: the slash of a blade or a page.
function swish(ctx, out, t, { from, to, length, volume = 0.6, sharpness = 1.4 }) {
  if (noise?.sampleRate !== ctx.sampleRate) {
    noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate)
    const data = noise.getChannelData(0)
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1
  }
  const source = ctx.createBufferSource()
  const filter = ctx.createBiquadFilter()
  const gain = ctx.createGain()
  source.buffer = noise
  filter.type = 'bandpass'
  filter.Q.value = sharpness
  filter.frequency.setValueAtTime(from, t)
  filter.frequency.exponentialRampToValueAtTime(to, t + length)
  gain.gain.setValueAtTime(0.0001, t)
  gain.gain.exponentialRampToValueAtTime(volume, t + length * 0.3)
  gain.gain.exponentialRampToValueAtTime(0.0001, t + length)
  source.connect(filter).connect(gain).connect(out)
  source.start(t)
  source.stop(t + length + 0.02)
}

const notes = (ctx, out, t, list, gap, options) =>
  list.forEach((f, i) => tone(ctx, out, t + i * gap, { from: f, length: gap * 2.2, ...options }))

export const sounds = {
  // moving the cursor over something
  hover: (c, o, t) => tone(c, o, t, { from: 1250, to: 1700, length: 0.05, volume: 0.12 }),
  // skill tags and project cards
  card: (c, o, t) => (swish(c, o, t, { from: 2500, to: 5200, length: 0.07, volume: 0.25 }), tone(c, o, t, { from: 640, to: 860, length: 0.06, type: 'triangle', volume: 0.2 })),
  // opening a screen
  open: (c, o, t) => (swish(c, o, t, { from: 500, to: 5500, length: 0.26 }), tone(c, o, t + 0.05, { from: 180, to: 70, length: 0.2, type: 'sawtooth', volume: 0.22 }), notes(c, o, t + 0.1, [740, 1110], 0.05, { volume: 0.16 })),
  // going back to the menu
  back: (c, o, t) => (swish(c, o, t, { from: 4500, to: 450, length: 0.22 }), notes(c, o, t + 0.04, [880, 587], 0.06, { volume: 0.16 })),
  // pressing a button or link
  select: (c, o, t) => (swish(c, o, t, { from: 3500, to: 7000, length: 0.06, volume: 0.35 }), notes(c, o, t, [660, 990], 0.04, { volume: 0.22 })),
  // downloading the CV
  download: (c, o, t) => notes(c, o, t, [523, 659, 784, 1047], 0.075, { type: 'triangle', volume: 0.35 }),
  // tapping empty space, with the burst of stars
  spark: (c, o, t) => notes(c, o, t, [1568, 2093, 2637], 0.028, { type: 'triangle', volume: 0.16 }),
  // the guide
  tourOpen: (c, o, t) => (swish(c, o, t, { from: 900, to: 3800, length: 0.18, volume: 0.4 }), notes(c, o, t + 0.05, [494, 740, 988], 0.06, { volume: 0.18 })),
  tourNext: (c, o, t) => notes(c, o, t, [784, 1175], 0.045, { volume: 0.2 }),
  tourClose: (c, o, t) => notes(c, o, t, [988, 740, 494], 0.055, { volume: 0.18 }),
  talk: (c, o, t) => tone(c, o, t, { from: 300 + Math.random() * 140, length: 0.035, volume: 0.09 }),
  // switches
  on: (c, o, t) => notes(c, o, t, [587, 1175], 0.06, { volume: 0.22 }),
  off: (c, o, t) => notes(c, o, t, [587, 294], 0.06, { volume: 0.22 }),
}

// Browsers only allow audio after the visitor has clicked, tapped or pressed a key.
function unlock() {
  if (!context) {
    const Audio = window.AudioContext || window.webkitAudioContext
    if (!Audio) return
    context = new Audio()
    master = context.createGain()
    master.gain.value = 1.3
    master.connect(context.destination)
  }
  if (context.state === 'suspended') context.resume()
}

export function play(name) {
  if (muted() || !context || context.state === 'closed') return
  sounds[name](context, master, context.currentTime)
}

export function toggleSound() {
  const turningOn = muted()
  if (!turningOn) play('off')
  localStorage.setItem('sound', turningOn ? 'on' : 'off')
  if (turningOn) {
    unlock()
    play('on')
  }
}

const interactive = 'a, button, .chip, .project'

// Listens once for the whole page, so new screens and buttons are covered without extra wiring.
export function listen() {
  let over = null
  const enter = (e) => {
    const el = e.target.closest?.(interactive)
    if (el && el !== over) play(el.matches('.chip, .project') ? 'card' : 'hover')
    over = el
  }
  const pointerOver = (e) => e.pointerType !== 'touch' && enter(e)
  const focus = (e) => e.target.matches(':focus-visible') && enter(e)
  const click = (e) => {
    const el = e.target.closest?.(interactive)
    if (!el) return play('spark')
    // Screen changes have their own sound (below); so do the switches and the guide.
    if (el.matches('[href^="#/"], .sound, .guide, .motion, .tour-next, .tour-skip')) return
    if (el.matches('[download]')) play('download')
    else if (el.matches('.chip')) play('card')
    else play('select')
  }
  const screen = () => play(window.location.hash.replace(/^#\/?/, '') ? 'open' : 'back')

  window.addEventListener('pointerdown', unlock, true)
  window.addEventListener('keydown', unlock, true)
  document.addEventListener('pointerover', pointerOver)
  document.addEventListener('focusin', focus)
  document.addEventListener('click', click, true)
  window.addEventListener('hashchange', screen)
  return () => {
    window.removeEventListener('pointerdown', unlock, true)
    window.removeEventListener('keydown', unlock, true)
    document.removeEventListener('pointerover', pointerOver)
    document.removeEventListener('focusin', focus)
    document.removeEventListener('click', click, true)
    window.removeEventListener('hashchange', screen)
  }
}
