"""Harmony (Node 2): four bedrooms round the corridor, and the ways to the European and Japanese laboratories.

From photographs: all four cabins sit in one ring, a cabin on each of the four sides, next to the hatch to Destiny.
"""
from kit import *  # noqa: F401,F403
from kit import W, RACK, rnd

PLACE = place((0, 1.86, 6.6), (0, 0, 1))
CABINS, SECOND = 1.42, 2.48
PORTS = 4.35        # Kibo to port, Columbus to starboard
BUMP = .15          # how far a cabin sticks out into the corridor


def shell():
    face('left', SECOND, 'avionics'), face('right', SECOND, 'lockers'), face('over', SECOND, 'avionics'), face('deck', SECOND, 'panel', (0, 0, 1, .34))
    for side in SIDES:
        tracks(side, SECOND)
        backing(1.95, 3.05, [side])
    standoffs(.8, 5.6, (2.48, 3.6, 5.2), [(2.05, 2.95), (3.1, 5.5)])
    plates = (3.03, 5.6)
    for side, word in (('left', 'To JEM'), ('right', 'To COL')):
        neighbour(at(doorway(side, PORTS, .66, 1.08, plates, word), 0, 0, -1.07), .5)
    for side, word in (('deck', 'DECK'), ('over', 'OVHD')):
        doorway(side, PORTS, .66, .5, plates, word, shut=True, lining='grey')
    m = bulkhead(.86, 1, slope=.36, depth=.5, word='To LAB')
    neighbour(at(m, 0, 0, -.49), .5)
    m = bulkhead(5.6, -1, slope=.42, depth=.5, word='To PMA 2', shut=True, lining='grey')
    sign(at(m, .5, .84, .14), 'EXIT', .22)


def leaf(m, w, h):
    """One half of a cabin's door, padded, with its strip of vents. `m` faces out"""
    box((w, h, .02), at(m, 0, 0, -.01), 'cloth', bevel=.008)
    quilt(at(m, 0, 0, .001), w - .02, h - .02, 'cloth', .13, .012)
    for y in (-h / 2 + .1, h / 2 - .1):
        card(at(m, 0, y, .016), w * .7, .09, 'deck', (.12, .065, .88, .135))


def cabin(m, word, inside=None, between=False):
    """A bedroom the size of a telephone box. `m` is on the wall, its y the way a sleeper lies"""
    w, h = RACK, 2 * W - .06
    door, tall = .66, 1.62
    side = (w - door) / 2
    # The cabins overhead and underfoot end at the faces of the two at the sides
    long = 2 * (W - BUMP) + .01 if between else h
    for s in (-1, 1):
        box((side, long, BUMP), at(m, s * (door / 2 + side / 2), 0, BUMP / 2), 'cloth', bevel=.03, segments=3)
        quilt(at(m, s * (door / 2 + side / 2), 0, BUMP + .001), side - .05, long - .08, 'cloth', .14, .008)
        box((door, (long - tall) / 2, BUMP), at(m, 0, s * (tall / 2 + (long - tall) / 4), BUMP / 2), 'cloth', bevel=.03, segments=3)
        handrail(m @ Vector((s * (door / 2 + side * .5), -.45, BUMP)), m @ Vector((s * (door / 2 + side * .5), .45, BUMP)), m.to_3x3() @ Vector((0, 0, 1)))
    sign(at(m, 0, tall / 2 + .11, BUMP + .004), word, .3)
    if not inside:
        for s in (-1, 1):
            leaf(at(m, s * door / 4, 0, BUMP - .03), door / 2 - .006, tall - .01)
        box((w + .1, h + .2, .04), at(m, 0, 0, -.06), 'dark', bevel=0)
        rod(m @ Vector((.03, -.05, BUMP)), m @ Vector((.03, .05, BUMP)), .008, 'rail')
        return
    for s in (-1, 1):
        # The two halves folded back into the corridor
        hinge = at(m, s * door / 2, 0, BUMP) @ Matrix.Rotation(-s * math.radians(100), 4, 'Y')
        leaf(at(hinge, -s * door / 4, 0, 0), door / 2 - .006, tall - .01)
    inside(m, w, h)


