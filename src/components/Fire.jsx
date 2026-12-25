import { useRef } from 'react'
import { gsap, useGSAP, still } from '../gsap.js'

// Cel-shaded fire, the way it is hand-animated: pointed tongues that sway, stretch and throw off
// flamelets, filled flat in red and white with a black edge. Coordinates are those of the insignia
// drawing, on a canvas reaching past it (VIEW) so the flames can leap clear of the emblem.
const VIEW = { x: -120, y: -200, width: 840, height: 810 }

const vertex = `
attribute vec2 corner;
varying vec2 p;
void main() {
  p = vec2(${VIEW.x}.0 + (corner.x + 1.0) * ${VIEW.width / 2}.0, ${VIEW.y}.0 + (1.0 - corner.y) * ${VIEW.height / 2}.0);
  gl_Position = vec4(corner, 0.0, 1.0);
}`

// base x, base y, direction x, direction y, length, half width, phase
const tongues = [
  [150, 380, -0.62, -0.78, 215, 62, 0.0],
  [190, 290, -0.3, -0.95, 250, 66, 1.7],
  [265, 250, 0.02, -1.0, 330, 78, 3.1],
  [350, 250, 0.3, -0.95, 345, 74, 4.6],
  [420, 300, 0.62, -0.78, 300, 70, 0.9],
  [430, 370, 0.92, -0.4, 255, 60, 2.4],
  [400, 425, 0.98, 0.04, 190, 46, 5.2],
  [170, 430, -0.96, -0.2, 170, 46, 3.9],
]

const call = ([x, y, dx, dy, length, width, phase], i) => {
  const n = Math.hypot(dx, dy)
  const args = `vec2(${x}.0, ${y}.0), vec2(${(dx / n).toFixed(3)}, ${(dy / n).toFixed(3)})`
  return `
  outer = max(outer, tongue(${args}, ${length}.0, ${width}.0, ${phase.toFixed(1)}));` +
    // Only the upward tongues carry a white heart, which keeps the middle calm.
    (i >= 1 && i <= 3 ? `
  inner = max(inner, tongue(${args}, ${Math.round(length * 0.3)}.0, ${Math.round(width * 0.36)}.0, ${(phase + 2.2).toFixed(1)}));` : '')
}

const fragment = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
varying vec2 p;
uniform float time, soft; // soft: one screen pixel, in drawing units
// Wave phases, wrapped to one turn on the CPU. Phones may run shaders at low precision, where
// a big running clock mixed with a pixel's position rounds neighbours together into blocks.
uniform vec4 wave;

float hash(float n) { return fract(sin(n * 91.345) * 43758.5453); }
float wobble(float t) { float i = floor(t), f = fract(t); return mix(hash(i), hash(i + 1.0), f * f * (3.0 - 2.0 * f)); }

// Positive inside a tongue of flame, in drawing units.
float tongue(vec2 base, vec2 dir, float len, float width, float phase) {
  // Flames pull upward the further they get from their root.
  vec2 rel = p - base;
  float along = dot(rel, dir);
  float reach = len * (0.72 + 0.5 * wobble(time * 4.0 + phase * 7.0));
  float s = clamp(along / reach, 0.0, 1.0);
  rel.x -= s * s * 38.0;
  along = dot(rel, dir);
  float across = dot(rel, vec2(-dir.y, dir.x));
  // Waves travel from root to tip.
  across += sin(s * 8.0 - wave.x + phase) * 26.0 * s + sin(s * 17.0 - wave.y + phase * 2.0) * 9.0 * s;
  if (along < 0.0) return width - length(vec2(across, along));
  float w = width * pow(max(0.0, 1.0 - along / reach), 0.85);
  return along > reach ? -length(vec2(across, along - reach)) : w - abs(across);
}

