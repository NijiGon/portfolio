import art from '../avatar.svg'

// Hand-drawn vector illustration of Matthew in graduation dress (tools/avatar/make.py).
// The wrapper keeps the `silhouette` class that the animations and layout hook into.
export default function Avatar() {
  return (
    <div className="silhouette">
      <img src={art} alt="Illustration of Matthew in a graduation beret and gown, arms crossed" />
    </div>
  )
}
