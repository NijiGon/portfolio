import { cut } from './Cut.jsx'

// Each letter on its own straight-edged block, mostly black and white with a rare red one.
// Screen readers get the plain word.
export default function Ransom({ text }) {
  return (
    <span className="ransom">
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {text.split(' ').map((word, w) => (
          <span className="word" key={w}>
            {[...word].map((char, c) => {
              const look = cut(char, c, w)
              // One red block near the middle of each word; the others alternate.
              const colour = c === Math.min(2, word.length - 1) ? 'v2' : `v${(c + w) % 2}`
              return (
                <span key={c} className={`letter ${colour} ${look.face} b${(c * 3 + w) % 4}`} style={{ rotate: `${look.tilt}deg` }}>
                  {look.text}
                </span>
              )
            })}
          </span>
        ))}
      </span>
    </span>
  )
}
