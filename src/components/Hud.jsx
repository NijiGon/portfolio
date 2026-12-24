import { toggleMotion, still } from '../gsap.js'

const times = [[5, 'Late night'], [11, 'Morning'], [15, 'Daytime'], [18, 'Afternoon'], [22, 'Evening'], [24, 'Late night']]

// The visitor's own date and time of day, stacked like a game calendar.
export function DateStamp() {
  const now = new Date()
  const weekday = now.toLocaleDateString('en-US', { weekday: 'long' })
  const time = times.find(([end]) => now.getHours() < end)[1]
  const night = now.getHours() < 5 || now.getHours() >= 18
  return (
    <div className="date">
      <span className="sr-only">{`${weekday} ${now.getMonth() + 1}/${now.getDate()}, ${time}`}</span>
      <div aria-hidden="true">
        <span className="month">{now.getMonth() + 1}</span>
        <span className="day">{now.getDate()}</span>
        <svg className="sky" viewBox="-20 -20 40 40">
          {night ? (
            <path d="M6-14A15 15 0 1 0 14 8 12 12 0 0 1 6-14Z" />
          ) : (
            <>
              <circle r="8" />
              <path d="M0-19 3-12h-6ZM0 19l-3-7h6ZM-19 0l7-3v6ZM19 0l-7 3v-6ZM-13-13l7 3-4 4ZM13 13l-7-3 4-4ZM13-13l-3 7-4-4ZM-13 13l3-7 4 4Z" />
            </>
          )}
        </svg>
        <span className="weekday">{weekday}</span>
        <span className="time">{time}</span>
      </div>
    </div>
  )
}

export function Prompts({ inMenu }) {
  return (
    <div className="prompts">
      <span className="key"><b>↵</b> Confirm</span>
      {inMenu ? (
        <span className="key"><b>↕</b> Select</span>
      ) : (
        <a className="key" href="#/"><b>Esc</b> Back</a>
      )}
      <button type="button" className="motion" onClick={toggleMotion}>
        Motion: {still ? 'off' : 'on'}
      </button>
    </div>
  )
}
