// Overlapping stars made of concentric red and black rings. Each one spins on its own.
const points = (r) =>
  Array.from({ length: 10 }, (_, i) => {
    const radius = i % 2 ? r * 0.5 : r
    const a = (Math.PI / 5) * i - Math.PI / 2
    return `${(Math.cos(a) * radius).toFixed(1)},${(Math.sin(a) * radius).toFixed(1)}`
  }).join(' ')

const rings = [100, 86, 70, 54, 38, 22].map(points)

// A loose 5 x 4 grid with fixed jitter, so the screen is covered and the layout never changes.
const stars = Array.from({ length: 20 }, (_, i) => ({
  left: (i % 5) * 25 + (((i * 37) % 13) - 6),
  top: Math.floor(i / 5) * 33 + (((i * 53) % 17) - 8),
  size: 26 + ((i * 29) % 22),
}))

export default function Stars() {
  // Spread across three layers for pointer parallax.
  return [0, 1, 2].map((layer) => (
    <div className="depth" key={layer}>
      {stars
        .filter((_, i) => i % 3 === layer)
        .map((s, i) => (
          <svg key={i} className="spin" viewBox="-104 -104 208 208" style={{ left: `${s.left}%`, top: `${s.top}%`, '--size': `${s.size}vmax` }}>
            {rings.map((p, ring) => (
              <polygon key={ring} points={p} className={ring % 2 ? 'ink' : 'blood'} />
            ))}
          </svg>
        ))}
    </div>
  ))
}
