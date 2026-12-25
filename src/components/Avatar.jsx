import { useId } from 'react'
import Fire from './Fire.jsx'
// The markup is our own file, inlined so that src/motion.js can animate its pieces.
import art from '../avatar.svg?raw'

const label = "Matthew's insignia: a graduation beret and hexagonal glasses wreathed in flames"

// The drawing splits around its flames, so that the moving fire can sit between the two halves.
const [back, rest] = art.replace(/^<svg[^>]*>|<\/svg>$/g, '').replace(/<view[^>]*\/>/, '').split('<!--fire-->')
const [flames, front] = rest.split('<!--/fire-->')

const Layer = ({ name, shapes }) => (
  <svg className={`layer ${name}`} viewBox="-20 -10 640 620" aria-hidden="true" dangerouslySetInnerHTML={{ __html: shapes }} />
)

// Matthew's insignia (tools/avatar/make.py). The wrapper keeps the `silhouette` class the layout hooks into.
export default function Avatar() {
  // The guide shows a second copy, so ids inside the drawing must be unique per copy.
  const lenses = `lenses-${useId().replace(/:/g, '')}`
  const own = (shapes) => shapes.replaceAll('lenses', lenses)
  return (
    <div className="silhouette" role="img" aria-label={label}>
      <div className="insignia">
        <Layer name="ins-under" shapes={own(back)} />
        {/* Shown only when the live fire isn't: motion off, or no WebGL. */}
        <Layer name="ins-drawn-flames" shapes={own(flames)} />
        <Fire />
        <Layer name="ins-over" shapes={own(front)} />
      </div>
    </div>
  )
}
