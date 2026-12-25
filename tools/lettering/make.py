"""Draws the site's game-style words and saves them to src/lettering.json.

    pip install fonttools shapely
    npm install
    python3 tools/lettering/make.py

Add a word to WORDS below if you change your name or a menu label (sections.js).
A word missing from the file is shown as plain text.
"""
import json, math, random
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.pens.recordingPen import DecomposingRecordingPen
from fontTools.pens.basePen import BasePen
from shapely.geometry import Polygon, MultiPolygon, box
from shapely.ops import unary_union
from shapely import affinity

ROOT = Path(__file__).resolve().parents[2]
B = f'{ROOT}/node_modules/@fontsource/'
def face(n, w): return TTFont(f'{B}{n}/files/{n}-latin-{w}-normal.woff')
F = {'cl': face('besley', 900), 'co': face('fraunces', 900), 'sl': face('alfa-slab-one', 400), 'ti': face('tinos', 700), 'fu': face('jost', 900)}

class Flat(BasePen):
    def __init__(s): super().__init__(None); s.rings = []
    def _moveTo(s, p): s.rings.append([p])
    def _lineTo(s, p): s.rings[-1].append(p)
    def _curveToOne(s, a, b, c):
        p = s.rings[-1][-1]
        for i in range(1, 9):
            t = i/8; u = 1-t
            s.rings[-1].append(tuple(u*u*u*p[k]+3*u*u*t*a[k]+3*u*t*t*b[k]+t*t*t*c[k] for k in (0, 1)))
    def _closePath(s): pass

def shape(ch, fk):
    font = F[fk]; gs = font.getGlyphSet()
    def rings(c):
        rec = DecomposingRecordingPen(gs); gs[font.getBestCmap()[ord(c)]].draw(rec)
        fl = Flat(); rec.replay(fl); return [r for r in fl.rings if len(r) > 2]
    g = Polygon()
    for r in sorted(rings(ch), key=lambda r: -Polygon(r).buffer(0).area):
        g = g.symmetric_difference(Polygon(r).buffer(0))
    cap = max(y for r in rings('H') for _, y in r)
    g = affinity.scale(g, 100/cap, 100/cap, origin=(0, 0))
    if fk == 'ti': g = g.buffer(2.2, join_style='mitre')
    return g

def parts(g): return list(getattr(g, 'geoms', [g]))

def star_hole(g):
    big = max(parts(g), key=lambda p: p.area)
    if not big.interiors: return g
    hole = max((Polygon(r) for r in big.interiors), key=lambda p: p.area)
    c = hole.representative_point(); x0, y0, x1, y1 = hole.bounds
    r = min(x1-x0, y1-y0)*.95
    s = Polygon([(c.x+(r if i % 2 == 0 else r*.42)*math.sin(math.pi*i/5), c.y+(r if i % 2 == 0 else r*.42)*math.cos(math.pi*i/5)) for i in range(10)])
    return g.union(hole).difference(s)

def path(g):
    g = g.simplify(0.3)                      # invisible at screen size, halves the file
    def ring(r): return 'M' + 'L'.join(f'{x:.1f} {-y:.1f}' for x, y in list(r.coords)[:-1]) + 'Z'
    return ''.join(ring(p.exterior) + ''.join(ring(i) for i in p.interiors) for p in parts(g) if not p.is_empty)

