// Every sound is synthesized here: no audio files, nothing borrowed from the game.
// The palette is a small acid-jazz kit (electric piano, brass, upright bass, brushes and
// paper-and-blade percussion) rather than beeps.
export const muted = () => localStorage.getItem('sound') === 'off'

let context, master, noise

const hz = (midi) => 440 * 2 ** ((midi - 69) / 12)

// A gain that rises fast and dies away: the shape of anything struck.
function envelope(ctx, out, t, attack, length, volume) {
  const gain = ctx.createGain()
  gain.gain.setValueAtTime(0.0001, t)
  gain.gain.exponentialRampToValueAtTime(volume, t + attack)
  gain.gain.exponentialRampToValueAtTime(0.0001, t + length)
  gain.connect(out)
  return gain
}

function osc(ctx, out, t, type, frequency, length) {
  const node = ctx.createOscillator()
  node.type = type
  node.frequency.setValueAtTime(frequency, t)
  node.connect(out)
  node.start(t)
  node.stop(t + length + 0.02)
  return node
}

// Filtered noise: brushes, paper, slashes, cymbals. `sweep` lists the filter's path.
function hiss(ctx, out, t, { length, sweep, type = 'bandpass', q = 1, volume = 0.5, attack = 0.002 }) {
  if (noise?.sampleRate !== ctx.sampleRate) {
    noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate)
    const data = noise.getChannelData(0)
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1
  }
  const source = ctx.createBufferSource()
  const filter = ctx.createBiquadFilter()
  source.buffer = noise
  filter.type = type
  filter.Q.value = q
  filter.frequency.setValueAtTime(sweep[0], t)
  sweep.slice(1).forEach((f, i) => filter.frequency.exponentialRampToValueAtTime(f, t + (length * (i + 1)) / (sweep.length - 1)))
  source.connect(filter).connect(envelope(ctx, out, t, attack, length, volume))
  source.start(t, Math.random() * 0.4)
  source.stop(t + length + 0.02)
}

// Electric piano: a sine bent by a second one, bright when struck and mellowing as it rings.
function keys(ctx, out, t, midi, length, volume = 0.16) {
  const f = hz(midi)
  const gain = envelope(ctx, out, t, 0.004, length, volume)
  const carrier = osc(ctx, gain, t, 'sine', f, length)
  const depth = ctx.createGain()
  depth.gain.setValueAtTime(f * 2.2, t)
  depth.gain.exponentialRampToValueAtTime(f * 0.15, t + length * 0.7)
  depth.connect(carrier.frequency)
  osc(ctx, depth, t, 'sine', f, length)
  // the metal tine under the hammer
  osc(ctx, envelope(ctx, out, t, 0.002, 0.06, volume * 0.25), t, 'sine', f * 6.01, 0.06)
}

// A short brass section stab: detuned saws with the filter blaring open, then closing.
function brass(ctx, out, t, chord, length, volume = 0.07) {
  const filter = ctx.createBiquadFilter()
  filter.type = 'lowpass'
  filter.Q.value = 2.5
  filter.frequency.setValueAtTime(500, t)
  filter.frequency.exponentialRampToValueAtTime(4200, t + 0.03)
  filter.frequency.exponentialRampToValueAtTime(900, t + length)
  filter.connect(envelope(ctx, out, t, 0.012, length, volume))
  chord.forEach((midi) => [-9, 8].forEach((cents) => {
    osc(ctx, filter, t, 'sawtooth', hz(midi), length).detune.value = cents
  }))
}

// Plucked upright bass.
function bass(ctx, out, t, midi, length, volume = 0.3) {
  const filter = ctx.createBiquadFilter()
  filter.type = 'lowpass'
  filter.frequency.setValueAtTime(1100, t)
  filter.frequency.exponentialRampToValueAtTime(180, t + length)
  filter.connect(envelope(ctx, out, t, 0.006, length, volume))
  osc(ctx, filter, t, 'triangle', hz(midi), length)
}

function kick(ctx, out, t, volume = 0.45) {
  const body = osc(ctx, envelope(ctx, out, t, 0.002, 0.16, volume), t, 'sine', 160, 0.16)
  body.frequency.exponentialRampToValueAtTime(45, t + 0.12)
}

// Finger snap and rimshot: a burst of noise plus a woody knock.
function snap(ctx, out, t, volume = 0.5) {
  hiss(ctx, out, t, { length: 0.05, sweep: [2300, 1800], q: 1.6, volume })
  hiss(ctx, out, t, { length: 0.012, sweep: [7000, 7000], type: 'highpass', volume: volume * 0.6 })
}
function rim(ctx, out, t, volume = 0.3) {
  osc(ctx, envelope(ctx, out, t, 0.001, 0.035, volume), t, 'triangle', 1700, 0.035)
  hiss(ctx, out, t, { length: 0.03, sweep: [3200, 2600], q: 2, volume })
}

