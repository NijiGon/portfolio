// Everything shown on the site lives here.
export const profile = {
  name: 'Matthew Emmanuel',
  role: 'Software Developer',
  tagline: 'I do stuff. Mostly behind the scenes.',
  about: [
    'I just do stuff. Mostly backend and platform work, with .NET doing the heavy lifting and Angular up front.',
    'Computer science graduate, building software professionally since 2024.',
  ],
  facts: [
    ['Working since', '2024'],
    ['Degree', 'Computer Science'],
  ],
}

// The Projects section stays hidden while this list is empty. Leave out `link` for private code.
export const projects = [
  { name: 'Beri Barang', summary: 'Back end for a goods-donation platform: collection centres, donated items, events and approvals.', tech: ['NestJS', 'TypeScript', 'Prisma'] },
  { name: 'Cerulean', summary: 'Attendance app with face liveness checks, location fencing and exportable reports.', tech: ['Node.js', 'Express', 'Prisma'] },
  { name: 'Quizzle', summary: 'Study materials by category, with quizzes, retakes and a profile.', tech: ['Laravel', 'PHP', 'htmx'], link: 'https://github.com/NijiGon/quizzle' },
  { name: 'Net Tools MCP', summary: 'Network diagnostic tools that AI assistants can call.', tech: ['TypeScript', 'MCP', 'Docker'] },
  { name: 'E-Grocery', summary: 'Online grocery shop with accounts, a cart and a language switch.', tech: ['Laravel', 'PHP'], link: 'https://github.com/NijiGon/e-grocery' },
]

// core: true makes a skill big and loud
export const skills = [
  { name: '.NET', core: true },
  { name: 'Angular', core: true },
  { name: 'PHP', core: true },
  { name: 'TypeScript', core: true },
  { name: 'Java' },
  { name: 'Go' },
  { name: 'Laravel' },
  { name: 'NestJS' },
  { name: 'RabbitMQ' },
  { name: 'Camunda' },
  { name: 'JasperReports' },
  { name: 'Prisma' },
]

// Words that scroll across the background
export const shouts = ['Take the request', 'Build it loud', 'Ship it', 'No boring pixels']

export const experience = [
  {
    when: '2024 – Now',
    title: 'Software Developer',
    points: [
      'Built reporting features: template editors, PDF output and a Java report engine integration.',
      'Made message processing more reliable with retries, duplicate handling and reworked batch jobs.',
      'Closed security gaps, including missing authentication, SQL injection and vulnerable packages.',
      'Upgraded services and front ends to .NET 10 and Angular 21.',
      'Worked on an internal invoice and payment-request app in PHP.',
    ],
  },
  { when: 'Degree', title: 'Computer Science', points: ['BINUS University'] },
]

export const contacts = [{ label: 'GitHub', value: 'github.com/NijiGon', href: 'https://github.com/NijiGon' }]
