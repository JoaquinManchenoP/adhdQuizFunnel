"""Draws the pictures for the four sub quizzes, and the results page's hero, into assets/quiz-art/,
and the wiki's into wiki/art/.

Same ink kit, people and colours as the guides (it imports them from
../emotionsGuide), so quizzes and guides look like one set. Every skill has
three versions: 0 = little strain, 1 = moderate, 2 = high. js/subquiz/art.js
picks one from the score. Run: python3 scripts/build-quiz-art.py [name ...]
"""
import math, os, random, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.dont_write_bytecode = True
sys.path.insert(0, os.path.join(os.path.dirname(ROOT), 'emotionsGuide'))
from gfx import *  # noqa: E402,F403  ink, fill, flat, oval, G, bust, head, little, box, dash, steps, flag, sun, mug, grey ...

OUT = os.path.join(ROOT, 'assets', 'quiz-art')
CREAM, PAPER, WOOD, SOIL, PALE = '#FFFAEA', '#FFFDF8', '#D9AC74', '#94614A', '#E9DFC9'
BLOB = [(30, 150), (70, 50), (190, 16), (320, 40), (380, 140), (350, 260), (200, 296), (70, 270)]
TINTS = {'y': ('#FFFAEA', '#FFEDB5'), 't': ('#DDF1EB', '#C6E7DC'), 'b': ('#E3EAFF', '#CBD6FC'), 'c': ('#FFE6DF', '#FFCFC4')}
# How `you` feels at each level.
FEEL = [dict(gz=(.4, 0), lid='smile', brow='up', mouth='smile'), dict(gz=(.5, .1), brow='skew', mouth='unsure'), dict(gz=(.4, .2), brow='worry', mouth='down', lid=.1)]


def bg(t, w=400, h=300):
    a, b = TINTS[t]
    return rect(0, 0, w, h, a) + fill([(x * w / 400, y * h / 300) for x, y in BLOB], b)
def ground(y, c=T, w=400, h=300, line=5):
    p = [(-10, y + 2), (w * .3, y - 2), (w * .65, y + 1), (w + 10, y - 1)]
    return flat([(-10, h + 10)] + cr(p) + [(w + 10, h + 10)], c) + ink(p, line, .6, .6)
