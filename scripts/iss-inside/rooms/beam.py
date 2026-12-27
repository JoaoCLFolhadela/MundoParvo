"""BEAM, the room that was blown up: walls of folded cloth, silver and creased, between two metal ends.

From photographs: a ribbed metal collar with two big valves round the way in, creased silver walls crossed by dark
bands, light blue struts, and at the far end an eight-sided plate with four pairs of air tanks under lime green lids.
"""
from kit import *  # noqa: F401,F403
from kit import rnd

PLACE = place((6.64, 1.86, -6.55), (0, 0, -1))
R = 1.52
FAR = 3.62
SILVER = (.5, .5, .5)


def collar():
    """The way in: a cloth sleeve, then the collar with its ribs"""
    m = frame((.42, 0, 0), (-1, 0, 0))
    hole = .5
    tube(frame((-.02, 0, 0), (1, 0, 0)), [(.8, 0), (.96, .06), (.98, .3), (.94, .42)], 'cloth', sides=48)
    near = frame((-.02, 0, 0), (1, 0, 0))
    skin([[near @ Vector((.82 * math.cos(t), .82 * math.sin(t), 0)) for t in (-3 * math.pi / 4 + 2 * math.pi * k / 28 for k in range(28))], square(near, hole, .22, 0), square(near, hole, .22, -.06)], 'cloth')
    rows = [square(m, .72, .5, -.02), square(m, .7, .48, .03), square(m, hole + .05, .24, .05), square(m, hole + .03, .23, .062), square(m, hole, .22, .05), square(m, hole, .22, -.12)]
    skin(rows, 'steel', 'metal')
    skin([[m @ Vector((.96 * math.cos(t), .96 * math.sin(t), -.03)) for t in (-3 * math.pi / 4 + 2 * math.pi * k / 28 for k in range(28))], square(m, .72, .5, -.02)], 'cloth')
    skin([square(m, hole + .042, .236, .0605), square(m, hole + .034, .232, .064), square(m, hole + .026, .228, .0605)], 'red')
    for k in range(32):
        t = 2 * math.pi * k / 32
        d = Vector((math.cos(t), math.sin(t), 0))
        k_ = 1 / max(abs(d.x), abs(d.y)) ** .62
        a, b = d * (hole + .07) * k_, d * .7 * k_ ** .7
        box(((b - a).length, .016, .045), m @ Matrix.Translation((a + b) / 2 + Vector((0, 0, .055))) @ Matrix.Rotation(t, 4, 'Z'), (.6, .6, .59), 'metal', bevel=.003)
        if k % 8 == 4:
            q = at(m, *(d * .72))
            ring(at(q, 0, 0, .06), .045, .007, 'steel', sides=20)
            for j in range(4):
                box((.08, .008, .008), at(q, 0, 0, .06) @ Matrix.Rotation(j * math.pi / 4, 4, 'Z'), 'steel', 'metal', bevel=.002)
    # The two valves
    for s in (-1, 1):
        q = m @ Matrix.Translation((s * .6, 0, .1)) @ Matrix.Rotation(s * math.pi / 2, 4, 'Y')
        tube(q, [(.001, -.08), (.075, -.08), (.075, .02), (.09, .025), (.09, .07), (.078, .075), (.078, .2), (.092, .205), (.092, .235), (.06, .24), (.001, .24)], (.5, .47, .42), 'metal', 30, False)
        box((.05, .2, .08), at(m, s * .7, -.1, .1), 'dark', bevel=.01)
        hose([m @ Vector((s * .82, .07, .1)), m @ Vector((s * .8, .2, .16)), m @ Vector((s * .66, .26, .1))], .016, 'black', sides=8)
    # Its other side, towards the room
    back = frame((.56, 0, 0), (1, 0, 0))
    skin([[back @ Vector((1.0 * math.cos(t), 1.0 * math.sin(t), 0)) for t in (-3 * math.pi / 4 + 2 * math.pi * k / 28 for k in range(28))], square(back, hole + .1, .28, .02), square(back, hole, .22, .02)], 'steel', 'metal')
    for k in range(24):
        t = 2 * math.pi * k / 24
        d = Vector((math.cos(t), math.sin(t), 0))
        box((.2, .016, .04), back @ Matrix.Translation(d * .86 + Vector((0, 0, .02))) @ Matrix.Rotation(t, 4, 'Z'), 'steel', 'metal', bevel=.003)
    sign(at(back, 0, .7, .035), 'To NOD 3', .32)
    # From Tranquility: on the collar, and through it
    neighbour(frame((-.04, 0, 0), (1, 0, 0)), .5, .8)


