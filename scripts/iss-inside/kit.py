"""The kit the inside of the station is made from: pieces, walls, hatches, and the light. Used by rooms/*.py, run by build.py.

Every room is drawn in its own frame, in metres: x runs along the module from its way in, z is up, y to the left of
someone floating in. `place()` then puts it where it is on the station, in the frame of src/space/inside/places.ts as
Blender has it: x to port, -y the way the station flies, z away from the Earth.
"""
import contextlib
import math
import os
import random
import sys

import bpy  # first: it brings the next one along
import bmesh
import numpy as np
from mathutils import Matrix, Vector, noise
from mathutils.bvhtree import BVHTree

import atlas

rnd = random.Random(4)
W = 1.07        # half the width of the corridor of a module on the American side

COLOURS = {
    'white': (.78, .775, .74), 'cloth': (.74, .72, .66), 'cream': (.62, .55, .42), 'grey': (.42, .43, .43),
    'steel': (.55, .56, .56), 'dark': (.09, .095, .1), 'black': (.028, .029, .032), 'soot': (.05, .05, .054),
    'rail': (.03, .16, .52), 'blue': (.04, .1, .4), 'gold': (.62, .4, .1), 'green': (.07, .24, .12),
    'orange': (.72, .17, .05), 'red': (.55, .04, .04), 'yellow': (.8, .55, .06), 'seal': (.3, .09, .05),
    'lime': (.45, .62, .08), 'rubber': (.05, .05, .05), 'teal': (.05, .3, .34),
    # Unity's bulkheads, Destiny's and Kibo's, Quest's
    'salmon': (.78, .42, .29), 'bulkhead': (.1, .2, .48), 'mustard': (.62, .55, .04),
    # The Russian side
    'ivory': (.7, .62, .43), 'lilac': (.48, .38, .39), 'moss': (.17, .23, .08), 'jade': (.16, .36, .19), 'rung': (.36, .44, .58),
    'sky': (.2, .38, .55), 'tan': (.52, .3, .15), 'plum': (.16, .03, .05), 'silver': (.7, .7, .7), 'leaf': (.1, .32, .05),
}

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
groups = {}     # name: objects. Each group becomes one mesh: paint, metal, glass, fabric (lit at its corners; `fabric-suit` has a sheet under its colour), and faces and glow by sheet
made = []       # every piece and light, in the order they were made
cables = []     # what hose() made, for tuck_in()


# ---------------------------------------------------------------- pieces

def finish(bm, colour, group='paint', at=None, smooth=False, uv=None):
    """Turn a bmesh into an object of one colour, in one of the groups that become one mesh each"""
    if at is not None:
        bm.transform(at)
    for face in bm.faces:
        face.smooth = smooth
    layer = bm.loops.layers.uv.get('UVMap') or bm.loops.layers.uv.new('UVMap')
    if uv is None:
        for face in bm.faces:
            for loop in face.loops:
                loop[layer].uv = (0, 0)
    mesh = bpy.data.meshes.new('piece')
    bm.to_mesh(mesh)
    bm.free()
    attr = mesh.color_attributes.new('Color', 'FLOAT_COLOR', 'CORNER')
    c = COLOURS[colour] if isinstance(colour, str) else colour
    attr.data.foreach_set('color', np.tile(np.array([*c, 1], 'f'), len(mesh.loops)))
    obj = bpy.data.objects.new('piece', mesh)
    scene.collection.objects.link(obj)
    groups.setdefault(group, []).append(obj)
    made.append(obj)
    return obj


def frame(origin, normal, up=(0, 0, 1)):
    """A matrix whose z is `normal` and whose y is as near `up` as can be"""
    n = Vector(normal).normalized()
    u = Vector(up)
    u = (u - n * u.dot(n)).normalized()
    r = u.cross(n)
    m = Matrix((r, u, n)).transposed().to_4x4()
    m.translation = Vector(origin)
    return m


def box(size, at, colour, group='paint', bevel=.008, turn=None, segments=2):
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1)
    bmesh.ops.scale(bm, vec=size, verts=bm.verts)
    b = min(bevel, min(size) * .45)
    if b > .001:
        bmesh.ops.bevel(bm, geom=bm.edges[:], offset=b, segments=segments, affect='EDGES', profile=.5)
    m = at if isinstance(at, Matrix) else Matrix.Translation(Vector(at)) @ (turn or Matrix())
    return finish(bm, colour, group, m)


def rod(a, b, r, colour, group='paint', sides=12, r2=None, caps=True):
    a, b = Vector(a), Vector(b)
    bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=caps, segments=sides, radius1=r, radius2=r if r2 is None else r2, depth=(b - a).length)
    m = (b - a).to_track_quat('Z', 'Y').to_matrix().to_4x4()
    m.translation = (a + b) / 2
    obj = finish(bm, colour, group, m, smooth=True)
    for p in obj.data.polygons:
        p.use_smooth = len(p.vertices) == 4
    return obj


def hose(points, r, colour, ribs=0, sides=8, steps=10, loose=False):
    """A bent tube through the points; `ribs` a metre makes it a bellows. An end left in mid-air is led to the nearest
    wall and plugged in there (tuck_in), unless it is `loose`"""
    pts = [Vector(p) for p in points]
    pts = [pts[0] * 2 - pts[1], *pts, pts[-1] * 2 - pts[-2]]
    path = []
    for i in range(1, len(pts) - 2):
        p0, p1, p2, p3 = pts[i - 1:i + 3]
        for k in range(steps):
            t = k / steps
            path.append(.5 * (2 * p1 + (p2 - p0) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (3 * p1 - p0 - 3 * p2 + p3) * t ** 3))
    path.append(pts[-2])
    if ribs:
        fine, length = [], 0
        for a, b in zip(path, path[1:]):
            n = max(1, round((b - a).length * ribs * 2))
            fine += [a.lerp(b, k / n) for k in range(n)]
        path = [*fine, path[-1]]
    bm = bmesh.new()
    side = None
    rings = []
    for i, p in enumerate(path):
        ahead = (path[min(i + 1, len(path) - 1)] - path[max(i - 1, 0)]).normalized()
        side = ahead.orthogonal().normalized() if side is None else (side - ahead * side.dot(ahead)).normalized()
        other = ahead.cross(side)
        rr = r * (1 + (.12 if i % 2 else -.05)) if ribs else r
        rings.append([bm.verts.new(p + (side * math.cos(a) + other * math.sin(a)) * rr) for a in (2 * math.pi * k / sides for k in range(sides))])
    for one, two in zip(rings, rings[1:]):
        for k in range(sides):
            bm.faces.new((one[k], one[(k + 1) % sides], two[(k + 1) % sides], two[k]))
    obj = finish(bm, colour, 'paint', smooth=not ribs)
    cables.append((obj, sides, r, colour, loose or bool(ribs)))
    return obj


def tuck_in():
    """No cable ends in mid-air: each loose end bends over to what is nearest and is plugged in there"""
    own = {c[0] for c in cables}
    corners, faces = [], []
    for obj in made:
        if obj.type == 'MESH' and obj not in own:
            first = len(corners)
            corners += [v.co.copy() for v in obj.data.vertices]
            faces += [[first + i for i in p.vertices] for p in obj.data.polygons]
    tree = BVHTree.FromPolygons(corners, faces)
    count = 0
    for obj, sides, r, colour, loose in list(cables):
        v = [q.co for q in obj.data.vertices]
        middle = lambda k: sum(v[k * sides:(k + 1) * sides], Vector()) / sides  # noqa: E731,B023
        last = len(v) // sides - 1
        if loose or (middle(0) - middle(last)).length < .06:
            continue
        for p, before in ((middle(0), middle(1)), (middle(last), middle(last - 1))):
            q, _, _, away = tree.find_nearest(p)
            if away < r * 1.15 + .006:      # it lies on something: all it needs is its plug
                on_ = (p - before).normalized()
                rod(p - on_ * .02, p + on_ * .01, r * 1.55 + .001, 'dark', sides=6)
                continue
            if away > .4:
                print('a cable ends in mid-air at', [round(c, 2) for c in p])
                continue
            n, on_ = (p - q) / away, (p - before).normalized()
            if away > .05:
                hose([p - on_ * r, p + on_ * min(.05, away * .4) - n * away * .35, q], r, colour, sides=min(sides, 6), steps=4)
                rod(q - n * .002, q + n * .024, r * 1.7 + .002, 'dark', sides=8)
            else:
                rod(q - n * .002, p + n * r * 1.3, r * 1.6 + .002, 'dark', sides=8)
            count += 1
    print('plugged in', count, 'loose ends')


