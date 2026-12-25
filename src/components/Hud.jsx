import { useState } from 'react'
import { toggleMotion, still } from '../gsap.js'
import { muted, play, toggleSound } from '../sound.js'
import art from '../date.json'
import { cv } from '../data.js'
import Icon from './Icon.jsx'

const times = [[5, 'Late Night'], [11, 'Morning'], [15, 'Daytime'], [18, 'Afternoon'], [22, 'Evening'], [24, 'Late Night']]

// Digits side by side. Returns their outlines and total width, in artwork units (100 = one digit's height).
function number(value) {
  let x = 0
  const parts = [...String(value)].map((n) => {
    const glyph = art.digits[n]
    const part = { d: glyph.d, x }
    x += glyph.w + 4
    return part
  })
  return { parts, width: x - 4 }
}

// The game prints each piece in layers: an outer edge, an inner ring, then the face.
function Sticker({ d, transform, layers }) {
  return (
    <g transform={transform}>
      {layers.map(([colour, width], i) => (
        <path key={i} d={d} fill={colour} stroke={colour} strokeWidth={width} strokeLinejoin="miter" strokeMiterlimit="2.5" />
      ))}
    </g>
  )
}

const white = 'var(--white)'
const black = 'var(--black)'

// The visitor's own date and time of day, laid out like the game's calendar.
export function DateStamp() {
  const now = new Date()
  const weekday = now.toLocaleDateString('en-US', { weekday: 'long' })
  const time = times.find(([end]) => now.getHours() < end)[1]
  const night = now.getHours() < 5 || now.getHours() >= 18
  const month = number(now.getMonth() + 1)
  const day = number(now.getDate())

  const monthScale = 0.72
  const dayX = 40 + month.width * monthScale
  const dayEnd = dayX + day.width * 1.45
  const week = art.weekdays[now.getDay()]
  const clock = art.times[time]
  const outline = [[white, 27], [black, 18], [white, 0]]
  // Pieces in painting order. The big numeral goes under the month so their edges overlap like the game's.
  const digits = (n, x, y, scale) =>
    n.parts.map((p, i) => <Sticker key={i} d={p.d} transform={`translate(${x + p.x * scale} ${y}) scale(${scale})`} layers={outline.map(([c, w]) => [c, w / scale])} />)

  return (
    <div className="date">
      <span className="sr-only">{`${weekday} ${now.getMonth() + 1}/${now.getDate()}, ${time}`}</span>
      <svg viewBox={`-6 -26 ${dayEnd + 100} 280`} aria-hidden="true">
        {/* weather card */}
        <path d={`M${dayEnd - 8} 6 ${dayEnd + 82} -16 ${dayEnd + 66} 74 ${dayEnd - 16} 88Z`} fill={white} stroke={black} strokeWidth="7" />
        <g transform={`translate(${dayEnd + 34} 36)`} fill={black}>
          {night ? (
            <path d="M8-24A26 26 0 1 0 26 12 21 21 0 0 1 8-24Z" />
          ) : (
            <>
              <circle r="14" />
              <path d="M0-32 6-19h-12ZM0 32l-6-13h12ZM-32 0l13-6v12ZM32 0l-13 6v-12ZM-23-23l13 5-8 8ZM23 23l-13-5 8-8ZM23-23l-5 13-8-8ZM-23 23l5-13 8 8Z" />
            </>
          )}
        </g>
        {digits(day, dayX, 138, 1.45)}
        {/* slash */}
        <Sticker d={`M2 156 ${dayX - 12} 78 ${dayX - 2} 92 16 168Z`} layers={outline} />
        {digits(month, 12, 82, monthScale)}
        <Sticker
          d={week.d}
          transform={`translate(${Math.max(8, dayEnd - week.w * 0.6 + 26)} 176) scale(0.6)`}
          layers={[[black, 34], [now.getDay() === 0 ? 'var(--red)' : white, 20], [black, 0]]}
        />
        <Sticker d={clock.d} transform="translate(8 236) scale(0.46)" layers={[[black, 40], [white, 28], [black, 0]]} />
      </svg>
    </div>
  )
}

export function Prompts({ inMenu, touring, onGuide, onKeys }) {
  const [quiet, setQuiet] = useState(muted)
  return (
    <div className="prompts">
      <span className="key confirm"><b>↵</b> Confirm</span>
      {inMenu ? (
        <span className="key"><b>↕</b> Select</span>
      ) : (
        <>
          <span className="key"><b>◄►</b> Switch</span>
          <a className="key" href="#/"><b>Esc</b> Back</a>
        </>
      )}
      <button type="button" className="key keys-button" onClick={onKeys}>
        <b>?</b> <span className="word">Keys</span>
      </button>
      <a className="cv" href={cv} download>
        <Icon name="download" /> CV
      </a>
      <button type="button" className="motion guide" onClick={onGuide} aria-pressed={touring} aria-label={`Guided tour: ${touring ? 'on' : 'off'}`}>
        <span className="long">Guide: {touring ? 'on' : 'off'}</span>
        <span className="short">?</span>
      </button>
      <button
        type="button"
        className="motion sound"
        aria-pressed={!quiet}
        aria-label={`Sound effects: ${quiet ? 'off' : 'on'}`}
        onClick={() => {
          toggleSound()
          setQuiet(muted())
        }}
      >
        <Icon name={quiet ? 'mute' : 'sound'} />
        <span className="long">{quiet ? 'off' : 'on'}</span>
      </button>
      <button
        type="button"
        className="motion fx"
        aria-label={`Motion: ${still ? 'off' : 'on'}`}
        onClick={() => {
          play(still ? 'on' : 'off')
          toggleMotion()
        }}
      >
        <span className="long">Motion: {still ? 'off' : 'on'}</span>
        <span className="short">{still ? <s>FX</s> : 'FX'}</span>
      </button>
    </div>
  )
}
