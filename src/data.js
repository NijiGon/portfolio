// Everything shown on the site lives here.
export const profile = {
  name: 'Matthew Emanuel',
  role: 'Software Developer',
  tagline: 'I do stuff. Mostly behind the scenes.',
  about: [
    'I just do stuff. Mostly internal projects, built with .NET, Go, PHP and Java.',
    'Computer science graduate with two years of work experience.',
  ],
  facts: [
    ['Experience', '2 years'],
    ['Degree', 'Computer Science'],
  ],
}

// The Projects section stays hidden while this list is empty. An entry looks like:
// { name: 'Name', rank: 'A', summary: 'What it does.', tech: ['Go'], link: 'https://...' }  (link is optional)
export const projects = []

// core: true makes a skill big and loud
export const skills = [
  { name: '.NET', core: true },
  { name: 'Go', core: true },
  { name: 'PHP', core: true },
  { name: 'Java', core: true },
]

// Words that scroll across the background
export const shouts = ['Take the request', 'Build it loud', 'Ship it', 'No boring pixels']

export const experience = [
  { when: '2 years', title: 'Software Developer', detail: 'Building internal projects with .NET, Go, PHP and Java.' },
  { when: 'Degree', title: 'Computer Science', detail: 'Computer science graduate.' },
]

export const contacts = [{ label: 'GitHub', value: 'github.com/NijiGon', href: 'https://github.com/NijiGon' }]
