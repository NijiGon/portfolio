// Game-style lettering: several typefaces and both cases mixed inside one word.
// The choices are fixed by position, so a word always looks the same.
const lowered = new Set(['A', 'E', 'I', 'R', 'T', 'N'])

export function cut(char, index, seed = 0) {
  const n = index * 5 + seed * 3
  // The first letter stays a capital; some later ones drop to lower case.
  const lower = index > 0 && lowered.has(char.toUpperCase()) && (index + seed) % 2 === 1
  return { text: lower ? char.toLowerCase() : char.toUpperCase(), face: `f${n % 4}`, tilt: [-5, 3, -2, 6, -4, 2, 4][n % 7] }
}
