import { useRef } from 'react'
import { gsap, useGSAP, still } from '../gsap.js'

// The single focal point of the design: one deep nested star with a few small ones in its orbit.
// It sits behind whatever matters on the current screen and glides there when the screen changes.
// Everything is drawn on one WebGL canvas, so it costs one layer.

// Where the focal point sits, as fractions of the screen: [wide screens, tall screens]
const places = {
  menu: [[0.74, 0.46], [0.7, 0.74]],
  about: [[0.2, 0.56], [0.5, 0.36]],
  skills: [[0.5, 0.44], [0.5, 0.46]],
  projects: [[0.82, 0.5], [0.8, 0.5]],
  experience: [[0.86, 0.62], [0.82, 0.7]],
  contact: [[0.5, 0.58], [0.5, 0.55]],
}

// [distance from the focal point (x, y as fractions of the long side), size, turn direction]
const satellites = [
  [-0.3, -0.24, 0.085, 1],
  [0.24, -0.2, 0.055, -1],
  [0.3, 0.2, 0.11, 1],
]

// Rings from the outside in, alternating black and red.
const RINGS = 13

// One ring is a solid star as triangles: x, y per vertex.
const shape = new Float32Array(
  Array.from({ length: 10 }, (_, i) => {
    const corner = (n) => {
      const r = n % 2 ? 0.52 : 1
      const a = (Math.PI / 5) * n - Math.PI / 2
      return [Math.cos(a) * r, Math.sin(a) * r]
    }
    return [0, 0, ...corner(i), ...corner(i + 1)]
  }).flat(),
)

const vertex = `
attribute vec2 point;
uniform vec2 centre, screen;
uniform float radius, angle, red;
varying float shade;
void main() {
  float c = cos(angle), s = sin(angle);
  vec2 p = centre + mat2(c, s, -s, c) * point * radius;
  gl_Position = vec4(p.x / screen.x * 2.0 - 1.0, 1.0 - p.y / screen.y * 2.0, 0.0, 1.0);
  shade = red;
}`

const fragment = `
precision mediump float;
varying float shade;
void main() {
  gl_FragColor = vec4(mix(vec3(0.043), vec3(0.72, 0.0, 0.1), shade), 1.0);
}`

function setUp(gl) {
  const program = gl.createProgram()
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]]) {
    const shader = gl.createShader(type)
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
  }
  gl.linkProgram(program)
  gl.useProgram(program)
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER, shape, gl.STATIC_DRAW)
  const point = gl.getAttribLocation(program, 'point')
  gl.enableVertexAttribArray(point)
  gl.vertexAttribPointer(point, 2, gl.FLOAT, false, 0, 0)
  return Object.fromEntries(['centre', 'screen', 'radius', 'angle', 'red'].map((n) => [n, gl.getUniformLocation(program, n)]))
}

const placeFor = (screen) => places[screen][window.innerHeight > window.innerWidth ? 1 : 0]

export default function Stars({ screen }) {
  const canvas = useRef(null)
  const focus = useRef(null)
  const redraw = useRef(() => {})
  focus.current ??= { x: placeFor(screen)[0], y: placeFor(screen)[1] }

  useGSAP((context, contextSafe) => {
    const el = canvas.current
    // Without WebGL the page simply keeps its black background.
    const gl = el.getContext('webgl', { alpha: false, antialias: true })
    if (!gl) return
    let at = setUp(gl)
    const pointer = { x: 0, y: 0 }
    const clock = { turn: 0, twist: 0 }

    const star = (x, y, radius, angle, red) => {
      gl.uniform2f(at.centre, x, y)
      gl.uniform1f(at.radius, radius)
      gl.uniform1f(at.angle, angle)
      gl.uniform1f(at.red, red)
      gl.drawArrays(gl.TRIANGLES, 0, shape.length / 2)
    }

    const draw = () => {
      const w = el.clientWidth
      const h = el.clientHeight
      const long = Math.max(w, h)
      const x = focus.current.x * w - pointer.x * 40
      const y = focus.current.y * h - pointer.y * 40
      gl.clearColor(0.043, 0.043, 0.043, 1)
      gl.clear(gl.COLOR_BUFFER_BIT)
      gl.uniform2f(at.screen, w, h)
      // Each ring turns a little further than the one outside it, so the whole star coils and uncoils.
      const twist = Math.sin(clock.twist) * 0.11
      for (let i = 0; i < RINGS; i++) {
        star(x, y, long * 1.25 * 0.8 ** i, clock.turn + i * twist, i % 2)
      }
      satellites.forEach(([dx, dy, size, way]) => {
        for (let i = 0; i < 4; i++) {
          star(x + dx * long, y + dy * long, size * long * [1, 0.76, 0.52, 0.28][i], clock.turn * 3 * way, [1, 0, 1, 0][i])
        }
      })
    }
    redraw.current = draw

    const resize = () => {
      // Flat shapes don't need full retina resolution, and fewer pixels are cheaper.
      const scale = Math.min(window.devicePixelRatio, 1.25)
      el.width = el.clientWidth * scale
      el.height = el.clientHeight * scale
      gl.viewport(0, 0, el.width, el.height)
      draw()
    }
    const lost = (e) => e.preventDefault()
    const restored = () => {
      at = setUp(gl)
      resize()
    }
    window.addEventListener('resize', resize)
    el.addEventListener('webglcontextlost', lost)
    el.addEventListener('webglcontextrestored', restored)
    resize()

    let move
    if (!still) {
      // A five-pointed star looks the same after a fifth of a turn, but the rings' twist hides the loop.
      gsap.to(clock, { turn: Math.PI * 2, duration: 36, ease: 'none', repeat: -1 })
      gsap.to(clock, { twist: Math.PI * 2, duration: 11, ease: 'none', repeat: -1 })
      const x = gsap.quickTo(pointer, 'x', { duration: 0.6, ease: 'power3' })
      const y = gsap.quickTo(pointer, 'y', { duration: 0.6, ease: 'power3' })
      move = contextSafe((e) => {
        x(e.clientX / window.innerWidth - 0.5)
        y(e.clientY / window.innerHeight - 0.5)
      })
      window.addEventListener('pointermove', move)
      gsap.ticker.add(draw)
    }

    return () => {
      gsap.ticker.remove(draw)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('resize', resize)
      el.removeEventListener('webglcontextlost', lost)
      el.removeEventListener('webglcontextrestored', restored)
    }
  })

  // Glide to the next screen's focal point.
  useGSAP(
    () => {
      const [x, y] = placeFor(screen)
      gsap.to(focus.current, { x, y, duration: still ? 0 : 1, ease: 'power3.inOut', overwrite: true, onUpdate: () => still && redraw.current() })
    },
    { dependencies: [screen] },
  )

  return <canvas ref={canvas} className="stars" />
}