// Small diamonds of flame that break off and rise.
float flamelet(float k) {
  float life = fract(time * (0.75 + 0.35 * hash(k)) + hash(k + 3.0));
  vec2 c = vec2(120.0 + 420.0 * hash(k + floor(time * (0.75 + 0.35 * hash(k)) + hash(k + 3.0))), 190.0 - 210.0 * life);
  c.x += sin(life * 9.0 + k) * 18.0 + life * 60.0;
  vec2 d = abs(p - c);
  return (1.0 - life) * 17.0 - (d.x + d.y * 0.45);
}

void main() {
  // Nothing burns out here, so skip the work.
  if (p.x < -40.0 || p.x > 650.0 || p.y > 530.0) { gl_FragColor = vec4(0.0); return; }
  // The body of the fire, behind the face, with a rippling edge.
  vec2 q = p - vec2(295.0, 362.0);
  float a = atan(q.y, q.x);
  float ripple = sin(a * 9.0 + wave.z) * 9.0 + sin(a * 15.0 - wave.w) * 6.0;
  float outer = (1.0 - length(q / vec2(178.0, 130.0))) * 130.0 + ripple;
  float inner = (1.0 - length((q - vec2(-6.0, 16.0)) / vec2(108.0, 74.0))) * 74.0 + ripple;
  ${tongues.map(call).join('')}
  for (int k = 0; k < 6; k++) outer = max(outer, flamelet(float(k) + 1.0));

  float edge = smoothstep(-soft, soft, outer + 18.0);
  float red = smoothstep(-soft, soft, outer);
  float white = smoothstep(-soft, soft, inner);
  vec3 colour = mix(mix(vec3(0.043), vec3(0.898, 0.0, 0.122), red), vec3(1.0), white);
  gl_FragColor = vec4(colour * edge, edge);
}`

export default function Fire() {
  const host = useRef(null)

  useGSAP(() => {
    if (still) return
    // A fresh canvas each time, so releasing its GPU context on the way out is safe.
    const canvas = document.createElement('canvas')
    const gl = canvas.getContext('webgl', { antialias: false })
    if (!gl) return // the drawn flames stay visible instead

    const program = gl.createProgram()
    for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]]) {
      const shader = gl.createShader(type)
      gl.shaderSource(shader, source)
      gl.compileShader(shader)
      gl.attachShader(program, shader)
    }
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return
    gl.useProgram(program)
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const corner = gl.getAttribLocation(program, 'corner')
    gl.enableVertexAttribArray(corner)
    gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0)
    const time = gl.getUniformLocation(program, 'time')
    const soft = gl.getUniformLocation(program, 'soft')
    const wave = gl.getUniformLocation(program, 'wave')

    host.current.append(canvas)
    host.current.parentElement.classList.add('on-fire')

    // Drawn at twice the size or more and scaled down by the browser, so edges stay crisp.
    const size = () => {
      const css = host.current.clientWidth
      const dpr = window.devicePixelRatio
      const width = Math.min(2400, Math.round(css * Math.min(Math.max(dpr, 2), 3)))
      if (width && width !== canvas.width) {
        canvas.width = width
        canvas.height = Math.round((width * VIEW.height) / VIEW.width)
        gl.viewport(0, 0, canvas.width, canvas.height)
        // Edges soften over about one screen pixel.
        gl.uniform1f(soft, (0.6 * VIEW.width) / Math.min(width, css * dpr))
      }
    }
    const draw = (seconds) => {
      size()
      gl.uniform1f(time, seconds % 600)
      gl.uniform4f(wave, ...[11, 17, 7, 10].map((speed) => (seconds * speed) % (2 * Math.PI)))
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    }
    gsap.ticker.add(draw)

    return () => {
      gsap.ticker.remove(draw)
      host.current?.parentElement.classList.remove('on-fire')
      canvas.remove()
      gl.getExtension('WEBGL_lose_context')?.loseContext()
    }
  })

  return <div ref={host} className="ins-fire" />
}
