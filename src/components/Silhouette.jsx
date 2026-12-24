// Original masked figure. Swap for <img src="..."> to use a photo.
export default function Silhouette() {
  return (
    <div className="silhouette" aria-hidden="true">
    <svg viewBox="0 0 300 380">
      <g className="figure">
      <path className="shadow" fill="#000" d="M134 8 236 66 256 190 228 232 284 380H-16l56-148-28-42L32 66Z" />
      <path fill="#fff" d="M150 8 252 66 272 190 244 232 300 380H0l56-148-28-42L48 66Z" />
      <path fill="#000" d="M150 26 236 76 254 186 214 236 282 380H18l68-144-40-50L64 76Z" />
      <path fill="#fff" d="M82 150 140 160 150 176 160 160 218 150 206 190 172 196 150 184 128 196 94 190Z" />
      <path className="eyes" fill="#e5001f" d="m98 164 34 6-12 14-18-3Zm104 0-34 6 12 14 18-3Z" />
      <path fill="#e5001f" d="m114 250 36 26 36-26-12 62-24 68-24-68Z" />
      </g>
    </svg>
    </div>
  )
}