def card(m, w, h, name, part=(0, 0, 1, 1), turns=0, group='faces', lift=0.):
    """A painted face, w by h metres, facing the z of `m`"""
    if name in atlas.SCREEN:
        name, (a, b, c, d) = atlas.SCREEN[name]
        part = (a + (c - a) * part[0], b + (d - b) * part[1], a + (c - a) * part[2], b + (d - b) * part[3])
    u0, v0, u1, v1 = atlas.cell(name, part)
    bm = bmesh.new()
    vs = [bm.verts.new((x * w / 2, y * h / 2, lift)) for x, y in ((-1, -1), (1, -1), (1, 1), (-1, 1))]
    face = bm.faces.new(vs)
    layer = bm.loops.layers.uv.new('UVMap')
    corners = [(u0, v0), (u1, v0), (u1, v1), (u0, v1)]
    for k, loop in enumerate(face.loops):
        loop[layer].uv = corners[(k + turns) % 4]
    return finish(bm, (1, 1, 1), f'{group}-{atlas.sheet_of(name)}', m, uv=True)


def bag(size, m, colour='cloth', straps=True, puff=.12):
    """A soft storage bag, bulging and a little crumpled"""
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=2)
    bmesh.ops.subdivide_edges(bm, edges=bm.edges[:], cuts=6, use_grid_fill=True)
    seed = Vector((rnd.random() * 90, rnd.random() * 90, 0))
    half = Vector(size) / 2
    for v in bm.verts:
        c = v.co.copy()
        soft = Vector(c[i] * (1 - .10 * (c[(i + 1) % 3] ** 4 + c[(i + 2) % 3] ** 4) / 2) for i in range(3))
        soft += Vector(c[i] * puff * (1 - c[(i + 1) % 3] ** 2) * (1 - c[(i + 2) % 3] ** 2) for i in range(3))
        crumple = noise.noise(c * 2.3 + seed) * .05 + noise.noise(c * 5.1 + seed) * .025
        v.co = Vector(soft[i] * half[i] for i in range(3)) * (1 + crumple)
    finish(bm, colour, 'paint', m, smooth=True)
    if straps:
        for x in (-.24, .24):
            s = Vector(size)
            box((.035, s.y * 1.05, s.z * (1 + puff) + .012), m @ Matrix.Translation((x * s.x, 0, 0)), 'grey' if colour == 'cloth' else 'dark', bevel=.004)
        card(m @ Matrix.Translation((0, -size[1] * .28, size[2] * (.5 + puff / 2) + .012)), .16, .1, 'lockers', (.06, .06, .5, .1))


def loop_points(corners, r, n=6):
    """Points round a polygon whose corners are rounded: always n + 1 a corner, so that two loops can be joined"""
    out = []
    k = len(corners)
    for i in range(k):
        p, a, b = Vector(corners[i]), Vector(corners[i - 1]), Vector(corners[(i + 1) % k])
        da, db = (a - p).normalized(), (b - p).normalized()
        half = da.angle(db) / 2
        reach = r / math.tan(half)
        centre = p + (da + db).normalized() * (r / math.sin(half))
        start, end = p + da * reach - centre, p + db * reach - centre
        turn = start.rotation_difference(end)
        for j in range(n + 1):
            q = start.copy()
            q.rotate(turn.to_matrix().to_quaternion().slerp(turn, 1) if j == n else type(turn)().slerp(turn, j / n))
            out.append(centre + q)
    return out


def skin(loops, colour, group='paint', flip=False, smooth=False, fill=False):
    """Join loops of the same count into a surface"""
    bm = bmesh.new()
    rings = [[bm.verts.new(p) for p in loop] for loop in loops]
    for one, two in zip(rings, rings[1:]):
        n = len(one)
        for k in range(n if n > 2 else 1):
            quad = (one[k], one[(k + 1) % n], two[(k + 1) % n], two[k])
            bm.faces.new(quad[::-1] if flip else quad)
    if fill:
        bm.faces.new(rings[-1][::-1] if flip else rings[-1])
    return finish(bm, colour, group, smooth=smooth)


def square(m, half, r, z=0., n=6):
    h = half if isinstance(half, tuple) else (half, half)
    return [m @ p for p in loop_points([(-h[0], -h[1], z), (h[0], -h[1], z), (h[0], h[1], z), (-h[0], h[1], z)], r, n)]


def flare(m, half, r, z, radius, high, colour, group='paint'):
    """From a square hole out to a round wall, every line running straight away from the middle"""
    edge = square(Matrix.Identity(4), half, r, z, 12)
    edge = [a.lerp(b, k / steps) for a, b in zip(edge, edge[1:] + edge[:1]) for steps in (max(1, round((b - a).length / .1)),) for k in range(steps)]
    skin([[m @ p.lerp(Vector((p.x, p.y, 0)).normalized() * radius + Vector((0, 0, high)), t) for p in edge] for t in (1, .75, .5, .25, 0)], colour, group, smooth=True)


def handrail(a, b, normal, colour='rail'):
    """A blue rail on two feet"""
    a, b, n = Vector(a), Vector(b), Vector(normal).normalized()
    along = (b - a).normalized()
    m = frame((a + b) / 2 + n * .055, n, along)
    box((.034, (b - a).length, .016), m, colour, bevel=.007)
    for end, s in ((a, 1), (b, -1)):
        box((.05, .05, .05), frame(end + along * .03 * s + n * .026, n, along), 'steel', 'metal', bevel=.006)


def light(m, w, h, power, colour=(1, .955, .88), of='lamps'):
    """A light the size of a panel, shining along the z of `m`. `of` says which picture of the light it belongs to"""
    data = bpy.data.lights.new('light', 'AREA')
    data.shape, data.size, data.size_y, data.energy, data.color = 'RECTANGLE', w, h, power, colour
    obj = bpy.data.objects.new(of, data)
    obj.matrix_world = m @ Matrix.Rotation(math.pi, 4, 'X')
    scene.collection.objects.link(obj)
    made.append(obj)
    return obj


def lamp(m, w=.62, h=.1, power=11, colour=(1, .955, .88), case='white'):
    """One of the light bars"""
    box((w + .06, h + .05, .05), m @ Matrix.Translation((0, 0, -.012)), case, bevel=.012)
    card(m @ Matrix.Translation((0, 0, .016)), w, h, 'stall', (.4, .6, .5, .7), group='glow')
    light(m @ Matrix.Translation((0, 0, .03)), w, h, power, colour)


def daylight(m, w, h, strength=1.):
    """What comes in from the Earth through a window: `m` is at the glass and faces the room"""
    light(m, w, h, math.pi * w * h * strength, (.82, .92, 1), of='earth')


def neighbour(m, half, strength=.3):
    """The light that comes through an open hatch from the room beyond"""
    light(m, half * 2, half * 2, math.pi * 4 * half * half * strength, (1, .97, .92))


@contextlib.contextmanager
def moved(m):
    """Whatever is made in here is moved by `m` afterwards"""
    since = len(made)
    yield
    for obj in made[since:]:
        if obj.type == 'MESH':
            obj.data.transform(m)
        else:
            obj.matrix_world = m @ obj.matrix_world


def laptop(m, picture='map', colour='black'):
    """Open, its hinge along x, the screen leaning back"""
    box((.36, .25, .022), m, colour, bevel=.006)
    card(m @ Matrix.Translation((0, .01, .0125)), .32, .13, 'keys')
    lid = m @ Matrix.Translation((0, .125, .01)) @ Matrix.Rotation(math.radians(72), 4, 'X') @ Matrix.Translation((0, .125, 0))
    box((.36, .25, .012), lid, colour, bevel=.005)
    card(lid @ Matrix.Translation((0, .004, .0075)), .33, .215, picture, group='glow')


def arm(points, r=.014):
    """A jointed bracket"""
    for a, b in zip(points, points[1:]):
        rod(a, b, r, 'dark')
    for p in points:
        bm = bmesh.new()
        bmesh.ops.create_uvsphere(bm, u_segments=12, v_segments=8, radius=r * 1.9)
        finish(bm, 'steel', 'metal', Matrix.Translation(Vector(p)), smooth=True)


def wire(a, b, sag, colour, r=.006, n=3):
    a, b = Vector(a), Vector(b)
    mid = [a.lerp(b, (k + 1) / (n + 1)) + Vector((rnd.uniform(-1, 1), rnd.uniform(-1, 1), rnd.uniform(-1, 1))) * sag for k in range(n)]
    hose([a, *mid, b], r, colour, sides=5, steps=7)