def bedroom(m, w, h):
    deep = .88
    # Padded all round, against the noise of the fans
    back = at(m, 0, 0, -deep)
    quilt(back, w, h, (.72, .69, .6), .17, .02)
    walls = []
    for s in (-1, 1):
        wall = at(m, s * w / 2, 0, -deep / 2) @ Matrix.Rotation(-s * math.pi / 2, 4, 'Y')
        quilt(wall, deep, h, (.72, .69, .6), .17, .016)
        walls.append(wall)
        end = at(m, 0, s * h / 2, -deep / 2) @ Matrix.Rotation(s * math.pi / 2, 4, 'X')
        quilt(end, w, deep, (.6, .58, .5), .17, .016)
    lamp(at(m, .1, h / 2 - .06, -deep * .45) @ Matrix.Rotation(math.pi / 2, 4, 'X'), .34, .07, 5, (1, .86, .68))
    # The sleeping bag, tied to the wall so that the sleeper doesn't drift
    b = at(m, -.2, -.12, -deep + .17)
    p = lambda x, y, z=0.: b @ Vector((x, y, z))  # noqa: E731
    soft([(p(0, -.72), p(0, -.2), .12, .19), (p(0, -.2), p(0, .42), .19, .21), (p(0, .42), p(0, .66), .2, .14), (p(-.1, .3, .03), p(-.1, -.3, .04), .12, .1), (p(.1, .3, .03), p(.1, -.3, .04), .12, .1)], (.06, .16, .1), .016, .02, seed=5, faces=9000)
    ball(b @ Matrix.Translation((0, .69, .1)), .13, 'cloth', squash=(1.1, .8, .45))
    for y in (-.45, .02, .4):
        box((.42, .035, .012), at(b, 0, y, .2 if y > -.3 else .155), 'dark', bevel=.004)
    rod(p(0, -.5, .16), p(0, .5, .215), .004, 'steel', 'metal', 6)
    # Two laptops, pictures from home, a book, headphones, a torch
    right = walls[1]
    for y, z, picture in ((.28, .16, 'page1'), (-.12, .16, 'map')):
        q = at(right, -.05, y, z)
        laptop(lean(q, -80), picture)
        arm([q @ Vector((0, 0, -.02)), q @ Vector((.03, .03, -.1)), q @ Vector((.02, .02, -.15))])
    for x, y, name, size in ((-.16, .62, 'drawing', (.22, .16)), (.1, .66, 'badge1', (.13, .13)), (.14, .5, 'patch', (.16, .12)), (-.2, -.5, 'notes', (.17, .23))):
        card(at(right, x, y, .024), *size, name)
    card(at(back, .3, .5, .026), .2, .15, 'cam2'), card(at(back, .31, .28, .026), .15, .15, 'badge2')
    k = at(back, .28, .02, .08)
    ring(k @ Matrix.Rotation(.3, 4, 'Y'), .07, .008, 'black', 'paint', 24)
    for s in (-1, 1):
        rod(k @ Vector((s * .072, -.02, -.015)), k @ Vector((s * .058, -.02, .015)), .035, 'black', sides=18)
    box((.13, .19, .03), at(back, .3, -.3, .05) @ Matrix.Rotation(.2, 4, 'Z'), 'red', bevel=.004), box((.122, .182, .024), at(back, .304, -.3, .052) @ Matrix.Rotation(.2, 4, 'Z'), 'white', bevel=.002)
    bag((.34, .26, .16), at(back, .27, -.66, .1), 'blue'), bag((.24, .2, .12), at(walls[1], .1, -.72, .08), (.4, .1, .1), straps=False)
    hose([right @ Vector((.1, .3, .12)), right @ Vector((.2, .1, .06)), right @ Vector((.14, -.3, .05)), right @ Vector((.05, -.6, .04)), right @ Vector((.1, -.95, .04))], .006, 'cloth', sides=6)
    # The vent at the head: without it a sleeper would breathe the same air again
    card(at(m, -.2, h / 2 - .02, -deep * .5) @ Matrix.Rotation(math.pi / 2, 4, 'X'), .3, .2, 'deck', (.35, .17, .65, .29))


