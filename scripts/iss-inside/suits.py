"""Spacesuits, empty and parked: the American one for Quest, the Russian Orlan for Poisk.

A suit is made round its chest: x to its left, y up, z out of its chest. Its body is NASA's own model of the American
one, cut down by emu.py; the Russian one is ours on the same limbs, as nobody has given a model of it away. The folds
and seams of the cloth are painted (cloth.py), and its colour goes over them. The legs are drawn straight and bent
afterwards, as legs are when nothing pulls on them.
"""
import contextlib
import os

from kit import *  # noqa: F401,F403
from mathutils.bvhtree import BVHTree

import cloth as weave

BODY = np.load(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'emu.npz'))
CLOTH = 'fabric-suit'
WHITE, BONE = (.97, .97, .95), (.96, .93, .84)
STEEL_BLUE, SOLE = (.3, .39, .5), (.13, .15, .18)
RED, BLUE, YELLOW = (.68, .03, .025), (.02, .13, .58), (.9, .52, .02)


# ---------------------------------------------------------------- how the cloth lies

def turned(a):
    """How far round, 0 to 1, starting on the inside of a limb"""
    return a / 2 / math.pi + .5


def on_leg(p, n):
    s = 1 if p.x > 0 else -1
    z = np.interp(-p.y, (.45, .62, .75, .95, 1.12, 1.34), (.0, .07, .165, .16, .13, .17))
    return 'leg', turned(math.atan2(p.z - z, (p.x - s * .145) * s)), (-.42 - p.y) / .94


ARM = [Vector(p) for p in ((.2, .2, -.04), (.29, .15, -.04), (.37, .08, -.03), (.44, -.02, .03), (.462, -.1, .12), (.43, -.133, .24), (.41, -.14, .32))]


def along_arm():
    """The middle of the left arm from shoulder to wrist, with what is `in front` all along it"""
    path = [a.lerp(b, k / 8) for a, b in zip(ARM, ARM[1:]) for k in range(8)]
    path = [sum((path[max(0, min(len(path) - 1, k + q))] for q in range(-4, 5)), Vector()) / 9 for k in range(len(path))]
    out, far, front = [], 0, Vector((0, 0, 1))
    for k, p in enumerate(path):
        d = (path[min(k + 1, len(path) - 1)] - path[max(k - 1, 0)]).normalized()
        front = (front - d * front.dot(d)).normalized()
        out.append((p, d, front, d.cross(front), far))
        far += (path[min(k + 1, len(path) - 1)] - p).length
    return out, far


ARM_LINE, ARM_LONG = along_arm()


def on_arm(p, n):
    q = Vector((abs(p.x), p.y, p.z))
    c, d, front, side, far = min(ARM_LINE, key=lambda a: (a[0] - q).length_squared)
    return 'arm', turned(math.atan2((q - c).dot(side), (q - c).dot(front))), (far + (q - c).dot(d)) / ARM_LONG


def above(p):
    """Whether something of the body is above the seams between trunk and legs"""
    return p.y > .45 * abs(p.x) - .5


HIPS = [((0, -.5, 0), (-.45 * s, 1, 0)) for s in (-1, 1)]


def on_body(p, n):
    return 'body', 1 - abs(math.atan2(p.z, p.x)) / math.pi, (.32 - p.y) / .88


def there_and_back(x):
    return abs((x + 1) % 2 - 1)


def on_any(patch='plain', size=.36, middle=(0, 0, 0)):
    """Laid flat on the side each face looks to, turning back where the patch ends"""
    def how(p, n):
        q = p - Vector(middle)
        k = max(range(3), key=lambda i: abs(n[i]))
        a, b = ((q.z, q.y), (q.x, q.z), (q.x, q.y))[k]
        return patch, there_and_back(a / size + .5), there_and_back(.5 - b / size)
    return how


def on_pack(p, n):
    return 'pack', there_and_back((p.x + .33) / .62 if abs(n.x) < .8 else p.z / .62), (.64 - p.y) / .96


