import art from '../avatar.svg'

// Matthew's insignia: beret, tassel and hexagonal glasses in flames (tools/avatar/make.py).
// The wrapper keeps the `silhouette` class that the animations and layout hook into.
export default function Avatar() {
  return (
    <div className="silhouette">
      <img src={art} alt="Matthew's insignia: a graduation beret and hexagonal glasses wreathed in flames" />
    </div>
  )
}