def kit_():
    for side, n in (('left', 7), ('right', 5), ('over', 3)):
        gear(side, SECOND, n)
    pockets(upright('right', 3.2, .3, 0), .3, .62, nx=2, ny=4)
    pockets(upright('left', SECOND, .72, .02), .8, .4)
    for side, x, z, picture, turn in (('left', SECOND - .1, .15, 'page2', 12), ('right', SECOND + .1, .2, 'map', -12), ('right', 5.35, .1, 'page1', 16)):
        m = lean(upright(side, x, z, .3), turn, 'Y')
        laptop(lean(m, -72), picture)
        arm([m @ Vector((0, -.01, -.02)), m @ Vector((.05, -.09, -.13)), m @ Vector((.02, -.14, -.29))])
    bags([(3.25, 'over', .3, (.44, .38, .2), 'cloth'), (3.25, 'over', -.35, (.44, .38, .22), 'cloth'), (5.35, 'over', .3, (.42, .4, .2), 'blue'), (5.35, 'left', -.62, (.4, .36, .22), 'cloth'), (5.38, 'left', .62, (.36, .3, .2), 'cloth'),
          (3.22, 'left', -.72, (.36, .34, .2), 'cloth'), (3.22, 'right', -.66, (.36, .4, .22), 'cloth'), (5.35, 'deck', .4, (.42, .36, .2), 'cloth')])
    extinguisher(upright('left', 3.24, .28, .02))
    for x in (2.98,):
        handrail(upright('left', x, -.5, .02).translation, upright('left', x, .5, .02).translation, (0, -1, 0)), handrail(upright('right', x, -.5, .02).translation, upright('right', x, .1, .02).translation, (0, 1, 0))
    handrail((3.05, -.55, W - .02), (3.05, .55, W - .02), (0, 0, -1)), handrail((2.0, -.55, -W + .02), (2.0, .55, -W + .02), (0, 0, 1))
    for k, (x, z) in enumerate(((5.28, .72), (5.46, .56))):
        card(upright('right', x, z, .012), .16, .16, f'badge{k + 1}')
    card(upright('right', 5.36, -.35, .012), .2, .27, 'notes')
    duct([(0, -.36, .36), (.6, -.36, .4), (1.1, -.5, .58), (2.1, -.62, .74), (3.2, -.6, .82), (4.0, -.35, .85), (4.35, .4, .7), (4.35, 1.2, .36), (4.35, 2.15, .3)], .06, 'cloth', 40, clips=(2, 4))
    tangle(20, 1.98, 3.4, clear=[('left', 1.9, 2.1)]), tangle(7, 5.1, 5.55)
    adrift((3.1, .25, -.25), 'food8', .2)


def build():
    shell(), kit_()
    for side, word in (('left', 'NOD2P5'), ('right', 'NOD2S5')):
        cabin(upright(side, CABINS), word, bedroom if side == 'left' else None)
    turn = Matrix.Rotation(math.pi / 2, 4, 'Z')
    cabin(on('over', CABINS) @ turn, 'NOD2O5', between=True), cabin(on('deck', CABINS) @ turn, 'NOD2D5', between=True)


LOOKS = {
    'e': ((3.2, 0, .1), (1.9, .95, .95)),
    'a': ((4.6, -.2, .1), (0, .1, 0)), 'b': ((1.9, 0, .1), (5.6, 0, 0)), 'c': ((1.45, .45, .15), (1.4, 2.4, 0)), 'd': ((2.9, -.6, .2), (1.2, 1.0, 0)),
}
OPTIONS = {}