def lay(bm, how):
    """Lay the cloth on a mesh. `how` gives a patch of cloth.py and a place on it"""
    layer = bm.loops.layers.uv.get('UVMap') or bm.loops.layers.uv.new('UVMap')
    bm.normal_update()
    for f in bm.faces:
        patch, u0, _ = how(f.calc_center_median(), f.normal)
        for loop in f.loops:
            _, u, v = how(loop.vert.co, f.normal)
            if patch in ('arm', 'leg'):         # round the back
                u += round(u0 - u)
            loop[layer].uv = weave.where(patch, u, min(1, max(0, v)))


def smooth_step(x, a, b):
    t = min(1, max(0, (x - a) / (b - a)))
    return t * t * (3 - 2 * t)


class Legs:
    """Bends legs drawn straight: (hip, knee, foot) in degrees for the left and the right one"""

    def __init__(self, left, right):
        self.lines = [self.line(*(math.radians(a) for a in side)) for side in (left, right)]

    @staticmethod
    def line(hip, knee, foot):
        out, y, z = [], -.3, .1
        for k in range(125):
            s = k * .01
            a = hip * smooth_step(s, 0, .24) - knee * smooth_step(s, .46, .7) + foot * smooth_step(s, .8, .98)
            out.append((y, z, a))
            y, z = y - .01 * math.cos(a), z + .01 * math.sin(a)
        return out

    def __call__(self, p):
        if p.y > -.3:
            return p
        s = (-.3 - p.y) / .01
        k = min(123, int(s))
        ends = []
        for line in self.lines:
            (y0, z0, a0), (y1, z1, a1) = line[k:k + 2]
            y, z, a = (q + (r - q) * (s - k) for q, r in ((y0, y1), (z0, z1), (a0, a1)))
            ends.append(Vector((p.x, y + (p.z - .1) * math.sin(a), z + (p.z - .1) * math.cos(a))))
        return ends[1].lerp(ends[0], smooth_step(p.x, -.05, .05))


STRAIGHT = Legs((0, 0, 0), (0, 0, 0))


# ---------------------------------------------------------------- sewing

def sewn(name, colour, how=None, bands=(), keep=None, legs=STRAIGHT, dashed=False, group='paint', cuts=(), without=None):
    """A piece of NASA's suit, in the cloth `how` lays on it. A band is (middle, way along the limb, half its width,
    colour, how far it reaches from its middle), cut into the cloth itself. `keep` says by its middle which triangles to
    take, `without` leaves out the part of so many triangles (some of NASA's are there twice), and `cuts` are planes
    along which the cloth changes"""
    bm = bmesh.new()
    corners = [bm.verts.new(v) for v in BODY[name + ':corners'] / 1e4]
    for t in BODY[name + ':triangles']:
        if bm.faces.get([corners[k] for k in t]) is None:
            bm.faces.new([corners[k] for k in t])
    if without:
        parts, left = [], set(bm.faces)
        while left:
            part = edge = {left.pop()}
            while edge:
                edge = {g for f in edge for e in f.edges for g in e.link_faces} & left
                left, part = left - edge, part | edge
            parts.append(part)
        bmesh.ops.delete(bm, geom=[f for part in parts if len(part) == without for f in part], context='FACES')
    if keep:
        bmesh.ops.delete(bm, geom=[f for f in bm.faces if not keep(f.calc_center_median())], context='FACES')
    for p, d in cuts:
        bmesh.ops.bisect_plane(bm, geom=[*bm.verts, *bm.edges, *bm.faces], plane_co=p, plane_no=d)
    mark = bm.faces.layers.int.new('band')
    for k, (p, d, half, _, *reach) in enumerate(bands):
        p, d = Vector(p), Vector(d).normalized()
        far = reach[0] if reach else .24
        for s in (-1, 1):
            near = {f for f in bm.faces if (f.calc_center_median() - p).length < far}
            bmesh.ops.bisect_plane(bm, geom=[*near, *{e for f in near for e in f.edges}, *{v for f in near for v in f.verts}], plane_co=p + d * half * s, plane_no=d)
        for f in bm.faces:
            c = f.calc_center_median() - p
            if abs(c.dot(d)) < half and c.length < far - .02:
                f[mark] = k + 1
    if how:
        group = CLOTH
        for _ in range(3):
            bmesh.ops.subdivide_edges(bm, edges=[e for e in bm.edges if e.calc_length() > .06], cuts=1)
        bmesh.ops.triangulate(bm, faces=bm.faces)
        lay(bm, how)
    if dashed:
        for f in bm.faces:
            c = f.calc_center_median()
            f[mark] = 1 if math.sin(math.atan2(c.z - .165, abs(c.x) - .145) * 9) > 0 else 0
        bands = ((0, 0, 0, dashed),)
    for v in bm.verts:
        v.co = legs(v.co)
    obj = finish(bm, colour, group, smooth=True, uv=how)
    marks = np.zeros(len(obj.data.polygons), 'i')
    obj.data.attributes['band'].data.foreach_get('value', marks)
    paint = obj.data.color_attributes['Color'].data
    for face in np.nonzero(marks)[0]:
        for loop in obj.data.polygons[face].loop_indices:
            paint[loop].color = (*bands[marks[face] - 1][3], 1)
    obj.data.attributes.remove(obj.data.attributes['band'])
    return obj


