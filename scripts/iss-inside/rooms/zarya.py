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
    for k in range(6):
        x = X0 + TILE * (k + .5)
        for side in ('left', 'right'):
            half = TILE / 2
            for s in (-1, 1):
                card(upright(side, x + s * half / 2, 0, 0, W), half - .006, 2 * W, 'fgb')
        # Ceiling: pale boards with a lamp let into the middle of every other one
        for s in (-1, 1):
            card(on('over', x + s * TILE / 4, 0, 0, W), 2 * W, TILE / 2 - .006, 'ivory2' if (k + s) % 3 else 'ivory', turns=1)
        m = on('over', x, 0, .004, W)
        box((.66, .3, .012), m, 'white', bevel=.004), lamp(at(m, 0, 0, .012), .56, .2, 10.5, (1, .99, .95), 'cream')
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
            if mid.z < 0 and math.hypot(mid.x - 11.76, mid.y) < .59:
                continue
            bm.faces.new(quad)
    finish(bm, 'jade', smooth=True)
    m = frame((12.62, 0, 0), (-1, 0, 0))
    tube(m, [(.66, -.03), (.6, .0), (.52, .012), (.42, .012)], 'jade', sides=48)
    roundway(m, .41, .45, lining=(.55, .5, .4))
    neighbour(at(m, 0, 0, -.4), .3)
    # Down to Rassvet
    d = frame((11.76, 0, -1.0), (0, 0, 1), (1, 0, 0))
    tube(d, [(.64, -.3), (.64, .15), (.62, .16), (.56, .03), (.5, .0), (.41, .0)], 'jade', sides=48)
    roundway(d, .41, .4)
    neighbour(at(d, 0, 0, -.35), .3)
    card(frame((11.76 - .652, 0, -.92), (-1, 0, .12)), .34, .085, 'РАССВЕТ')
    card(at(m, .0, .54, .03), .3, .075, 'ВЫХОД')
    # The yellow rail round the way ahead, on its brackets
    ring(at(m, 0, 0, .3), .88, .017, 'yellow', 'paint', 64)
    for k in range(8):
        p = spin(m, 2 * math.pi * k / 8 + .2, .88, .3)
        rod(p.translation, p @ Vector((0, .12, -.03)), .012, 'yellow')
    # Grey boxes with their plugs, olive pouches, an orange extinguisher behind webbing
    for k, t in enumerate((2.62, 3.08, 3.54)):
        p = spin(m, t, .77, .2)
        box((.3, .27, .2), p, (.3, .32, .34), bevel=.014), box((.32, .29, .03), at(p, 0, 0, .02), (.24, .26, .28), bevel=.006), card(at(p, 0, .03, .101), .15, .06, 'tag0')
        for q in range(5):
            rod(p @ Vector((-.1 + q * .05, -.135, .03)), p @ Vector((-.1 + q * .05, -.18, .03)), .017, 'steel', 'metal', 10)
            hose([p @ Vector((-.1 + q * .05, -.18, .03)), p @ Vector((-.1 + q * .05, -.22, .05)), spin(m, t + .1 * q, .56, .07).translation], .009, rnd.choice(['white', 'dark']), sides=6, steps=5)
    for k in range(4):
        bag((.2, .24, .09), spin(m, 1.12 + k * .27, .72, .11), OLIVE, straps=False)
    for s in (-1, 1):       # two humps under the hatch, for the fans
        p = spin(m, -math.pi / 2 + s * .36, .66, .16)
        box((.34, .3, .3), p, (.36, .38, .4), bevel=.09, segments=4), ring(at(p, 0, .0, .15), .07, .008, 'steel', sides=20)
    e = spin(m, .06, .8, .2)
    rod(e @ Vector((0, -.26, 0)), e @ Vector((0, .2, 0)), .082, (.72, .1, .02), sides=24), rod(e @ Vector((0, .2, 0)), e @ Vector((0, .27, 0)), .03, 'dark')
    card(at(e, 0, -.02, .0835), .1, .2, 'list1')
    for y in (-.19, -.02, .14):
        strap([e @ Vector((.15 * u, y, .092 * math.sqrt(max(0, 1 - (u * .82) ** 4)) + .004)) for u in np.linspace(-1.2, 1.2, 11)], .034, normal=e.to_3x3() @ Vector((0, 0, 1)))
    for x in (-.17, .17):
        box((.03, .6, .03), at(e, x, -.02, 0), 'steel', 'metal', bevel=.006)
    # Looms round the wall, in bunches, tied to it
    def on_ball(x, t, out):
        r = R * math.sqrt(max(.1, 1 - (max(0, x - BALL) * .86) ** 2)) - out
        return Vector((x, -r * math.cos(t), r * math.sin(t)))
    for x0, t0, t1, bunch in ((10.9, .5, 2.6, 4), (11.95, .75, 2.4, 5), (11.3, 2.75, 4.0, 4), (11.25, -.75, .35, 4), (12.2, 2.45, 3.9, 3), (12.15, -.7, .6, 3)):
        for q in range(bunch):
            hose([on_ball(x0 + q * .035 + .03 * math.sin(j * 1.3 + q), t0 + (t1 - t0) * j / 9, .03 + .012 * (q % 2)) for j in range(10)], rnd.choice([.01, .014, .018]), rnd.choice(['white', (.6, .24, .05), 'dark', 'white', 'steel']), sides=8, steps=4)
        for j in (1, 3, 5, 7):
            p = on_ball(x0 + bunch * .0175, t0 + (t1 - t0) * (j + .5) / 9, .03)
            box((bunch * .035 + .08, .03, .05), frame(p, Vector((0, -p.y, -p.z)), Vector((1, 0, 0)).cross(Vector((0, -p.y, -p.z)))), 'steel', 'metal', bevel=.006)
    for x, t, c in ((11.45, .95, 'grey'), (11.5, 2.2, 'cream'), (11.0, 3.05, 'grey'), (10.95, .02, 'cream'), (11.75, 3.2, 'cream'), (11.6, 1.57, 'white')):
        p = on_ball(x, t, .04)
        q = frame(p, Vector((0, -p.y, -p.z)), (1, 0, 0))
        box((.26, .2, .1), q, c, bevel=.012), card(at(q, .02, .03, .051), .12, .05, rnd.choice(['tag1', 'tag2']))
        for k in (-1, 0, 1):
            rod(q @ Vector((k * .07, -.05, .05)), q @ Vector((k * .07, -.05, .07)), .014, 'steel', 'metal', 10)
    for t in (.9, 2.2):
        q = Vector((11.2, -(R - .09) * math.cos(t), (R - .09) * math.sin(t)))
        lamp(frame(q, Vector((0, -q.y, -q.z)), (1, 0, 0)) @ Matrix.Rotation(math.pi / 2, 4, 'Z'), .42, .09, 9, (1, .99, .95), 'cream')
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
    # Soft bags in every colour, tied down with brown webbing, clear of the hose along the left of the floor
    blue, orange, violet, mint = (.03, .13, .5), (.7, .17, .03), (.07, .05, .22), (.35, .5, .36)
    lots = [('left', 1.75, .5, (.4, .46, .2), blue), ('left', 2.2, -.36, (.5, .36, .26), 'cloth'), ('left', 3.1, .52, (.44, .4, .22), mint), ('left', 6.75, -.36, (.52, .42, .3), blue), ('left', 7.4, -.38, (.42, .34, .26), orange), ('left', 8.3, .5, (.46, .42, .24), 'cloth'), ('left', 9.55, -.22, (.4, .52, .3), violet),
            ('right', 1.6, -.6, (.52, .4, .3), orange), ('right', 2.15, -.64, (.4, .34, .26), blue), ('right', 3.0, .55, (.46, .36, .22), violet), ('right', 6.0, .5, (.5, .42, .24), 'cloth'), ('right', 7.05, -.62, (.5, .4, .3), 'cloth'), ('right', 7.6, .56, (.4, .34, .2), blue), ('right', 8.6, .5, (.62, .4, .16), mint), ('right', 9.6, .55, (.42, .4, .24), orange)]
    for side, x, z, size, c in lots:
        m = lean(upright(side, x, z, size[2] / 2, W), rnd.uniform(-8, 8), 'Z')
        cargo(m, size, c, across=(-.4, .4), along=(), strap=WEB, label=False, puff=.14)
    for x, y, size, c in ((1.5, .4, (.4, .34, .28), 'cloth'), (2.9, -.66, (.36, .3, .26), blue), (3.4, .45, (.42, .36, .3), 'grey'), (6.2, -.64, (.44, .36, .3), 'cloth'), (7.9, .45, (.4, .36, .28), violet), (9.3, -.64, (.44, .34, .28), blue)):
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


LOOKS = {'a': ((8.4, 0, .12), (0, 0, -.05)), 'b': ((10.2, 0, .1), (13, 0, -.05)), 'c': ((1.2, 0, .2), (12, 0, -.1)), 'd': ((5.6, -.1, .3), (4.5, .3, -1.2)), 'e': ((10.6, 0, .3), (11.9, 0, -1.0))}
OPTIONS = {}
