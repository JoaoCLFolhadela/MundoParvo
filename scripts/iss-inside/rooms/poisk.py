"""Poisk, the Russian airlock on top of the station: a padded ball with two suits and two round doors out into space.

From photographs: cream padding edged with yellow webbing, blue side hatches with a window in each, a silver lid swung
back from the way in, two yellow tanks, white air hoses, suits with red bands and with blue.
"""
from russian import *  # noqa: F401,F403
from russian import rnd
from suits import orlan

PLACE = place((0, 3.55, -23.69), (0, 1, 0), (0, 0, 1))
R = 1.12
MID, END = 1.95, 3.86
CREAM = (.66, .6, .42)
HULL = 1.0      # how far out the side hatches are


def radius(x):
    """The room's shape: a drum with round shoulders"""
    u = abs(x - MID) / 1.62
    return .42 + (R - .42) * max(0, 1 - u ** 4.5) ** .5


def spot(x, angle, out=0.):
    """On the wall, `angle` round from the right over the top, facing in"""
    a = math.radians(angle)
    d = Vector((0, -math.cos(a), math.sin(a)))
    slope = (radius(x + .02) - radius(x - .02)) / .04
    n = (-d + Vector((1, 0, 0)) * slope).normalized()
    return frame(Vector((x, 0, 0)) + d * radius(x) + n * out, n, (1, 0, 0) if abs(n.x) < .9 else d)


def padding():
    """Quilted panels between lines of webbing"""
    n, long = 96, 44
    xs = [MID - 1.6 + 3.2 * k / long for k in range(long + 1)]
    bm = bmesh.new()
    rows = []
    for i, x in enumerate(xs):
        row = []
        for j in range(n):
            a = 2 * math.pi * j / n
            pillow = abs(math.sin(a * 4)) ** .35 * abs(math.sin(math.pi * (x - .35) / .8)) ** .35
            sag = .02 * noise.noise(Vector((x * 4, math.cos(a) * 4, math.sin(a) * 4)))
            r = radius(x) - .03 * pillow - sag
            row.append(bm.verts.new((x, -r * math.cos(a), r * math.sin(a))))
        rows.append(row)
    for one, two in zip(rows, rows[1:]):
        for j in range(n):
            quad = (one[j], one[(j + 1) % n], two[(j + 1) % n], two[j])
            c = sum((v.co for v in quad), Vector()) / 4
            if abs(c.y) > .6 and math.hypot(c.x - MID, c.z) < .56:
                continue
            bm.faces.new(quad)
    finish(bm, CREAM, smooth=True)
    for k in range(8):
        a = 22.5 * 2 * k
        if a in (0, 180):
            ranges = ((.5, 1.36), (2.54, 3.4))
        else:
            ranges = ((.5, 3.4),)
        for p, q in ranges:
            strap([spot(x, a, .024).translation for x in np.linspace(p, q, 18)], .035, 'yellow', spot((p + q) / 2, a).to_3x3() @ Vector((0, 0, 1)))
    for x in (1.15, 2.75):
        loops = [[spot(x + s * .018, a, .024).translation for a in range(0, 360, 6)] for s in (-1, 1)]
        skin(loops, 'yellow', smooth=True)


def ways():
    for x, facing, word in ((.36, 1, 'ЗВЕЗДА'), (END - .3, -1, 'ВЫХОД')):
        m = frame((x, 0, 0), (facing, 0, 0))
        tube(m, [(.74, .1), (.66, .035), (.6, .01), (.41, .0)], (.7, .69, .65), sides=48)
        roundway(m, .41, .36)
        for t in (.6, 1.3, 2.0, 3.3, 4.1, 5.5):
            card(lean(spin(m, t, .57, .022), 180, 'Z'), .14, .14, f'badge{rnd.randrange(4)}') if rnd.random() < .7 else box((.1, .06, .04), spin(m, t, .58, .03), 'grey', bevel=.008)
        card(at(m, 0, .66, .045), .28, .07, word)
        if facing > 0:
            neighbour(at(m, 0, 0, -.33), .32)
        else:
            lid(at(m, 0, 0, -.14), .4)
    # The silver lid of the way in, swung aside
    lid(frame((.98, -.42, -.62), (.5, .62, .62)), .42)
    # The two doors into space, blue, each with its window
    for s in (-1, 1):
        m = frame((MID, s * HULL, 0), (0, -s, 0))
        tube(m, [(.72, -.2), (.68, .02), (.62, .1), (.58, .12), (.53, .1), (.5, .04), (.5, -.05), (.46, -.06)], 'steel', 'metal', 56, False)
        tube(m, [(.5, -.04), (.47, .0), (.44, .02), (.34, .05), (.22, .055), (.17, .055)], (.17, .3, .4), sides=56)
        porthole(at(m, 0, 0, .055), .15, .16, colour='white', strength=.9)
        ring(at(m, 0, 0, .025), .455, .008, 'black', 'paint', 56)
        for k in range(10):
            p = spin(m, 2 * math.pi * k / 10, .5, .05)
            box((.06, .1, .06), p, 'steel', 'metal', bevel=.01), box((.02, .16, .02), spin(m, 2 * math.pi * k / 10, .33, .06), (.13, .24, .33), bevel=.004)
        ring(at(m, 0, -.29, .1), .07, .009, 'steel', sides=24), rod(m @ Vector((0, -.29, .04)), m @ Vector((0, -.29, .11)), .018, 'steel', 'metal')
        card(at(m, 0, .38, .043), .2, .05, 'ВЫХОД')
        handrail(m @ Vector((-.68, -.2, .1)), m @ Vector((-.68, .2, .1)), m.to_3x3() @ Vector((0, 0, 1)), 'yellow'), handrail(m @ Vector((.68, -.2, .1)), m @ Vector((.68, .2, .1)), m.to_3x3() @ Vector((0, 0, 1)), 'yellow')


