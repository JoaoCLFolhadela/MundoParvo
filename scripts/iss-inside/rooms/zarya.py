"""Zarya, the first piece of the station: a long square corridor of numbered lockers, now mostly a store room.

From photographs: ivory lockers, a lilac floor with handles across it, lamps down the middle of the ceiling, blue-grey
rails with yellow bands, cameras and lenses stuck to the walls, one floor board up over the machinery, and at the front
the green ball that joins it to the American side and to Rassvet below.
"""
from russian import *  # noqa: F401,F403
from russian import IVORY, OLIVE, WEB, rnd

PLACE = place((0, 2.55, -22.9), (0, 0, 1))
W = .92
X0, X1 = .62, 10.12
BALL = 11.62
R = 1.16
TILE = (X1 - X0) / 6


def corridor():
    parts = [(0, 0, 1, 1), (0, .5, 1, 1), (0, 0, 1, .5)]
    for k in range(6):
        x = X0 + TILE * (k + .5)
        for side in ('left', 'right'):
            half = TILE / 2
            for s in (-1, 1):
                p = [(0, 0, .5, 1), (.5, 0, 1, 1)][(k + (s > 0) + (side == 'left')) % 2] if k % 3 else [(0, .0, .5, 1), (.5, .0, 1, 1)][s > 0]
                card(upright(side, x + s * half / 2, 0, 0, W), half - .006, 2 * W, 'fgb', p)
        # Ceiling: pale boards with a lamp let into the middle of every other one
        for s in (-1, 1):
            card(on('over', x + s * TILE / 4, 0, 0, W), 2 * W, TILE / 2 - .006, 'ivory2' if (k + s) % 3 else 'ivory', turns=1)
        m = on('over', x, 0, .004, W)
        box((.66, .3, .012), m, 'white', bevel=.004), lamp(at(m, 0, 0, .012), .56, .2, 10.5, (1, .97, .9), 'cream')
        for s in (-1, 1):
            rung(on('over', x - .3, s * .58, 0, W).translation, on('over', x + .3, s * .58, 0, W).translation, (0, 0, -1))
    n = round((X1 - X0) / .4)
    step = (X1 - X0) / n
    for k in range(n):
        x = X0 + step * (k + .5)
        if 4.05 < x < 5.15:
            continue
        card(on('deck', x, 0, 0, W), 2 * W, step - .005, 'boards', (0, 0, 1, .1245) if k % 2 else (0, .125, 1, .2485))
        if k % 3 == 1:
            rung(on('deck', x, -.26, 0, W).translation, on('deck', x, .26, 0, W).translation, (0, 0, 1))
    for side in SIDES:
        box((2 * W + .1, X1 - X0 + .1, .04), on(side, (X0 + X1) / 2, 0, -.05, W), 'dark', bevel=0) if side != 'deck' else [box((2 * W + .1, b - a, .04), on(side, (a + b) / 2, 0, -.05, W), 'dark', bevel=0) for a, b in ((X0 - .05, 4.02), (5.2, X1 + .05))]
    # Rounded strips in the corners
    for sy in (-1, 1):
        for sz in (-1, 1):
            m = frame(((X0 + X1) / 2, sy * (W - .02), sz * (W - .02)), (0, -sy, -sz), (1, 0, 0))
            box((.09, X1 - X0, .03), m, 'cream' if sz > 0 else (.42, .34, .33), bevel=.008)


