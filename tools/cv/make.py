"""Writes the downloadable CV from src/data.js, laid out for applicant tracking systems:
one column, real text, standard headings and fonts, no graphics or tables.

    pip install reportlab
    python3 tools/cv/make.py
"""
import json, subprocess
from pathlib import Path
from xml.sax.saxutils import escape
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.platypus import KeepTogether, Paragraph, SimpleDocTemplate

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / 'public' / 'Matthew-Emmanuel-CV.pdf'
SITE = 'https://nijigon.github.io/portfolio/'

# Private contact details are not on the public site. To make a copy for applications, fill these in,
# run the script, and do not commit the result.
EMAIL = ''
PHONE = ''

data = json.loads(subprocess.check_output(
    ['node', '--input-type=module', '-e', "import * as d from './src/data.js'; console.log(JSON.stringify(d))"], cwd=ROOT))
profile = data['profile']

base = dict(fontName='Helvetica', fontSize=9.5, leading=12.2)
name = ParagraphStyle('name', fontName='Helvetica-Bold', fontSize=20, leading=24)
heading = ParagraphStyle('heading', fontName='Helvetica-Bold', fontSize=11.5, leading=14, spaceBefore=7, spaceAfter=3)
body = ParagraphStyle('body', **base)
job = ParagraphStyle('job', parent=body, fontName='Helvetica-Bold', spaceBefore=3)
bullet = ParagraphStyle('bullet', parent=body, leftIndent=12, bulletIndent=2, spaceAfter=1)

def p(text, style=body): return Paragraph(escape(text), style)
def b(text): return Paragraph(escape(text), bullet, bulletText='\u2022')
def link(url): return f'<a href="{url}">{url.replace("https://", "")}</a>'

story = [p(profile['name'], name), p(profile['role'])]
details = [x for x in (EMAIL, PHONE) if x] + [link(c['href']) for c in data['contacts']] + [link(SITE)]
story.append(Paragraph(' | '.join(details), body))

story += [p('SUMMARY', heading), p(
    'Software developer building back-end and platform systems since 2024, mainly in .NET with Angular front ends. '
    'Focused on messaging reliability, system modernisation and API security, with 181 merged pull requests across 61 repositories at work.')]

story.append(p('SKILLS', heading))
for label, items in [
    ('Languages', 'C#, TypeScript, JavaScript, PHP, Java, Go, SQL'),
    ('Frameworks', '.NET (6 and 10), ASP.NET, Entity Framework Core, Angular, Laravel, NestJS, Express, Prisma'),
    ('Messaging and workflow', 'RabbitMQ, Camunda, CIB seven'),
    ('Reporting and tools', 'JasperReports, PDF generation, Docker, Git, Redis, PostgreSQL'),
    ('Testing and observability', 'Playwright, API and UI automation, OpenTelemetry, JMeter, k6, SonarQube'),
]:
    story.append(Paragraph(f'<b>{label}:</b> {escape(items)}', body))

story.append(p('EXPERIENCE', heading))
role = data['experience'][0]
story.append(p(f'{role["title"]} | 2024 - Present', job))
story += [Paragraph(f"<b>{escape(point['title'])}:</b> {escape(point['text'])}", bullet, bulletText='\u2022') for point in role['points']]

story.append(p('PROJECTS', heading))
for project in data['projects']:
    head = escape(f'{project["name"]} | {", ".join(project["tech"])}')
    if project.get('link'):
        head += f' | {link(project["link"])}'
    story.append(KeepTogether([Paragraph(head, job), b(project['summary'])]))

story += [p('EDUCATION', heading), p('BINUS University', job), p('Computer Science')]

doc = SimpleDocTemplate(str(OUT), pagesize=A4, leftMargin=18*mm, rightMargin=18*mm, topMargin=12*mm, bottomMargin=12*mm,
                        title=f'{profile["name"]} - CV', author=profile['name'], subject=profile['role'], invariant=1)
doc.build(story)
print(OUT.relative_to(ROOT))