def padded(size, m, colour, bevel=.03, patch='plain', wide=.36):
    """A box in the cloth of the suit"""
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1)
    bmesh.ops.scale(bm, vec=size, verts=bm.verts)
    bmesh.ops.bevel(bm, geom=[*bm.edges, *bm.verts], offset=min(bevel, min(size) * .48), segments=4, profile=.5, affect='EDGES')
    bmesh.ops.triangulate(bm, faces=[f for f in bm.faces if f.calc_area() > .002])
    bmesh.ops.subdivide_edges(bm, edges=[e for e in bm.edges if e.calc_length() > .1], cuts=3, use_grid_fill=True)
    lay(bm, on_any(patch, wide) if patch != 'pack' else (lambda p, n: ('pack', there_and_back(p.x / size[0] + .5), .5 - p.y / size[1])))
    return finish(bm, colour, CLOTH, m, smooth=True, uv=True)


def patch(on_, m, w, h, name, nx=8, ny=5, lift=.0028):
    """A flag or a badge sewn on: it follows the cloth under it, in the pieces `on_`. `m` stands a little way off and looks away from it"""
    corners, faces = [], []
    for o in on_:
        n = len(corners)
        corners += [v.co.copy() for v in o.data.vertices]
        faces += [[n + i for i in p.vertices] for p in o.data.polygons]
    tree = BVHTree.FromPolygons(corners, faces)
    back = m.to_3x3() @ Vector((0, 0, -1))
    bm = bmesh.new()
    layer = bm.loops.layers.uv.new('UVMap')
    if name == 'front':
        x0, y0, x1, y1 = weave.PATCHES['front']
        u0, v0, u1, v1, group = x0 / weave.SIZE, 1 - y1 / weave.SIZE, x1 / weave.SIZE, 1 - y0 / weave.SIZE, CLOTH
    else:
        (u0, v0, u1, v1), group = atlas.cell(name), f'faces-{atlas.sheet_of(atlas.SCREEN[name][0])}'
    rows, places = [], {}
    for j in range(ny + 1):
        rows.append([])
        for i in range(nx + 1):
            q = m @ Vector(((i / nx - .5) * w, (j / ny - .5) * h, 0))
            hit, *_ = tree.ray_cast(q, back, .3)
            v = bm.verts.new((hit or q) - back * lift)
            places[v] = (u0 + (u1 - u0) * i / nx, v0 + (v1 - v0) * j / ny)
            rows[-1].append(v)
    for a, b in zip(rows, rows[1:]):
        for i in range(nx):
            f = bm.faces.new((a[i], a[i + 1], b[i + 1], b[i]))
            for loop in f.loops:
                loop[layer].uv = places[loop.vert]
    return finish(bm, (1, 1, 1), group, smooth=True, uv=True)


def strap(points, wide, colour, out):
    """A flat band of webbing through the points, its face to `out` (one way, or one for every point)"""
    points = [Vector(p) for p in points]
    outs = [Vector(o) for o in out] if isinstance(out[0], (tuple, Vector)) else [Vector(out)] * len(points)
    edges = [[], []]
    for k, p in enumerate(points):
        d = (points[min(k + 1, len(points) - 1)] - points[max(k - 1, 0)]).normalized()
        side = d.cross(outs[k]).normalized() * wide / 2
        edges[0].append(p - side), edges[1].append(p + side)
    bm = bmesh.new()
    a, b = ([bm.verts.new(p) for p in e] for e in edges)
    for k in range(len(points) - 1):
        bm.faces.new((a[k], a[k + 1], b[k + 1], b[k]))
    return finish(bm, colour, 'paint', smooth=True)