def under_the_floor():
    """One board is up: pipes, looms and block 800A"""
    x = 4.6
    m = on('deck', x, 0, -.42, W)
    box((2 * W, 1.16, .02), m, 'dark', bevel=0)
    card(at(m, 0, 0, .011), 1.8, 1.12, 'loom', turns=1)
    for s in (-1, 1):
        box((2 * W, .02, .42), at(m, 0, s * .585, .21), (.3, .29, .26), bevel=0), box((.02, 1.16, .42), at(m, s * W, 0, .21), (.3, .29, .26), bevel=0)
        box((2 * W, .05, .03), at(m, 0, s * .57, .41), 'steel', 'metal', bevel=.006)
    b = at(m, .42, .02, .2)
    box((.72, .66, .26), b, 'grey', bevel=.012), card(at(b, 0, 0, .1315) @ Matrix.Rotation(-math.pi / 2, 4, 'Z'), .64, .7, 'block')
    for k in range(9):
        y = -.8 + k * .09
        hose([at(m, y, -.56, .16 + .05 * math.sin(k)).translation, at(m, y + rnd.uniform(-.1, .1), -.2, .24 + rnd.uniform(-.04, .08)).translation, at(m, y + rnd.uniform(-.1, .1), .2, .2 + rnd.uniform(-.04, .08)).translation, at(m, y, .56, .16).translation], rnd.choice([.012, .018, .025]), rnd.choice([(.6, .24, .05), 'white', 'dark', 'steel', (.6, .24, .05)]), sides=8, steps=6)
    # The board itself, tied up against the wall
    p = lean(upright('right', x + .1, -.42, .1, W), -9)
    box((.8, .62, .02), p, (.5, .4, .4), bevel=.006), card(at(p, 0, 0, .0105), .78, .6, 'boards', (0, 0, 1, .1245))
    strap([upright('right', x - .32, -.62, .13, W).translation, upright('right', x + .1, -.5, .16, W).translation, upright('right', x + .52, -.38, .13, W).translation], normal=(0, 1, 0))


def ends():
    # Aft, to Zvezda: a cream wall that curves in to a round hatch
    m = frame((.34, 0, 0), (1, 0, 0))
    flat = [m @ Vector((x, y, .3)) for x, y in ((-W, -W), (0, -W), (W, -W), (W, 0), (W, W), (0, W), (-W, W), (-W, 0))]
    n = 48
    out_ = []
    for k in range(n):
        t = 2 * math.pi * k / n
        c, s = math.cos(t), math.sin(t)
        q = (W + .02) / max(abs(c), abs(s))
        out_.append(m @ Vector((q * c, q * s, .3)))
    around = lambda r, z: [m @ Vector((r * math.cos(2 * math.pi * k / n), r * math.sin(2 * math.pi * k / n), z)) for k in range(n)]
    skin([out_, around(.86, .16), around(.7, .04), around(.5, .0), around(.41, 0)], IVORY, smooth=True)
    roundway(m, .41, .4)
    neighbour(at(m, 0, 0, -.35), .32)
    lid(frame((.72, .52, .52), (.35, -.7, -.6)), .4)
    card(at(m, 0, .56, .012), .36, .09, 'ЗВЕЗДА')
    for t in (.3, 1.9, 3.4, 4.6):
        p = spin(m, t, .6, .04)
        box((.16, .1, .05), p, 'grey', bevel=.01)
    # Forward: the corridor opens into a green ball
    g = frame((X1 + .1, 0, 0), (1, 0, 0))
    ball_wall()
    for s in (-1, 1):
        for q in (-1, 1):
            box((.05, 2 * W, .1), frame((X1 + .02, s * W, 0), (0, -s, 0)), 'jade', bevel=.01) if q > 0 else box((2 * W, .05, .1), frame((X1 + .02, 0, s * W), (0, 0, -s), (0, 1, 0)) @ Matrix.Rotation(math.pi / 2, 4, 'Z'), 'jade', bevel=.01)


