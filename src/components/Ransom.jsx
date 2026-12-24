// Cut-out "ransom note" lettering. Screen readers get the plain word.
const tilts = [-7, 4, -3, 6, -5, 2, 8, -4]

export default function Ransom({ text }) {
  let i = 0
  return (
    <span className="ransom">
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {text.split(' ').map((word, w) => (
          <span className="word" key={w}>
            {[...word].map((char, c) => {
              const n = i++
              return (
                <span key={c} className={`letter v${(n * 7 + w) % 3}`} style={{ rotate: `${tilts[n % tilts.length]}deg` }}>
                  {char}
                </span>
              )
            })}
          </span>
        ))}
      </span>
    </span>
  )
}
