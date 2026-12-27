"""Spacesuits, empty and parked: the American one for Quest, the Russian Orlan for Poisk.

A suit is made round its chest: x to its left, y up, z out of its chest. Its body is NASA's own model of the American
one, cut down by emu.py; the Russian one is ours on the same limbs, as nobody has given a model of it away.
"""
import os

from kit import *  # noqa: F401,F403

BODY = np.load(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'emu.npz'))
LINEN = (.8, .8, .775)


def cuff(a, b, r, colour='steel'):
    """The metal ring at a joint, at `a`, facing towards `b`"""
    m = frame(a, Vector(b) - Vector(a), (.3, .2, 1))
    tube(m, [(r * .86, .0), (r, 0), (r * 1.04, .008), (r * 1.04, .022), (r, .03), (r * .86, .03)], colour, 'metal', 24, False)


def glove(m, palm=LINEN, tips=(.13, .14, .16)):
    """A hand, its fingers along y, half closed"""
    with moved(m):
        hand, ends = [((0, -.06, 0), (0, .03, 0), .042, .047), ((0, .05, 0), (.052, .042, .027)), ((.03, .01, .008), (.066, .05, .032), .019, .017)], []
        fingers = [([(x, .075, .0), (x * 1.32, .118 - abs(x + .008) * .25, .012), (x * 1.46, .143 - abs(x + .008) * .35, .045)], .0145) for x in (-.042, -.014, .014, .041)]
        for (a, b, c), r in [*fingers, ([(.05, .03, .02), (.074, .062, .042), (.077, .092, .062)], .0155)]:
            a, b, c = Vector(a), Vector(b), Vector(c)
            hand += [(a, b, r, r), (b, c, r, r * .92)]
            ends.append((b.lerp(c, .66), c + (c - b) * .04, r * 1.05, r * .97))
        soft(hand, palm, .0016, .0036, 3, faces=2000), soft(ends, tips, .0, .0036, 4, faces=600)


def sewn(name, colour, group='fabric', bands=(), keep=None):
    """A piece of NASA's suit. A band is (middle, way along the limb, half its width, colour), cut into the cloth itself.
    `keep` says by its middle which triangles to take"""
    bm = bmesh.new()
    corners = [bm.verts.new(v) for v in BODY[name + ':corners'] / 1e4]
    for t in BODY[name + ':triangles']:
        if bm.faces.get([corners[k] for k in t]) is None:
            bm.faces.new([corners[k] for k in t])
    if keep:
        bmesh.ops.delete(bm, geom=[f for f in bm.faces if not keep(f.calc_center_median())], context='FACES')
    mark = bm.faces.layers.int.new('band')
    for k, (p, d, half, _) in enumerate(bands):
        p, d = Vector(p), Vector(d).normalized()
        for s in (-1, 1):
            near = {f for f in bm.faces if (f.calc_center_median() - p).length < .24}
            bmesh.ops.bisect_plane(bm, geom=[*near, *{e for f in near for e in f.edges}, *{v for f in near for v in f.verts}], plane_co=p + d * half * s, plane_no=d)
        for f in bm.faces:
            c = f.calc_center_median() - p
            if abs(c.dot(d)) < half and c.length < .2:
                f[mark] = k + 1
    obj = finish(bm, colour, group, smooth=True)
    marks = np.zeros(len(obj.data.polygons), 'i')
    obj.data.attributes['band'].data.foreach_get('value', marks)
    paint = obj.data.color_attributes['Color'].data
    for face in np.nonzero(marks)[0]:
        for loop in obj.data.polygons[face].loop_indices:
            paint[loop].color = (*bands[marks[face] - 1][3], 1)
    obj.data.attributes.remove(obj.data.attributes['band'])
    return obj


def arms(poses, colour, hands, bands=()):
    """Both arms: `poses` turns the left and the right one at the shoulder, (in towards the body, down), in degrees"""
    for s, (near, down) in zip((1, -1), poses):
        joint = Matrix.Translation((s * .25, .16, -.04))
        side = lambda c: c.x * s > 0  # noqa: E731,B023
        with moved(joint @ Matrix.Rotation(math.radians(down), 4, 'X') @ Matrix.Rotation(math.radians(-s * near), 4, 'Z') @ joint.inverted()):
            sewn('arm.cloth', colour, bands=[b for b in bands if side(Vector(b[0]))], keep=side), sewn('hand.cloth', hands, keep=side)
            cuff((s * .425, -.13, .262), (s * .41, -.135, .4), .074)
        ball((s * .225, .165, -.035), .118, colour, 'fabric', (1, 1.05, 1.05), 32)      # behind the seam at the shoulder


def emu(m, stripe=None, poses=((0, 0), (0, 0))):
    """The white suit NASA walks in space with, 'extravehicular mobility unit'. Red stripes tell two of them apart"""
    with moved(m):
        for name in ('body.cloth', 'leg.cloth', 'head.cloth', 'pack.cloth', 'chest.cloth'):
            sewn(name, LINEN)
        arms(poses, LINEN, (.68, .68, .66))
        sewn('leg.band', stripe or LINEN), sewn('head.band', stripe or 'steel')
        sewn('head.visor', (.5, .32, .06), 'metal'), sewn('chest.panel', (.3, .33, .38))
        for name in ('chest.black', 'head.black'):
            sewn(name, 'black')
        for s in (-1, 1):
            for y in (.54, .584):
                q = Matrix.Translation((s * .191, y, .062))
                ring(q, .017, .004, 'steel', sides=20), disc(at(q, 0, 0, .001), .016, (.8, .8, .75), sides=20)
        card(frame((.11, .245, .14), (.1, .32, 1)), .09, .058, 'flag7'), card(frame((-.11, .245, .14), (-.1, .32, 1)), .07, .07, 'badge2')