CYCLE = ['co', 'cl', 'sl', 'ti', 'fu']
def word(text, seed=0, tiles=(), hollow=(), stars=()):
    rnd = random.Random(f'{text}-{seed}')
    x = 0; layers = []; solids = []
    for i, ch in enumerate(text):
        if ch == ' ': x += 34; continue
        fk = CYCLE[(i*2 + seed + (i//3)) % 5]
        if ch in 'aetu' and fk == 'ti': fk = 'cl'
        size = 1.38 if i == 0 or text[i-1] == ' ' else rnd.choice([.74, .82, .9, 1.0, .78])
        if ch.islower(): size *= 1.16
        g = shape(ch, fk)
        g = affinity.scale(g, size*rnd.uniform(.9, 1.06), size, origin=(0, 0))
        g = affinity.rotate(g, rnd.uniform(-9, 9), origin='center')
        x0, y0, x1, _ = g.bounds
        g = affinity.translate(g, x - x0, rnd.uniform(-7, 9) - (8 if size > 1.2 else 0))
        if i in stars: g = star_hole(g)
        x0, y0, x1, y1 = g.bounds
        if i in tiles:
            j = lambda: rnd.uniform(-4, 4)
            tile = Polygon([(x0-6+j(), y0-6+j()), (x1+6+j(), y0-8+j()), (x1+7+j(), y1+7+j()), (x0-7+j(), y1+6+j())])
            layers.append((tile.buffer(5, join_style='mitre'), tile.difference(g)))
            solids.append(tile)
        elif i in hollow:
            layers.append((g.buffer(9, join_style='mitre'), g.buffer(4, join_style='mitre').difference(g.buffer(-3, join_style='mitre'))))
            solids.append(g.buffer(4))
        else:
            layers.append((g.buffer(5.5, join_style='mitre', mitre_limit=3), g))
            solids.append(g)
        x = x1 + (5 if i in tiles else -1.5)
    # One backing for the whole word, simplified into flat facets with hard corners.
    back = unary_union(solids).buffer(30, join_style='mitre', mitre_limit=1.6).buffer(-13, join_style='mitre')
    back = unary_union([Polygon(p.exterior) for p in parts(back)]).simplify(7)
    bx0, by0, bx1, by1 = back.bounds
    return {'box': [round(bx0-2), round(-by1-2), round(bx1-bx0+4), round(by1-by0+4)],
            'back': path(back), 'letters': [[path(e), path(f)] for e, f in layers]}

# text on the site: (art spelling, seed, tiled letters, hollow letters, starred letters)
WORDS = {
    'Matthew': ('MaTTHeW', 1, (3,), (), ()),
    'Emmanuel': ('EMMaNueL', 2, (), (4,), (3,)),
    'Profile': ('PRoFiLe', 0, (3,), (), (6,)),
    'Stats': ('STaTS', 3, (), (2,), (2,)),
    'Requests': ('ReQueSTS', 4, (), (6,), (4,)),
    'Record': ('ReCoRD', 2, (4,), (), (1,)),
    'Calling': ('CaLLiNG', 0, (2,), (), (1,)),
    'Card': ('CaRD', 1, (), (0,), (1,)),
}

# The date stamp: digit and word shapes, combined in the browser for today's date.
ANTON = TTFont(f'{B}anton/files/anton-latin-400-normal.woff')
F['an'] = ANTON
WEEKDAYS = ['SuNDaY', 'MoNDaY', 'TueSDaY', 'WeDNeSDaY', 'THuRSDaY', 'FRiDaY', 'SaTuRDaY']
TIMES = ['Morning', 'Daytime', 'Afternoon', 'Evening', 'Late Night']


def run(text, fk, gap):
    """One line of shapes on a shared baseline, with its total width."""
    x, out = 0, []
    for ch in text:
        if ch == ' ':
            x += 30
            continue
        g = shape(ch, fk)
        x0, _, x1, _ = g.bounds
        out.append(path(affinity.translate(g, x - x0, 0)))
        x += x1 - x0 + gap
    return {'d': ''.join(out), 'w': round(x - gap, 1)}


def date_art():
    return {
        'digits': [run(str(n), 'cl', 0) for n in range(10)],
        'weekdays': [run(w, 'an', 6) for w in WEEKDAYS],
        'times': {t: run(t, 'an', 5) for t in TIMES},
    }


if __name__ == '__main__':
    art = {name: word(*spec) for name, spec in WORDS.items()}
    out = ROOT / 'src' / 'lettering.json'
    out.write_text(json.dumps(art, separators=(',', ':')))
    print(f'{len(art)} words, {out.stat().st_size // 1024} kB')
    date = ROOT / 'src' / 'date.json'
    date.write_text(json.dumps(date_art(), separators=(',', ':')))
    print(f'date stamp, {date.stat().st_size // 1024} kB')