def walls():
    """Cloth that was packed flat for months: every fold still shows"""
    n, rows = 176, []
    xs = np.linspace(.56, FAR + .02, 60)
    for x in xs:
        t = (x - .56) / (FAR - .54)
        round_ = min(1, (min(t, 1 - t) / .2)) ** .5
        base = (1.0 if t < .5 else .98) * (1 - round_) + R * round_
        row = []
        for k in range(n + 1):
            a = 2 * math.pi * (k % n) / n
            p = Vector((x * 2.2, math.cos(a) * 3, math.sin(a) * 3))
            crease = (1 - min(1, abs(noise.noise(p * 1.7)) * 3.4)) ** 2 * .05 + (1 - min(1, abs(noise.noise(p * 3.6 + Vector((7, 0, 0)))) * 3)) ** 2 * .042 + noise.noise(p * 6) * .02
            r = base - crease * round_ - .02 * round_ * abs(math.sin(8 * a))
            row.append(Vector((x, -r * math.cos(a), r * math.sin(a))))
        rows.append(row)
    cloth(rows, SILVER, group='metal')
    # Dark bands along it, and round it
    for k in range(16):
        a = 2 * math.pi * k / 16 + .1
        band = []
        for x in xs[5:-5:2]:
            q = [Vector((x, -(R - .085) * math.cos(a + s * .036), (R - .085) * math.sin(a + s * .036))) for s in (-1, 1)]
            band.append(q)
        cloth(band, 'soot')
    for x in (1.15, 2.1, 3.05):
        tube(frame((x, 0, 0), (1, 0, 0)), [(R - .09, -.03), (R - .09, .03)], 'soot', sides=64)


def far_end():
    m = frame((FAR, 0, 0), (-1, 0, 0))
    eight = [m @ Vector((1.0 * math.cos(t), 1.0 * math.sin(t), 0)) for t in (math.pi / 8 + k * math.pi / 4 for k in range(8))]
    middle = [m @ Vector((.98 * math.cos(t), .98 * math.sin(t), .06)) for t in (math.pi / 8 + k * math.pi / 4 for k in range(8))]
    inner = [m @ Vector((.93 * math.cos(t), .93 * math.sin(t), .0)) for t in (math.pi / 8 + k * math.pi / 4 for k in range(8))]
    skin([[m @ (m.inverted() @ p * 1.02) for p in eight], middle, inner], 'gold', 'metal')
    skin([inner, [m @ Vector((.55 * math.cos(t), .55 * math.sin(t), .0)) for t in (math.pi / 8 + k * math.pi / 4 for k in range(8))]], 'steel', 'metal')
    skin([[m @ Vector((.55 * math.cos(t), .55 * math.sin(t), .0)) for t in (math.pi / 8 + k * math.pi / 4 for k in range(8))], [m @ Vector((0, 0, .001))] * 8], (.74, .74, .72))
    # Four pairs of tanks, each under its lids
    for k in range(4):
        q = m @ Matrix.Rotation(math.pi / 4 + k * math.pi / 2, 4, 'Z') @ Matrix.Translation((.69, 0, .02))
        skin([square(q, (.16, .29), .15, .0), square(q, (.16, .29), .15, .05), square(q, (.13, .26), .12, .06), square(q, (.02, .15), .015, .06)], 'steel', 'metal', fill=True)
        for s in (-1, 1):
            c = at(q, 0, s * .135, .05)
            tube(c, [(.128, 0), (.128, .03), (.118, .055), (.08, .085), (.074, .085), (.07, .078), (.036, .092), (.001, .094)], (.5, .66, .06), sides=30)
            ring(at(c, 0, 0, .07), .099, .006, 'black', 'paint', 26), ring(at(c, 0, 0, .092), .045, .005, 'black', 'paint', 20)
            rod(c @ Vector((0, 0, .09)), c @ Vector((0, 0, .115)), .02, 'steel', 'metal', 14)
        for s in (-1, 1):
            box((.05, .05, .07), at(q, .17, s * .22, .04), 'steel', 'metal', bevel=.008)
    for word, x, y, turn in (('OVHD', 0, .7, 0), ('DECK', 0, -.7, 0), ('PORT', .74, .02, -90), ('STBD', -.74, .02, 90)):
        sign(lean(at(m, x, y, .012), turn, 'Z'), word, .22)
    # What it is that measures the room: small boxes and black leads
    spots = []
    for i in range(5):
        for j in range(5):
            if (i, j) in ((0, 0), (0, 4), (4, 0), (4, 4)):
                continue
            c = Vector((-.4 + i * .2 + rnd.uniform(-.03, .03), -.4 + j * .2 + rnd.uniform(-.03, .03), .012))
            spots.append(c)
            box((.05, .035, .02), at(m, *c), rnd.choice(['yellow', 'gold', 'dark', 'yellow']), bevel=.004)
    for a, b in zip(spots, spots[3:]):
        mid = (a + b) / 2 + Vector((rnd.uniform(-.06, .06), rnd.uniform(-.06, .06), .02))
        hose([m @ a, m @ mid, m @ b], .005, 'black', sides=5, steps=5)
    for k in range(3):
        box((.09, .1, .05), at(m, -.12 + k * .12, .06, .03), (.3, .29, .22), bevel=.008)
    box((.3, .4, .16), at(m, .5, -.12, .09) @ Matrix.Rotation(.1, 4, 'Z'), (.5, .5, .5), 'metal', bevel=.012)
    disc(at(m, .16, .3, .02), .075, 'black', sides=26), ring(at(m, .16, .3, .02), .078, .008, 'gold', sides=26)
    for j in range(8):
        box((.06, .014, .004), at(m, .16, .3, .023) @ Matrix.Rotation(j * math.pi / 4, 4, 'Z') @ Matrix.Translation((.036, 0, 0)), 'steel', 'metal', bevel=0)


