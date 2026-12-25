// Print-shop dirt: ink splatters, halftone patches and scratches. All still, so it costs nothing to run.
const random = (seed) => () => (seed = (seed * 16807) % 2147483647) / 2147483647

// A ragged blot with flecks thrown off it, the same on every visit.
function splat(seed) {
  const next = random(seed)
  const blob = Array.from({ length: 26 }, (_, i) => {
    const a = (i / 26) * Math.PI * 2
    const r = i % 2 ? 22 + next() * 10 : 30 + next() * next() * 42
    return `${(100 + Math.cos(a) * r).toFixed(1)} ${(100 + Math.sin(a) * r).toFixed(1)}`
  })
  const flecks = Array.from({ length: 16 }, () => {
    const a = next() * Math.PI * 2
    const d = 62 + next() * 36
    const r = 1 + next() * next() * 8
    const x = 100 + Math.cos(a) * d
    const y = 100 + Math.sin(a) * d
    return `M${x - r} ${y}l${r} ${-r * 0.8} ${r} ${r * 0.9} ${-r * 0.7} ${r}Z`
  })
  return `M${blob.join('L')}Z${flecks.join('')}`
}

const splats = [splat(7), splat(41), splat(113)]

export default function Grit() {
  return (
    <>
      {splats.map((d, i) => (
        <svg key={i} className={`splat splat-${i}`} viewBox="0 0 200 200">
          <path d={d} />
        </svg>
      ))}
      <div className="dots dots-a" />
      <div className="dots dots-b" />
      <svg className="scratches" viewBox="0 0 100 100" preserveAspectRatio="none">
        <path d="M3 18 31 11M5 21 22 17M68 7l29 15M74 6l18 10M2 77l20 17M58 96l39-22M63 98l20-12M40 3l9 1M91 52l7 21" />
      </svg>
    </>
  )
}