def cuff(a, b, r, colour='steel', trim=None):
    """The metal ring at a joint, at `a`, facing towards `b`"""
    m = frame(a, Vector(b) - Vector(a), (.3, .2, 1))
    tube(m, [(r * .86, .0), (r, 0), (r * 1.04, .008), (r * 1.04, .022), (r, .03), (r * .86, .03)], colour, 'metal', 24, False)
    if trim:
        tube(m, [(r * .9, -.012), (r * 1.06, -.012), (r * 1.06, .001), (r * .9, .001)], trim, 'metal', 24, False)


def glove(m, palm=(.8, .8, .775), tips=(.13, .14, .16)):
    """A hand, its fingers along y, half closed"""
    with moved(m):
        hand, ends = [((0, -.06, 0), (0, .03, 0), .042, .047), ((0, .05, 0), (.052, .042, .027)), ((.03, .01, .008), (.066, .05, .032), .019, .017)], []
        fingers = [([(x, .075, .0), (x * 1.32, .118 - abs(x + .008) * .25, .012), (x * 1.46, .143 - abs(x + .008) * .35, .045)], .0145) for x in (-.042, -.014, .014, .041)]
        for (a, b, c), r in [*fingers, ([(.05, .03, .02), (.074, .062, .042), (.077, .092, .062)], .0155)]:
            a, b, c = Vector(a), Vector(b), Vector(c)
            hand += [(a, b, r, r), (b, c, r, r * .92)]
            ends.append((b.lerp(c, .66), c + (c - b) * .04, r * 1.05, r * .97))
        soft(hand, palm, .0016, .0036, 3, faces=2000), soft(ends, tips, .0, .0036, 4, faces=600)


def shoulder(s, colour):
    """The top of a sleeve in one clean piece: NASA's is in many layers with torn edges, and this lies just over them all"""
    v = BODY['arm.cloth:corners'] / 1e4
    tree = BVHTree.FromPolygons([Vector(p) for p in v], [[int(k) for k in t] for t in BODY['arm.cloth:triangles']])
    mirrored = Matrix.Diagonal((s, 1, 1))
    line = [a for a in ARM_LINE if a[4] < ARM_LONG * .5]
    around = [2 * math.pi * k / 36 for k in range(36)]
    out = lambda a, t: a[2] * math.cos(t) + a[3] * math.sin(t)  # noqa: E731
    far = np.array([[(.19 - (tree.ray_cast(mirrored @ (a[0] + out(a, t) * .19), mirrored @ -out(a, t), .13)[3] or .075)) for t in around] for a in line])
    for _ in range(5):
        wide = np.concatenate([far[:1], far, far[-1:]])
        far = far * .4 + (wide[:-2] + wide[2:] + np.roll(far, 1, 1) + np.roll(far, -1, 1)) * .15
    bm = bmesh.new()
    rings = [[bm.verts.new(mirrored @ (a[0] + out(a, t) * (q + .007))) for t, q in zip(around, row)] for a, row in zip(line, far)]
    rings.append([bm.verts.new(mirrored @ (line[-1][0] + out(line[-1], t) * (q - .014))) for t, q in zip(around, far[-1])])      # the hem
    for one, two in zip(rings, rings[1:]):
        for k in range(36):
            bm.faces.new((one[k], one[(k + 1) % 36], two[(k + 1) % 36], two[k])[::s])
    lay(bm, on_arm)
    return finish(bm, colour, CLOTH, smooth=True, uv=True)


@contextlib.contextmanager
def posed(s, near, down):
    """Whatever is sewn in here on the left (s = 1) or the right arm turns with it at the shoulder, where the cloth gives"""
    joint = Vector((s * .22, .17, -.04))
    since = len(made)
    yield
    for obj in made[since:]:
        for v in obj.data.vertices:
            _, _, far = on_arm(v.co, None)
            w = smooth_step(far, -.05, .42)
            turn = Matrix.Rotation(math.radians(down * w), 3, 'X') @ Matrix.Rotation(math.radians(-s * near * w), 3, 'Z')
            v.co = joint + turn @ (v.co - joint)