def equipment():
    orlan(frame((2.86, .5, .1), (-1, -.42, .02), (0, .06, 1)), left=((.29, .19, .03), (.42, -.06, .1), (.34, -.16, .34)), right=((-.29, .19, .03), (-.44, -.02, .12), (-.36, .1, .36)), band='red', seed=21, knees=(.06, .14), feet=(-.12, -.04))
    orlan(frame((2.86, -.5, .1), (-1, .42, .02), (0, -.06, 1)), left=((.29, .19, .03), (.44, -.04, .14), (.38, .0, .38)), right=((-.29, .19, .03), (-.42, -.1, .08), (-.36, -.24, .3)), band='blue', seed=33, knees=(.14, .05), feet=(-.03, -.12), hooded=True)
    # Yellow tanks of air by the way in, belted, with their valves
    for y, z in ((.52, .56), (.62, .1)):
        p = Vector((.92, y, z))
        ball(p, .21, (.85, .52, .01), sides=32)
        for q in ((1, .2, 0), (0, .4, 1)):
            tube(frame(p, q), [(.211, -.022), (.217, -.02), (.217, .02), (.211, .022)], 'grey', sides=36)
        d = Vector((.4, -.8, .1)).normalized()
        rod(p + d * .2, p + d * .27, .03, 'steel', 'metal', 14)
        hose([p + d * .26, p + d * .34, p + d * .32 + Vector((.1, .06, .12)), p + Vector((.22, .1, .2))], .012, 'steel', sides=8)
    # White hoses that let the air run through
    duct([(-.1, .16, .1), (.25, .2, .16), (.6, .12, .4), (1.0, -.2, .78), (1.5, -.42, .86), (2.1, -.36, .92), (2.6, .02, .96), (3.0, .3, .86)], .062, (.76, .76, .73), 26, clips=(2, 4))
    # Overhead: a rack of boxes, cables, a lamp; underneath: bags and a frame for the feet
    for x in (1.4, 1.9, 2.4):
        q = spot(x, 90, .07)
        box((.5, .34, .12), q, rnd.choice([(.4, .42, .43), 'cream', (.3, .33, .36)]), bevel=.012), card(at(q, -.05, .02, .061), .2, .13, rnd.choice(['tag0', 'tag1']))
        for k in range(5):
            rod(q @ Vector((-.18 + k * .09, -.1, .06)), q @ Vector((-.18 + k * .09, -.1, .085)), .015, 'steel', 'metal', 10)
    for a, x in ((58, 1.6), (122, 1.6), (58, 2.45), (122, 2.45)):
        q = spot(x, a, .09)
        lamp(q @ Matrix.Rotation(math.pi / 2, 4, 'Z'), .4, .09, 6.5, (1, .99, .94), 'cream')
    for x, a, size, c in ((1.5, 270, (.5, .4, .24), 'cloth'), (1.2, 235, (.36, .3, .2), (.03, .12, .42)), (2.1, 272, (.5, .4, .22), (.13, .15, .06)), (1.35, 318, (.4, .3, .2), 'cloth'), (1.95, 230, (.36, .3, .18), 'grey')):
        q = spot(x, a, size[2] / 2 + .02)
        cargo(lean(q, rnd.uniform(-9, 9), 'Z'), size, c, across=(-.4, .4), along=(), strap=(.42, .2, .05), label=False, puff=.12)
    for k in range(18):
        a, x = rnd.uniform(35, 325), rnd.uniform(.8, 3.0)
        if 140 < a < 220 and abs(x - MID) < .8:
            continue
        hose([spot(x + j * .13 + rnd.uniform(-.04, .04), a + j * rnd.uniform(-7, 7), .03 + .02 * (j % 2)).translation for j in range(5)], rnd.choice([.007, .01, .014]), rnd.choice(['white', 'white', 'dark', (.6, .24, .05), 'rail']), sides=7, steps=5)
    for x, a, name in ((1.35, 28, 'list0'), (2.6, 152, 'list2'), (1.3, 150, 'frame3'), (2.7, 28, 'list1'), (1.62, 38, 'badge1')):
        card(lean(spot(x, a, .04), 90 if a < 90 else -90, 'Z'), .18, .23 if name[:2] != 'ba' else .18, name)
    box((.3, .24, .12), spot(1.0, 65, .08), (.55, .05, .03), bevel=.01)
    handrail(spot(1.35, 75, .02).translation, spot(2.0, 75, .02).translation, spot(1.7, 75).to_3x3() @ Vector((0, 0, 1)), 'yellow'), handrail(spot(1.35, 105, .02).translation, spot(2.0, 105, .02).translation, spot(1.7, 105).to_3x3() @ Vector((0, 0, 1)), 'yellow')


def build():
    padding(), ways(), equipment()


LOOKS = {'a': ((.6, 0, .1), (4, 0, -.05)), 'b': ((2.2, 0, .1), (0, 0, 0)), 'c': ((1.7, -.45, .1), (2.0, 1, 0))}
OPTIONS = {}