def ball_wall():
    """The green ball: open towards the corridor, with round hatches ahead and below"""
    bm = bmesh.new()
    n, k_ = 64, 40
    c = Vector((BALL, 0, 0))
    start, stop = math.acos(max(-1, -(BALL - X1 - .02) / (R + .22))), 0
    rows = []
    for i in range(k_ + 1):
        # From the corridor's mouth round to the hatch ahead
        t = i / k_
        x = X1 + .02 + (12.62 - X1 - .02) * t
        u = (x - BALL) / 1.0
        r = R if u < 0 else math.sqrt(max(.0, 1 - (u * .86) ** 2)) * R
        r = min(r, R)
        rows.append((x, max(r, .5)))
    rings_ = []
    for x, r in rows:
        ring_ = []
        for j in range(n):
            t = 2 * math.pi * (j + .5) / n
            cc, ss = math.cos(t), math.sin(t)
            q = r
            if x < X1 + .4:         # square at the corridor, round soon after
                k = (x - X1 - .02) / .38
                q = r * k + (1 - k) * min(1.32, W / max(abs(cc), abs(ss)))
            ring_.append(bm.verts.new((x, -q * cc, q * ss)))
        rings_.append(ring_)
    for one, two in zip(rings_, rings_[1:]):
        for j in range(n):
            quad = (one[j], one[(j + 1) % n], two[(j + 1) % n], two[j])
            mid = sum((v.co for v in quad), Vector()) / 4
            if mid.z < 0 and math.hypot(mid.x - 11.76, mid.y) < .5:
                continue
            bm.faces.new(quad)
    finish(bm, 'jade', smooth=True)
    m = frame((12.62, 0, 0), (-1, 0, 0))
    tube(m, [(.52, -.02), (.5, .01), (.46, .012), (.42, .012)], 'jade', sides=48)
    roundway(m, .41, .45, lining=(.55, .5, .4))
    neighbour(at(m, 0, 0, -.4), .3)
    # Down to Rassvet
    d = frame((11.76, 0, -1.0), (0, 0, 1), (1, 0, 0))
    tube(d, [(.62, .16), (.56, .03), (.5, .0), (.41, .0)], 'jade', sides=48)
    roundway(d, .41, .4)
    neighbour(at(d, 0, 0, -.35), .3)
    card(frame((11.76 - .62, 0, -.86), (.5, 0, 1), (1, 0, 0)), .34, .085, 'РАССВЕТ')
    card(at(m, .0, .54, .03), .3, .075, 'ВЫХОД')
    # The yellow rail round the way ahead, on its brackets
    ring(at(m, 0, 0, .3), .88, .017, 'yellow', 'paint', 64)
    for k in range(8):
        p = spin(m, 2 * math.pi * k / 8 + .2, .88, .3)
        rod(p.translation, p @ Vector((0, .12, -.03)), .012, 'yellow')
    # Boxes, looms, and an orange extinguisher in its frame
    for k, t in enumerate((2.72, 3.05, 3.38)):
        p = spin(m, t, .74, .12)
        box((.2, .22, .16), p, (.33, .35, .37), bevel=.012), card(at(p, 0, .0, .081), .12, .05, 'tag0')
        for q in range(4):
            rod(p @ Vector((-.07 + q * .045, -.11, 0)), p @ Vector((-.07 + q * .045, -.15, .0)), .014, 'steel', 'metal', 10)
    for k in range(3):
        p = spin(m, 1.2 + k * .24, .68, .06)
        bag((.17, .2, .07), p, OLIVE, straps=False)
    e = spin(m, .1, .74, .16)
    rod(e @ Vector((0, -.2, 0)), e @ Vector((0, .16, 0)), .06, (.7, .11, .02), sides=22), rod(e @ Vector((0, .16, 0)), e @ Vector((0, .22, 0)), .024, 'dark')
    for y in (-.13, .1):
        strap([e @ Vector((.075 * math.cos(a), y, .075 * math.sin(a))) for a in np.linspace(-.4, math.pi + .4, 9)], .03, normal=e.to_3x3() @ Vector((1, 0, 0)))
    for k in range(10):
        t = rnd.uniform(0, 6.28)
        x0 = rnd.uniform(10.75, 12.0)
        pts = []
        for j in range(5):
            a = t + j * .2 * rnd.choice([1, 1.4])
            r = (R if x0 < BALL else R * .96) - .03
            x = x0 + j * .1
            r = R * math.sqrt(max(.1, 1 - (max(0, x - BALL) * .86) ** 2)) - .035
            pts.append(Vector((x, -r * math.cos(a), r * math.sin(a))))
        if any(math.hypot(p.x - 11.76, p.y) < .6 and p.z < 0 for p in pts):
            continue
        hose(pts, rnd.choice([.012, .018, .024]), rnd.choice(['white', (.6, .24, .05), 'dark', 'white']), sides=8, steps=6)
    for t in (.9, 2.2):
        q = Vector((11.2, -(R - .09) * math.cos(t), (R - .09) * math.sin(t)))
        lamp(frame(q, Vector((0, -q.y, -q.z)), (1, 0, 0)) @ Matrix.Rotation(math.pi / 2, 4, 'Z'), .42, .09, 9, (1, .97, .9), 'cream')
    # Rails to turn by
    for t in (-.35, 3.5):
        a, b = (Vector((x, -(R - .01) * math.cos(t), (R - .01) * math.sin(t))) for x in (10.7, 11.35))
        rung(a, b, Vector((0, -a.y, -a.z)))