def orlan(m, band='red', poses=((0, 0), (0, 0)), hooded=False):
    """The Russian suit, one hard chest with a door in its back that one climbs in by. Red bands or blue tell two of them apart"""
    linen = (.74, .69, .58)
    c = {'red': (.62, .05, .03), 'blue': (.03, .14, .52)}[band]
    with moved(m):
        both = lambda *bands: [((s * x, y, z), (s * a, b, d), half, c) for s in (-1, 1) for x, y, z, a, b, d, half in bands]  # noqa: E731
        sewn('body.cloth', linen, bands=both((.14, -.62, .07, 0, 1, -.35, .016), (.12, -.3, -.03, 0, 1, 0, .02)))
        sewn('leg.cloth', linen, bands=both((.147, -.94, .16, 0, 1, .1, .016), (.145, -1.1, .13, 0, 1, .1, .016))), sewn('leg.band', linen)
        arms(poses, linen, (.34, .33, .31), both((.36, .08, -.03, .75, -.65, .1, .016), (.452, -.11, .16, -.25, -.1, 1, .016)))
        # The door on its back is the life support
        box((.5, .82, .2), Matrix.Translation((0, .12, -.27)), linen, bevel=.07, segments=5)
        for s in (-1, 1):
            hose([(s * .24, .46, -.18), (s * .262, .1, -.18), (s * .24, -.26, -.18)], .012, 'steel', sides=8)
        # The chest: a small panel, valves, hoses in red and blue
        chest = Matrix.Translation((.04, .06, .19)) @ Matrix.Rotation(-.1, 4, 'X')
        box((.24, .16, .08), chest, (.55, .56, .55), bevel=.014, segments=3)
        for k in range(4):
            q = at(chest, -.08 + k * .053, .04, .04)
            tube(q, [(.019, 0), (.019, .006), (.013, .01), (.012, .026), (.0, .026)], 'black' if k % 2 else 'steel', 'paint' if k % 2 else 'metal', 18)
        box((.14, .035, .008), at(chest, .02, -.035, .041), 'black', bevel=.003)
        ring(at(chest, -.085, -.035, .042), .018, .005, c, sides=20)
        box((.15, .12, .07), Matrix.Translation((-.15, -.1, .165)) @ Matrix.Rotation(-.05, 4, 'X'), linen, bevel=.022, segments=4)
        for x, y, z, r, c_ in ((-.15, .16, .13, .028, 'steel'), (.19, .14, .12, .028, 'steel'), (.09, -.11, .15, .024, 'rail')):
            tube(frame((x, y, z), (x, .1, 1)), [(r * 1.3, .0), (r * 1.3, .012), (r, .016), (r, .05), (r * .7, .055), (.0, .055)], c_, 'metal' if c_ == 'steel' else 'paint', 22)
        hose([(-.16, .165, .18), (-.23, .1, .26), (-.27, -.08, .24), (-.2, -.26, .1)], .016, (.62, .05, .03), ribs=60, sides=10)
        hose([(.2, .145, .17), (.27, .06, .25), (.29, -.1, .22), (.2, -.27, .1)], .016, (.03, .14, .52), ribs=60, sides=10)
        card(frame((-.105, .245, .137), (-.1, .32, 1)), .085, .055, 'flag1')
        # A round helmet, fixed to the chest, with a second small window on top
        neck = frame((0, .33, -.01), (0, 1, .12), (0, 0, 1))
        tube(neck, [(.185, -.06), (.192, -.03), (.186, .0), (.172, .02), (.16, .025)], linen, sides=48), ring(neck, .183, .009, 'steel', sides=48)
        if hooded:
            soft([((0, .5, .0), (.185, .175, .19)), ((0, .38, -.01), (.17, .08, .17))], (.11, .12, .13), .012, .018, 32, faces=4000, tight=5)
        else:
            head = Matrix.Translation((0, .49, .0))
            # The hard shell, open at the front, round a gold visor
            tube(head @ Matrix.Rotation(-.1, 4, 'X'), [(.176 * math.sin(t), .182 * math.cos(t)) for t in np.linspace(math.radians(52), math.pi, 18)], linen, sides=48)
            ball((0, .49, .012), .168, (.42, .27, .06), 'metal', (1, 1.03, 1.03), 40)
            ring(head @ Matrix.Rotation(-.1, 4, 'X') @ Matrix.Translation((0, 0, .112)), .141, .011, 'steel', sides=48)
            m_ = frame((0, .635, .09), (0, .85, .5), (1, 0, 0))
            box((.075, .1, .03), m_, 'steel', 'metal', bevel=.012), box((.05, .075, .012), at(m_, 0, 0, .014), 'black', bevel=.005)
            for s in (-1, 1):
                q = Matrix.Translation((s * .187, .54, .02))
                box((.04, .06, .1), q, linen, bevel=.014, segments=3), ring(at(q, 0, 0, .05), .018, .004, 'steel', sides=18), disc(at(q, 0, 0, .051), .017, (.8, .8, .75), sides=18)