def dashes(p, w=3.4, c='#A67A0C', closed=True, step=17):
    s = cr(p, closed, 14); s = s + s[:1] if closed else s; o = ''; run = [s[0]]; d = 0; on = True
    for a, b in zip(s, s[1:]):
        d += math.dist(a, b); run.append(b)
        if d >= step * (.6 if on else .4):
            if on and len(run) > 1: o += ink([run[0], run[len(run) // 2], run[-1]], w, .7, .6, c, .2)
            run = [b]; d = 0; on = not on
    return o
def sprout(x, y, k=1, flower=False):
    o = ink([(0, 0), (2, -16), (0, -34)], 5, .8, .7, D)
    leaf = lambda s: fill([(0, -30), (s * 8, -46), (s * 26, -50), (s * 24, -34), (s * 10, -27)], T) + ink([(0, -30), (s * 8, -46), (s * 26, -50), (s * 24, -34), (s * 10, -27), (0, -30)], 3.4, .5, .5)
    o += leaf(-1) + leaf(1)
    if flower:
        o = ink([(0, 0), (2, -30), (0, -66)], 5, .8, .7, D) + leaf(-1) + leaf(1)
        o += ''.join(oval(math.cos(a) * 13, -74 + math.sin(a) * 13, 9, 9, CO) for a in [i * 1.257 for i in range(5)]) + oval(0, -74, 8, 8, GO)
        o += ink([(math.cos(i * .63) * 21, -74 + math.sin(i * .63) * (21 if i % 2 else 19)) for i in range(11)], 3, .6, .6)
    return G(o, x, y, k)
def block(x, y, w, h, c, lw=4): return box([(x, y), (x + w, y), (x + w, y + h), (x, y + h)], c, lw)
def envelope(x, y, k=1, rot=0, c=PAPER):
    return G(box([(-44, -28), (44, -28), (44, 28), (-44, 28)], c, 4, (0, 0)) + ink([(-42, -26), (-14, 0), (0, 8), (14, 0), (42, -26)], 3.4, .5, .5) + oval(0, 5, 7, 7, CO), x, y, k, rot=rot)
def thought(x, y, w, h, c):
    """Thought cloud: a soft rounded shape with a bumpy edge."""
    p = []
    for i in range(40):
        q = i * math.pi / 20; r = 1 + .045 * math.cos(q * 10); sx, sy = math.cos(q), math.sin(q)
        p.append((x + w / 2 * r * math.copysign(abs(sx) ** .7, sx), y + h / 2 * r * math.copysign(abs(sy) ** .7, sy)))
    return flat(p, c) + ink(p + p[:1], 4.2, .2, .2)
def bubble(x, y, w, h, c=PAPER, tail=1, lw=4.2):
    """Speech bubble centred on x, y. tail: -1 points down left, 1 down right."""
    a, b = w / 2, h / 2
    p = [(-a, -b * .5), (-a * .7, -b), (a * .7, -b), (a, -b * .5), (a, b * .5), (a * .7, b), (-a * .7, b), (-a, b * .5)]
    t = [(tail * a * .15, b - 3), (tail * a * .42, b + min(26, h * .4)), (tail * a * .5, b - 3)]
    return G(fill(p, c) + ink(p + p[:1], lw, .7, .7) + flat([(t[0][0], b - 6), t[1], (t[2][0], b - 6)], c) + ink([(t[0][0], b - 1), t[1], (t[2][0], b - 1)], lw, .6, .6), x, y)
def line(x, y, w, c='#A79A92', lw=3.4): return ink([(x, y), (x + w / 2, y - 1.2), (x + w, y + .6)], lw, .5, .4, c)
def water(y, c='#CFE8F2', w=400, h=300, amp=4, n=4, line=4):
    p = [(-10 + (w + 20) * i / (n * 2), y + (amp if i % 2 else -amp)) for i in range(n * 2 + 1)]
    return flat([(-10, h + 10)] + cr(p) + [(w + 10, h + 10)], c) + ink(p, line, .6, .6)


# ---------------- Growth: here level 2 = little strength ----------------
def growth_belief(v):  # the ground you stand on
    n = [5, 3, 1][v]; o = bg('y') + ground(276); y = 276; C = [GO, T, Y, CO, B]
    for i in range(n):
        w = 190 - i * 14; y -= 25; o += block(200 - w / 2 + [0, 5, -4, 4, -2][i], y, w, 25, C[i])
    return o + G(little('you', **FEEL[v]), 200, y, 1.22), ['Someone stands high on five solid blocks, smiling.', 'Someone stands on three blocks, a little unsure.', 'Someone stands on a single block, worried.'][v]
def growth_habits(v):  # stepping stones, some missing
    P = [(52, 262, 1.1), (118, 238, 1), (178, 262, 1), (240, 236, .95), (292, 204, .85), (240, 172, .75), (296, 146, .7)]
    miss = [[5], [2, 5], [2, 3, 4, 5]][v]; me = [4, 1, 1][v]
    o = rect(0, 0, 400, 300, CREAM) + sun(80, 52, 17) + water(118, amp=2, n=5) + fill([(262, 128), (300, 104), (360, 96), (420, 100), (420, 134), (340, 142)], T) + ink([(262, 128), (300, 104), (360, 96), (410, 99)], 4.4, .5, .5) + flag(350, 104, .8)
    o += ''.join(ink([(x, y), (x + 9, y - 4), (x + 18, y), (x + 27, y + 4), (x + 36, y)], 2.8, .2, .2, '#fff') for x, y in ((40, 160), (130, 178), (330, 240), (110, 290), (350, 186), (66, 210), (196, 146)))
    for i in sorted(range(7), key=lambda i: P[i][1]):
        x, y, k = P[i]; q = [(x + a * k, y + b * k) for a, b in ((-34, 2), (-22, -9), (2, -12), (26, -9), (35, 2), (25, 11), (0, 14), (-26, 11))]
        if i in miss: o += fill(q, '#fff', .55) + dashes(q); continue
        o += fill([(a, b + 8 * k) for a, b in q], shade(GO, .8)) + fill(q, Y if i % 2 else GO) + ink(q + q[:1], 3.8, .6, .6) + ink([(x - 33 * k, y + 8 * k), (x - 24 * k, y + 20 * k), (x, y + 23 * k), (x + 24 * k, y + 20 * k), (x + 34 * k, y + 8 * k)], 3.4, .4, .4)
        if i == me: o += G(little('you', **FEEL[v]), x, y + 1, .95 * k)
    return o, ['Stepping stones cross the water to a flag. One is missing, and the person is already most of the way over.', 'Stepping stones cross the water to a flag. Two are missing, and the person has stopped before a gap.', 'Stepping stones cross the water to a flag. Four in a row are missing, and the person has stopped early on.'][v]
def growth_setbacks(v):  # a dip and the climb out of it
    d = [46, 88, 132][v]; b = 136 + d
    p = [(-10, 137), (50, 134), (98, 138), (150, 138 + d * .7), (196, b), (246, 138 + d * .72), (304, 138), (350, 133), (410, 136)]
    o = rect(0, 0, 400, 300, '#FFFAEA') + fill([(20, 130), (70, 40), (200, 10), (330, 34), (390, 130), (330, 310), (70, 310)], '#FFEDB5') + sun(66, 50, 17) + flat([(-10, 310)] + cr(p) + [(410, 310)], T) + ink(p, 5.2, .6, .6) + flag(338, 137, .82)
    x, y = [(283, 158 if v else 153), (250, 136 + d * .68), (196, b)][v]
    o += dashes([(100, 122), (150, 122 + d * .7), (194, b - 18)][:3], 3.2, '#A67A0C', False) if v < 2 else ''
    return o + G(little('you', **FEEL[v]), x, y, .98), ['A shallow dip in a path. The person is already out of it, near the flag.', 'A dip in a path. The person is climbing back up towards the flag.', 'A deep dip in a path. The person is at the bottom, and the flag is up on the far side.'][v]
def growth_direction(v):  # paths across the same field
    o = rect(0, 0, 400, 300, '#D6EDF5') + sun(272, 40, 15) + ground(92, T)
    ends = [(66, 98), (200, 95), (334, 98)]; open_ = [[1], [0, 2], []][v]
    for i, (x, y) in enumerate(ends):
        m = (200 + (x - 200) * .45, 178); L = [(172, 300), (m[0] - 21, m[1]), (x - 8, y)]; R = [(228, 300), (m[0] + 21, m[1]), (x + 8, y)]
        if i in open_: o += flat(cr(L) + cr(R)[::-1], SA) + ink(L, 4, .6, .5) + ink(R, 4, .6, .5) + flag(x + 4, y + 2, .72)
        else: o += flat(cr(L) + cr(R)[::-1], '#fff', .18) + dashes(L, 3.2, '#2D9C8F', False) + dashes(R, 3.2, '#2D9C8F', False)
    k = [dict(gz=(.1, -.7), brow='up', mouth='smile'), dict(gz=(.8, -.4), brow='skew', mouth='unsure'), dict(gz=(-.6, -.4), brow='worry', mouth='unsure')][v]
    return o + G(bust('you', tilt=[0, 4, -5][v], **k), 200, 226, .56), ['One clear path crosses a field to a flag, and the person in front looks up at it.', 'Two clear paths cross a field to two flags, and the person in front cannot choose.', 'Three faint paths cross a field with no flag at the end, and the person in front looks lost.'][v]
def ghost(x, y, k):
    e = [(math.cos(a * math.pi / 5) * 54, math.sin(a * math.pi / 5) * 74) for a in range(10)]; e = [(x + a * k, y + b * k) for a, b in e]
    s = [(x + a * k, y + b * k) for a, b in ((-108, 460), (-106, 166), (-88, 122), (-40, 98), (0, 100), (40, 98), (88, 122), (106, 166), (108, 460))]
    return flat(cr(s), '#E6F5F0') + fill(e, '#F3FAF7') + dashes(s, 3.4, '#2D9C8F', False) + dashes(e, 3.4, '#2D9C8F')
def growth_support(v):  # the people in your corner
    o = bg('t'); there = [[0, 1, 2, 3], [0], []][v]
    A = [('friend', dict(gz=(.8, .1), brow='up', mouth='smile'), 64, 172, .56, 0), ('red', dict(gz=(.8, .1), brow='calm', mouth='smile'), 336, 172, .56, 1), ('spec', dict(gz=(.6, .3), brow='calm', mouth='soft'), 122, 84, .46, 0), ('boss', dict(gz=(.6, .3), brow='up', mouth='smile'), 280, 84, .46, 1)]
    for i in (2, 3, 0, 1):
        w, e, x, y, k, fl = A[i]; o += (G(bust(w, **e), x, y, k, bool(fl)) + (rect(x - 110 * k, y + 330 * k, 220 * k, 90, CAST[w]['top']) if i > 1 else '')) if i in there else ghost(x, y, k)
    return o + G(bust('you', tilt=[4, 0, 0][v], **FEEL[v]), 200, 168, .78), ['Someone smiles with four people around them.', 'Someone has one person beside them. Three more places are only dotted outlines.', 'Someone looks worried and alone. The four places around them are only dotted outlines.'][v]
def growth_hidden(v):  # ten beds, some with the seed still in its packet
    packed = [{3, 6}, {1, 3, 4, 6, 8}, {0, 1, 3, 4, 5, 6, 8, 9}][v]
    o = rect(0, 0, 650, 300, '#D6EDF5') + sun(70, 46, 17) + ground(112, T, 650, 300)
    o += block(28, 138, 420, 146, SOIL, 5) + ink([(32, 212), (236, 209), (446, 213)], 3.4, .5, .5, '#784835')
    for i in range(10):
        x, y = 76 + (i % 5) * 81, 196 + (i // 5) * 74
        o += oval(x, y - 2, 25, 7, '#784835')
        if i in packed: o += box([(x - 19, y - 54), (x + 19, y - 54), (x + 19, y - 2), (x - 19, y - 2)], SA, 3.6, (0, 0)) + flat([(x - 17, y - 52), (x + 17, y - 52), (x + 17, y - 42), (x - 17, y - 42)], CO) + ink([(x - 18, y - 41), (x, y - 42), (x + 18, y - 41)], 2.6, .5, .5) + sprout(x, y - 8, .42)
        else: o += sprout(x, y, .95)
    return o + G(bust('you', tilt=[4, 0, 5][v], **[FEEL[0], dict(gz=(.7, .7), brow='skew', mouth='unsure'), dict(gz=(.7, .8), lid=.2, brow='sad', mouth='flat')][v]), 548, 158, .8, True), [f'Ten small garden beds. {len(packed)} still have an unopened seed packet, and {10 - len(packed)} have a young plant.'][0]
def growth_hero():
    o = fill([(20, 170), (60, 60), (190, 14), (330, 40), (390, 150), (360, 270), (200, 292), (60, 276)], '#C6E7DC') + sun(84, 64, 20)
    o += ink([(20, 280), (200, 277), (386, 281)], 5, .3, .3) + steps(112, 278, 4, 66, 38, True, 4.4)
    o += sprout(148, 240, .55) + sprout(280, 164, .95) + sprout(344, 126, 1.05, True)
    return o + G(little('you', gz=(.8, -.5), brow='up', mouth='smile'), 211, 202, 1.02), ''


# ---------------- Relationships ----------------
def relationships_listen(v):  # what one says, and how much of it arrives
    o = bg('b'); gone = [set(), {2, 5, 6, 9}, {1, 2, 4, 5, 6, 8, 9, 10}][v]
    o += G(bust('long', gz=(.9, .1), brow=['up', 'calm', 'sad'][v], mouth='talk'), 88, 190, .72)
    e = [dict(gz=(.9, .1), brow='calm', mouth='soft'), dict(gz=(.2, .5), lid=.2, brow='calm', mouth='flat'), dict(gz=(-.7, -.8), brow='up', mouth='flat')][v]
    o += G(bust('you', tilt=[4, 0, -6][v], **e), 312, 190, .72, True) + bubble(200, 58, 210, 92, PAPER, -1)
    for i in range(12):
        x, y = 114 + (i % 4) * 45, 34 + (i // 4) * 22; o += line(x, y, 34, '#3D4878', 5) if i not in gone else line(x, y, 34, '#E3E7F0', 4)
    return o, ['One person talks and the other listens. Every line in the speech bubble is there.', 'One person talks and the other half listens. A few lines in the speech bubble have faded.', 'One person talks while the other looks away. Most of the lines in the speech bubble have faded.'][v]
def relationships_contact(v):  # letters you meant to send
    n = [2, 6, 12][v]; o = bg('y') + G(bust('you', tilt=[3, 0, 5][v], **[FEEL[0], dict(gz=(.1, .9), brow='skew', mouth='unsure'), dict(gz=(.1, .9), brow='worry', mouth='unsure')][v]), 200, 118, .84)
    o += flat([(-6, 232), (406, 230), (406, 306), (-6, 306)], WOOD) + ink([(-6, 232), (200, 229), (406, 231)], 5, .6, .6)
    S = [(150, 262, -7), (250, 264, 6), (200, 240, 3), (96, 252, 9), (304, 250, -8), (156, 228, -10), (246, 226, 9), (204, 210, -4), (108, 220, 6), (296, 218, 8), (164, 194, 8), (240, 192, -7)]
    return o + ''.join(envelope(x, y, .92, r, [PAPER, SA][i % 2]) for i, (x, y, r) in enumerate(S[:n])), ['Two unsent letters on a table in front of a smiling person.', 'Six unsent letters on a table in front of an unsure person.', 'A heap of unsent letters hides half of a worried person.'][v]
def relationships_promises(v):  # a month of small promises
    n = [3, 10, 18][v]; order = [8, 21, 15, 3, 26, 12, 18, 6, 24, 29, 10, 1, 17, 22, 5, 13, 27, 19]; miss = set(order[:n])
    o = bg('c') + block(26, 40, 226, 226, PAPER, 5) + flat([(26, 40), (252, 40), (252, 76), (26, 76)], CO) + ink([(26, 76), (140, 75), (252, 77)], 4, .6, .6) + ''.join(ink([(x, 28), (x + 1, 40), (x, 52)], 6, .7, .7) for x in (72, 206))
    for i in range(30):
        x, y = 49 + (i % 6) * 36, 98 + (i // 6) * 34
        if i in miss: o += dashes([(x + math.cos(a) * 11, y + math.sin(a) * 11) for a in [j * .785 for j in range(8)]], 2.8, '#B4623A', True, 11)
        else: o += oval(x, y, 13, 12, '#C6E7DC') + ink([(x - 6, y), (x - 1, y + 6), (x + 8, y - 6)], 4.2, .5, .4, D)
    return o + G(bust('you', tilt=[4, 0, -4][v], **[FEEL[0], dict(gz=(.9, 0), brow='skew', mouth='unsure'), dict(gz=(.9, .1), brow='worry', mouth='down')][v]), 330, 172, .72, True), f'A month on a calendar. {30 - n} days have a tick and {n} are empty circles. The person beside it looks {["pleased", "unsure", "worried"][v]}.'
def relationships_load(v):  # everything to remember, on two sides of a scale
    a, b = [(4, 4), (3, 5), (1, 7)][v]; t = [0, 7, 14][v]; C = [GO, T, CO, B, Y]
    def stack(x, n):
        o = ''
        for i in range(n):
            c, r = i % 2, i // 2; o += block(x - 31 + c * 31 + (15 if n % 2 and i == n - 1 else 0), -8 - (r + 1) * 27, 31, 27, C[(i * 3 + n) % 5], 3.6)
        return o
    beam = box([(-172, -8), (172, -8), (172, 6), (-172, 6)], WOOD, 4.4)
    beam += stack(-132, a) + stack(132, b) + G(little('you', **[FEEL[0], dict(gz=(.8, .1), brow='skew', mouth='unsure'), dict(gz=(.8, .3), brow='worry', mouth='unsure')][v]), -62, -8, .92) + G(little('red', **[FEEL[0], dict(gz=(.6, 0), brow='calm', mouth='flat'), dict(gz=(.4, .4), lid=.28, brow='sad', mouth='down')][v]), 62, -8, .92, True)
    y = 206
    return bg('b') + ground(276) + box([(184, y), (216, y), (238, 276), (162, 276)], B, 4.6) + G(beam, 200, y, 1, rot=t), f'Two people on a scale. One has {a} {"box" if a == 1 else "boxes"} and the other has {b}{", so it is level" if v == 0 else ", so it tips to their side"}.'
def relationships_conflict(v):  # two people and the gap between them
    g = [34, 112, 196][v]; o = rect(0, 0, 400, 300, CREAM) + fill([(30, 120), (90, 30), (210, 10), (330, 36), (380, 130), (300, 220), (90, 220)], '#FFEDB5') + water(222)
    o += ''.join(ink([(x, y), (x + 9, y - 4), (x + 18, y), (x + 27, y + 4), (x + 36, y)], 2.8, .2, .2, '#fff') for x, y in ((182, 246), (150, 276), (222, 272)))
    l, r = 200 - g / 2, 200 + g / 2
    A = [(-20, 206), (40, 200), (l - 14, 203), (l, 214), (l - 8, 240), (l - 34, 268), (-20, 284)]; Z = [(420, 206), (360, 200), (r + 14, 203), (r, 214), (r + 8, 240), (r + 34, 268), (420, 284)]
    o += flat(cr(A), T) + ink(A[:6], 4.8, .5, .4) + flat(cr(Z), T) + ink(Z[:6], 4.8, .5, .4)
    e = [(dict(gz=(.8, 0), brow='calm', mouth='talk'), dict(gz=(.8, 0), brow='up', mouth='soft')), (dict(gz=(.5, .4), brow='skew', mouth='flat'), dict(gz=(.6, .1), brow='worry', mouth='flat')), (dict(gz=(.6, .5), lid=.2, brow='worry', mouth='down'), dict(gz=(.6, .5), lid=.2, brow='sad', mouth='down'))][v]
    x = [58, 58, 46][v]; back = v == 2
    return o + G(little('you', **e[0]), l - x + 6, 206, 1.24, back) + G(little('long', **e[1]), r + x - 6, 206, 1.24, not back), ['Two people face each other and talk across a small gap.', 'Two people stand on two islands with water between them.', 'Two people stand far apart on two islands and look away from each other.'][v]
def relationships_hidden(v):  # a tidy front, and what holds it up
    n = [1, 3, 6][v]; o = rect(0, 0, 650, 300, '#D6EDF5') + sun(64, 48, 17) + ground(262, T, 650, 300)
    for i in range(n):
        y = 104 + i * 25 if n > 1 else 150; x = 392 + (5 - i) * 11 if n > 1 else 400; o += tube([(318, y), ((318 + x) / 2, (y + 270) / 2), (x, 272)], 9, WOOD, 3.4)
    o += block(110, 100, 206, 166, SA, 5) + flat([(92, 104), (213, 26), (334, 104)], CO) + ink([(90, 105), (213, 25), (336, 105)], 5.4, .6, .6) + ink([(92, 104), (213, 102), (334, 105)], 4.6, .6, .6)
    o += block(190, 176, 48, 90, D, 4.4) + oval(228, 222, 4, 4, Y)
    for x in (134, 254):
        o += block(x, 134, 42, 40, '#D6EDF5', 4) + ink([(x + 21, 135), (x + 22, 174)], 3, .7, .7) + ink([(x, 154), (x + 42, 155)], 3, .7, .7) + block(x - 5, 180, 52, 13, WOOD, 3.4) + ''.join(oval(x + 5 + j * 16, 175, 7, 7, [CO, Y, CO][j]) for j in range(3))
    return o + G(bust('you', tilt=[4, 0, -6][v], **[FEEL[0], dict(gz=(.8, 0), lid=.15, brow='skew', mouth='flat'), dict(gz=(.7, .3), lid=.28, brow='sad', mouth='down')][v]), 545, 158, .8, True), f'A tidy house front held up from behind by {n} wooden {"beam" if n == 1 else "beams"}. The person behind it looks {["relaxed", "a little tired", "worn out"][v]}.'
def relationships_hero():
    o = fill([(16, 160), (60, 56), (190, 14), (336, 44), (392, 150), (350, 250), (60, 260)], '#CBD6FC') + G(water(224, '#CFE8F2', 400, 282), 0, 0)
    for s, x in ((1, 0), (-1, 400)):
        p = [(x + s * a, b) for a, b in ((-4, 188), (60, 180), (118, 184), (130, 196), (120, 226), (84, 256), (-4, 268))]; o += flat(cr(p), T) + ink(p[:6], 4.8, .4, .4)
    for i in range(6):
        x = 118 + i * 28; y = 184 - math.sin((i + .5) / 6 * math.pi) * 14; q = [(x + 1, y), (x + 25, y), (x + 25, y + 12), (x + 1, y + 12)]
        o += (flat(q, '#fff', .7) + dash(q, 3.2)) if i == 3 else box(q, Y if i % 2 else GO, 3.8)
    o += G(little('you', gz=(.8, 0), brow='up', mouth='smile'), 62, 186, 1.16) + G(little('long', gz=(.8, 0), brow='calm', mouth='smile'), 338, 186, 1.16, True)
    return clip('rh', 0, 0, 400, 300, 26, o), ''


# ---------------- Emotions ----------------
def emotions_spark(v):  # how few steps it takes to reach the top
    n = [6, 4, 2][v]; w, r = 252 / n, 162 / n
    o = bg('y') + ink([(10, 280), (200, 277), (392, 281)], 5, .3, .3) + steps(116, 279, n, w, r, True, 4.4)
    o += G(little('you', gz=(.7, .1), brow='up', mouth='flat'), 58, 280, .95)
    e = [dict(gz=(.6, 0), brow='focus', mouth='flat'), dict(gz=(.6, 0), brow='focus', mouth='down'), dict(gz=(.6, 0), brow='focus', mouth='talk')][v]
    s = ''.join(ink([(368 - w / 2 + math.cos(a) * 46, 66 + math.sin(a) * 46), (368 - w / 2 + math.cos(a) * 60, 66 + math.sin(a) * 60)], 4.6, .5, .4, CO) for a in ((-2.6, -2.1, -1.05, -.5) if v == 2 else ()))
    return o + s + G(little('you', **e), 368 - w / 2, 279 - 162, .82), f'The same person at the bottom and at the top of {["six small steps", "four steps", "two very high steps"][v]}, calm below and annoyed above.'
def emotions_volume(v):  # a volume control with ten levels
    n = [3, 6, 10][v]; o = bg('c')
    for i in range(10):
        c = (T if i < 4 else GO if i < 7 else CO) if i < n else '#FFFDF8'; h = 22 + i * 21; o += block(24 + i * 21, 272 - h, 16, h, c, 3.4)
    e = [dict(gz=(.6, .1), brow='calm', mouth='smile'), dict(gz=(.6, .1), brow='worry', mouth='unsure'), dict(gz=(.6, 0), brow='worry', mouth='grin')][v]
    e = e if v < 2 else dict(gz=(.6, 0), brow='worry', mouth='talk')
    return o + G(bust('you', tilt=[4, 0, -5][v], **e), 320, 168, .78, True), f'A volume control with ten bars. {n} are lit, and the person beside it looks {["calm", "uneasy", "overwhelmed"][v]}.'
def emotions_settle(v):  # the way back down after a peak
    end = [214, 306, 420][v]; p = [(-10, 258), (30, 257), (66, 180), (104, 78), (138, 92)] + [(138 + (end - 138) * t, 92 + 166 * (t ** .72)) for t in (.3, .6, .85)] + ([(end, 258), (end + 20, 258), (412, 257)] if end < 390 else [(end, 258)])
    o = rect(0, 0, 400, 300, '#E3EAFF') + fill([(30, 130), (90, 30), (210, 8), (340, 30), (390, 130), (300, 220), (90, 220)], '#CBD6FC') + flat([(-10, 310)] + cr(p) + [(420, 310)], GO) + ink(p, 5.2, .6, .6)
    x, y = [(322, 258), (246, 92 + 166 * ((108 / 168) ** .72)), (186, 92 + 166 * ((48 / 282) ** .72))][v]
    return o + G(little('you', **[FEEL[0], dict(gz=(.7, .5), brow='skew', mouth='flat'), dict(gz=(.7, .6), lid=.25, brow='sad', mouth='down')][v]), x, y + 3, .98), ['A steep hill with a short way down. The person is already back on flat ground.', 'A steep hill with a longer way down. The person is halfway.', 'A steep hill with a very long way down. The person is still near the top.'][v]
def emotions_personal(v):  # a small comment, and how big it feels
    o = bg('y') + G(bust('boss', gz=(.8, 0), brow='calm', mouth='soft'), 78, 214, .6) + G(bust('you', tilt=[4, 0, -5][v], **[FEEL[0], dict(gz=(.6, -.5), brow='worry', mouth='unsure'), dict(gz=(.6, -.7), brow='worry', mouth='down')][v]), 316, 214, .6, True)
    o += bubble(80, 100, 76, 40, PAPER, 1, 3.8) + line(58, 97, 44, '#3D4878', 5)
    w, h = [(76, 40), (150, 78), (236, 122)][v]; x, y = [(306, 104), (282, 84), (264, 72)][v]; c = [PAPER, SA, CO][v]; o += thought(x, y, w, h, c) + ''.join(oval(300 + i * 6, y + h / 2 + 9 + i * 9, 6 - i * 2, 6 - i * 2, c) + ink([(300 + i * 6 + math.cos(q) * (6 - i * 2), y + h / 2 + 9 + i * 9 + math.sin(q) * (6 - i * 2)) for q in [j * math.pi / 4 for j in range(9)]], 3, .1, .1) for i in range(2 if v == 1 else 1))
    for r in range([1, 3, 5][v]):
        ww = w * [.58, .62, .66][v] * (1 if r % 2 == 0 else .74); o += line(x - w * [.29, .32, .34][v], y - h * [.06, .24, .32][v] + r * [0, 19, 20][v], ww, ['#3D4878', '#784835', '#8E3B40'][v], 5)
    return o, ['A colleague says something short, and it lands at the same small size.', 'A colleague says something short, and the other person hears something twice as big.', 'A colleague says something short, and the other person hears something enormous.'][v]
def emotions_critic(v):  # what you carry on top of the day
    n = [1, 3, 6][v]; o = bg('b') + G(bust('you', tilt=0, **[FEEL[0], dict(gz=(.2, -.6), brow='skew', mouth='flat'), dict(gz=(.2, -.5), lid=.22, brow='sad', mouth='down')][v]), 200, 204, .74); y = 134
    for i in range(n):
        w = [112, 98, 118, 92, 108, 84][i]; y -= 20.5; o += block(200 - w / 2 + [0, 7, -6, 9, -4, 6][i], y, w, 20.5, [CO, GO, B, Y, T, CO][i], 3.8)
    return o, ['One box on the head of a smiling person.', 'Three boxes stacked on the head of an unsure person.', 'Six boxes stacked on the head of a tired person.'][v]
def emotions_hidden(v):  # calm outside, hot underneath
    r = [44, 84, 126][v]; nk = [6, 12, 20][v]; top = [300, 216, 100][v]
    o = rect(0, 0, 650, 380, '#D6EDF5') + sun(486, 50, 19) + fill([(60, 70), (86, 52), (116, 50), (142, 70)], '#fff')
    m = [(150, 196), (236, 108), (284, 62), (326, 66), (368, 60), (420, 112), (502, 196)]
    o += flat([(-10, 194), (660, 194), (660, 390), (-10, 390)], WOOD) + fill([(-20, 290), (160, 276), (420, 296), (680, 280), (680, 420), (-20, 420)], '#C58A66')
    o += flat(cr(m), T) + ink(m, 5.4, .5, .5) + ink([(-10, 195), (80, 193), (152, 196)], 5, .6, .6) + ink([(500, 196), (580, 193), (660, 195)], 5, .6, .6)
    for a in ((262, 128, 250, 160), (396, 128, 416, 162)): o += ink([(a[0], a[1]), ((a[0] + a[2]) / 2 + 3, (a[1] + a[3]) / 2), (a[2], a[3])], 3.4, .3, .3)
    neck = flat([(326 - nk, top), (326 + nk, top), (326 + nk * 1.3, 300), (326 - nk * 1.3, 300)], CO) + ink([(326 - nk, top), (326 - nk * 1.2, 250), (326 - nk * 1.3, 300)], 3.8, .5, .5) + ink([(326 + nk, top), (326 + nk * 1.2, 250), (326 + nk * 1.3, 300)], 3.8, .5, .5) + ink([(326 - nk, top), (326, top - 4), (326 + nk, top)], 3.8, .6, .6)
    o += neck if v else ''
    e = [(326 + math.cos(i * math.pi / 5) * r * (1.05 + .05 * (i % 2)), 308 + math.sin(i * math.pi / 5) * r * .46) for i in range(10)]
    o += fill(e, CO) + ink(e + e[:1], 4.6, .6, .6) + fill([(326 + (a - 326) * .58, 310 + (b - 308) * .55) for a, b in e], GO)
    return o + G(little('you', gz=(.4, 0), brow='calm', mouth='smile'), 584, 196, .98, True), f'A calm green mountain with a smiling person beside it. Under the ground is {["a small pool", "a large pool", "a huge pool"][v]} of lava{", rising towards the top" if v == 2 else ""}.'
def emotions_hero():
    o = fill([(16, 160), (60, 56), (190, 14), (336, 44), (392, 150), (350, 262), (60, 270)], '#FFCFC4') + sun(64, 60, 18)
    c = [(150, 262), (196, 246), (236, 216), (262, 176), (262, 138), (244, 112), (224, 116), (214, 134), (200, 122), (204, 92), (232, 66), (276, 58), (322, 78), (354, 122), (376, 180), (410, 226)]
    o += flat(cr(c) + [(410, 290), (150, 290)], B) + ink(c, 5.2, .3, .4)
    o += ''.join(ink([(x, y), (x - 9, y + 34), (x + 4, y + 74)], 4, .3, .2, '#CBD6FC') for x, y in ((300, 106), (322, 144), (292, 176)))
    o += ''.join(oval(x, y, r, r * .92, '#fff') for x, y, r in ((214, 134, 11), (201, 118, 9), (206, 96, 8), (222, 124, 7)))
    o += flat([(-6, 270), (406, 266), (406, 310), (-6, 310)], SA) + ink([(10, 270), (200, 267), (394, 269)], 5, .3, .3)
    return clip('eh', 0, 0, 400, 300, 26, o + G(little('you', gz=(.8, -.6), brow='worry', mouth='unsure'), 92, 274, 1.16)), ''


# ---------------- Executive function ----------------
def executive_start(v):  # the wall between knowing and doing
    n = [1, 4, 8][v]; o = bg('y') + ground(276) + flag(322, 276, 1.15)
    for r in range(n):
        y = 276 - (r + 1) * 25; X = [196, 238, 280] if r % 2 == 0 else [196, 217, 259, 280]
        for a, b in zip(X, X[1:]): o += block(a, y, b - a, 25, [GO, Y, '#FFE08C'][(r * 2 + int(a)) % 3], 3.8)
    return o + G(little('you', **[dict(gz=(.8, 0), brow='up', mouth='smile'), dict(gz=(.8, 0), brow='skew', mouth='unsure'), dict(gz=(.7, -.7), brow='worry', mouth='down')][v]), 108, 278, 1.42), f'A person, a flag, and {["a low row of bricks", "a wall up to their shoulders", "a wall far taller than they are"][v]} between them.'
def day(x, y, k, op):
    s = box([(-40, -46), (40, -46), (40, 46), (-40, 46)], PAPER, 4.4, (0, 0)) + flat([(-39, -45), (39, -45), (39, -24), (-39, -24)], CO) + ink([(-40, -24), (0, -25), (40, -23)], 3.6, .6, .6) + ''.join(ink([(a, -54), (a + 1, -46), (a, -38)], 5, .7, .7) for a in (-20, 20)) + ''.join(line(-26, b, w, '#A79A92', 4) for b, w in ((-8, 52), (8, 42), (24, 48)))
    return f'<g opacity="{op:.2f}">{G(s, x, y, k)}</g>'
def executive_time(v):  # today is clear, the days ahead fade
    rate = [.12, .28, .5][v]; o = bg('b')
    P = [(374, 92, .34), (342, 107, .42), (304, 126, .52), (257, 151, .66), (196, 184, .86)]
    for i, (x, y, k) in enumerate(P):
        d = len(P) - 1 - i; o += day(x, y, k, max(.05, 1 - d * rate))
    return o + G(bust('you', tilt=[3, 0, 4][v], **[dict(gz=(.9, -.2), brow='up', mouth='smile'), dict(gz=(.9, -.2), lid=.1, brow='skew', mouth='unsure'), dict(gz=(.9, -.2), brow='worry', mouth='unsure')][v]), 82, 178, .72), ['Someone looks along a row of calendar days. All of them are easy to see.', 'Someone looks along a row of calendar days. The later ones are fading.', 'Someone looks at today on a calendar. The days after it have almost disappeared.'][v]
def phone(x, y, k=1, rot=0): return G(fill([(-15, -26), (0, -28), (15, -26), (16, 0), (15, 26), (0, 28), (-15, 26), (-16, 0)], '#4F5B84', k=1) + ink([(-15, -26), (0, -28), (15, -26), (16, 0), (15, 26), (0, 28), (-15, 26), (-16, 0), (-15, -26)], 3.8, .6, .6) + flat([(-10, -19), (10, -19), (10, 17), (-10, 17)], '#CFE8F2'), x, y, k, rot=rot)
def key(x, y, k=1, rot=0): return G(tube([(8, 0), (40, 0)], 6, GO, 3.2) + tube([(38, 0), (38, 9)], 5, GO, 3) + tube([(28, 0), (28, 8)], 5, GO, 3) + oval(-4, 0, 15, 14, INK) + oval(-4, 0, 11, 10, GO) + oval(-5, 0, 5, 5, INK) + oval(-5, 0, 3, 3, '#FFEDB5'), x, y, k, rot=rot)
def executive_memory(v):  # a tray that drops things
    o = bg('t') + G(bust('you', tilt=[3, 0, -5][v], **[dict(gz=(.1, .9), brow='calm', mouth='smile'), dict(gz=(-.6, .9), brow='worry', mouth='unsure'), dict(gz=(.6, .9), brow='worry', mouth='talk')][v]), 200, 84, .66)
    on = [lambda: mug(92, 191, 1), lambda: envelope(150, 170, .72), lambda: phone(202, 165, .9), lambda: key(236, 180, .95), lambda: paper(306, 155, .74)]
    off = [lambda: key(52, 256, 1, 30), lambda: envelope(130, 262, .72, 18), lambda: phone(212, 262, .9, -24), lambda: paper(290, 262, .66, 16), lambda: G(mug(0, 18, 1), 352, 246, 1, rot=-32)]
    drop = [[0], [0, 1, 3], [0, 1, 2, 3]][v]; keep = [[0, 1, 2, 4], [0, 2], [0]][v]
    o += oval(200, 197, 158, 9, INK, 0, .1) + ''.join(on[i]() for i in keep) + box([(44, 192), (356, 192), (340, 210), (60, 210)], D, 5)
    o += ''.join(off[i]() + ''.join(ink([(X + a, Y0), (X + a, Y0 - 8), (X + a, Y0 - 15)], 3.2, .4, .3, D) for a in (-9, 9)) for i, (X, Y0) in enumerate([(56, 236), (130, 236), (214, 232), (290, 231), (352, 220)]) if i in drop)
    return o, f'Someone carries a tray. {[4, 2, 1][v]} {"thing is" if v == 2 else "things are"} still on it, and {["one key has", "three things have", "four things have"][v]} fallen off.'
def executive_plan(v):  # a tower still missing its last blocks
    miss = [1, 3, 5][v]; o = bg('c') + ground(280, T)
    for i in range(7):
        w = 178 - i * 18; y = 280 - (i + 1) * 34; q = [(128 - w / 2, y), (128 + w / 2, y), (128 + w / 2, y + 34), (128 - w / 2, y + 34)]
        o += (flat(q, '#fff', .55) + dash(q, 3.6)) if i >= 7 - miss else box(q, [GO, B, Y, T, CO, Y, GO][i], 4.4)
    return o + G(bust('you', tilt=[4, 0, 0][v], **[FEEL[0], dict(gz=(.8, -.4), brow='skew', mouth='unsure'), dict(gz=(.8, -.3), brow='sad', mouth='flat', lid=.18)][v]), 318, 170, .76, True), f'A tower of seven blocks. The top {["one is", "three are", "five are"][v]} still missing, shown as dotted outlines.'
def executive_emotion(v):  # an ordinary day as a sea
    a = [5, 18, 36][v]; y = 210; tilt = [0, -7, -14][v]
    o = rect(0, 0, 400, 300, CREAM) + fill([(30, 120), (90, 26), (210, 8), (340, 30), (386, 130), (300, 230), (90, 230)], '#FFEDB5') + sun(334, 58, 19)
    o += water(y - 6 - a * .3, '#8CA3F5', amp=a, n=3)
    hull = [(-82, -6), (82, -8), (62, 38), (30, 48), (-32, 48), (-62, 38)]
    boat = G(bust('you', tilt=0, **[FEEL[0], dict(gz=(.5, .2), brow='worry', mouth='unsure'), dict(gz=(.4, .1), brow='worry', mouth='talk')][v]), 0, -72, .6)
    boat = '<clipPath id="bt"><rect x="-120" y="-190" width="240" height="190"/></clipPath><g clip-path="url(#bt)">' + boat + '</g>' + flat(hull, CO) + ink([(-86, -6), (0, -4), (86, -8)], 5.4, .6, .6) + ink([(-82, -6), (-62, 38), (-32, 48), (30, 48), (62, 38), (82, -8)], 5, .5, .5)
    o += G(boat, 196, y - a * .25, 1, rot=tilt)
    p = [(-10 + 420 * i / 6, y + 36 + (a * .8 if i % 2 == 0 else -a * .5)) for i in range(7)]
    return o + flat([(-10, 310)] + cr(p) + [(410, 310)], '#CBD6FC') + ink(p, 4.8, .6, .6), ['Someone sits in a small boat on calm water, smiling.', 'Someone sits in a small boat on choppy water, uneasy.', 'Someone sits in a small boat between high waves, alarmed.'][v]
def executive_hidden(v):  # an iceberg: what shows, and what it takes
    d = [86, 158, 226][v]; w = [104, 150, 196][v]; o = rect(0, 0, 650, 400, CREAM) + sun(548, 54, 20) + flat([(-10, 150), (660, 150), (660, 410), (-10, 410)], '#CFE8F2')
    A = [(325 + x * w, 148 + y * d) for x, y in ((-.82, 0), (-1, .3), (-.74, .62), (-.34, .84), (-.04, 1), (.36, .8), (.8, .56), (1, .24), (.8, 0))]
    o += flat(A, B) + flat([A[8], A[7], A[6], A[5], A[4], (325 + w * .16, 148 + d * .5)], '#4F5B84', .35) + ink(A[:1] + A[1:2], 5, .7, .7)
    for a, b in zip(A, A[1:]): o += ink([a, ((a[0] + b[0]) / 2 + 1, (a[1] + b[1]) / 2 + 1), b], 5, .7, .7)
    o += ink([(325 + w * .1, 156), (325 + w * .16, 148 + d * .5), A[4]], 3.6, .4, .4) + ink([A[2], (325 - w * .3, 148 + d * .55), (325 + w * .16, 148 + d * .5)], 3.6, .4, .4)
    t = [(250, 150), (272, 118), (304, 104), (352, 106), (384, 124), (402, 150)]; o += flat(t, '#E3EAFF') + flat([(352, 106), (384, 124), (402, 150), (344, 150)], '#CBD6FC') + ''.join(ink([a, ((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + .6), b], 5, .7, .7) for a, b in zip(t, t[1:]))
    o += ink([(-10, 151), (110, 147), (240, 152)], 4.6, .6, .6) + ink([(408, 151), (520, 147), (660, 151)], 4.6, .6, .6)
    return o + G(little('you', gz=(.3, 0), brow='calm', mouth='smile'), 326, 108, .86), f'Someone stands smiling on the tip of an iceberg. Under the water it is {["about as big again", "several times bigger", "enormous"][v]}.'
def executive_hero():
    o = fill([(16, 160), (60, 56), (190, 14), (336, 44), (392, 150), (350, 262), (60, 270)], '#FFEDB5') + sun(70, 58, 19) + ground(268, T)
    for i in range(4):
        w = 92 - i * 14; y = 268 - (i + 1) * 30; q = [(238 - w / 2, y), (238 + w / 2, y), (238 + w / 2, y + 30), (238 - w / 2, y + 30)]; o += (flat(q, '#fff', .7) + dash(q, 3.4)) if i == 3 else box(q, [B, Y, CO][i], 4.2)
    return clip('xh', 0, 0, 400, 300, 26, o + flag(314, 268, 1.2) + G(little('you', gz=(.8, -.3), brow='skew', mouth='unsure'), 112, 270, 1.38)), ''

def inattentive_hero():  # results page: a thought drifting off. No background; the page's wave covers the bottom edge
    o = fill([(30, 300), (62, 130), (190, 40), (350, 48), (478, 150), (506, 320), (452, 520), (80, 520)], '#FEDD77')
    puff = [(-62, 14), (-58, -8), (-36, -14), (-22, -34), (6, -36), (22, -20), (46, -20), (62, 0), (56, 18), (0, 21)]
    for x, y, k in ((92, 118, 1), (470, 262, .74)): o += G(fill(puff, PAPER) + ink(puff + puff[:1], 4.6, .7, .7), x, y, k)
    o += dashes([(322, 214), (372, 214), (398, 176), (372, 146), (346, 168), (366, 200), (410, 184), (436, 128)], 4.4, '#A67A0C', False, 20)
    plane = flat([(-46, 2), (52, -34), (14, 38), (0, 14)], PAPER) + flat([(0, 14), (52, -34), (-8, 36)], '#CBD6FC')
    for a, b in (((-46, 2), (52, -34)), ((52, -34), (14, 38)), ((14, 38), (0, 14)), ((0, 14), (-46, 2)), ((0, 14), (52, -34)), ((0, 14), (-8, 36)), ((-8, 36), (6, 25))): plane += ink([a, ((a[0] + b[0]) / 2 + .8, (a[1] + b[1]) / 2 + .8), b], 4.6, .7, .7)
    return o + G(plane, 456, 88, 1.05) + G(bust('you', tilt=5, gz=(.8, -.8), brow='up', mouth='soft'), 236, 262, 1.3), ''


# ---------------- The wiki (wiki/art/) ----------------
# People are only ever shown from the top of the head to the chest: no arms, hands or legs, and none on
# animals either. The face, the setting and the things around them say what is happening. Every picture
# is used once and has to fit the text beside it. 540x480 (heroes 680x480), no background.
CREASES = (ink([(-74, 190), (-70, 220), (-72, 250)], 3, .2, .2, op=.7), ink([(76, 190), (72, 220), (74, 250)], 3, .2, .2, op=.7))
def chest(who, **k):  # a bust without the sleeve creases, which would hint at arms. Cut it off about 185 * its scale below the head
    o = bust(who, **k)
    for c in CREASES: o = o.replace(c, '')
    return o
def poly(p, c, w=4.6): return fill(p, c) + ink(p + p[:1], w, .7, .7)
def ring(x, y, r, c, w=4.4): return poly([(x + math.cos(i * math.pi / 6) * r, y + math.sin(i * math.pi / 6) * r) for i in range(12)], c, w)
def motion(*L): return ''.join(ink(q, 5.4, .6, .6) for q in L)
def note(x, y, k=1): return G(oval(-8, 14, 9, 7, INK, -14) + ink([(0, 12), (1, -10), (0, -30)], 5, .8, .8) + ink([(0, -30), (12, -24), (16, -10)], 6, .8, .3), x, y, k)
def quest(x, y, k=1, rot=0, c=INK): return G(ink([(-13, -20), (-6, -33), (8, -33), (14, -20), (4, -8), (0, 6)], 7.5, .7, .7, c) + oval(0, 20, 5, 5, c), x, y, k, rot=rot)
def bang(x, y, k=1, rot=0, c=INK): return G(ink([(0, -34), (1, -14), (0, 4)], 9, .9, .5, c) + oval(0, 20, 5, 5, c), x, y, k, rot=rot)
def bird(x, y, k=1, c=B): return G(poly([(-24, -2), (-8, -14), (12, -16), (20, -8), (30, -5), (20, 0), (10, 12), (-10, 12)], c, 4) + poly([(-10, -2), (-26, -24), (4, -8)], shade(c, .85), 3.6) + oval(13, -8, 2.6, 2.6, INK), x, y, k)
def fish(x, y, k=1): return G(poly([(-30, 0), (-10, -17), (16, -14), (28, 0), (16, 14), (-10, 17)], CO, 4) + poly([(26, 0), (44, -15), (42, 14)], CO, 4) + oval(-14, -4, 3, 3, INK), x, y, k)
def clock(x, y, k=1, c=Y): return G(ring(0, 0, 30, c) + ink([(0, 0), (1, -10), (0, -19)], 4.6, .7, .6) + ink([(0, 0), (7, 5), (13, 9)], 4.6, .7, .6), x, y, k)
def butterfly(x, y, k=1, rot=0):
    o = ''.join(poly(q, c, 3.6) for q, c in (([(0, 0), (-10, -28), (-34, -30), (-30, -6)], CO), ([(0, 0), (10, -28), (34, -30), (30, -6)], CO), ([(0, 0), (-26, 4), (-22, 24), (-4, 14)], Y), ([(0, 0), (26, 4), (22, 24), (4, 14)], Y)))
    return G(o + ink([(0, -10), (1, 4), (0, 18)], 6, .7, .7) + ink([(0, -10), (-6, -24)], 2.6, .5, .5) + ink([(0, -10), (6, -24)], 2.6, .5, .5), x, y, k, rot=rot)
def keys(x, y, k=1, rot=0):
    return G(ring(0, 0, 11, GO, 3.4) + tube([(-3, 13), (-12, 42)], 6, GO, 3) + tube([(5, 13), (14, 38)], 6, '#D5DAE6', 3) + poly([(-27, 12), (-12, 14), (-16, 32), (-32, 28)], CO, 3.2), x, y, k, rot=rot)
def tree(x, y, k=1): return G(tube([(0, 0), (0, -70)], 13, WOOD, 4) + poly([(-46, -76), (-52, -112), (-26, -146), (10, -154), (42, -132), (52, -98), (34, -68), (-10, -62)], D), x, y, k)
def bolt(x, y, k=1, rot=0, c=Y):
    p = [(8, -46), (-24, 6), (-3, 5), (-12, 46), (26, -12), (4, -11), (22, -44)]
    return G(flat(p, c) + ''.join(ink([a, ((a[0] + b[0]) / 2 + .8, (a[1] + b[1]) / 2 + .8), b], 4.6, .7, .7) for a, b in zip(p, p[1:] + p[:1])), x, y, k, rot=rot)
def plane(x, y, k=1):
    o = flat([(-46, 2), (52, -34), (14, 38), (0, 14)], PAPER) + flat([(0, 14), (52, -34), (-8, 36)], '#CBD6FC')
    for a, b in (((-46, 2), (52, -34)), ((52, -34), (14, 38)), ((14, 38), (0, 14)), ((0, 14), (-46, 2)), ((0, 14), (52, -34)), ((0, 14), (-8, 36)), ((-8, 36), (6, 25))): o += ink([a, ((a[0] + b[0]) / 2 + .8, (a[1] + b[1]) / 2 + .8), b], 4.6, .7, .7)
    return G(o, x, y, k)


def wiki_home():  # one sofa: drifting off, torn between two things, bouncing
    o = fill([(20, 330), (30, 160), (140, 60), (330, 36), (520, 50), (650, 170), (664, 340), (610, 540), (60, 540)], '#FEDD77')
    o += box([(40, 262), (640, 260), (642, 520), (38, 520)], CO, 5.4, (0, 0)) + ink([(236, 264), (237, 370), (236, 480)], 4, .5, .5) + ink([(446, 264), (447, 370), (446, 480)], 4, .5, .5)
    # friend, higher than the others: caught mid-bounce
    o += G(chest('friend', tilt=9, lid='smile', brow='up', mouth='grin'), 548, 236, 1.06) + motion([(444, 150), (434, 174), (437, 198)], [(426, 144), (413, 174), (417, 206)], [(644, 146), (654, 170), (652, 196)], [(660, 136), (673, 168), (669, 204)]) + note(494, 82, 1) + note(610, 66, .9)
    o += G(chest('long', tilt=-5, gz=(.95, -.35), lid=0, brow='worry', mouth='talk'), 344, 292, 1.04) + bang(300, 158, .9, -14) + bang(376, 154, .9, 12)
    # you: miles away
    o += G(chest('you', tilt=-10, gz=(.7, -.95), lid=.1, brow='up', mouth='soft'), 130, 284, 1.06)
    return o + dashes([(196, 158), (222, 146), (238, 120), (220, 100), (202, 118), (222, 142), (262, 124), (286, 84)], 4.2, '#A67A0C', False, 19) + plane(322, 62, .84) + G(fill([(-62, 14), (-58, -8), (-36, -14), (-22, -34), (6, -36), (22, -20), (46, -20), (62, 0), (56, 18), (0, 21)], PAPER) + ink([(-62, 14), (-58, -8), (-36, -14), (-22, -34), (6, -36), (22, -20), (46, -20), (62, 0), (56, 18), (0, 21), (-62, 14)], 5, .7, .7), 74, 104, .78), ''
def wiki_inattentive():  # the toast is burning; the bird is more interesting
    o = fill([(24, 330), (40, 150), (170, 40), (370, 40), (500, 150), (516, 340), (460, 540), (70, 540)], '#FEDD77') + window(40, 56, 150, 164, False) + bird(104, 122, 1)
    o += G(chest('you', tilt=8, gz=(.9, -.7), lid=.08, brow='up', mouth='soft'), 254, 236, 1.02, True)
    o += box([(14, 404), (528, 401), (528, 520), (14, 520)], WOOD, 5.4, (0, 0))
    for q in ([(410, 268), (392, 236), (420, 208), (400, 176), (424, 146)], [(448, 272), (468, 236), (440, 204), (466, 168), (446, 128)], [(430, 262), (430, 236), (446, 222)]): o += ink(q, 11, .5, .2, '#8D8790')
    for x in (394, 432): o += poly([(x, 284), (x + 4, 270), (x + 28, 270), (x + 33, 284), (x + 32, 330), (x, 330)], '#4A3A38', 4.4)
    o += poly([(372, 318), (384, 306), (476, 305), (490, 318), (492, 398), (484, 412), (376, 412), (368, 398)], '#D5DAE6', 5) + ink([(388, 326), (430, 324), (474, 326)], 4, .5, .5) + box([(486, 334), (504, 334), (504, 346), (486, 346)], INK, 3, (0, 0)) + oval(398, 386, 7, 7, CO) + motion([(352, 296), (340, 286)], [(350, 326), (334, 324)])
    o += quest(236, 82, .9, -12) + quest(300, 66, 1.05, 6) + quest(352, 132, .8, 18)
    return o, ''
def wiki_combined():  # out with the dog, following a butterfly
    o = fill([(14, 320), (40, 150), (180, 44), (380, 40), (510, 150), (524, 330), (470, 540), (60, 540)], '#BFE6D9') + tree(478, 340, .84) + flat([(12, 520)] + cr([(12, 380), (110, 326), (260, 340), (420, 322), (530, 372)]) + [(530, 520)], T) + ink([(12, 380), (110, 326), (260, 340), (420, 322), (530, 372)], 5, .5, .5)
    o += dashes([(292, 78), (330, 40), (372, 52), (366, 88), (340, 78), (362, 48), (408, 66), (432, 98)], 4.4, D, False, 19) + butterfly(456, 122, 1.25, 16)
    o += G(chest('long', tilt=8, gz=(.95, -.6), lid=0, brow='up', mouth='grin'), 322, 272, 1.14)
    C, C2 = '#E0B27C', '#94614A'  # the dog: head and neck, looking the other way
    dog = poly([(-52, -70), (-34, -78), (-20, -40), (-18, 40), (-96, 40), (-88, -30)], C) + ink([(-92, -26), (-58, -18), (-24, -34)], 11, .9, .9, CO) + oval(-58, -8, 7, 7, GO) + poly([(-104, -94), (-84, -116), (-54, -112), (-40, -88), (-50, -66), (-78, -62), (-108, -66), (-122, -78)], C) + poly([(-66, -112), (-44, -118), (-28, -96), (-34, -72), (-50, -80)], C2, 4) + oval(-120, -82, 8, 7, INK) + oval(-86, -94, 4, 4.6, INK) + poly([(-100, -66), (-84, -64), (-88, -46), (-100, -50)], CO, 3.4)
    return o + G(dog, 194, 450, 1.35) + bang(40, 262, 1, -16) + bang(82, 236, .9, 2), ''
def wiki_hyperactive():  # round and round while talking, three topics ahead
    o = fill([(20, 310), (40, 130), (180, 30), (370, 34), (510, 130), (522, 320), (470, 540), (60, 540)], '#FFBFB0')
    o += dashes([(20, 418), (44, 384), (120, 362), (220, 356), (330, 364), (404, 388), (424, 420)], 5, INK, False, 23)
    o += G(chest('friend', tilt=7, gz=(.95, .05), lid=0, brow='up', mouth='talk'), 210, 262, 1.1) + dashes([(424, 420), (400, 444), (310, 462), (210, 466), (110, 460), (40, 442), (20, 418)], 5, INK, False, 23) + ink([(396, 420), (424, 412), (438, 438)], 5, .7, .7)
    o += bubble(396, 78, 132, 86, PAPER, -1) + plane(392, 76, .62) + bubble(462, 184, 112, 76, PAPER, -1) + fish(456, 182, .74) + bubble(420, 278, 100, 70, PAPER, -1) + mug(416, 296, .92, B)
    o += motion([(296, 286), (314, 280)], [(298, 306), (318, 308)], [(292, 324), (308, 334)])  # talking
    return o + motion([(74, 206), (54, 210), (38, 220)], [(70, 238), (42, 244), (22, 258)], [(74, 270), (56, 276), (42, 286)]), ''
def wiki_busy():  # nothing to see on the face; a crowd above it
    o = fill([(24, 340), (30, 170), (130, 40), (360, 22), (510, 120), (520, 330), (470, 540), (60, 540)], '#FFE9A8')
    o += thought(318, 128, 400, 228, PAPER) + ring(250, 262, 14, PAPER, 4) + ring(230, 290, 9, PAPER, 3.6)
    o += clock(196, 112) + envelope(278, 74, .78, -10) + fish(378, 70, .9) + plane(460, 122, .68) + note(262, 146) + mug(330, 160, 1.15, B) + quest(400, 134, .84, 10, D) + sprout(232, 214, .62, True) + bolt(300, 196, .46, 12) + sun(402, 196, 13)
    return o + G(chest('you', gz=(.05, .05), lid=.46, brow='calm', mouth='flat'), 158, 352, .8), ''
def wiki_quiz():  # an armchair, a lamp and the answers ticked off one by one
    o = fill([(30, 310), (40, 160), (160, 50), (350, 30), (500, 130), (520, 320), (470, 540), (70, 540)], '#FEDD77')
    o += tube([(72, 480), (72, 150)], 7, WOOD, 4) + poly([(44, 92), (100, 92), (124, 158), (20, 158)], PAPER, 5) + motion([(28, 178), (20, 194)], [(72, 176), (72, 196)], [(116, 178), (124, 194)])
    o += poly([(62, 520), (56, 340), (78, 240), (136, 204), (292, 202), (350, 238), (370, 340), (366, 520)], B, 5.6) + ink([(84, 320), (98, 254), (138, 230)], 3.8, .4, .4, '#5B72C9')
    o += G(chest('spec', tilt=5, gz=(.95, -.1), lid=.14, brow='focus', mouth='smile'), 212, 270, 1.12)
    for i, (x, y) in enumerate(((436, 96), (452, 186), (436, 276))):
        o += G(poly([(-66, -32), (66, -32), (73, 0), (66, 32), (-66, 32), (-73, 0)], PAPER, 4.4) + box([(-52, -17), (-18, -17), (-18, 17), (-52, 17)], [T, CO, '#fff'][i], 4, (0, 0)) + (ink([(-47, -1), (-37, 10), (-16, -23)], 6, .6, .5) if i < 2 else '') + line(-4, -7, 54, INK, 4.8) + line(-4, 9, 34, INK, 4), x, y, 1, rot=[-4, 2, 5][i])
    return o, ''
def wiki_types():  # one bus stop: watching a bird, wondering what got left behind, out of patience
    o = fill([(14, 320), (40, 150), (180, 60), (380, 40), (560, 70), (656, 200), (666, 350), (620, 540), (50, 540)], '#FEDD77')
    o += tube([(52, 500), (52, 120)], 9, '#AEB6CB', 4) + ring(52, 86, 38, B, 5) + G(box([(-20, -15), (20, -15), (20, 12), (-20, 12)], PAPER, 3.4, (0, 0)) + ink([(-19, 1), (0, 0), (19, 1)], 3, .6, .6) + ink([(0, -14), (1, -6), (0, 0)], 3, .6, .6) + oval(-10, 14, 5, 5, INK) + oval(10, 14, 5, 5, INK), 52, 84) + box([(26, 154), (78, 153), (78, 232), (26, 233)], PAPER, 4, (0, 0)) + ''.join(line(36, y, 32, '#A79A92', 3) for y in (172, 187, 202, 217))
    o += G(chest('you', tilt=-14, gz=(.35, -.98), lid=0, brow='up', mouth='talk'), 166, 280, 1.04) + bird(238, 72, 1.1, CO) + dashes([(168, 42), (188, 56), (208, 64)], 4, '#A67A0C', False, 16)
    o += thought(384, 74, 176, 104, PAPER) + ring(376, 146, 9, PAPER, 3.6) + keys(338, 60, .92, 8) + envelope(390, 76, .6, -8) + quest(436, 72, .8, 8, D)
    o += G(chest('long', tilt=-6, gz=(.2, -.85), lid=.05, brow='sad', mouth='down'), 366, 290, 1.02)
    o += G(chest('friend', tilt=12, gz=(.95, .1), lid=.3, brow='focus', mouth='flat'), 558, 268, 1.05) + clock(630, 92, .96, PAPER) + motion([(588, 52), (580, 42)], [(630, 46), (630, 32)], [(664, 58), (672, 48)])
    return o + G(ink([(-26, 6), (-12, -14), (0, 8), (12, -14), (24, 8)], 5.4, .7, .7), 520, 82, 1, rot=-12), ''
def wiki_keys():  # every pocket checked; the keys are in the door behind him
    o = fill([(24, 320), (50, 130), (190, 30), (370, 40), (506, 150), (518, 340), (460, 540), (70, 540)], '#FEDD77')
    o += box([(290, 34), (504, 32), (506, 520), (288, 520)], PAPER, 5) + box([(308, 52), (486, 51), (487, 520), (307, 520)], D, 5, (0, 0)) + box([(372, 80), (462, 79), (462, 232), (372, 233)], shade(D, 1.18), 4, (0, 0)) + box([(372, 274), (462, 273), (462, 520), (372, 520)], shade(D, 1.18), 4, (0, 0))
    o += ring(340, 250, 14, GO) + oval(340, 296, 8, 12, INK) + ink([(340, 296), (341, 312)], 5, .8, .8) + keys(341, 322, 1.5) + motion([(386, 304), (402, 296)], [(388, 332), (408, 334)], [(382, 360), (398, 370)])
    o += G(chest('you', tilt=8, gz=(.8, .55), lid=.04, brow='worry', mouth='down'), 160, 272, 1.12, True)
    return o + quest(66, 96, 1.15, -16) + quest(150, 56, .9, 4) + quest(232, 84, 1, 16), ''
def wiki_painting():  # half a wall painted, then a really good book
    o = box([(20, 40), (520, 37), (522, 520), (18, 520)], PAPER, 5, (0, 0)) + flat([(23, 520), (23, 43), (212, 42)] + cr([(212, 42), (226, 100), (196, 150), (228, 206), (198, 260), (222, 320), (192, 390), (212, 520)]), T)
    for x, y in ((226, 100), (228, 206)): o += ink([(x - 8, y), (x - 6, y + 26), (x - 8, y + 44)], 8, .8, .5, T)
    o += tube([(66, 480), (84, 210)], 9, WOOD, 4) + ink([(84, 210), (86, 176), (100, 160)], 6, .8, .8) + G(poly([(-50, -18), (50, -18), (50, 18), (-50, 18)], shade(T, 1.25), 5), 100, 140, 1, rot=6)
    o += G(chest('long', tilt=-6, gz=(.1, 1.5), lid=.34, brow='up', mouth='grin', extra=fill([(-34, 20), (-22, 14), (-12, 22), (-20, 32), (-32, 30)], D)), 326, 206, 1.02)
    # the book stands open in front of her, its cover to us
    o += poly([(196, 392), (320, 404), (446, 390), (450, 520), (192, 520)], B, 5.4) + ink([(320, 404), (321, 450), (320, 480)], 5, .7, .7) + ink([(202, 384), (262, 380), (320, 394), (380, 379), (440, 382)], 5, .6, .6) + ink([(224, 424), (258, 427), (292, 430)], 4.4, .5, .5) + sun(384, 446, 15)
    return o + ''.join(G(ink([(0, -10), (1, 0), (0, 10)], 4, .3, .3, D) + ink([(-10, 0), (0, 1), (10, 0)], 4, .3, .3, D), x, y, k) for x, y, k in ((176, 330, 1.2), (462, 336, 1), (478, 300, .7))), ''
def wiki_chair():  # tipped back, already answering
    o = fill([(20, 320), (36, 140), (170, 36), (360, 30), (506, 130), (520, 320), (470, 540), (60, 540)], '#FFBFB0')
    seat = tube([(-132, 260), (-120, -14)], 13, WOOD, 4) + tube([(132, 260), (120, -14)], 13, WOOD, 4) + ''.join(tube([(-122, y), (0, y - 7), (122, y)], 15, WOOD, 4) for y in (14, 66))
    o += G(G(seat, 0, 74) + chest('friend', tilt=-2, gz=(.95, -.1), lid=0, brow='up', mouth='grin'), 212, 276, 1.06, rot=-15)
    o += bubble(440, 262, 128, 78, '#CBD6FC', 1) + quest(426, 262, .72, 0) + line(446, 262, 9, INK, 5) + line(464, 262, 9, INK, 5) + line(482, 262, 9, INK, 5)
    o += bubble(392, 124, 176, 104, PAPER, -1) + bang(352, 124, 1.05, -6, CO) + bolt(396, 122, .72, 8) + bang(440, 124, 1.05, 8, CO)
    return o + motion([(64, 130), (44, 166), (38, 206)], [(38, 120), (16, 164), (10, 212)]), ''
def wiki_signpost():  # which way is me?
    o = fill([(24, 310), (30, 150), (150, 50), (340, 26), (500, 120), (524, 320), (480, 540), (60, 540)], '#FEDD77') + flat([(18, 520)] + cr([(18, 520), (34, 440), (130, 404), (290, 398), (440, 408), (512, 446), (526, 520)]), T) + ink([(18, 520), (34, 440), (130, 404), (290, 398), (440, 408), (512, 446), (526, 520)], 5.2, .5, .5)
    o += tube([(398, 430), (398, 40)], 14, WOOD, 4.4)
    for y, c, d, r in ((86, Y, 1, -5), (164, T, -1, 4), (242, CO, 1, 3)): o += G(poly([(-80, -30), (66, -30), (100, 0), (66, 30), (-80, 30)], c, 5) + line(-54, -6, 96, INK, 5.4) + line(-54, 11, 60, INK, 4.8), 398, y, 1, d < 0, r)
    o += sprout(478, 414, .95, True) + sprout(336, 404, .62)
    return o + G(chest('boss', tilt=-9, gz=(.9, -.5), lid=.04, brow='skew', mouth='unsure'), 162, 272, 1.12) + quest(66, 92, 1, -14) + quest(262, 78, .84, 12), ''
def wiki_guide(): return inattentive_hero()  # the earlier guide, which nothing links to any more


# ---------------- Faces ----------------
HEADS = {'you': ('you', dict(gz=(.3, 0), mouth='soft')), 'partner': ('long', dict(gz=(.3, 0), mouth='soft')), 'friends': ('friend', dict(gz=(.3, 0), brow='up', mouth='smile')), 'family': ('red', dict(gz=(.3, 0), mouth='soft')), 'colleagues': ('boss', dict(gz=(.3, 0), mouth='soft')), 'new': ('spec', dict(gz=(.3, 0), brow='up', mouth='soft'))}
def face_round(name):
    w, e = HEADS[name]; c = [(math.cos(a * math.pi / 6) * 96, math.sin(a * math.pi / 6) * 96) for a in range(12)]
    return f'<g transform="translate(100 100)"><clipPath id="r"><path d="{bez(c)}"/></clipPath>' + fill(c, {'you': Y, 'partner': '#C6E7DC', 'friends': '#CBD6FC', 'family': '#FFEDB5', 'colleagues': '#D6EDF5', 'new': '#FFCFC4'}[name]) + f'<g clip-path="url(#r)">{G(bust(w, **e), 0, -2, .7)}</g></g>'
def twenty(n):
    W = ['you', 'friend', 'red', 'long', 'spec', 'boss', 'doc']; on = dict(gz=(.3, 0), brow='worry', mouth='unsure'); off = dict(gz=(.3, 0), mouth='soft')
    used = {('a' if i < n else 'b') + str((i * 3 + i // 5) % 7) for i in range(20)}
    d = ''.join(s for i, w in enumerate(W) for k, s in (('a', f'<g id="a{i}">{oval(0, -4, 52, 52, Y) + G(head(w, **on), 0, 3, .46)}</g>'), ('b', f'<g id="b{i}">{grey(G(head(w, **off), 0, 3, .46))}</g>')) if k + str(i) in used)
    b = ''.join(f'<use href="#{"a" if i < n else "b"}{(i * 3 + i // 5) % 7}" x="{58 + (i % 5) * 112}" y="{60 + (i // 5) * 116}"/>' for i in range(20))
    return f'<defs>{d}</defs>{b}'


SCENES = {f.__name__: f for f in (growth_belief, growth_habits, growth_setbacks, growth_direction, growth_support, growth_hidden, relationships_listen, relationships_contact, relationships_promises, relationships_load, relationships_conflict, relationships_hidden, emotions_spark, emotions_volume, emotions_settle, emotions_personal, emotions_critic, emotions_hidden, executive_start, executive_time, executive_memory, executive_plan, executive_emotion, executive_hidden)}
HEROES = {f.__name__: f for f in (growth_hero, relationships_hero, emotions_hero, executive_hero, inattentive_hero)}
WIKI = {n: f for n, f in globals().items() if n.startswith('wiki_')}
SIZE = {'wiki_home': (680, 480), 'wiki_types': (680, 480), 'growth_hidden': (650, 300), 'relationships_hidden': (650, 300), 'emotions_hidden': (650, 380), 'executive_hidden': (650, 400), 'inattentive_hero': (540, 480)}

def save(name, w, h, body, out=OUT):
    body = re.sub(r'(?<=\d)\.0(?=\D)', '', body)
    open(os.path.join(out, name + '.svg'), 'w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}">{body}</svg>\n')

def save_wiki():
    out = os.path.join(ROOT, 'wiki', 'art'); os.makedirs(out, exist_ok=True)
    for n, f in WIKI.items(): save(n[5:], *SIZE.get(n, (540, 480)), f()[0], out)

def main(only):
    os.makedirs(OUT, exist_ok=True); alts = {}
    for n, f in SCENES.items():
        w, h = SIZE.get(n, (400, 300)); alts[n] = []
        for v in range(3):
            body, alt = f(v); alts[n].append(alt)
            if not only or n in only: save(f'{n.replace("_", "-")}-{v}', w, h, body)
    for n, f in HEROES.items(): save(n.replace('_', '-'), *SIZE.get(n, (400, 300)), f()[0])
    save_wiki()
    for n in HEADS: save('face-' + n, 200, 200, face_round(n))
    for n in (11,): save(f'twenty-{n}', 564, 464, twenty(n))
    q = lambda s: "'" + s.replace("'", "\\'") + "'"
    js = '/* Made by scripts/build-quiz-art.py: what each picture shows, for screen readers.\n   [little strain, moderate, high]. Don\'t edit by hand. */\nexport const ALT = {\n' + ''.join(f"  '{n.replace('_', '-')}': [{', '.join(map(q, v))}],\n" for n, v in alts.items()) + '};\n'
    open(os.path.join(ROOT, 'js', 'subquiz', 'art-alt.js'), 'w').write(js)
    total = sum(os.path.getsize(os.path.join(OUT, x)) for x in os.listdir(OUT)); print(len(os.listdir(OUT)), 'files', total // 1024, 'KB')

if __name__ == '__main__': main(sys.argv[1:])