def struts():
    """Light blue, bolted from end to end to keep the shape should the air go"""
    def strut(a, b):
        a, b = Vector(a), Vector(b)
        mid = (a + b) / 2
        m = frame(mid, Vector((0, -mid.y, -mid.z)), b - a)
        long = (b - a).length
        for s in (-1, 1):
            box((.012, long, .05), at(m, s * .034, 0, 0), 'sky', bevel=.003)
        for q in range(int(long / .16)):
            box((.06, .05, .012), at(m, 0, -long / 2 + .1 + q * .16, .0), 'sky', bevel=.003)
        for end in (-1, 1):
            box((.09, .1, .07), at(m, 0, end * long / 2, 0), 'grey', bevel=.01)
    points = [(a, .98) for a in (52, 128, 232, 308)]
    for a, r in points:
        t = math.radians(a)
        strut((.64, -r * math.cos(t), r * math.sin(t)), (FAR - .06, -r * math.cos(t) * 1.02, r * math.sin(t) * 1.02))
    for a, b in ((52, 128), (232, 308)):
        s, t = math.radians(a), math.radians(b)
        strut((2.2, -1.0 * math.cos(s), 1.0 * math.sin(s)), (2.2, -1.0 * math.cos(t), 1.0 * math.sin(t)))


def stores():
    white = (.76, .75, .71)
    # Bags on the floor and up one side, tied to the struts
    for x, y, z, size, turn in ((1.12, -.05, -1.02, (.95, .8, .42), 1), (2.05, .04, -1.04, (.95, .84, .4), -2), (2.98, -.03, -1.03, (.92, .8, .42), 1)):
        cargo(lean(frame((x, y, z), (0, 0, 1), (1, 0, 0)), turn, 'Z'), size, white, across=(-.55, .55), along=(-.5, .5))
    for x, z, size in ((1.15, -.18, (.86, .8, .4)), (2.05, -.16, (.84, .8, .42)), (2.95, -.2, (.84, .76, .4)), (1.6, .56, (.8, .5, .34))):
        a = math.asin(max(-1, min(1, z / 1.5)))
        cargo(lean(frame((x, 1.12 * math.cos(a), z), (0, -1, -.1 - z * .3)), rnd.uniform(-3, 3), 'Z'), size, white, across=(-.5, .5), along=(0,))
    bag((.5, .4, .3), Matrix.Translation((1.05, -.98, -.45)) @ Matrix.Rotation(-1.0, 4, 'X'), 'dark')
    duct([(-.1, -.3, .3), (.3, -.32, .3), (.75, -.4, .32), (1.4, -.62, .4), (2.2, -.64, .36), (2.9, -.5, .2), (3.3, -.42, .06)], .08, (.6, .11, .04), clips=(2, 4), mouth=True)
    tube(frame((3.27, -.425, .07), (1, .1, -.2)), [(.1, -.12), (.1, .06), (.11, .06), (.11, .08), (.085, .08)], 'steel', 'metal', 28, False)
    # Lamps brought along, clamped to the struts
    for a, x in ((52, 1.35), (128, 2.6), (308, 2.9)):
        t = math.radians(a)
        p = Vector((x, -.93 * math.cos(t), .93 * math.sin(t)))
        lamp(frame(p, Vector((.12 if x < 2 else -.2, -p.y, -p.z)), (1, 0, 0)) @ Matrix.Rotation(math.pi / 2, 4, 'Z'), .5, .08, 13, (.96, .98, 1), 'grey')
        rod(p * 1 + Vector((.3, 0, 0)), Vector((x + .3, p.y * 1.05, p.z * 1.05)), .012, 'steel', 'metal')
    tangle_ = [(.8, -1.0, .1), (1.4, -1.2, .3), (2.0, -1.24, .05), (2.7, -1.2, .3), (3.3, -.95, .2)]
    hose(tangle_, .008, 'black', sides=6)


def build():
    collar(), walls(), far_end(), struts(), stores()


LOOKS = {'a': ((-.7, 0, 0), (3, 0, 0)), 'b': ((.85, .0, .1), (4, 0, -.05)), 'c': ((2.9, 0, .2), (0, 0, -.1))}
OPTIONS = {}