def door(m, half):
    """A shut hatch: a plate with ribs, a small round window and its crank"""
    skin([square(m, half + .02, .2, -.05), square(m, half + .02, .2, 0), square(m, half - .03, .18, .03), square(m, half - .07, .17, .012)], 'grey', 'metal')
    skin([square(m, half - .07, .17, .012), square(m, .13, .125, .0)], 'white', fill=False)
    for k in range(8):
        a = math.pi / 8 + k * math.pi / 4
        d = Vector((math.cos(a), math.sin(a), 0))
        reach = min((half - .08) / max(abs(d.x), abs(d.y)), half * 1.18)
        c = d * (.15 + reach) / 2
        box((reach - .17, .035, .04), m @ Matrix.Translation(c + Vector((0, 0, .022))) @ Matrix.Rotation(a, 4, 'Z'), 'white', bevel=.008)
    ring(m @ Matrix.Translation((0, 0, .02)), .13, .022, 'steel')
    disc(m @ Matrix.Translation((0, 0, .008)), .115, 'black')
    rod(m @ Vector((.28, -.2, .02)), m @ Vector((.28, -.2, .09)), .03, 'steel', 'metal')
    rod(m @ Vector((.28, -.2, .08)), m @ Vector((.28, .02, .08)), .013, 'yellow')


def ring(m, r, thick, colour, group='metal', sides=40):
    loops = []
    for j in range(9):
        a = 2 * math.pi * j / 8
        loops.append([m @ Vector(((r + thick * math.cos(a)) * math.cos(t), (r + thick * math.cos(a)) * math.sin(t), thick * math.sin(a))) for t in (2 * math.pi * k / sides for k in range(sides))])
    return skin(loops, colour, group, smooth=True)


def disc(m, r, colour, group='paint', sides=40):
    bm = bmesh.new()
    bm.faces.new([bm.verts.new((r * math.cos(t), r * math.sin(t), 0)) for t in (2 * math.pi * k / sides for k in range(sides))])
    return finish(bm, colour, group, m)



# ---------------------------------------------------------------- the rooms of the American, European and Japanese side

RACK = 1.02
SIDES = {'deck': ((0, 0, -1), 0), 'over': ((0, 0, 1), 0), 'left': ((0, 1, 0), 1), 'right': ((0, -1, 0), 1)}


def on(side, x, across=0., out=0., w=None):
    """A spot on a side of the corridor: its z faces the corridor, its x runs across, its y along the module"""
    away = Vector(SIDES[side][0])
    n, run = -away, Vector((1, 0, 0))
    sideways = run.cross(n)
    m = Matrix((sideways, run, n)).transposed().to_4x4()
    m.translation = away * ((w or W) - out) + run * x + sideways * across
    return m


def upright(side, x, height=0., out=0., w=None):
    """The same for the two walls, with y up"""
    away = Vector(SIDES[side][0])
    return frame(away * ((w or W) - out) + Vector((x, 0, height)), -away)


def at(m, x=0., y=0., z=0.):
    """A spot a little way from a matrix, in its own axes"""
    return m @ Matrix.Translation((x, y, z))


def lean(m, degrees, axis='X'):
    return m @ Matrix.Rotation(math.radians(degrees), 4, axis)


def face(side, x, name, part=(0, 0, 1, 1), wide=RACK, turns=None, w=None):
    """A rack's front, a bay wide and as tall as the corridor"""
    w = w or W
    if side in ('left', 'right'):
        card(upright(side, x, w=w), wide, 2 * w - .1, name, part)
    else:
        card(on(side, x, w=w), 2 * w - .1, wide, name, part, turns=(1 if side == 'over' else 3) if turns is None else turns)


def tracks(side, x, wide=RACK, w=None):
    """The seat tracks either side of a rack, full of holes"""
    w = w or W
    for s in (-1, 1):
        m = on(side, x + s * (wide / 2 + .018), 0, .004, w)
        box((2 * w - .08, .034, .03), m, 'steel', 'metal', bevel=.004)
        for k in range(24):
            box((.022, .014, .004), at(m, (k - 11.5) * .084, 0, .016), 'black', bevel=0)


def backing(x0, x1, sides=tuple(SIDES), w=None):
    """Boards behind the walls, so that no light comes through the gaps"""
    w = w or W
    for side in sides:
        box((2 * w + .5, x1 - x0, .04), on(side, (x0 + x1) / 2, 0, -.05, w), 'dark', bevel=0)


def standoffs(x0, x1, lamps=(), rails=(), w=None, colour='white', power=11, cables=True):
    """The four long corners: pipes and rails below, light bars above"""
    w = w or W
    for sy in (-1, 1):
        for sz in (-1, 1):
            n = Vector((0, -sy, -sz)).normalized()
            m = frame(((x0 + x1) / 2, sy * (w - .035), sz * (w - .035)), n, (1, 0, 0))
            box((.2, x1 - x0, .05), m, colour, bevel=.01)
            if sz > 0:
                for x in lamps:
                    lamp(frame((x, sy * (w - .085), sz * (w - .085)), n, Vector((1, 0, 0)).cross(n)), power=power)
            else:
                for a, b in rails:
                    handrail((a, sy * (w - .06), sz * (w - .06)), (b, sy * (w - .06), sz * (w - .06)), n)
                if cables:
                    for k, c in enumerate(('green', 'cloth', 'dark')):
                        run = np.linspace(x0 + .1, x1 - .1, max(4, int((x1 - x0) * 3)))
                        hose([(x, sy * (w - .05 - .03 * k), sz * (w - .1 + .03 * k) + .012 * math.sin(x * 5 + k)) for x in run], .011, c, sides=6, steps=4)


def rim(m, hole, depth, lip='white', lining='cloth', r=.2):
    """The way through a wall: a lip round it, a seal, and the lining of the tunnel. `m` faces the room"""
    skin([square(m, hole - .012, r, .004), square(m, hole - .03, r, .022), square(m, hole - .05, r, .022), square(m, hole - .062, r, 0),
          square(m, hole - .062, r, -.2)], lip)
    skin([square(m, hole - .062, r, -.2), square(m, hole - .045, r, -.2), square(m, hole - .045, r, -.23), square(m, hole - .062, r, -.23)], 'seal')
    skin([square(m, hole - .062, r, -.23), square(m, hole - .062, r, -depth)], lining)


def sign(m, word, w=.42):
    card(m, w, w * .257, word)


def doorway(side, x, hole, depth, plates, word=None, shut=False, lining='cloth', w=None, colour=None, rails=True):
    """The middle of a wall with a way through it. The wall runs over `plates`, two x"""
    w = w or W
    x0, x1 = plates
    wide = w - .05
    for a, b in ((x0, x - hole), (x + hole, x1)):
        first = a == x0
        if colour:
            box((2 * wide, b - a - .01, .02), on(side, (a + b) / 2, out=-.008, w=w), colour, bevel=.006)
        else:
            card(on(side, (a + b) / 2, w=w), 2 * wide, b - a, 'panel', (0, 0, 1, .34) if first else (0, .68, 1, 1), 0 if first else 2)
    for s in (-1, 1):
        strip = wide - hole
        if colour:
            box((strip - .01, 2 * hole, .02), on(side, x, s * (hole + strip / 2), -.008, w), colour, bevel=.006)
        else:
            card(on(side, x, s * (hole + strip / 2), w=w), strip, 2 * hole, 'panel', (0, .36, .24, .66))
        box((.25 + strip, x1 - x0, .04), on(side, (x0 + x1) / 2, s * (hole + (strip + .25) / 2), -.05, w), 'dark', bevel=0)
    for a, b in ((x0, x - hole), (x + hole, x1)):
        box((2 * w + .5, b - a, .04), on(side, (a + b) / 2, 0, -.052, w), 'dark', bevel=0)
    m = on(side, x, w=w)
    skin([square(m, hole, .002), square(m, hole - .012, .2, .004)], colour or 'white')
    rim(m, hole, depth, lining=lining)
    if shut:
        door(at(m, 0, 0, -depth + .1), hole - .08)
    elif hole > .6:     # the next room's tunnel is a little narrower: nothing is to be seen round it
        skin([square(m, hole - .06, .2, -depth + .01), square(m, .548, .2, -depth + .01)], lining)
    if word:
        sign(upright(side, x, hole + .12, .006, w) if side in ('left', 'right') else on(side, x - hole - .13, 0, .006, w), word)
    if rails:
        for s in (-1, 1):
            run = Matrix.Rotation(math.pi / 2 if side in ('left', 'right') else 0, 4, 'Z')
            a, b = (m @ run @ Vector((s * (hole + .1), q, 0)) for q in (-.34, .34))
            handrail(a, b, -Vector(SIDES[side][0]))
    return m


