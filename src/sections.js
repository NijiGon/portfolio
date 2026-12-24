import { projects } from './data.js'

// id = URL hash, label = themed name, plain = what a recruiter would call it
const all = [
  { id: 'about', label: 'Profile', plain: 'About me' },
  { id: 'skills', label: 'Stats', plain: 'Skills' },
  { id: 'projects', label: 'Requests', plain: 'Projects' },
  { id: 'experience', label: 'Record', plain: 'Experience' },
  { id: 'contact', label: 'Calling Card', plain: 'Contact' },
]

// No projects yet means no empty Projects screen.
export const sections = all.filter((s) => s.id !== 'projects' || projects.length > 0)
