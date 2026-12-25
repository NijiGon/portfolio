// Original flat glyphs on a 24 x 24 grid, drawn with hard corners to match the rest of the site.
const glyphs = {
  mask: 'M1 7l8 1 3 2 3-2 8-1-3 9-5 1-3-3-3 3-5-1ZM5 10l1 3 4 1 1-3ZM19 10l-6 1 1 3 4-1Z',
  bolt: 'M13 1 4 14h6l-2 9 12-15h-7l3-7Z',
  folder: 'M1 4h8l3 3h11v14H1ZM4 10v8h16v-8Z',
  briefcase: 'M8 2h8l1 4h6v15H1V6h6ZM10 5h4V4h-4ZM3 12h7v3h4v-3h7v-2H3Z',
  card: 'M1 5h22v14H1ZM12 7l1.5 3.5H17l-3 2.3 1.2 3.7-3.2-2.3-3.2 2.3L10 12.800 7 10.500h3.500Z',
  queue: 'M1 3h15v5H1ZM5 10h15v5H5ZM9 17h14v5H9Z',
  shield: 'M12 1 22 5l-2 11-8 7-8-7L2 5ZM7 11l4 6 7-9-2-2-5 6-2-3Z',
  report: 'M4 1h11l6 6v16H4ZM14 3v5h5ZM7 11h11v2H7ZM7 15h11v2H7ZM7 19h7v2H7Z',
  upgrade: 'M12 1l10 11h-6v5H8v-5H2ZM7 19h10v4H7Z',
  flow: 'M1 2h8v6H6v3h12v5h5v6h-8v-6h2v-3H6v3h3v6H1v-6h3v-8H1Z',
  receipt: 'M4 1l3 2 2-2 3 2 3-2 2 2 3-2v22l-3-2-2 2-3-2-3 2-2-2-3 2ZM8 7v2h8V7ZM8 11v2h8v-2ZM8 15v2h5v-2Z',
  cap: 'M12 3l12 6-12 6L0 9ZM5 14l7 4 7-4v5l-7 4-7-4ZM21 11h2v8h-2Z',
  chat: 'M2 3h20v14h-9l-7 5 1-5H2ZM6 8v2h12V8ZM6 12v2h8v-2Z',
  heart: 'M12 22 1 11 3 4l5-1 4 4 4-4 5 1 2 7Z',
  eye: 'M0 12 6 5h12l6 7-6 7H6ZM12 7l-5 5 5 5 5-5ZM12 10l2 2-2 2-2-2Z',
  book: 'M1 4l9-1 2 2 2-2 9 1v16l-9-1-2 2-2-2-9 1ZM4 7v10l6-1V6ZM14 6v10l6 1V7Z',
  network: 'M9 1h6v6h-2v4h7v6h3v6h-8v-6h3v-4H6v4h3v6H1v-6h3v-6h7V7H9Z',
  cart: 'M1 2h5l1 3h16l-3 11H8L5 5H1ZM8 18h4v4H8ZM16 18h4v4h-4Z',
  download: 'M9 1h6v10h5l-8 9-8-9h5ZM3 20h18v3H3Z',
  check: 'M3 2h18v20H3ZM7 12l-2 2 5 5 9-10-2-2-7 8Z',
  gauge: 'M12 3l11 9-2 9H3L1 12ZM11 17l6-9-3-1-5 8Z',
  search: 'M2 2h13l2 6-3 6 8 7-2 2-8-7-6 1-4-5ZM6 6v5l3 2h4l2-4-2-3Z',
  sound: 'M2 8h5l7-6v20l-7-6H2ZM16 8l3 4-3 4 2 1 4-5-4-5Z',
  mute: 'M2 8h5l7-6v20l-7-6H2ZM15 9l2-2 3 3 3-3 1 2-2 3 2 3-1 2-3-3-3 3-2-2 3-3Z',
  lock: 'M6 10V6l3-4h6l3 4v4h3v13H3V10ZM9 10h6V7l-1-2h-4L9 7ZM11 14v5h2v-5Z',
}

export default function Icon({ name, className = '' }) {
  return (
    <svg className={`icon ${className}`} viewBox="0 0 24 24" aria-hidden="true">
      <path fillRule="evenodd" d={glyphs[name]} />
    </svg>
  )
}

// The glyph on a tilted, hard-edged tile.
export function Badge({ name }) {
  return (
    <span className="badge" aria-hidden="true">
      <Icon name={name} />
    </span>
  )
}