def arms(poses, colour, hands, tips, bands=(), left=None, right=None, trims=(None, None)):
    """Both arms: `poses` turns the left and the right one at the shoulder, (in towards the body, down), in degrees.
    `left` and `right` sew things on them"""
    for s, pose, more, trim in zip((1, -1), poses, (left, right), trims):
        side = lambda c: c.x * s > 0  # noqa: E731,B023
        with posed(s, *pose):
            cap = shoulder(s, colour)
            sleeve = sewn('arm.cloth', colour, on_arm, [b for b in bands if side(Vector(b[0]))], lambda c: side(c) and on_arm(c, None)[2] > .4)  # noqa: B023
            # A glove is darker where it grips
            sewn('hand.cloth', hands, on_any('glove', .16), [((s * .41, -.15, .4), (0, -.35, 1), .055, tips)], side)
            cuff((s * .425, -.13, .262), (s * .41, -.135, .4), .074, trim=trim)
            if more:
                more(cap, sleeve)
        joint = Matrix.Translation((s * .25, .16, -.04)) @ Matrix.Diagonal((.95, 1, 1.03, 1))      # behind the seam at the shoulder
        bm = bmesh.new()
        bmesh.ops.create_uvsphere(bm, u_segments=32, v_segments=20, radius=.12, matrix=joint)
        bmesh.ops.triangulate(bm, faces=bm.faces)
        lay(bm, on_any(size=.4))
        finish(bm, colour, CLOTH, smooth=True, uv=True)


def resting(on_, p, away, up, lift=0.):
    """A frame on the cloth of `on_`, where one coming from `p` against `away` meets it"""
    v = [q.co for q in on_.data.vertices]
    tree = BVHTree.FromPolygons(v, [list(f.vertices) for f in on_.data.polygons])
    p, away = Vector(p), Vector(away).normalized()
    hit = tree.ray_cast(p, -away, .4)[0] or p
    return frame(hit + away * lift, away, up)


def round_arm(on_, p, d, wide, colour):
    """A strap round a limb at p, whose way is d"""
    v = [q.co for q in on_.data.vertices]
    tree = BVHTree.FromPolygons(v, [list(f.vertices) for f in on_.data.polygons])
    m = frame(p, d)
    points, outs = [], []
    for t in np.linspace(0, 2 * math.pi, 29):
        out = m.to_3x3() @ Vector((math.cos(t), math.sin(t), 0))
        hit = tree.ray_cast(Vector(p) + out * .16, -out, .16)[0]
        points.append((hit or Vector(p) + out * .06) + out * .003), outs.append(out)
    strap(points, wide, colour, outs)


def booklet(sleeve):
    """What to do next, worn on the arm as a flip book, page by page in colour"""
    m = resting(sleeve, (.62, -.03, .2), (1, .45, -.1), (-.1, .5, .8), .006)
    for k, c in enumerate((BLUE, YELLOW, RED, (.9, .9, .88))):
        box((.086, .112, .0035), at(m, .004 * (1.5 - k), .003 * k, k * .0042), c, bevel=.001)
    card(at(m, -.006, .009, .0152), .08, .104, 'notes')
    for z in (.13, .2):
        round_arm(sleeve, (.452, -.115, z), (-.2, -.15, 1), .016, STEEL_BLUE)


def mirror(sleeve):
    """To read the box on the chest by"""
    m = resting(sleeve, (-.6, -.05, .2), (-1, .3, .2), (0, .5, .8), .006)
    box((.056, .07, .009), m, 'steel', 'metal', bevel=.003), box((.046, .06, .002), at(m, 0, 0, .0055), (.86, .9, .95), 'metal', bevel=.0008)
    round_arm(sleeve, (-.446, -.12, .19), (.2, -.15, 1), .02, STEEL_BLUE)


# ---------------------------------------------------------------- the two suits

