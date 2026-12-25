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
    ['Merged pull requests at work', '180+'],
    ['Degree', 'Computer Science'],
  ],
}

// The Projects section stays hidden while this list is empty. Leave out `link` for private code.
export const projects = [
  {
    name: 'Beri Barang',
    icon: 'heart',
    summary: 'NestJS back end for donating goods: sign-in with Google, roles and permissions, collection centres and their events, donated items, approval steps, email and notifications.',
    tech: ['NestJS', 'Prisma', 'BullMQ', 'Firebase', 'Docker'],
  },
  {
    name: 'Cerulean',
    icon: 'eye',
    summary: 'Attendance inside Microsoft Teams: single sign-on, face liveness and matching, a geofence check, photo metadata and Excel reports.',
    tech: ['Node.js', 'Express', 'Prisma', 'Azure AD'],
  },
  {
    name: 'Quizzle',
    icon: 'book',
    summary: 'Study app: materials grouped by category, quizzes that remember your mistakes, retakes and Google sign-in.',
    tech: ['Laravel', 'PHP', 'htmx'],
    link: 'https://github.com/NijiGon/quizzle',
  },
  {
    name: 'Net Tools MCP',
    icon: 'network',
    summary: 'A Model Context Protocol server giving AI assistants nine network tools, including ping, nslookup, traceroute, whois, curl and ssh.',
    tech: ['TypeScript', 'MCP', 'Express', 'Docker'],
  },
  {
    name: 'E-Grocery',
    icon: 'cart',
    summary: 'Grocery shop with accounts and roles, a cart, profile photo uploads and a two-language interface.',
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
      { icon: 'queue', title: 'Message queues', text: 'Moved RabbitMQ consumers and scheduled batch jobs in more than 20 back-end services off standalone processes into hosted handlers, removing single points of failure.' },
      { icon: 'bolt', title: 'Reliability', text: 'Built message de-duplication backed by a unique index, database-stored retry counts and separate retry and delivery limits into shared .NET libraries.' },
      { icon: 'report', title: 'PDF reporting', text: 'Built dynamic report templates: header, footer and table editors, data mappings, conditional columns and a JasperReports engine integration.' },
      { icon: 'upgrade', title: 'Upgrades', text: 'Ported .NET 6 services to .NET 10 and EF Core 10, replaced the removed BinaryFormatter with a byte-compatible serializer, and moved front ends to Angular 21.' },
      { icon: 'flow', title: 'Workflows', text: 'Added custom approval flows and Camunda endpoints for signals and message correlation, so applications stopped calling the engine directly.' },
      { icon: 'shield', title: 'Security', text: 'Hardened APIs with authentication and request validation, SQL injection prevention, an outbound request guard and patched packages.' },
      { icon: 'check', title: 'Testing', text: 'Wrote automated API and UI test scenarios for the report engine with Playwright, then added negative, search and paging cases from QE review.' },
      { icon: 'gauge', title: 'Performance', text: 'Added OpenTelemetry tracing to batch workers after a production slowdown, investigated memory and CPU spikes, and wrote a JMeter and k6 load-testing guide for Cloudflare R2.' },
      { icon: 'search', title: 'Code quality', text: 'Wrote custom Sonar rules that flag sync-over-async calls and circular dependencies, based on past incidents.' },
      { icon: 'receipt', title: 'Finance app', text: 'Worked on an internal PHP payment-request app: request revisions, split proposer roles, approval steps that skip the requester, payment-date estimates with cut-off and urgent rules, PDF export fixes and Docker setup.' },
    ],
  },
  { when: 'Degree', title: 'Computer Science', points: [{ icon: 'cap', title: 'BINUS University', text: 'Computer science graduate.' }] },
]

export const contacts = [{ label: 'GitHub', value: 'github.com/NijiGon', href: 'https://github.com/NijiGon' }]

// Built by tools/cv/make.py into public/.
export const cv = './Matthew-Emmanuel-CV.pdf'
