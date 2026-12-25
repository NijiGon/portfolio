"""Draws src/avatar.svg: Matthew's insignia. A tipped beret, a loose tassel and hexagonal
glasses caught in hooked flames.

    python3 tools/avatar/make.py
"""
from pathlib import Path

INK, WHITE, RED, DEEP = '#0b0b0b', '#ffffff', '#e5001f', '#8d0f1f'

def P(d, fill):
    return f'<path d="{d}" fill="{fill}"/>'

# ---- the black mass everything sits in: ragged, with spikes flung off it ----
BACK = ('M96 300 L40 262 L118 262 C104 214 112 176 134 150 L92 92 L178 126 C222 92 286 72 342 78 L372 24 L384 84 '
        'C420 88 452 100 478 120 C500 116 530 92 574 44 C562 96 540 126 512 146 C524 176 528 200 520 224 C548 216 570 196 596 168 '
        'C590 236 562 268 530 282 C546 304 556 330 586 342 C552 360 524 352 508 338 C512 376 500 408 478 430 L520 486 L446 452 '
        'C418 474 392 484 362 490 L380 566 L326 500 C290 508 262 500 240 488 L170 556 L192 462 C162 444 144 424 134 402 L60 430 '
        'L116 368 C100 348 96 326 96 300 Z')

# ---- flames sweeping up and to the right, with hooked tips ----
RED_FLAME = ('M142 388 C108 348 118 300 158 276 C148 306 158 322 176 326 C168 282 196 250 240 244 C276 236 300 220 312 194 '
             'C322 222 312 240 298 252 C340 248 372 228 388 196 C398 224 390 246 374 258 C424 256 468 228 484 184 '
             'C492 156 514 136 556 126 C526 150 520 168 524 192 C530 226 512 250 486 262 C516 264 544 254 566 230 '
             'C560 274 528 298 490 298 C508 308 524 312 548 308 C524 338 492 342 468 332 C474 370 454 398 424 408 '
             'C436 390 436 376 428 366 C418 410 380 446 330 456 C344 440 346 428 340 418 C318 452 276 470 234 462 '
             'C192 456 160 430 142 388 Z')
WHITE_FLAME = ('M178 370 C166 342 174 316 196 304 C192 326 204 336 218 336 C212 302 236 280 272 276 C306 270 334 252 344 232 '
               'C352 254 344 270 334 280 C376 278 412 260 426 234 C434 254 428 272 416 282 C460 278 496 250 510 208 '
               'C516 238 500 266 474 282 C494 286 514 282 530 270 C516 298 486 312 458 308 C470 318 482 322 498 322 '
               'C476 340 448 338 432 326 C438 358 420 380 396 388 C406 372 404 362 398 354 C386 392 352 418 308 424 '
               'C320 410 320 400 314 392 C294 422 258 434 228 426 C204 418 186 398 178 370 Z')
EMBERS = ['M520 108 C536 96 540 82 538 68 C556 86 550 108 530 118 Z', 'M566 196 C578 192 588 182 592 172 C596 192 584 206 570 206 Z',
          'M106 318 C90 306 86 290 90 274 C98 292 110 298 120 300 Z', 'M502 372 C520 376 536 368 544 358 C540 384 520 392 504 386 Z',
          'M290 196 C282 178 286 162 298 150 C296 168 302 180 310 186 Z']

# ---- beret: tipped hard, red crown over a black band ----
BERET = ('M118 252 C92 224 92 194 114 166 L150 120 L226 90 L262 66 L322 78 C370 66 418 84 440 112 L470 132 L458 170 '
         'C448 182 434 182 420 176 C380 160 330 158 286 170 C232 184 186 206 150 248 C138 262 128 262 118 252 Z')
CROWN = ('M128 224 C112 204 120 184 136 168 L164 130 L232 102 L264 80 L320 92 C368 80 412 96 434 120 L456 136 L448 158 '
         'C404 138 340 134 282 148 C220 164 168 188 128 224 Z')
STREAKS = ['M188 150 L246 108 L232 140 Z', 'M262 130 L318 100 L300 128 Z', 'M356 104 L404 108 L432 130 C404 116 380 110 356 104 Z', 'M152 196 L190 160 L180 188 Z']
BRIM = 'M140 244 C180 204 232 180 286 168 C340 156 396 162 440 178 C384 176 322 180 262 198 C214 214 174 232 140 244 Z'

# ---- tassel: cord and fringe thrown by the movement ----
CORD = 'M262 76 C206 70 140 106 112 164 C96 198 74 214 50 214 L44 202 C66 200 82 184 96 154 C128 88 200 52 266 62 Z'
TASSEL = 'M66 196 L84 216 C78 248 84 272 100 300 L72 280 L70 312 L52 278 L36 300 C36 272 30 252 12 236 L40 236 C38 220 46 204 66 196 Z'
KNOT = 'M44 190 L74 180 L90 210 L60 224 Z'

