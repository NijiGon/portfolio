import art from '../lettering.json'

// Game-style word artwork drawn by tools/lettering/make.py. Screen readers get the plain words.
export default function Lettering({ text }) {
  return (
    <span className="lettering">
      <span className="sr-only">{text}</span>
      {text.split(' ').map((word, i) => {
        const shapes = art[word]
        if (!shapes) return <span key={i} className="plain-word" aria-hidden="true">{word}</span>
        const [x, y, width, height] = shapes.box
        return (
          // 100 units in the artwork is one capital letter, so font-size sets the letter height.
          <svg key={i} className="word-art" viewBox={shapes.box.join(' ')} style={{ width: `${width / 100}em`, height: `${height / 100}em` }} aria-hidden="true">
            <path className="back" d={shapes.back} />
            {shapes.letters.map(([edge, face], n) => (
              <g className="letter" key={n}>
                <path className="edge" d={edge} />
                <path className="face" fillRule="evenodd" d={face} />
              </g>
            ))}
          </svg>
        )
      })}
    </span>
  )
}
