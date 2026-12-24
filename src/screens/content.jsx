import { profile, skills, projects, experience, contacts } from '../data.js'
import Silhouette from '../components/Silhouette.jsx'

export function About() {
  return (
    <div className="about">
      <Silhouette />
      <div>
        {profile.about.map((p) => (
          <p key={p} className="panel reveal">{p}</p>
        ))}
        <dl className="facts">
          {profile.facts.map(([k, v]) => (
            <div key={k} className="reveal">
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
      {skills.map((s) => (
        <li key={s.name} className="reveal">
          <span className="skill-name">{s.name}</span>
          <span className="bar" role="img" aria-label={`${s.level} out of 10`}>
            {Array.from({ length: 10 }, (_, i) => (
              i < s.level ? <i key={i} /> : <b key={i} />
            ))}
          </span>
          <span className="rank" aria-hidden="true">{s.level}</span>
        </li>
      ))}
    </ul>
  )
}

export function Projects() {
  return (
    <ul className="projects">
      {projects.map((p) => (
        <li key={p.name} className="reveal">
          <a href={p.link} target="_blank" rel="noreferrer">
            <span className="stamp" title="Difficulty rank">{p.rank}</span>
            <h2>{p.name}</h2>
            <p>{p.summary}</p>
            <ul className="tags">
              {p.tech.map((t) => <li key={t}>{t}</li>)}
            </ul>
            <span className="go">Open project ►</span>
          </a>
        </li>
      ))}
    </ul>
  )
}

export function Experience() {
  return (
    <ol className="timeline">
      {experience.map((e) => (
        <li key={e.title + e.when} className="reveal">
          <span className="when">{e.when}</span>
          <div className="panel">
            <h2>{e.title}</h2>
            <h3>{e.place}</h3>
            <p>{e.detail}</p>
          </div>
        </li>
      ))}
    </ol>
  )
}

export function Contact() {
  return (
    <div className="card reveal">
      <h2>To whom it may concern</h2>
      <p>If you have a project that deserves some style, send word. I will take your request.</p>
      <ul>
        {contacts.map((c) => (
          <li key={c.label}>
            <span>{c.label}</span>
            <a href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">{c.value}</a>
          </li>
        ))}
      </ul>
    </div>
  )
}
