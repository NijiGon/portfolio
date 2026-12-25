import { projects } from './data.js'

// id = URL hash, label = themed name, plain = what a recruiter would call it
const all = [
  { id: 'about', icon: 'mask', label: 'Profile', plain: 'About me' },
  { id: 'skills', icon: 'bolt', label: 'Stats', plain: 'Skills' },
  { id: 'projects', icon: 'folder', label: 'Requests', plain: 'Projects' },
  { id: 'experience', icon: 'briefcase', label: 'Record', plain: 'Experience' },
  { id: 'contact', icon: 'card', label: 'Calling Card', plain: 'Contact' },
]

// No projects yet means no empty Projects screen.
export const sections = all.filter((s) => s.id !== 'projects' || projects.length > 0)