def stores():
    for side, spots in (('left', ((1.3, .1), (2.6, -.35), (3.7, .25), (6.1, -.2), (7.3, .3), (8.9, -.1))), ('right', ((1.0, -.2), (2.3, .3), (3.4, -.1), (6.4, .2), (7.8, -.3), (9.4, .2)))):
        n = -Vector(SIDES[side][0])
        for k, (x, z) in enumerate(spots):
            if k % 2:
                rung(upright(side, x, z - .24, 0, W).translation, upright(side, x, z + .24, 0, W).translation, n)
            else:
                rung(upright(side, x - .24, z, 0, W).translation, upright(side, x + .24, z, 0, W).translation, n)
    # Soft bags in every colour, tied down with brown webbing
    blue, orange, violet, mint = (.03, .13, .5), (.7, .17, .03), (.07, .05, .22), (.35, .5, .36)
    lots = [('left', 1.75, .5, (.4, .46, .2), blue), ('left', 2.2, -.62, (.5, .36, .26), 'cloth'), ('left', 3.1, .52, (.44, .4, .22), mint), ('left', 6.75, -.6, (.52, .42, .3), blue), ('left', 7.4, -.66, (.42, .34, .26), orange), ('left', 8.3, .5, (.46, .42, .24), 'cloth'), ('left', 9.55, -.5, (.4, .52, .3), violet),
            ('right', 1.6, -.6, (.52, .4, .3), orange), ('right', 2.15, -.64, (.4, .34, .26), blue), ('right', 3.0, .55, (.46, .36, .22), violet), ('right', 6.0, .5, (.5, .42, .24), 'cloth'), ('right', 7.05, -.62, (.5, .4, .3), 'cloth'), ('right', 7.6, .56, (.4, .34, .2), blue), ('right', 8.6, .5, (.62, .4, .16), mint), ('right', 9.6, .55, (.42, .4, .24), orange)]
    for side, x, z, size, c in lots:
        m = lean(upright(side, x, z, size[2] / 2, W), rnd.uniform(-8, 8), 'Z')
        bag(size, m, c, straps=False, puff=.16)
        for s in (-.2, .2):
            strap([m @ Vector((s * size[0], v * size[1] / 2 * 1.12, size[2] / 2 * (1.16 - .9 * abs(v) ** 5))) for v in np.linspace(-1, 1, 11)], .03, normal=m.to_3x3() @ Vector((0, 0, 1)))
    for x, y, size, c in ((1.5, .62, (.4, .34, .28), 'cloth'), (2.9, -.66, (.36, .3, .26), blue), (3.4, .64, (.42, .36, .3), 'grey'), (6.2, -.64, (.44, .36, .3), 'cloth'), (7.9, .66, (.4, .36, .28), violet), (9.3, -.64, (.44, .34, .28), blue)):
        bag(size, lean(on('deck', x, -y, size[2] / 2, W), rnd.uniform(-14, 14), 'Z'), c)
    # Cameras and their lenses, stuck to the walls near the front
    for side in ('left', 'right'):
        for k in range(8):
            x, z = 5.7 + rnd.uniform(0, 1.0) + (k % 2) * 2.6, rnd.uniform(-.1, .8)
            if side == 'right' and 5.6 < x < 6.4:
                x += .9
            lens(lean(upright(side, x, z, 0, W), rnd.choice([0, 90, -90, 180, 20]), 'Z'), rnd.uniform(.12, .3), rnd.uniform(.032, .06))
    for side, x, z, name in (('left', 5.2, .35, 'list0'), ('left', 5.45, .2, 'list1'), ('left', 4.9, .05, 'list2'), ('right', 5.5, .3, 'list3'), ('right', 5.25, .5, 'list1'), ('right', 9.0, -.1, 'list0'), ('left', 8.1, -.05, 'list3'), ('left', 1.2, .55, 'badge1'), ('right', 1.25, .5, 'badge3')):
        card(lean(upright(side, x, z, .012, W), rnd.uniform(-5, 5), 'Z'), .19, .25 if name[0] == 'l' else .19, name)
    card(upright('left', 9.7, .3, .008, W), .4, .1, 'ЗАРЯ'), card(on('over', 8.95, 0, .008, W) @ Matrix.Rotation(math.pi / 2, 4, 'Z'), .3, .075, 'ПОТОЛОК'), card(on('deck', 9.0, .55, .004, W) @ Matrix.Rotation(-math.pi / 2, 4, 'Z'), .2, .05, 'ПОЛ')
    # A computer on the right among a heap of white cable, and a net
    m = lean(upright('right', 8.9, -.12, .34, W), -14, 'Y')
    laptop(lean(m, -70), 'plan'), arm([m @ Vector((0, -.01, -.02)), m @ Vector((.04, -.09, -.14)), m @ Vector((.02, -.14, -.33))])
    for k in range(11):
        c = upright('right', 9.35 + rnd.uniform(-.25, .2), rnd.uniform(-.5, .1), .05, W)
        coil(c, rnd.uniform(.08, .17), rnd.choice(['white', 'white', 'cloth', 'dark']), rnd.choice([.005, .007, .009]), 3)
    n = upright('left', 3.15, -.2, .02, W)
    bag((.5, .4, .16), at(n, 0, 0, .06), 'cloth', straps=False), net(n, .72, .58, .17)
    canister(upright('right', 2.6, -.05, .12, W).translation, upright('right', 3.1, -.05, .12, W).translation, .1, 'white')
    # Fresh air for the whole Russian side runs along in a soft grey hose
    path = [(12.8, .24, -.1), (12.3, .42, -.3), (11.6, .78, -.52), (10.8, .82, -.62), (10.1, .74, -.72), (9.0, .74, -.74), (7.6, .76, -.72), (6.0, .74, -.74), (4.6, .76, -.7), (3.0, .74, -.74), (1.6, .72, -.72), (.9, .55, -.5), (.4, .3, -.18), (-.1, .25, -.15)]
    duct(path, .06, (.5, .5, .47), 22, clips=(3, 5, 7, 9))
    for a, b, z in ((1.0, 4.0, .75), (5.5, 9.9, .78)):
        for side in ('left', 'right'):
            strap([upright(side, a + (b - a) * j / 14, z + .03 * math.sin(j * 1.8), .015 + .02 * (j % 2), W).translation for j in range(15)], .032, normal=-Vector(SIDES[side][0]))
    tangle(16, .9, 9.8, ('left', 'right'), ('white', 'white', 'dark', (.6, .24, .05)), W)


def build():
    corridor(), under_the_floor(), ends(), stores()


LOOKS = {'a': ((8.4, 0, .12), (0, 0, -.05)), 'b': ((10.2, 0, .1), (13, 0, -.05)), 'c': ((1.2, 0, .2), (12, 0, -.1)), 'd': ((5.6, -.1, .3), (4.5, .3, -1.2))}
OPTIONS = {}
