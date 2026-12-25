import { profile, skills, projects, experience, contacts } from '../data.js'
import Silhouette from '../components/Silhouette.jsx'

export function About() {
  return (
    <div className="about">
      <div className="portrait reveal">
        <Silhouette />
      </div>
      <div>
        {profile.about.map((p) => (
          <div key={p} className="dialogue reveal float">
            <span className="speaker">{profile.name.split(' ')[0]}</span>
            <p>{p}</p>
          </div>
        ))}
        <dl className="facts">
          {profile.facts.map(([k, v]) => (
            <div key={k} className="reveal float">
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  )
}

export function Skills() {
  return (
    <ul className="skills">
      {skills.map((s, i) => (
        <li key={s.name} className="reveal">
          <span className={`float chip c${i % 3}${s.core ? ' core' : ''}`} style={{ '--tilt': `${((i * 37) % 17) - 8}deg` }}>
            {s.name}
            {s.core && <span className="sr-only"> (core skill)</span>}
          </span>
        </li>
      ))}
    </ul>
  )
}

export function Projects() {
  return (
    <ul className="projects">
      {projects.map((p) => {
        // Private projects have nowhere to link to, so their card is not a link.
        const Card = p.link ? 'a' : 'div'
        return (
          <li key={p.name} className="reveal float">
            <Card className="project" {...(p.link && { href: p.link, target: '_blank', rel: 'noreferrer' })}>
              <h2>{p.name}</h2>
              <p>{p.summary}</p>
              <ul className="tags">
                {p.tech.map((t) => <li key={t}>{t}</li>)}
              </ul>
              <span className="go">{p.link ? 'Open on GitHub ►' : 'Private code'}</span>
            </Card>
          </li>
        )
      })}
    </ul>
  )
}

export function Experience() {
  return (
    <ol className="timeline">
      {experience.map((e) => (
        <li key={e.title + e.when} className="reveal">
          <span className="when float">{e.when}</span>
          <div className="panel">
            <h2>{e.title}</h2>
            <ul className="points">
              {e.points.map((point) => <li key={point}>{point}</li>)}
            </ul>
          </div>
        </li>
      ))}
    </ol>
  )
}

// The masked face used as a chat icon.
function Face() {
  return (
    <svg className="face" viewBox="0 0 60 60" aria-hidden="true">
      <path fill="#f7941d" d="M8 2h52l-8 56H0Z" />
      <path fill="#0b0b0b" d="M30 6 48 16l3 26-10 18H18L9 42l3-26Z" />
      <path fill="#fff" d="m13 26 14 2 3 3 3-3 14-2-3 11-9 1-5-3-5 3-9-1Z" />
    </svg>
  )
}

// A phone chat, the way the game delivers messages.
export function Contact() {
  return (
    <div className="phone reveal">
      <h2 className="phone-title">IM</h2>
      <ul>
        <li className="message">
          <Face />
          <p>Got something that needs doing?</p>
        </li>
        <li className="message">
          <Face />
          <p>Find me here.</p>
        </li>
        {contacts.map((c) => (
          <li key={c.label} className="message">
            <Face />
            <p>
              {c.label}:{' '}
              <a href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">{c.value}</a>
            </p>
          </li>
        ))}
      </ul>
    </div>
  )
}