def emu(m, stripe=None, poses=((0, 0), (0, 0)), legs=((36, 80, 24), (26, 90, 30))):
    """The white suit NASA walks in space with, 'extravehicular mobility unit'. Red stripes tell them apart: whole on
    one, dashed on another, none on the third"""
    bend = Legs(*legs)
    c = RED if stripe else WHITE
    with moved(m):
        sewn('body.cloth', WHITE, lambda p, n: on_body(p, n) if above(p) else on_leg(p, n), legs=bend, cuts=HIPS, without=1000)
        # Boots with their soles, and the red ring above the knee
        soles = [((s * .145, -1.345, .2), (0, 1, .04), .034, SOLE) for s in (-1, 1)]
        sewn('leg.cloth', WHITE, on_leg, [*soles, *(((s * .145, -1.2, .12), (0, 1, .0), .006, STEEL_BLUE) for s in (-1, 1))], legs=bend)
        sewn('leg.band', WHITE if stripe != 'whole' else c, on_leg, legs=bend, dashed=c if stripe == 'dashed' else False)
        sewn('head.cloth', WHITE, on_any('plain', .42, (0, .5, 0))), sewn('pack.cloth', WHITE, on_pack), sewn('chest.cloth', WHITE, on_any('plain', .3), without=12)
        sewn('head.band', c if stripe else STEEL_BLUE), sewn('head.visor', (1, .62, .13), group='metal')
        sewn('chest.panel', (1, 1, 1), lambda p, n: ('front', min(1, max(0, (p.x - .006) / .151)), min(1, max(0, (.09 - p.y) / .108))))
        for name in ('chest.black', 'head.black'):
            sewn(name, 'black')

        def flag(cap, sleeve):
            patch([cap], frame((.48, .15, .13), (1, .42, .85), (0, 1, 0)), .1, .064, 'flag7'), booklet(sleeve)

        def badge(cap, sleeve):
            patch([cap], frame((-.5, .15, .09), (-1, .42, .6), (0, 1, 0)), .078, .078, 'badge2'), mirror(sleeve)
        arms(poses, WHITE, (.86, .87, .87), STEEL_BLUE, left=flag, right=badge, trims=(BLUE, RED))
        # Power, water and air come from the wall by a thick hose
        hose([(.1, -.09, .215), (.13, -.2, .29), (.27, -.3, .24), (.34, -.31, .02), (.3, -.27, -.4)], .017, (.02, .1, .34), ribs=70, sides=16)
        # Two lamps on either side of the head
        for s in (-1, 1):
            for y in (.54, .584):
                q = Matrix.Translation((s * .191, y, .062))
                ring(q, .017, .004, 'steel', sides=20), disc(at(q, 0, 0, .001), .016, (1, .93, .7), sides=20)


