"""Unity (Node 1): the crossroads, and the table everyone eats at. With it, the crooked passage to Zarya (PMA-1).

From photographs: salmon bulkheads fore and aft, the galley on the port wall (NOD1P4), the speed limit over the
hatch to Zarya, food boxes stacked to starboard, guitars.
"""
from kit import *  # noqa: F401,F403
from kit import W, RACK, rnd

PLACE = place((0, 1.86, -8), (0, 0, 1))
RACKS = 1.4         # the one row of racks
PORTS = 3.55        # Tranquility to port, Quest to starboard


def shell():
    face('left', RACKS, 'galley'), face('right', RACKS, 'lockers'), face('over', RACKS, 'lockers'), face('deck', RACKS, 'deck', (0, 0, 1, .333))
    for side in SIDES:
        tracks(side, RACKS)
    backing(.7, 1.98)
    standoffs(.75, 4.75, (1.4, 2.45, 4.35), [(.9, 1.9)])
    plates = (1.96, 4.75)
    for side, hole, word in (('left', .66, 'To NOD 3'), ('right', .66, 'To A/L')):
        m = doorway(side, PORTS, hole, 1.03, plates, word)
        neighbour(at(m, 0, 0, -1.02), .5)
    doorway('deck', PORTS, .66, .5, plates, 'DECK', shut=True, lining='grey')
    doorway('over', PORTS, .66, .5, plates, 'OVHD', shut=True, lining='grey')
    m = bulkhead(.78, 1, 'salmon', .3, depth=.5, word='To FGB')
    # Someone's joke, over the hatch
    card(at(m, .47, .82, .1), .2, .25, 'speed')
    m = bulkhead(4.75, -1, 'salmon', .3, depth=.5, word='To LAB')
    neighbour(at(m, 0, 0, -.49), .5)


def passage():
    """PMA-1: Unity's square hatch to Zarya's round one, 70 cm further up"""
    middle = lambda t: Vector((-.05 - 2.1 * t, 0, .69 * t))  # noqa: E731
    round_ = lambda t, r: [middle(t) + Vector((0, r * math.cos(a), r * math.sin(a))) for a in (2 * math.pi * k / 28 for k in range(28))]  # noqa: E731
    skin([round_(0, .56), round_(.02, .98), round_(.3, .96), round_(.7, .8), round_(.94, .66), round_(.95, .42), round_(1., .42)], 'cloth', flip=True, smooth=False)
    for t, r in ((.3, .955), (.5, .885), (.7, .795)):
        skin([round_(t - .012, r + .01), round_(t - .012, r - .03), round_(t + .012, r - .03), round_(t + .012, r + .01)], 'grey', flip=True)
    m = frame(middle(.95), (1, 0, 0))
    ring(m, .43, .03, 'steel')
    for k in range(9):
        a = math.radians(205 + 130 * (k % 5) / 4) if k < 5 else math.radians(30 + 120 * (k - 5) / 3)
        t = .2 + .13 * (k % 4)
        r = .78 - .25 * max(0, t - .35)
        d = Vector((0, math.cos(a), math.sin(a)))
        bag((.42, .34, .2), frame(middle(t) + d * (r - .06), -d, (1, 0, 0)), rnd.choice(['cloth', 'cloth', 'grey', 'blue']))
    lamp(frame(middle(.5) + Vector((0, .5, .62)), (0, -.6, -.7), (0, .7, -.6)), .4, .08, 6)
    neighbour(at(m, 0, 0, -.08), .34, .25)


def guitar(m, colour=(.55, .32, .12)):
    """Flat on a wall, its neck along y"""
    n = 40
    line = []
    for k in range(n):
        a = 2 * math.pi * k / n
        y = -.24 * math.cos(a)
        wide = (.19 if y < .02 else .145) * (1 - .22 * math.exp(-((y - .05) / .07) ** 2))
        line.append((wide * math.copysign(abs(math.sin(a)) ** .72, math.sin(a)), y))
    loops = [[m @ Vector((x * s, y * s, z)) for x, y in line] for s, z in ((.98, 0), (1, .004), (1, .096), (.98, .1))]
    skin(loops, tuple(c * .55 for c in colour))
    skin([loops[-1], [m @ Vector((x * .55, y * .55, .1005)) for x, y in line], [m @ Vector((0, y * .02, .1005)) for x, y in line]], colour)
    disc(at(m, 0, .07, .102), .048, 'black')
    box((.052, .5, .022), at(m, 0, .4, .098), (.12, .06, .03), bevel=.004)
    box((.07, .15, .018), at(m, 0, .7, .096), colour, bevel=.006)
    box((.13, .022, .012), at(m, 0, -.11, .106), 'black', bevel=.003)
    for k in range(6):
        rod(m @ Vector(((k - 2.5) * .008, -.11, .114)), m @ Vector(((k - 2.5) * .007, .66, .113)), .0011, 'steel', sides=4)
        rod(m @ Vector((-.05 if k < 3 else .05, .655 + (k % 3) * .045, .098)), m @ Vector((-.034 if k < 3 else .034, .655 + (k % 3) * .045, .098)), .007, 'steel', 'metal', 6)