def bulkhead(x, facing, colour='white', slope=.35, hole=.6, depth=.6, word=None, shut=False, lining='cloth', w=None, lip='white', rails=True, bolts=32, plates=True, r=.2, group='paint'):
    """The end of a module: a wall that leans in towards a hatch. It starts at x and faces `facing` along the module"""
    w = w or W
    m = frame((x - facing * slope, 0, 0), (facing, 0, 0))
    skin([square(m, w + .06, .02, slope), square(m, hole + .16, r + .06, 0), square(m, hole, r, 0)], colour, group)
    rim(m, hole + .012, depth, lip, lining, r)
    n = Vector((facing, 0, 0))
    if bolts:
        for k in range(bolts):
            a = 2 * math.pi * k / bolts
            d = Vector((math.cos(a), math.sin(a), 0)) * (hole + .055) / max(abs(math.cos(a)), abs(math.sin(a))) ** .72
            rod(m @ d, m @ (d + Vector((0, 0, .012))), .012, 'steel', 'metal', 8)
    # The four sloping sides, each a frame that lies in the slope
    rise, run = slope, w + .06 - hole - .16
    n_up = Vector((0, -rise, run)).normalized()
    for k in range(4):
        turn = Matrix.Rotation(k * math.pi / 2, 4, 'Z')
        s = m @ turn @ frame((0, hole + .16 + run / 2, slope / 2), n_up, (0, run, rise))
        if plates and k % 2:
            box((.5, run * .6, .012), at(s, 0, 0, .004), colour, bevel=.004)
            for q in (-1, 1):
                rod(s @ Vector((q * .22, 0, .008)), s @ Vector((q * .22, 0, .016)), .01, 'steel', 'metal', 8)
        if word and k == 0:
            sign(at(s, 0, -.02, .008), word, .46)
        if rails and k % 2:
            handrail(s @ Vector((-.36, run * .1, .01)), s @ Vector((.36, run * .1, .01)), (s.to_3x3() @ Vector((0, 0, 1))))
    if shut:
        door(at(m, 0, 0, -depth + .2), hole - .07)
    return m


def duct(points, r=.075, colour='orange', ribs=34, clips=(), mouth=False):
    """The big hose that carries fresh air from room to room. With a `mouth`, its last end blows into this one"""
    hose(points, r, colour, ribs=ribs, sides=20, steps=22)
    if mouth:
        ahead = Vector(points[-1]) - Vector(points[-2])
        m = frame(points[-1], ahead, (0, 0, 1) if abs(ahead.normalized().z) < .9 else (1, 0, 0))
        tube(m, [(r * .9, -.04), (r * 1.16, -.04), (r * 1.2, -.03), (r * 1.2, .012), (r * 1.14, .02), (r * 1.0, .02), (r * .96, -.02)], 'steel', 'metal', 28)
        disc(at(m, 0, 0, -.015), r * .97, 'black', sides=24)
        for k in range(-2, 3):
            half = r * math.sqrt(1 - (k * .36) ** 2)
            rod(m @ Vector((k * .36 * r, -half, .006)), m @ Vector((k * .36 * r, half, .006)), .003, 'steel', 'metal', 6)
    for i in clips:
        ahead = Vector(points[min(i + 1, len(points) - 1)]) - Vector(points[max(i - 1, 0)])
        ring(frame(points[i], ahead, (0, 0, 1) if abs(ahead.normalized().z) < .9 else (1, 0, 0)), r * 1.12, .008, 'steel')


def tangle(n, a, b, sides=('left', 'right', 'over'), colours=('cloth', 'cloth', 'dark', 'cloth', 'rail', 'green', 'yellow'), w=None, near=.9, clear=()):
    """Loose cables that wander along the walls from x = a to b, some of them hung up in coils. `clear` is (side, x0, x1) to keep free"""
    w = w or W
    done = 0
    for _ in range(n * 8):
        if done == n:
            break
        side = rnd.choice(sides)
        x0 = rnd.uniform(a, b)
        x1 = max(a, min(b, x0 + rnd.uniform(-near, near)))
        if any(s == side and max(x0, x1) > p and min(x0, x1) < q for s, p, q in clear):
            continue
        done += 1
        colour, r = rnd.choice(colours), rnd.choice([.004, .005, .006, .008])
        c0, c1 = rnd.uniform(-.92, .92) * w, rnd.choice([-.93, .93, rnd.uniform(-.8, .8)]) * w
        if done % 5 == 0:
            coil(on(side, x0, c0, .03, w), rnd.uniform(.07, .13), colour, r)
        points = [on(side, x0, c0, .01, w).translation]
        for k in range(1, 5):
            t = k / 5
            points.append(on(side, x0 + (x1 - x0) * t + rnd.uniform(-.06, .06), max(-.96 * w, min(.96 * w, c0 + (c1 - c0) * t + rnd.uniform(-.09, .09))), rnd.uniform(.012, .05), w).translation)
        hose([*points, on(side, x1, c1, .01, w).translation], r, colour, sides=5, steps=6)


def coil(m, r, colour='cloth', thick=.006, turns=4):
    """Spare cable, hung up in loops"""
    points = []
    for k in range(turns * 8):
        a = k * math.pi / 4
        q = r * (1 + .12 * math.sin(k * 1.7))
        points.append(m @ Vector((q * math.cos(a), q * 1.15 * math.sin(a), .008 + .005 * math.sin(k * .9) + k * .0006)))
    hose(points, thick, colour, sides=5, steps=2)
    box((.03, .06, .03), at(m, 0, r * 1.13, .012), 'dark', bevel=.005)


def bags(places):
    """(x, side, across, size, colour) each: soft bags strapped to a wall"""
    for x, side, across, size, colour in places:
        m = on(side, x, across, size[2] / 2 + .01) if side in ('deck', 'over') else upright(side, x, across, size[2] / 2 + .01)
        bag(size, lean(m, rnd.uniform(-6, 6), 'Z'), colour)


WEBBING = (.46, .4, .26)


def sheet(f, nu, nv, colour, group='fabric'):
    """A piece of cloth: `f(u, v)` is where the spot u, v from 0 to 1 lies"""
    bm = bmesh.new()
    grid = [[bm.verts.new(f(i / nu, j / nv)) for i in range(nu + 1)] for j in range(nv + 1)]
    for one, two in zip(grid, grid[1:]):
        for i in range(nu):
            bm.faces.new((one[i], one[i + 1], two[i + 1], two[i]))
    return finish(bm, colour, group, smooth=True)


