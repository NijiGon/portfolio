// Everything shown on the site lives here.
export const profile = {
  name: 'Matthew Emmanuel',
  role: 'Software Developer',
  tagline: 'I keep the back end running.',
  about: [
    'I build the back-end systems nobody notices until they break: mostly .NET services, with Angular up front.',
    'Computer science graduate, working since 2024 on messaging reliability, .NET upgrades, API security and reporting.',
  ],
  facts: [
    ['Working since', '2024'],
    ['Services migrated', '29'],
    ['Queues moved', '34'],
    ['Degree', 'Computer Science'],
  ],
}

// The Projects section stays hidden while this list is empty. Leave out `link` for private code.
export const projects = [
  {
    name: 'Beri Barang',
    icon: 'heart',
    summary: 'Back end for a goods-donation platform, with Google sign-in, role-based permissions, collection centres, events, approvals and notifications.',
    tech: ['NestJS', 'Prisma', 'BullMQ', 'Firebase', 'Docker'],
  },
  {
    name: 'Cerulean',
    icon: 'eye',
    summary: 'Microsoft Teams attendance app that checks who and where, using face liveness and geofencing, and exports Excel reports.',
    tech: ['Node.js', 'Express', 'Prisma', 'Azure AD'],
  },
  {
    name: 'Quizzle',
    icon: 'book',
    summary: 'Study app with categorised materials, quizzes that track your mistakes, retakes and Google sign-in.',
    tech: ['Laravel', 'PHP', 'htmx'],
    link: 'https://github.com/NijiGon/quizzle',
  },
  {
    name: 'Net Tools MCP',
    icon: 'network',
    summary: 'MCP server that lets AI assistants run nine network diagnostics, from ping and traceroute to whois.',
    tech: ['TypeScript', 'MCP', 'Express', 'Docker'],
  },
  {
    name: 'E-Grocery',
    icon: 'cart',
    summary: 'Online grocery shop with role-based accounts, a cart, photo uploads and two languages.',
    tech: ['Laravel', 'PHP', 'Bootstrap'],
    link: 'https://github.com/NijiGon/e-grocery',
  },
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
      { icon: 'queue', title: 'Reliability', text: 'Moved 34 RabbitMQ queues, plus scheduled batch jobs, to hosted handlers across 29 back-end services, removing standalone processes that were single points of failure.' },
      { icon: 'bolt', title: 'Data integrity', text: 'Stopped duplicate message processing with database-backed de-duplication, and built retry and delivery limits into shared .NET libraries.' },
      { icon: 'upgrade', title: 'Modernisation', text: 'Upgraded services from .NET 6 to .NET 10 and front ends to Angular 21. A replacement serializer passed 4,924 value comparisons against the original with no failures.' },
      { icon: 'shield', title: 'Security', text: 'Closed API security gaps: missing authentication, SQL injection, server-side request forgery and vulnerable packages.' },
      { icon: 'gauge', title: 'Performance', text: 'Added OpenTelemetry tracing to diagnose a production slowdown, investigated memory and CPU spikes, and wrote a JMeter and k6 load-testing guide for Cloudflare R2.' },
      { icon: 'report', title: 'Reporting', text: 'Delivered configurable PDF report templates with headers, footers, tables and conditional columns, and integrated the JasperReports engine.' },
      { icon: 'check', title: 'Quality', text: 'Wrote Playwright API and UI test scenarios, and custom Sonar rules that catch the patterns behind past incidents.' },
      { icon: 'flow', title: 'Workflows', text: 'Added Camunda endpoints for signals and message correlation, so applications no longer call the workflow engine directly.' },
      { icon: 'receipt', title: 'Finance app', text: 'Extended an internal PHP payment-request app with custom approval flows covered by 139 automated tests, request revisions, payment-date estimates and PDF export fixes.' },
    ],
  },
  { when: 'Degree', title: 'Computer Science', points: [{ icon: 'cap', title: 'BINUS University', text: 'Computer science graduate.' }] },
]

export const contacts = [{ label: 'GitHub', value: 'github.com/NijiGon', href: 'https://github.com/NijiGon' }]

// Built by tools/cv/make.py into public/.
export const cv = './Matthew-Emmanuel-CV.pdf'