def table():
    """The table, its top all velcro, laid for whoever comes by"""
    top = Matrix.Translation((1.95, .1, -.5))
    box((1.02, .66, .035), top, 'white', bevel=.012)
    card(at(top, 0, 0, .0185), .98, .62, 'weave')
    for x in (-.45, .45):
        for y in (-.28, .28):
            rod(top @ Vector((x, y, -.02)), top @ Vector((x, y, -.56)), .016, 'steel', 'metal')
        rod(top @ Vector((x, -.28, -.3)), top @ Vector((x, .28, -.3)), .01, 'steel', 'metal')
    for y in (-.36, .36):
        handrail(top @ Vector((-.4, y, -.03)), top @ Vector((.4, y, -.03)), (0, math.copysign(1, y), 0))
    for k, (x, y, turn) in enumerate(((-.38, .18, .2), (-.2, .2, -.1), (-.34, -.16, .5), (.05, -.2, -.3), (.2, .14, .1), (.36, .2, -.2), (.34, -.12, .4), (-.08, .02, .9))):
        spot = at(top, x, y, .03) @ Matrix.Rotation(turn, 4, 'Z')
        pouch(at(spot, 0, 0, .008), f'food{(k * 5) % 12}')
    for x, y, a in ((.12, -.05, .4), (-.22, -.02, 1.2)):
        s = at(top, x, y, .024) @ Matrix.Rotation(a, 4, 'Z')
        rod(s @ Vector((-.08, 0, 0)), s @ Vector((.05, 0, 0)), .004, 'steel', 'metal', 6)
        ball(s @ Matrix.Translation((.07, 0, 0)), .02, 'steel', 'metal', (1.3, .8, .3), 12)
    # One pouch and a biscuit have got away
    adrift((1.72, -.2, -.12), 'food4', .3), adrift((2.3, .36, .02), 'food0', -.9)
    ball((1.9, .3, .05), .03, (.5, .3, .12), squash=(1, 1, .4), sides=12)


def stores():
    # Food boxes, two deep and strapped, to starboard
    for i in range(4):
        for j in range(5):
            m = upright('right', 2.02 + .001 * j + i * .235, -.92 + j * .2, .11)
            if i == 3 and j > 1:
                continue
            c = ('silver', 'grey', 'silver', 'red', 'silver')[(i + j * 2) % 5]
            box((.225, .19, .24), m, c, bevel=.012)
            card(at(m, -.03, .03, .1215), .12, .08, f'tag{(i + j) % 3}')
            box((.03, .192, .243), at(m, .075, 0, 0), 'rail', bevel=.003)
    for x in (2.12, 2.36, 2.6):
        rod(upright('right', x, -1.0, .25).translation, upright('right', x, .0, .25).translation, .007, 'dark', sides=6)
    # A suitcase of a food warmer, bags overhead
    m = upright('left', 2.42, -.45, .1)
    box((.5, .34, .18), m, 'grey', bevel=.03)
    box((.16, .03, .03), at(m, 0, .19, .05), 'dark', bevel=.01)
    card(at(m, 0, .02, .0905), .3, .077, 'GALLEY')
    bags([(2.3, 'over', .45, (.5, .42, .24), 'cloth'), (2.35, 'over', -.1, (.5, .4, .22), 'cloth'), (4.45, 'right', -.55, (.42, .4, .22), 'cloth'),
          (4.48, 'left', .5, (.36, .4, .2), 'cloth'), (2.35, 'over', -.62, (.5, .4, .24), 'blue'), (4.45, 'deck', .3, (.4, .5, .2), 'cloth')])
    guitar(upright('right', 2.4, .42, .02) @ Matrix.Rotation(math.radians(-58), 4, 'Z'))
    extinguisher(upright('left', 4.55, -.5, .02))
    # What crews leave on a wall
    for k, (x, z) in enumerate(((2.12, .62), (2.32, .7), (2.5, .58), (2.2, .4))):
        card(upright('left', x, z, .012), .16, .16, f'badge{k}')
    card(upright('left', 2.62, .36, .012), .2, .27, 'notes'), card(upright('right', 2.15, .82, .012), .2, .27, 'notes2')
    for k in range(4):
        card(on('over', 1.98, -.55 + k * .26, .012) @ Matrix.Rotation(math.pi / 2, 4, 'Z'), .2, .13, f'flag{k}')
    laptop(frame((1.0, -.82, .12), (.45, .8, .45), (0, -.45, .9)), 'page1')
    arm([(.98, -.84, .1), (.94, -.95, -.05), (.92, -1.05, -.05)])
    laptop(frame((2.72, .85, .05), (-.4, -.8, .5), (0, .45, .9)), 'map')
    arm([(2.72, .87, .03), (2.78, .98, -.08), (2.78, 1.05, -.08)])
    handrail((1.95, W, -.8), (1.95, W, -.1), (0, -1, 0))
    handrail((1.93, -.6, W), (1.93, .6, W), (0, 0, -1))
    duct([(3.28, 2.1, .38), (3.3, 1.5, .4), (3.15, .85, .62), (2.4, .8, .78), (1.5, .8, .74), (.8, .55, .62), (.2, .3, .34), (-.5, .3, .42), (-1.3, .42, .62), (-2.05, .2, .8)], clips=(1, 3, 5))
    tangle(16, .85, 2.85), tangle(6, 4.25, 4.7)


def build():
    shell(), passage(), table(), stores()


LOOKS = {
    'a': ((3.4, .1, .2), (0, 0, .1)), 'b': ((1.0, -.3, .3), (3.4, .6, -.2)), 'c': ((3.0, -.5, .25), (1.3, 1.0, -.3)), 'd': ((2.6, .6, .2), (2.2, -1.2, -.1)), 'e': ((.3, 0, .1), (-2, 0, .7)),
}
OPTIONS = {}