def sleeping_bag(m, colour, lining=(.62, .5, .3), wide=.6, tall=1.72, seed=0):
    """Tied to a wall by its straps, unzipped at the top, its hood lying back with a pillow in it. `m` is at its middle on
    the wall: y the way a sleeper lies, z out"""
    half, foot, neck, head = wide / 2, -tall / 2, tall * .2, tall / 2
    off, straps = Vector((seed * 3.1, seed * 1.7, 0)), (.24, .66)
    fold = lambda x, y, k: (1 - min(1, abs(noise.noise(Vector((x * k, y * k * .55, 0)) + off)) * 3.2)) ** 2  # noqa: E731

    def front(u, v, out=0.):
        """The front: u from -1 to 1 across it, v from 0 at the feet to 1 where it opens"""
        w = half * (.74 + .26 * min(1, v * 1.7) ** .7) * (1 - .55 * max(0, 1 - v * 9) ** 2.4)
        y = foot + v * (neck - foot)
        round_ = max(0, 1 - abs(u) ** 2.4) ** .55
        quilted = abs(math.sin(math.pi * v * 9)) ** .5
        tied = sum(math.exp(-((v - k) / .022) ** 2) for k in straps)
        flat = math.exp(-((u - .3) / .11) ** 2)     # along the zip
        quilted += (.8 - quilted) * flat
        z = (.1 + .05 * v) * round_ * min(1, .35 + v * 6) * (.84 + .16 * quilted) * (1 - .3 * tied)
        z -= (.016 * fold(u * half, y, 7) + .008 * fold(u * half, y, 15)) * round_ * (1 - flat)
        # The zip is open from two thirds up, and the cloth gapes there
        z += .035 * max(0, v - .72) / .28 * max(0, 1 - abs(u - .3) * 2.2)
        return m @ Vector((u * w, y, max(.004, z) + out))

    def back(u, v, out=0.):
        """Behind the sleeper, from under the front up into the hood"""
        y = neck - .32 + v * (head - neck + .32)
        k = max(0, (y - (head - half)) / half)
        w = half * math.sqrt(max(.0, 1 - min(1, k) ** 2.6)) * (.98 - .12 * max(0, 1 - v / .36))
        z = .02 + .05 * abs(u) ** 3 + .045 * max(0, k) ** 2 + .008 * abs(math.sin(math.pi * v * 5)) - .008 * fold(u * w, y, 9)
        return m @ Vector((u * w, y, z + out))
    sheet(lambda u, v: front(u * 2 - 1, v), 34, 64, colour)
    sheet(lambda u, v: back(u * 2 - 1, v), 26, 30, lining)
    # The hood's padded rim, and the collar where the front folds over
    rim = [back(-1, v / 14) for v in range(6, 15)] + [back(1, v / 14) for v in range(13, 5, -1)]
    rim = [p + (m.to_3x3() @ Vector((0, 0, .008))) for p in rim]
    hose(rim, .026, colour, sides=10, steps=4, loose=True), ball(rim[0], .026, colour, sides=10), ball(rim[-1], .026, colour, sides=10)
    hose([front(-1 + k / 6, 1, -.004 if 0 < k < 12 else .012) for k in range(13)], .021, lining, sides=10, steps=4, loose=True)
    # The zip: its tape, its teeth and the slider with a cord
    path = lambda v: .3  # noqa: E731,ARG005
    for w, out, c in ((.11, .003, 'dark'), (.03, .0055, 'steel')):
        sheet(lambda u, v: front(path(v) + (u - .5) * w, .05 + v * .72, out), 2, 40, c)
    s = front(path(1), .775, .008)
    box((.02, .034, .01), Matrix.Translation(s - m.translation) @ m, 'steel', 'metal', bevel=.003)
    hose([s, s + m.to_3x3() @ Vector((.008, -.03, .012)), s + m.to_3x3() @ Vector((.002, -.075, .004))], .003, 'red', sides=5, steps=3, loose=True)
    # Two straps right round it, each buckled in the middle and hooked to the wall
    for v in straps:
        sheet(lambda a, b: front(a * 2 - 1, v + (b - .5) * .026, .0045), 30, 1, WEBBING)
        for e in (-1, 1):
            p = front(e, v, .004)
            hook = p + m.to_3x3() @ Vector((e * .085, .01, .0))
            r = (hook - p) / 2
            box((r.length * 2, .036, .004), frame((p + hook) / 2, m.to_3x3() @ Vector((0, 0, 1)), m.to_3x3() @ Vector((0, 1, 0))), WEBBING, bevel=.001)
            box((.03, .06, .02), frame(hook, m.to_3x3() @ Vector((0, 0, 1)), m.to_3x3() @ Vector((0, 1, 0))), 'steel', 'metal', bevel=.004)
        box((.05, .045, .01), Matrix.Translation(front(-.25, v, .013) - m.translation) @ m, 'black', bevel=.004)
    # The pillow, held by a band across the forehead
    y = (neck + head) / 2 + .07
    pillow = m @ Matrix.Translation((0, y, .065))
    soft([((-.09, 0, 0), (.1, .085, .035)), ((.09, 0, 0), (.1, .085, .035)), ((0, 0, 0), (.13, .085, .035))], (.8, .79, .75), .004, .014, seed + 3, faces=900, tight=5)
    made[-1].data.transform(pillow)
    sheet(lambda a, b: m @ Vector(((a * 2 - 1) * half * .97, y + (b - .5) * .034, .07 + .036 * max(0, 1 - ((a * 2 - 1) * 1.35) ** 4))), 16, 1, 'dark')


def cargo(m, size, colour='white', across=(-.45, .45), along=(0,), strap=WEBBING, label=True, puff=.05):
    """A big square bag, crumpled, with webbing round it both ways: `m` is at its middle, z out"""
    half = Vector(size) / 2
    seed = Vector((rnd.random() * 90, rnd.random() * 90, 0))

    def skin_at(c, out=0.):
        """Where a spot on the cube from -1 to 1 comes to lie"""
        p = Vector(c[i] * (1 - .05 * (c[(i + 1) % 3] ** 6 + c[(i + 2) % 3] ** 6)) + c[i] * puff * (1 - c[(i + 1) % 3] ** 2) * (1 - c[(i + 2) % 3] ** 2) for i in range(3))
        q = Vector((p.x * half.x, p.y * half.y, p.z * half.z))
        w = noise.noise(q * 5 + seed) * .016 + (1 - min(1, abs(noise.noise(q * 9 + seed)) * 4)) ** 2 * -.011
        n = Vector((c[0] ** 9, c[1] ** 9, c[2] ** 9)).normalized()
        return m @ (q + n * (w + out))
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=2)
    bmesh.ops.subdivide_edges(bm, edges=bm.edges[:], cuts=8, use_grid_fill=True)
    for v in bm.verts:
        v.co = skin_at(v.co.copy())
    finish(bm, colour, smooth=True)
    around = [(-1 + k / 4, 1) for k in range(8)] + [(1, 1 - k / 4) for k in range(8)] + [(1 - k / 4, -1) for k in range(8)] + [(-1, -1 + k / 4) for k in range(8)]
    for axis, spots in ((0, across), (1, along)):
        wide = .022 / half[axis]
        for s in spots:
            loops = []
            for d in (-wide, wide):
                loops.append([skin_at(Vector((s + d, a, b) if axis == 0 else (a, s + d, b)), .007) for a, b in around])
            skin(loops, strap, smooth=True)
            c = Vector((s, rnd.uniform(-.5, .5), 1)) if axis == 0 else Vector((rnd.uniform(-.25, .25), s, 1))
            box((.05, .04, .012), Matrix.Translation(skin_at(c, .014) - m.translation) @ m, 'steel', 'metal', bevel=.004)
    if label:
        c = skin_at(Vector((.1, -.55, 1)), .012)
        card(Matrix.Translation(c - m.translation) @ m, .15, .1, rnd.choice(['tag0', 'tag1', 'tag2']))


def extinguisher(m):
    """Standing along the y of `m`"""
    rod(m @ Vector((0, -.2, .06)), m @ Vector((0, .18, .06)), .055, 'red', sides=24)
    rod(m @ Vector((0, .18, .06)), m @ Vector((0, .23, .06)), .02, 'dark')
    box((.12, .03, .03), at(m, 0, .24, .06), 'dark', bevel=.006)
    ring(m @ Matrix.Translation((0, 0, .06)) @ Matrix.Rotation(math.pi / 2, 4, 'X'), .057, .005, 'steel')


def pouch(m, word, w=.13, h=.17, thick=.03, colour='silver'):
    """A sealed packet of food, flat at its edges"""
    n = 8
    for flip in (1, -1):
        rows = []
        for i in range(n + 1):
            x = 2 * i / n - 1
            rows.append([m @ Vector((flip * x * w / 2, y * h / 2, flip * (.002 + thick / 2 * (1 - x ** 4) * (1 - y ** 6) * (1 + .12 * math.sin(7 * x + 5 * y))))) for y in (2 * j / n - 1 for j in range(n + 1))])
        cloth(rows, colour)
    card(at(m, 0, 0, thick / 2 + .005), w * .78, h * .8, word)


def cloth(points, colour, thick=.0, group='paint'):
    """A sheet through a grid of points, seen from both sides"""
    bm = bmesh.new()
    grid = [[bm.verts.new(p) for p in row] for row in points]
    for one, two in zip(grid, grid[1:]):
        for j in range(len(one) - 1):
            bm.faces.new((one[j], two[j], two[j + 1], one[j + 1]))
    return finish(bm, colour, group, smooth=True)


def quilt(m, w, h, colour='cloth', cell=.17, puff=.014):
    """A padded wall, stitched in squares"""
    nx, ny = max(1, round(w / cell)), max(1, round(h / cell))
    fine = 4
    rows = []
    for i in range(nx * fine + 1):
        row = []
        for j in range(ny * fine + 1):
            a, b = i / fine, j / fine
            up = puff * math.sqrt(abs(math.sin(math.pi * a) * math.sin(math.pi * b)))
            row.append(m @ Vector((a / nx * w - w / 2, b / ny * h - h / 2, up)))
        rows.append(row)
    return cloth(rows, colour)