def lens(d, inner):
    return [(d, INK, 'rim'), (inner, RED, 'glass')]

# ---- glasses: the only "face", drawn as the mask ----
FRAMES = ['M146 326 L178 278 L258 268 L292 304 L270 366 L188 384 Z', 'M314 298 L348 254 L424 244 L456 278 L436 334 L362 352 Z']
GLASS = ['M166 326 L188 292 L252 284 L274 308 L258 354 L196 366 Z', 'M332 296 L356 270 L416 262 L438 282 L424 322 L370 334 Z']
ARMS = 'M278 298 L304 282 L326 290 L320 308 L304 300 L286 314 Z M148 318 L84 318 L58 298 L94 302 L154 300 Z M446 266 L500 232 L548 228 L508 250 L456 290 Z'
GLINTS = ['M192 352 L240 286 L252 284 L206 356 Z', 'M352 322 L396 266 L406 264 L364 326 Z']
SLASH = ['M214 358 L262 294 L270 304 L232 355 Z', 'M374 326 L418 270 L428 274 L392 323 Z']

# ---- bow tie, torn at the ends ----
BOW = 'M292 470 L214 436 L232 472 L212 486 L240 494 L230 530 L294 492 L312 494 L380 520 L366 488 L394 478 L366 462 L382 424 L314 468 Z'
BOW_KNOT = 'M284 462 L320 458 L326 496 L290 502 Z'

# Every moving piece is a group with a class, which src/insignia.js animates.
def G(name, *items):
    return f'<g class="ins-{name}">' + ''.join(items) + '</g>'

def outline(d, colour, width):
    return f'<path d="{d}" fill="{colour}" stroke="{colour}" stroke-width="{width}" stroke-linejoin="miter" stroke-miterlimit="3"/>'

# sticker edge per piece (black rim, then white), so each edge travels with its piece
def rims(name, *shapes):
    return G(name, *[outline(d, INK, 30) for d in shapes]) , G(name, *[outline(d, WHITE, 16) for d in shapes])

pieces = [rims('back', BACK), rims('beret', BERET), rims('tassel', CORD, TASSEL, KNOT), rims('bow', BOW)]

glasses = [f'<path d="{f}" fill="{INK}" stroke="{WHITE}" stroke-width="9" stroke-linejoin="miter"/>' for f in FRAMES]
glasses.append(f'<path d="{ARMS}" fill="{INK}" stroke="{WHITE}" stroke-width="5"/>')
glasses += [P(d, RED) for d in GLASS]
# the glints sweep across, clipped to the lenses
glasses.append('<clipPath id="lenses">' + ''.join(f'<path d="{d}"/>' for d in GLASS) + '</clipPath>')
glasses.append('<g clip-path="url(#lenses)">' + G('glint', *[P(d, WHITE) for d in GLINTS], *[P(d, INK) for d in SLASH]) + '</g>')

# Back, flames, then everything in front. The front pieces carry their own rims, so they read against the fire.
def edged(name, *shapes):
    return [outline(d, INK, 30) for d in shapes] + [outline(d, WHITE, 16) for d in shapes]

art = [
    pieces[0][0], pieces[0][1],
    G('back', P(BACK, INK)),
    '<!--fire-->',
    G('flame-red', P(RED_FLAME, RED)),
    G('flame-white', P(WHITE_FLAME, WHITE)),
    '<!--/fire-->',
    *[G('ember', P(e, WHITE)) for e in EMBERS],
    G('beret', *edged('beret', BERET), P(BERET, INK), P(CROWN, RED), *[P(d, DEEP) for d in STREAKS], P(BRIM, WHITE)),
    G('tassel', *edged('tassel', CORD, TASSEL, KNOT), P(CORD, RED), P(TASSEL, RED), P(KNOT, WHITE)),
    G('glasses', *glasses),
    G('bow', *edged('bow', BOW), f'<path d="{BOW}" fill="{INK}" stroke="{WHITE}" stroke-width="8"/>', P(BOW_KNOT, RED)),
]

out = Path(__file__).resolve().parents[2] / 'src' / 'avatar.svg'
# the second view is the same drawing cropped to the glasses and beret, for the chat icon
out.write_text('<svg xmlns="http://www.w3.org/2000/svg" viewBox="-20 -10 640 620" width="640" height="620">'
               '<view id="face" viewBox="90 70 420 420"/>' + ''.join(art) + '</svg>')