export const sounds = {
  // moving the cursor over something: a brush of paper
  hover: (c, o, t) => (hiss(c, o, t, { length: 0.035, sweep: [3800, 6500], type: 'highpass', volume: 0.3 }), rim(c, o, t, 0.12)),
  // skill tags and project cards: a card flicked off the deck
  card: (c, o, t) => (hiss(c, o, t, { length: 0.085, sweep: [1200, 5200], q: 2, volume: 0.35, attack: 0.02 }), snap(c, o, t + 0.07, 0.25)),
  // opening a screen: blade slash, kick and a minor-ninth brass stab
  open: (c, o, t) => {
    hiss(c, o, t, { length: 0.2, sweep: [500, 2600, 9000], q: 1.8, volume: 0.45, attack: 0.09 })
    kick(c, o, t + 0.13, 0.32)
    brass(c, o, t + 0.14, [57, 64, 67, 71, 72], 0.26, 0.048)
    hiss(c, o, t + 0.14, { length: 0.3, sweep: [8000, 6500], type: 'highpass', volume: 0.14 })
  },
  // going back: the slash reversed, a rimshot and the bass walking down
  back: (c, o, t) => {
    hiss(c, o, t, { length: 0.18, sweep: [8000, 2200, 400], q: 1.6, volume: 0.45, attack: 0.02 })
    rim(c, o, t + 0.09)
    bass(c, o, t + 0.05, 45, 0.14)
    bass(c, o, t + 0.15, 40, 0.28)
  },
  // pressing a button or link: snap and a two-note chord
  select: (c, o, t) => (snap(c, o, t), kick(c, o, t, 0.25), keys(c, o, t + 0.01, 76, 0.28), keys(c, o, t + 0.01, 83, 0.28, 0.1)),
  // downloading the CV: a rolled major ninth with a brass hit to finish
  download: (c, o, t) => {
    bass(c, o, t, 36, 0.5)
    ;[60, 64, 67, 71, 74].forEach((n, i) => keys(c, o, t + i * 0.06, n, 0.7 - i * 0.05, 0.13))
    snap(c, o, t + 0.34, 0.35)
    brass(c, o, t + 0.34, [72, 76, 79, 83], 0.3, 0.045)
  },
  // tapping empty space: brush and two high notes
  spark: (c, o, t) => (hiss(c, o, t, { length: 0.12, sweep: [6000, 9500], type: 'highpass', volume: 0.14, attack: 0.02 }), keys(c, o, t, 88, 0.22, 0.08), keys(c, o, t + 0.05, 95, 0.26, 0.07)),
  // the guide: a record scratch into a chord
  tourOpen: (c, o, t) => {
    hiss(c, o, t, { length: 0.22, sweep: [700, 3200, 900, 2600], q: 5, volume: 0.8, attack: 0.01 })
    bass(c, o, t + 0.2, 38, 0.4)
    ;[65, 69, 72, 76].forEach((n) => keys(c, o, t + 0.2, n, 0.6, 0.1))
  },
  // turning the page of its speech
  tourNext: (c, o, t) => (hiss(c, o, t, { length: 0.09, sweep: [900, 3000, 5500], q: 1.2, volume: 0.35, attack: 0.03 }), rim(c, o, t + 0.06, 0.22)),
  tourClose: (c, o, t) => {
    hiss(c, o, t, { length: 0.16, sweep: [5000, 700], q: 1.4, volume: 0.3, attack: 0.02 })
    ;[76, 71, 67, 62].forEach((n, i) => keys(c, o, t + i * 0.055, n, 0.35, 0.11))
  },
  // a soft knock under each pair of letters
  talk: (c, o, t) => hiss(c, o, t, { length: 0.028, sweep: [750 + Math.random() * 500, 700], q: 4, volume: 1.6 }),
  // switches
  on: (c, o, t) => (snap(c, o, t, 0.35), keys(c, o, t, 72, 0.2), keys(c, o, t + 0.08, 79, 0.35)),
  off: (c, o, t) => (keys(c, o, t, 79, 0.18), keys(c, o, t + 0.08, 72, 0.3), kick(c, o, t + 0.08, 0.25)),
}

// The room everything plays in: a touch of reverb, and a limiter so overlaps never crackle.
export function stage(ctx, destination) {
  const input = ctx.createGain()
  const limiter = ctx.createDynamicsCompressor()
  limiter.threshold.value = -10
  limiter.ratio.value = 8
  limiter.attack.value = 0.002
  limiter.release.value = 0.12
  limiter.connect(destination)

  const tail = ctx.createBuffer(2, Math.floor(ctx.sampleRate * 0.45), ctx.sampleRate)
  for (let channel = 0; channel < 2; channel++) {
    const data = tail.getChannelData(channel)
    for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length) ** 3
  }
  const room = ctx.createConvolver()
  const wet = ctx.createGain()
  room.buffer = tail
  wet.gain.value = 0.22
  input.connect(limiter)
  input.connect(room).connect(wet).connect(limiter)
  return input
}

// Browsers only allow audio after the visitor has clicked, tapped or pressed a key.
function unlock() {
  if (!context) {
    const Audio = window.AudioContext || window.webkitAudioContext
    if (!Audio) return
    context = new Audio()
    master = stage(context, context.destination)
    master.gain.value = 0.9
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