def ball(at_, r, colour, group='paint', squash=(1, 1, 1), sides=24):
    bm = bmesh.new()
    bmesh.ops.create_uvsphere(bm, u_segments=sides, v_segments=sides // 2, radius=r)
    bmesh.ops.scale(bm, vec=squash, verts=bm.verts)
    return finish(bm, colour, group, at_ if isinstance(at_, Matrix) else Matrix.Translation(Vector(at_)), smooth=True)


def tube(m, profile, colour, group='paint', sides=40, smooth=True, arc=None):
    """A surface turned about the z of `m`: `profile` is (radius, z) pairs"""
    n = sides
    loops = [[m @ Vector((r * math.cos(t), r * math.sin(t), z)) for t in (2 * math.pi * k / n for k in range(n))] for r, z in profile]
    return skin(loops, colour, group, smooth=smooth)


def soft(parts, colour, folds=.008, fine=.022, seed=0, group='fabric', faces=9000, tight=11):
    """Cloth round a set of limbs: (a, b, radius at a, radius at b) or (centre, (rx, ry, rz)), melted into one of at most
    `faces` triangles. Its creases run round each limb, about `tight` a metre"""
    limbs = [(Vector(p[0]), Vector(p[1]), max(p[2], p[3])) for p in parts if len(p) == 4 and (Vector(p[1]) - Vector(p[0])).length > .1]
    limbs += [(c + Vector((0, -r[1], 0)), c + Vector((0, r[1], 0)), max(r[0], r[2])) for c, r in ((Vector(p[0]) if not isinstance(p[0], Matrix) else p[0].translation, p[1]) for p in parts if len(p) == 2)]
    limbs = limbs or [(Vector(p[0]), Vector(p[1]), max(p[2], p[3])) for p in parts]
    bm = bmesh.new()
    for part in parts:
        if len(part) == 4:
            a, b, ra, rb = Vector(part[0]), Vector(part[1]), part[2], part[3]
            m = (b - a).to_track_quat('Z', 'Y').to_matrix().to_4x4()
            m.translation = (a + b) / 2
            bmesh.ops.create_cone(bm, cap_ends=True, segments=20, radius1=ra, radius2=rb, depth=(b - a).length, matrix=m)
            for p, r in ((a, ra), (b, rb)):
                bmesh.ops.create_uvsphere(bm, u_segments=20, v_segments=10, radius=r, matrix=Matrix.Translation(p))
        else:
            c, r = part[0], part[1]
            m = c if isinstance(c, Matrix) else Matrix.Translation(Vector(c))
            bmesh.ops.create_uvsphere(bm, u_segments=24, v_segments=14, radius=1, matrix=m @ Matrix.Diagonal((*r, 1)))
    mesh = bpy.data.meshes.new('soft')
    bm.to_mesh(mesh)
    bm.free()
    obj = bpy.data.objects.new('soft', mesh)
    scene.collection.objects.link(obj)
    melt = obj.modifiers.new('melt', 'REMESH')
    melt.mode, melt.voxel_size = 'VOXEL', fine
    ease = obj.modifiers.new('ease', 'SMOOTH')
    ease.factor, ease.iterations = .5, 6
    done = bpy.data.meshes.new_from_object(obj.evaluated_get(bpy.context.evaluated_depsgraph_get()))
    bpy.data.objects.remove(obj)
    shade = {}
    bm = bmesh.new()
    bm.from_mesh(done)
    bm.normal_update()
    off = Vector((seed * 3.7, seed * 1.3, seed))
    c = Vector(COLOURS[colour] if isinstance(colour, str) else colour)
    for v in bm.verts:
        p = v.co + off
        # Where on its limb it is: how far along, and which way round
        best = None
        for one, two, r in limbs:
            d = two - one
            t = max(0, min(1, (v.co - one).dot(d) / d.length_squared))
            near = (v.co - one - d * t)
            if best is None or near.length - r < best[0]:
                best = (near.length - r, d.normalized(), (v.co - one).dot(d.normalized()), near)
        _, d, along, near = best
        flat = near.normalized() if near.length else Vector((1, 0, 0))
        q = flat * 1.15 + d * along * tight + off
        deep = (1 - min(1, abs(noise.noise(q)) * 3.4)) ** 2
        fine_ = (1 - min(1, abs(noise.noise(flat * 2.6 + d * along * tight * 2.3 + off * 2)) * 3)) ** 2
        v.co += v.normal * (noise.noise(p * 6) * .5 - deep - .45 * fine_) * folds
        deep = min(1, deep + .4 * fine_)
        v.co += v.normal * folds * .3
        shade[tuple(round(q, 4) for q in v.co)] = 1 - .3 * min(1, deep) * min(1, folds / .012)
    obj = finish(bm, colour, group, smooth=True)
    count = len(obj.data.polygons)
    if count * 2 > faces:
        less = obj.modifiers.new('less', 'DECIMATE')
        less.ratio = faces / count / 2
        mesh = bpy.data.meshes.new_from_object(obj.evaluated_get(bpy.context.evaluated_depsgraph_get()))
        obj.modifiers.clear()
        obj.data = mesh
    # The depth of a crease is a little darker, painted on so that it shows however coarse the light is
    from mathutils.kdtree import KDTree
    tree = KDTree(len(shade))
    values = list(shade.values())
    for k, q in enumerate(shade):
        tree.insert(q, k)
    tree.balance()
    dark = [values[tree.find(v.co)[1]] for v in obj.data.vertices]
    attr = obj.data.color_attributes[0]
    for loop, d in zip(obj.data.loops, attr.data):
        k = dark[loop.vertex_index]
        d.color = (c.x * k, c.y * k, c.z * k, 1)
    return obj


def monitor(m, w, h, picture, colour='black', deep=.04):
    """A screen, `m` at its middle and facing its viewer"""
    box((w + .04, h + .04, deep), at(m, 0, 0, -deep / 2), colour, bevel=.01)
    card(at(m, 0, 0, .0015), w, h, picture, group='glow')


def gear(side, x, n, w=None, low=-.85, high=.85, wide=.42, colours=('grey', 'white', 'silver', 'dark', 'rail', 'cloth', 'teal')):
    """Boxes of equipment velcroed to a rack, plugged into it, and the handles it is pulled out by"""
    w = w or W
    walls = side in ('left', 'right')
    for _ in range(n):
        across, along = rnd.uniform(low, high), rnd.uniform(-wide, wide)
        a, b, c = rnd.uniform(.1, .26), rnd.uniform(.07, .17), rnd.uniform(.04, .11)
        m = upright(side, x + along, across, c / 2, w) if walls else on(side, x + along, across, c / 2, w)
        colour = rnd.choice(colours)
        box((a, b, c), m, colour, bevel=.008)
        top = c / 2 + .001
        k = rnd.random()
        if k < .35:
            card(at(m, -a * .15, 0, top), a * .5, b * .5, rnd.choice(['tag0', 'tag1', 'tag2', 'page1', 'patch']))
        elif k < .6:
            for q in range(3):
                rod(m @ Vector(((q - 1) * a * .28, b * .2, top - .002)), m @ Vector(((q - 1) * a * .28, b * .2, top + .012)), .011, 'steel', 'metal', 8)
        elif k < .8:
            box((a * .6, b * .5, .006), at(m, 0, 0, top), 'black', bevel=.002)
            disc(at(m, a * .4, b * .34, top + .001), .005, (.1, .9, .3), 'paint', 8)
        for q in range(rnd.choice([1, 2, 2, 3])):
            here = m @ Vector((rnd.uniform(-.4, .4) * a, -b / 2, 0))
            down = Vector((0, 0, -1)) if walls else (m.to_3x3() @ Vector((rnd.choice([-1, 1]), 0, 0)))
            out = m.to_3x3() @ Vector((0, 0, 1))
            far = here + down * rnd.uniform(.15, .45) + Vector((rnd.uniform(-.2, .2), 0, 0)) - out * c * .45
            if walls:
                far.z = max(far.z, -w + .05)
            hose([here, here + down * .06 + out * .03, here.lerp(far, .6) + out * rnd.uniform(.02, .06), far], rnd.choice([.004, .005, .007]), rnd.choice(['cloth', 'cloth', 'dark', 'rail', 'green', 'cloth']), sides=5, steps=5)


def pockets(m, w=.6, h=.5, colour='blue', nx=4, ny=3):
    """A cloth hung on the wall with a pocket for every tool"""
    box((w, h, .012), at(m, 0, 0, .01), colour, bevel=.004)
    for i in range(nx):
        for j in range(ny):
            x, y = (i + .5) / nx * w - w / 2, (j + .42) / ny * h - h / 2
            box((w / nx * .86, h / ny * .62, .03), at(m, x, y, .026), colour, bevel=.012)
            for q in range(rnd.choice([0, 1, 2, 3])):
                a = m @ Vector((x + (q - 1) * w / nx * .24, y, .03))
                b = m @ Vector((x + (q - 1) * w / nx * .24 + rnd.uniform(-.01, .01), y + h / ny * rnd.uniform(.4, .75), .034))
                rod(a, b, rnd.choice([.004, .007, .01]), rnd.choice(['yellow', 'red', 'steel', 'black', 'orange', 'green']), sides=7)


def plate(m, outline, holes, colour, group='paint', back=False):
    """A flat wall with holes in it: loops of (x, y) in the plane of `m`, which it faces"""
    bm = bmesh.new()
    edges = []
    for loop in (outline, *holes):
        vs = [bm.verts.new((*p, 0)) for p in loop]
        edges += [bm.edges.new((vs[k], vs[(k + 1) % len(vs)])) for k in range(len(vs))]
    bmesh.ops.triangle_fill(bm, edges=edges, use_beauty=True, use_dissolve=False)
    bm.normal_update()
    for f in bm.faces:
        if (f.normal.z < 0) != back:
            f.normal_flip()
    return finish(bm, colour, group, m)


def circle(x, y, r, n=40, turn=0.):
    return [(x + r * math.cos(2 * math.pi * k / n + turn), y + r * math.sin(2 * math.pi * k / n + turn)) for k in range(n)]


def porthole(m, r, deep=.12, frame_='steel', colour='white', strength=.7):
    """A round window in a wall that has a hole of radius r: `m` is in its middle and faces the room"""
    tube(m, [(r + .05, 0), (r + .05, .02), (r + .02, .026), (r, .02), (r, -.01)], frame_, 'metal', 40, smooth=False)
    tube(m, [(r, -.01), (r - .012, -.014), (r - .012, -.03), (r - .03, -.034), (r - .03, -deep)], colour, sides=40, smooth=False)
    tube(m, [(.001, -.05), (r - .02, -.05)], 'white', 'glass', 40)
    for k in range(12):
        a = 2 * math.pi * k / 12
        d = Vector(((r + .036) * math.cos(a), (r + .036) * math.sin(a), 0))
        rod(m @ (d + Vector((0, 0, .018))), m @ (d + Vector((0, 0, .032))), .009, 'steel', 'metal', 8)
    if strength:
        daylight(at(m, 0, 0, -deep), r * 1.7, r * 1.7, strength)


def leaves(m, n=7, size=.1, colour='leaf', up=1.):
    """A small plant growing along the z of `m`"""
    for k in range(n):
        a = 2.4 * k + rnd.uniform(-.3, .3)
        long, wide, rise = size * rnd.uniform(.7, 1.15), size * rnd.uniform(.32, .5), up * rnd.uniform(.5, 1.1)
        rows = []
        for i in range(7):
            t = i / 6
            r = long * math.sin(t * 1.35)
            z = size * rise * (1.25 * t - .75 * t * t) * 1.5
            half = wide * math.sin(math.pi * min(1, t * .92 + .06)) ** .8
            row = []
            for j in range(5):
                s = j / 2 - 1
                ruffle = .012 * math.sin(i * 2.1 + j * 2.6 + k) * abs(s)
                row.append(m @ (Matrix.Rotation(a, 4, 'Z') @ Vector((r, s * half, z + .3 * half * s * s + ruffle))))
            rows.append(row)
        cloth(rows, colour)


# ---------------------------------------------------------------- light, and out to files

def material(name):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    tree = m.node_tree
    bsdf = next(n for n in tree.nodes if n.type == 'BSDF_PRINCIPLED')
    bsdf.inputs['Roughness'].default_value = .35 if name == 'metal' else .6
    kind, _, sheet = name.partition('-')
    if sheet:
        tex, uv = tree.nodes.new('ShaderNodeTexImage'), tree.nodes.new('ShaderNodeUVMap')
        tex.image, uv.uv_map = bpy.data.images.load(atlas.path(sheet), check_existing=True), 'UVMap'
        tree.links.new(uv.outputs[0], tex.inputs[0])
        tree.links.new(tex.outputs['Color'], bsdf.inputs['Base Color'])
        if kind == 'fabric':
            col, both = tree.nodes.new('ShaderNodeVertexColor'), tree.nodes.new('ShaderNodeMixRGB')
            col.layer_name, both.blend_type, both.inputs[0].default_value = 'Color', 'MULTIPLY', 1
            tree.links.new(tex.outputs['Color'], both.inputs[1]), tree.links.new(col.outputs['Color'], both.inputs[2])
            tree.links.new(both.outputs[0], bsdf.inputs['Base Color'])
        if kind == 'glow':
            tree.links.new(tex.outputs['Color'], bsdf.inputs['Emission Color'])
            bsdf.inputs['Emission Strength'].default_value = GLOW
    else:
        col = tree.nodes.new('ShaderNodeVertexColor')
        col.layer_name = 'Color'
        tree.links.new(col.outputs['Color'], bsdf.inputs['Base Color'])
    return m


GLOW = 1.2


def under_cover(o, everything):
    """Which corners of `o` have something else close over them nearly all round"""
    ways = [Vector((math.cos(k * 2.4) * math.sqrt(1 - z * z), math.sin(k * 2.4) * math.sqrt(1 - z * z), z)) for k, z in enumerate(np.linspace(.12, .98, 14))]
    hidden = np.zeros(len(o.data.vertices), bool)
    for k, (v, normal) in enumerate(zip(o.data.vertices, o.data.vertex_normals)):
        if normal.vector.length < .5:
            continue
        m = normal.vector.to_track_quat('Z', 'Y')
        p = v.co + normal.vector * .002
        hidden[k] = sum(everything.ray_cast(p, m @ w, .05)[0] is not None for w in ways) > 11
    return hidden


def light_corners(o, which, everything, samples=128):
    """Cloth has too many folds to be cut up and laid flat: its light is kept at its corners, and shows no seams"""
    mesh = o.data
    spare = mesh.color_attributes.new('bake', 'FLOAT_COLOR', 'POINT')
    mesh.color_attributes.active_color = spare
    for other in bpy.context.selected_objects:
        other.select_set(False)
    o.select_set(True)
    bpy.context.view_layer.objects.active = o
    scene.cycles.samples, before = samples, scene.cycles.samples
    bpy.ops.object.bake(type='DIFFUSE', pass_filter={'DIRECT', 'INDIRECT'}, target='VERTEX_COLORS')
    scene.cycles.samples = before
    n = len(mesh.vertices)
    light, edges = np.empty(n * 4, 'f'), np.empty(len(mesh.edges) * 2, 'i')
    mesh.color_attributes['bake'].data.foreach_get('color', light)
    mesh.edges.foreach_get('vertices', edges)
    light, (a, b) = light.reshape(n, 4)[:, :3], edges.reshape(-1, 2).T
    # Where one layer dips under another its corners are in the dark: they take the light of those next to them instead
    known = ~under_cover(o, everything)
    for _ in range(40):
        near, sure = np.zeros_like(light), np.zeros(n)
        for one, two in ((a, b), (b, a)):
            from_ = known[two]
            np.add.at(near, one[from_], light[two[from_]]), np.add.at(sure, one[from_], 1)
        new = ~known & (sure > 0)
        if not new.any():
            break
        light[new], known = near[new] / sure[new, None], known | new
    count = np.maximum(1, np.bincount(a, minlength=n) + np.bincount(b, minlength=n))[:, None]
    for _ in range(3):      # the grain goes
        near = np.zeros_like(light)
        np.add.at(near, a, light[b]), np.add.at(near, b, light[a])
        light = light * .4 + near / count * .6
    mesh.color_attributes.remove(mesh.color_attributes['bake'])
    kept = mesh.attributes.new(f'_{which.upper()}', 'FLOAT_VECTOR', 'POINT')
    kept.data.foreach_set('vector', np.sqrt(light / 4).clip(0, 1).astype('f').ravel())
    mesh.color_attributes.active_color = mesh.color_attributes['Color']


def turn_out(looks, report=False):
    """Turn round every surface that shows its back to someone floating in the room: light is painted on fronts only, so
    it would be black. `looks` tells where one can be"""
    pieces = [o for name, objects in groups.items() if name != 'glass' for o in objects]
    spots, faces = [], []
    for o in pieces:
        n = len(spots)
        spots += [o.matrix_world @ v.co for v in o.data.vertices]
        faces += [tuple(n + i for i in p.vertices) for p in o.data.polygons]
    everything = BVHTree.FromPolygons(spots, faces)

    def clear(a, b):
        way = b - a
        return everything.ray_cast(a, way.normalized(), way.length - .002)[0] is None
    known = [Vector(a) for a, *_ in looks.values()]
    axis = [Vector((x / 4, y, z)) for x in range(int(min(p.x for p in spots) * 4), int(max(p.x for p in spots) * 4) + 1) for y, z in ((0, .1), (.3, 0), (-.3, 0))]
    eyes = known + [p for p in axis if any(clear(k, p) for k in known)]
    turned = 0
    for o in pieces:
        bm = bmesh.new()
        bm.from_mesh(o.data)
        left, wrong = set(bm.faces), []
        for first in bm.faces:
            if first not in left:
                continue
            left.discard(first)
            part, edge = [first], [first]
            while edge:
                for e in edge.pop().edges:
                    for f in e.link_faces:
                        if f in left:
                            left.discard(f), part.append(f), edge.append(f)
            size = sum(f.calc_area() for f in part)
            if size < .0005:
                continue
            front = back = 0
            for f in sorted(part, key=lambda f: -f.calc_area())[:400][::max(1, min(len(part), 400) // 24)]:
                n = o.matrix_world.to_3x3() @ f.normal
                middle = o.matrix_world @ f.calc_center_median()
                for p in (middle, *(middle.lerp(o.matrix_world @ v.co, .8) for v in list(f.verts)[:4] if f.calc_area() > .01)):
                    for eye in eyes:
                        way = eye - p
                        if way.length < 3 and clear(eye, p):
                            seen = f.calc_area() * n.dot(way.normalized())
                            front, back = front + max(0, seen), back + max(0, -seen)
            if back > 3 * front:
                wrong += part
                turned += 1
                if report:
                    at_ = sum((o.matrix_world @ f.calc_center_median() for f in part), Vector()) / len(part)
                    print('turned', [round(x, 2) for x in at_], f'{size * 1e4:.0f} cm2', len(part), 'faces', round(front / back, 2), next(k for k, v in groups.items() if o in v))
        if wrong:
            bmesh.ops.reverse_faces(bm, faces=wrong)
            bm.to_mesh(o.data)
        bm.free()
    print('turned round', turned, 'of what shows its back, seen from', len(eyes), flush=True)


def join(name, objects):
    for o in bpy.context.selected_objects:
        o.select_set(False)
    for o in objects:
        o.select_set(True)
    bpy.context.view_layer.objects.active = objects[0]
    if len(objects) > 1:
        bpy.ops.object.join()
    obj = bpy.context.view_layer.objects.active
    obj.name = obj.data.name = name
    obj.data.materials.clear()
    obj.data.materials.append(material(name))
    return obj


def write(out, place, looks, size=1536, samples=64, sky=False, hull=(), look=None):
    """Join what was made, put it where it belongs, paint the light on it and write it all to `out`.
    `sky` lights the daylight picture from an Earth that fills everything below the horizon, past the boxes in `hull`"""
    tuck_in()
    turn_out(looks)
    meshes = {name: join(name, objects) for name, objects in groups.items()}
    print('triangles', {k: sum(len(p.vertices) - 2 for p in o.data.polygons) for k, o in meshes.items()}, flush=True)
    for o in meshes.values():
        o.data.transform(place)
    lights = [o for o in scene.objects if o.type == 'LIGHT']
    for o in lights:
        o.matrix_world = place @ o.matrix_world
    glass = meshes.pop('glass', None)       # clear: it takes no part in the light
    if glass:
        glass.hide_render = True
    for size_, at_ in hull:
        bpy.ops.mesh.primitive_cube_add(size=1, location=at_)
        bpy.context.object.scale = size_

    scene.render.engine = 'CYCLES'
    scene.cycles.device = 'CPU'
    scene.cycles.samples = samples
    scene.cycles.max_bounces, scene.cycles.diffuse_bounces = 8, 6
    scene.cycles.caustics_reflective = scene.cycles.caustics_refractive = False
    scene.cycles.sample_clamp_indirect = 4
    world = scene.world = bpy.data.worlds.new('sky')
    world.use_nodes = True
    tree = world.node_tree
    background = next(n for n in tree.nodes if n.type == 'BACKGROUND')
    background.inputs['Color'].default_value = (.82, .92, 1, 1)
    background.inputs['Strength'].default_value = 0
    # The Earth fills everything below its horizon, 20 degrees under the level
    coords, split, less = tree.nodes.new('ShaderNodeTexCoord'), tree.nodes.new('ShaderNodeSeparateXYZ'), tree.nodes.new('ShaderNodeMath')
    less.operation, less.inputs[1].default_value = 'LESS_THAN', -.34
    tree.links.new(coords.outputs['Generated'], split.inputs[0])
    tree.links.new(split.outputs['Z'], less.inputs[0])

    def shine(which):
        """Only the station's lamps, only the Earth, or both"""
        for link in list(background.inputs['Strength'].links):
            tree.links.remove(link)
        if sky and which != 'lamps':
            tree.links.new(less.outputs[0], background.inputs['Strength'])
        for o in lights:
            o.hide_render = which != 'both' and not o.name.startswith(which)
        for name, o in meshes.items():
            if name.startswith('glow'):
                bsdf = next(n for n in o.data.materials[0].node_tree.nodes if n.type == 'BSDF_PRINCIPLED')
                bsdf.inputs['Emission Strength'].default_value = 0 if which == 'earth' else GLOW

    if look is not None:
        cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam'))
        cam.data.lens_unit, cam.data.angle, cam.data.clip_start = 'FOV', math.radians(95), .02
        scene.collection.objects.link(cam)
        scene.camera = cam
        scene.render.resolution_x, scene.render.resolution_y = 768, 480
        scene.cycles.samples, scene.cycles.use_denoising = 12, True
        scene.cycles.max_bounces = 4
        scene.view_settings.view_transform = 'AgX'
        shine('both')
        for name, (a, b, *up) in looks.items():
            if look and name not in look:
                continue
            a, b = place @ Vector(a), place @ Vector(b)
            cam.matrix_world = frame(a, a - b, place.to_3x3() @ Vector(up[0] if up else (0, 0, 1)))
            scene.render.filepath = os.path.join(out, f'look-{name}.png')
            bpy.ops.render.render(write_still=True)
        return

    # A second set of places on a picture, one for every face, for the light
    for o in bpy.context.selected_objects:
        o.select_set(False)
    fabrics = [meshes.pop(name) for name in list(meshes) if name.startswith('fabric')]
    if fabrics:
        solid = [*fabrics, *(o for name, o in meshes.items() if name != 'glass')]
        first = np.cumsum([0, *(len(o.data.vertices) for o in solid)])
        everything = BVHTree.FromPolygons([v.co.copy() for o in solid for v in o.data.vertices], [[int(k) + i for i in p.vertices] for k, o in zip(first, solid) for p in o.data.polygons])
    for o in meshes.values():
        o.data.uv_layers.new(name='Light')
        o.data.uv_layers.active = o.data.uv_layers['Light']
        o.select_set(True)
    bpy.context.view_layer.objects.active = meshes['paint']
    bpy.ops.object.mode_set(mode='EDIT')
    bpy.ops.mesh.select_all(action='SELECT')
    bpy.ops.uv.smart_project(angle_limit=math.radians(60), island_margin=.001, area_weight=0, correct_aspect=False, scale_to_bounds=False)
    bpy.ops.object.mode_set(mode='OBJECT')
    for which in ('lamps', *(['earth'] if sky or any(o.name.startswith('earth') for o in lights) else [])):
        shine(which)
        image = bpy.data.images.new(which, size, size, float_buffer=True, alpha=False)
        for o in meshes.values():
            nodes = o.data.materials[0].node_tree.nodes
            node = nodes.get('light') or nodes.new('ShaderNodeTexImage')
            node.name, node.image = 'light', image
            nodes.active = node
        bpy.ops.object.bake(type='DIFFUSE', pass_filter={'DIRECT', 'INDIRECT'}, margin=6, use_clear=True)
        image.filepath_raw, image.file_format = os.path.join(out, f'{which}.exr'), 'OPEN_EXR'
        image.save()
        if fabrics:
            for fabric in fabrics:
                light_corners(fabric, which, everything)
                fabric.select_set(False)
            for o in meshes.values():
                o.select_set(True)
            bpy.context.view_layer.objects.active = meshes['paint']
        print('baked', which, flush=True)
    # Only what the page reads goes along: a colour or a place on the sheet, and the way a shiny thing faces
    if glass:
        glass.select_set(True)
    for fabric in fabrics:
        fabric.select_set(True)
        if '-' not in fabric.name:
            fabric.data.uv_layers.remove(fabric.data.uv_layers['UVMap'])
    for name, o in meshes.items():
        if '-' in name:
            o.data.color_attributes.remove(o.data.color_attributes[0])
        else:
            o.data.uv_layers.remove(o.data.uv_layers['UVMap'])
    bpy.ops.export_scene.gltf(
        filepath=os.path.join(out, 'room.glb'), use_selection=True, export_format='GLB', export_materials='NONE',
        export_vertex_color='ACTIVE', export_yup=True, export_normals=True, export_tangents=False, export_attributes=True,
    )


def place(origin, ahead, up=(0, 1, 0)):
    """Where a room is: the middle of its way in, on NASA's model (x to port, y away from the Earth, z ahead), and which way it runs"""
    x, y, z = origin
    along, top = Vector((ahead[0], -ahead[2], ahead[1])), Vector((up[0], -up[2], up[1]))
    m = Matrix((along, top.cross(along), top)).transposed().to_4x4()
    m.translation = Vector((x - 2.34, -(z + 4.45), y - 1.86))
    return m