def orlan(m, band='red', poses=((0, 0), (0, 0)), legs=((58, 100, 20), (46, 104, 26))):
    """The Russian suit, one hard chest with a door in its back that one climbs in by. Red bands or blue tell two of them apart"""
    c = {'red': RED, 'blue': BLUE}[band]
    bend = Legs(*legs)
    both = lambda *bands: [((s * x, y, z), (s * a, b, d), half, c) for s in (-1, 1) for x, y, z, a, b, d, half in bands]  # noqa: E731
    thigh = [(*b, .34) for b in both((.14, -.63, .07, 0, 1, -.35, .02))]
    with moved(m):
        sewn('body.cloth', BONE, lambda p, n: on_body(p, n) if above(p) else on_leg(p, n), [*thigh, ((0, -.2, 0), (0, 1, 0), .018, c, .4)], legs=bend, cuts=HIPS, without=1000)
        soles = [((s * .145, -1.345, .2), (0, 1, .04), .034, SOLE) for s in (-1, 1)]
        sewn('leg.cloth', BONE, on_leg, [*thigh, *both((.147, -.97, .16, 0, 1, .1, .02), (.145, -1.12, .13, 0, 1, .1, .012)), *soles], legs=bend), sewn('leg.band', BONE, on_leg, legs=bend)

        def flag(cap, sleeve):
            patch([cap], frame((.48, .15, .13), (1, .42, .85), (0, 1, 0)), .095, .063, 'flag1')

        def badge(cap, sleeve):
            patch([cap], frame((-.5, .15, .09), (-1, .42, .6), (0, 1, 0)), .078, .078, 'badge0'), mirror(sleeve)
        arms(poses, BONE, (.62, .64, .64), STEEL_BLUE, both((.452, -.045, .055, .3, -.65, .68, .016), (.457, -.115, .15, -.25, -.1, 1, .012)), flag, badge, (c, c))
        # The door on its back is the life support
        padded((.5, .82, .2), Matrix.Translation((0, .12, -.27)), BONE, .07, 'pack')
        for s in (-1, 1):
            hose([(s * .24, .46, -.18), (s * .262, .1, -.18), (s * .24, -.26, -.18)], .012, 'steel', sides=8)
        # The chest: a small panel, valves, hoses in red and blue
        chest = Matrix.Translation((.04, .06, .19)) @ Matrix.Rotation(-.1, 4, 'X')
        box((.24, .16, .08), chest, (.55, .56, .55), bevel=.014, segments=3)
        for k in range(4):
            q = at(chest, -.08 + k * .053, .04, .04)
            tube(q, [(.019, 0), (.019, .006), (.013, .01), (.012, .026), (.0, .026)], (RED, 'steel', YELLOW, 'steel')[k], 'metal' if k % 2 else 'paint', 18)
        box((.14, .035, .008), at(chest, .02, -.035, .041), 'black', bevel=.003)
        ring(at(chest, -.085, -.035, .042), .018, .005, c, sides=20)
        padded((.15, .12, .07), Matrix.Translation((-.15, -.1, .165)) @ Matrix.Rotation(-.05, 4, 'X'), BONE, .022)
        for x, y, z, r, c_ in ((-.15, .16, .13, .028, 'steel'), (.19, .14, .12, .028, 'steel'), (.09, -.11, .15, .024, 'rail')):
            tube(frame((x, y, z), (x, .1, 1)), [(r * 1.3, .0), (r * 1.3, .012), (r, .016), (r, .05), (r * .7, .055), (.0, .055)], c_, 'metal' if c_ == 'steel' else 'paint', 22)
        hose([(-.16, .165, .18), (-.23, .1, .26), (-.27, -.08, .24), (-.2, -.26, .1)], .016, RED, ribs=60, sides=10)
        hose([(.2, .145, .17), (.27, .06, .25), (.29, -.1, .22), (.2, -.27, .1)], .016, BLUE, ribs=60, sides=10)
        for s in (-1, 1):       # where the two go in at the waist
            rod((s * .203, -.225, .13), (s * .197, -.285, .06), .026, 'steel', 'metal', 20)
        # A round helmet, fixed to the chest, with a second small window on top
        neck = frame((0, .33, -.01), (0, 1, .12), (0, 0, 1))
        tube(neck, [(.185, -.06), (.192, -.03), (.186, .0), (.172, .02), (.16, .025)], (.82, .8, .74), sides=48), ring(neck, .188, .008, c, 'paint', 48)
        head = Matrix.Translation((0, .49, .0))
        # The hard shell, open at the front, round a gold visor
        tube(head @ Matrix.Rotation(-.1, 4, 'X'), [(.176 * math.sin(t), .182 * math.cos(t)) for t in np.linspace(math.radians(52), math.pi, 18)], (.82, .8, .74), sides=48)
        ball((0, .49, .014), .163, (1, .62, .13), 'metal', (1, 1.02, 1.02), 48)
        ring(head @ Matrix.Rotation(-.1, 4, 'X') @ Matrix.Translation((0, 0, .112)), .141, .011, 'steel', sides=48)
        m_ = frame((0, .635, .09), (0, .85, .5), (1, 0, 0))
        box((.075, .1, .03), m_, 'steel', 'metal', bevel=.012), box((.05, .075, .012), at(m_, 0, 0, .014), 'black', bevel=.005)
        for s in (-1, 1):
            q = Matrix.Translation((s * .187, .54, .02))
            box((.04, .06, .1), q, (.82, .8, .74), bevel=.014, segments=3), ring(at(q, 0, 0, .05), .018, .004, 'steel', sides=18), disc(at(q, 0, 0, .051), .017, (1, .93, .7), sides=18)
