// The markup is our own file, inlined so that src/motion.js can animate its pieces.
import art from '../avatar.svg?raw'

const label = "Matthew's insignia: a graduation beret and hexagonal glasses wreathed in flames"

// Matthew's insignia (tools/avatar/make.py). The wrapper keeps the `silhouette` class the layout hooks into.
export default function Avatar() {
  return <div className="silhouette" role="img" aria-label={label} dangerouslySetInnerHTML={{ __html: art }} />
}
