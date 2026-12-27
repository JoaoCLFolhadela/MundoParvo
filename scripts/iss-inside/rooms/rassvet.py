"""Rassvet, a small store and workshop hanging below Zarya, where some of the Soyuz dock.

From photographs: tall ivory lockers crossed by white straps, a tan floor, a ceiling cut away at its corners with
lamps in it, orange kits of masks and filters, a yellow tank, grey rails with yellow bands.
"""
from russian import *  # noqa: F401,F403
from russian import IVORY, WEB, rnd

PLACE = place((0, 1.5, -11.14), (0, -1, 0), (0, 0, 1))
W, LOW, HIGH = .8, .86, .92
X0, X1 = .66, 4.62
SLANT = .4


def wall(side, x, z=0., out=0.):
    return upright(side, x, z, out, W)


def shell():
    long = X1 - X0
    n = 4
    for k in range(n):
        x = X0 + long * (k + .5) / n
        wide = long / n - .006
        top = HIGH - SLANT
        for s, side in ((1, 'left'), (-1, 'right')):
            u = (k + (s > 0)) % 2 * .5
            card(wall(side, x, (top - LOW) / 2), wide, LOW + top - .01, 'hold', (u, .5 * (k // 2), u + .5, .5 * (k // 2) + .5))
            # The slanting boards, some with switches, some with grilles
            c = Vector((x, s * (W - SLANT / 2), HIGH - SLANT / 2))
            m = frame(c, (0, -s, -1), (1, 0, 0))
            q = m @ Matrix.Rotation(math.pi / 2 * (1 if s > 0 else -1), 4, 'Z')
            card(q, wide, SLANT * 1.414 - .01, *(('switches', (0, 0, 1, .2)) if (k + (s > 0)) % 3 == 0 else ('cabin', (0, 0, 1, .14)) if (k + (s > 0)) % 3 == 1 else ('boards', (.5, .5, 1, .75))))
        m = frame((x, 0, HIGH), (0, 0, -1), (1, 0, 0))
        card(m, 2 * (W - SLANT) - .01, wide, 'ivory')
        if k % 2 == 0:
            box((.5, .2, .014), at(m, 0, 0, .004), 'white', bevel=.004), lamp(at(m, 0, 0, .014), .46, .15, 19, (.98, 1, .98), 'cream')
        card(frame((x, 0, -LOW), (0, 0, 1), (1, 0, 0)) @ Matrix.Rotation(math.pi / 2, 4, 'Z'), wide, 2 * W - .1, 'ochre')
        for s in (-1, 1):
            for z in (-.5, .3):
                rod(wall('left' if s > 0 else 'right', x + wide / 2, z).translation, wall('left' if s > 0 else 'right', x + wide / 2, z, .012).translation, .016, 'dark', sides=10)
    for y, z, a in ((W + .04, -.2, 0), (-W - .04, -.2, 0)):
        box((long + .2, .04, 1.5), ((X0 + X1) / 2, y, z), 'dark', bevel=0)
    box((long + .2, 2 * W + .1, .04), ((X0 + X1) / 2, 0, -LOW - .04), 'dark', bevel=0), box((long + .2, 1.2, .04), ((X0 + X1) / 2, 0, HIGH + .04), 'dark', bevel=0)
    for s in (-1, 1):
        box((long + .2, .04, SLANT * 1.414 + .1), Matrix.Translation(((X0 + X1) / 2, s * (W - SLANT / 2 + .03), HIGH - SLANT / 2 + .03)) @ Matrix.Rotation(s * math.pi / 4, 4, 'X'), 'dark', bevel=0)
        # Rails along the foot and the shoulder of each wall
        box((long, .05, .06), ((X0 + X1) / 2, s * (W - .02), -LOW + .03), (.5, .4, .25), bevel=.008), box((long, .02, .035), ((X0 + X1) / 2, s * (W - .006), HIGH - SLANT), 'cream', bevel=.004)


def outline(m, r=None):
    """The room's section as 40 points in the plane of a frame, or a circle of the same count"""
    n = 40
    points = []
    for k in range(n):
        t = 2 * math.pi * k / n
        c, s = math.cos(t), math.sin(t)
        if r is None:
            q = min(W / max(abs(c), 1e-6), (HIGH if s > 0 else LOW) / max(abs(s), 1e-6))
            if s > 0:
                q = min(q, (W + HIGH - SLANT) / (abs(c) + s))
            q *= 1.07        # past the walls, so that the corners are shut
        else:
            q = r
        points.append((q * c, q * s))
    return points


def ends():
    for x, facing, z in ((X0, 1, .24), (X1, -1, .3)):
        m = frame((x - facing * z, 0, 0), (facing, 0, 0))
        rows = [[m @ Vector((*p, h)) for p in outline(m, r)] for r, h in ((None, z), (.72, .08), (.56, .0), (.41, .0))]
        skin(rows, IVORY, smooth=True)
        roundway(m, .41, .42)
        if facing > 0:
            neighbour(at(m, 0, 0, -.36), .32)
            card(at(m, 0, .54, .03), .3, .075, 'ЗАРЯ')
        else:
            lid(at(m, 0, 0, -.16), .4), card(at(m, 0, .54, .03), .3, .075, 'ВЫХОД')
        for t in (.5, 2.5, 3.8, 5.6):
            box((.12, .09, .05), spin(m, t, .6, .04), rnd.choice(['grey', 'steel', 'cream']), bevel=.01)
        for k in range(5):
            t = rnd.uniform(0, 6)
            hose([spin(m, t + j * .22, .6 + .03 * math.sin(j * 2), .06).translation for j in range(5)], rnd.choice([.008, .012]), rnd.choice(['white', 'dark', (.6, .24, .05)]), sides=7, steps=5)
    # The way in is Zarya's floor hatch: its lid is tied back here
    lid(frame((.86, .3, .66), (.7, -.35, -.62)), .36)


def kit_bag(m, size, colour, words=True):
    """A stiff case of cloth with a zip and a white label"""
    a, b, c = size
    box(size, m, colour, bevel=.035, segments=4)
    box((a + .006, b + .006, .012), at(m, 0, 0, c * .18), tuple(v * .55 for v in (COLOURS[colour] if isinstance(colour, str) else colour)), bevel=.004)
    if words:
        card(at(m, 0, b * .1, c / 2 + .002), a * .62, a * .3, 'tag0'), card(at(m, -a * .1, -b * .24, c / 2 + .002), a * .3, a * .22, 'list1')
    hose([m @ Vector((-a * .22, b / 2 - .01, 0)), m @ Vector((-a * .18, b / 2 + .05, 0)), m @ Vector((a * .18, b / 2 + .05, 0)), m @ Vector((a * .22, b / 2 - .01, 0))], .012, 'dark', sides=7, steps=5)


def stores():
    fire, blue = (.82, .1, .02), (.02, .09, .45)
    kit_bag(wall('left', 1.42, -.08, .12), (.44, .5, .22), fire), kit_bag(lean(wall('left', 1.45, -.6, .12), 3, 'Z'), (.46, .42, .22), fire)
    kit_bag(lean(wall('right', 2.35, .12, .11), -3, 'Z'), (.4, .5, .2), blue), kit_bag(wall('right', 2.8, -.5, .13), (.44, .46, .24), fire)
    # A yellow tank, belted, with its valve
    p = Vector((3.95, .5, .18))
    ball(p, .24, (.85, .52, .01), sides=36)
    for q in ((1, 0, 0), (0, .3, 1)):
        tube(frame(p, q), [(.241, -.018), (.246, -.016), (.246, .016), (.241, .018)], 'grey', sides=40)
    rod(p + Vector((-.22, -.08, 0)), p + Vector((-.32, -.12, 0)), .022, 'steel', 'metal'), hose([p + Vector((-.32, -.12, 0)), p + Vector((-.42, -.08, .08)), p + Vector((-.4, .1, .16)), p + Vector((-.3, .26, .1))], .012, 'steel', sides=8)
    # A white air cylinder and bags beyond it
    canister((3.45, -.62, -.62), (4.1, -.62, -.62), .11, 'white')
    m = lean(on('deck', 3.0, .1, .2 + W - LOW, W), 4, 'Z')
    cargo(lean(frame((3.35, .12, -LOW + .19), (0, 0, 1), (1, 0, 0)), 5, 'Z'), (.62, .8, .36), 'white', across=(-.4, .4), along=(0,))
    box((.62, .5, .3), frame((2.42, -.3, -LOW + .16), (0, 0, 1), (0, -1, 0)), (.42, .44, .47), bevel=.012), card(frame((2.42, -.3, -LOW + .312), (0, 0, 1), (0, -1, 0)), .46, .115, 'БЛОК')
    # A bundle in cream cloth, all webbing
    p = Vector((4.05, -.1, -.4))
    ball(p, .25, (.6, .5, .3), squash=(1.1, 1, .85))
    for q in ((1, 0, 0), (0, 1, 0), (.7, .7, 0), (.7, -.7, 0)):
        tube(Matrix.Translation(p) @ Matrix.Diagonal((1.1, 1, .85, 1)) @ frame((0, 0, 0), q), [(.252, -.014), (.257, -.012), (.257, .012), (.252, .014)], WEB, sides=36)
    # Dark rucksack, towels, papers, a cloth pouch or two
    bag((.32, .46, .2), wall('right', 1.35, .1, .12), 'dark'), bag((.36, .3, .16), wall('left', 2.6, .22, .09), (.32, .32, .3), straps=False)
    bag((.3, .34, .16), lean(wall('left', 3.2, -.2, .09), 6, 'Z'), 'cloth', straps=False), bag((.26, .44, .13), wall('right', 3.65, .1, .08), (.12, .05, .3), straps=False)
    for side, x, z, name in (('right', 1.8, .3, 'list0'), ('left', 2.15, .1, 'list2'), ('right', 3.3, -.05, 'list1'), ('left', 3.0, .32, 'frame0'), ('right', 1.75, -.25, 'badge2')):
        card(lean(wall(side, x, z, .012), rnd.uniform(-6, 6), 'Z'), .18, .24 if name[:2] != 'ba' else .18, name)
    card(wall('left', .95, .3, .01), .4, .1, 'РАССВЕТ')
    # Rails: tall ones by the way in, low ones to hook one's feet under
    for side in ('left', 'right'):
        n = -Vector(SIDES[side][0])
        rung(wall(side, .9, -.6).translation, wall(side, .9, .2).translation, n, out=.08), rung(wall(side, 2.02, -.62).translation, wall(side, 2.02, .1).translation, n, out=.08)
        rung((2.2, n.y * -.5, -LOW), (3.0, n.y * -.5, -LOW), (0, 0, 1), 'grey', .09)
    m = lean(wall('right', 3.1, .28, .3), 14, 'Y')
    laptop(lean(m, -72), 'track'), arm([m @ Vector((0, -.01, -.02)), m @ Vector((-.04, -.09, -.12)), m @ Vector((-.02, -.12, -.29))])
    duct([(-.1, .2, .1), (.4, .3, .2), (.8, .42, .5), (1.4, .46, .62), (2.4, .47, .6), (3.4, .46, .62), (4.1, .4, .56)], .055, (.62, .62, .6), 24, clips=(2, 4), mouth=True)
    for k in range(6):
        y0 = rnd.uniform(-.35, .35)
        hose([(X0 + .2 + j * .7, y0 + rnd.uniform(-.1, .1), HIGH - rnd.uniform(.02, .07)) for j in range(6)], rnd.choice([.006, .009]), rnd.choice(['white', 'dark', (.6, .24, .05)]), sides=6, steps=6)


def build():
    shell(), ends(), stores()


LOOKS = {'a': ((.75, 0, .1), (5, 0, -.1)), 'b': ((4.0, .05, .2), (0, 0, -.1)), 'c': ((2.0, .1, .2), (3.6, -.9, -.2))}
OPTIONS = {}
