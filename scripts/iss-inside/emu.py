"""Cut NASA's spacesuit down to what the rooms need: python emu.py IN.glb scripts/iss-inside/emu.npz

IN is `3D Models/Extravehicular Mobility Unit/Extravehicular Mobility Unit.glb` of github.com/nasa/NASA-3D-Resources
("free and without copyright") with its Draco packing undone. It has 343,000 triangles, half of them in its lamps, and
wears a jetpack. What comes out has some 20,000, stands in the frame of suits.py (x to its left, y up, z out of its
chest) and is in pieces named PART.COLOUR: corners in tenths of a millimetre, and triangles.
"""
import math
import sys

import bpy
import bmesh  # comes with bpy, so after it
import numpy as np
from mathutils import Matrix, Vector
from mathutils.bvhtree import BVHTree

SRC, OUT = sys.argv[1:3]
PAINT = {'emusuit4_justbody_blinn3SG': 'visor', 'lambert4SG': 'band', 'blinn2SG': 'black', 'emusuit5_blinn2SG': 'black', 'blinn12SG': 'black',
         'lambert7SG': 'panel', 'blinn3SG': 'lamp', 'emusuit5_blinn3SG': 'lamp', 'blinn1SG': 'lamp', 'lambert3SG': 'lamp'}


def part(lo, hi, n):
    """Which part of the suit a piece of n faces belongs to, or None for the jetpack with its arms and sticks"""
    c = (lo + hi) / 2
    x = abs(c.x)
    if lo.z < -.41 or (x > .36 and c.z < -.05 and c.y < .3) or (c.z < -.3 and hi.y < -.2) or lo.y < -.3 < hi.y < 0 or n < 5:
        return None
    if hi.y < -.47 and x > .02:
        return 'leg'
    sleeve = max(hi.x, -lo.x) > .335        # what is nearer than that is the ring round the armhole, and stays where it is
    if x > .24 and hi.y < .3:
        return 'hand' if hi.y < -.04 else 'arm' if sleeve else 'body'
    if x > .13 and hi.y < .36 and lo.y > -.05 and hi.x - lo.x < .4 and lo.z < 0:
        return 'arm' if sleeve else 'body'
    if lo.y > .23:
        return 'head'
    return 'body' if n > 3500 and hi.y - lo.y > .5 else 'pack' if hi.z < 0 else 'chest'


bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=SRC)
scene = bpy.context.scene
whole = next(o for o in scene.objects if o.type == 'MESH')
stuff = [m.name.split(':')[1].replace('emusuit21_', '') for m in whole.data.materials]
bm = bmesh.new()
bm.from_mesh(whole.data)
# It looks a little to one side; once that is undone its middle is at x = .048
turn = Matrix.Rotation(math.atan2(.105, .37), 4, 'Z')
stand = Matrix(((-1, 0, 0, .048), (0, 0, 1, -1.39), (0, 1, 0, .16), (0, 0, 0, 1)))
bm.transform(stand @ turn @ whole.matrix_world)
bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-5)

pieces, seen = [], set()
for first in bm.faces:
    if first in seen:
        continue
    seen.add(first)
    piece, edge = [], [first]
    while edge:
        f = edge.pop()
        piece.append(f)
        for g in {g for e in f.edges for g in e.link_faces} - seen:
            seen.add(g)
            edge.append(g)
    pieces.append(piece)

kept, placed = [], {}
for piece in sorted(pieces, key=len, reverse=True):
    vs = list({v for f in piece for v in f.verts})
    lo, hi = (Vector([pick(v.co[i] for v in vs) for i in range(3)]) for pick in (min, max))
    kinds = [stuff[f.material_index] for f in piece]
    colour = PAINT.get(max(set(kinds), key=kinds.count), 'cloth')
    where, key = part(lo, hi, len(piece)), tuple(round(v, 2) for v in (*lo, *hi))
    # Much of it is there twice, and suits.py makes plainer lamps
    if where is None or colour == 'lamp' or 'jetpack2SG' in kinds or abs(placed.get(key, -9) - len(piece)) < 5:
        continue
    placed[key] = len(piece)
    if len(piece) == 400 and where == 'hand':
        continue                            # the jetpack's sticks
    kept.append((f'{where}.{colour}', piece, vs, (hi - lo).length))

# Layers of cloth lie over one another: what no ray gets out from is left out
spots = {v: k for k, v in enumerate(dict.fromkeys(v for _, _, vs, _ in kept for v in vs))}
tree = BVHTree.FromPolygons([v.co.copy() for v in spots], [[spots[v] for v in f.verts] for _, piece, _, _ in kept for f in piece])
ways = [Vector((math.cos(k * 2.4) * math.sqrt(1 - z * z), math.sin(k * 2.4) * math.sqrt(1 - z * z), z)) for k, z in enumerate(np.linspace(-.97, .97, 40))]


def shows(piece):
    some = piece[::max(1, len(piece) // 80)]
    return sum(any(tree.ray_cast(f.calc_center_median() + w * .0015, w)[0] is None for w in ways) for f in some) / len(some)


out = {}
for name, piece, vs, length in kept:
    seen_ = shows(piece)
    if seen_ < .12:
        print('under another', name, len(piece), round(seen_, 2))
        continue
    small = length < .1
    ratio = 1 if name[:4] == 'body' else 90 / len(piece) if small and len(piece) > 200 else 2000 / len(piece) if len(piece) > 4000 else .5 if len(piece) > 600 else 1
    new = bmesh.new()
    corner = {v: new.verts.new(v.co) for v in vs}
    for f in piece:
        if new.faces.get([corner[v] for v in f.verts]) is None:
            new.faces.new([corner[v] for v in f.verts]).smooth = True
    mesh = bpy.data.meshes.new('piece')
    inner = [k for k, v in enumerate(new.verts) if not v.is_boundary]
    new.to_mesh(mesh)
    obj = bpy.data.objects.new('piece', mesh)
    scene.collection.objects.link(obj)
    if ratio < 1:
        obj.vertex_groups.new(name='inner').add(inner, 1, 'REPLACE')
        less = obj.modifiers.new('less', 'DECIMATE')
        less.ratio, less.vertex_group, less.vertex_group_factor = ratio, 'inner', 10     # hems stay as they are
        bpy.context.view_layer.update()
        obj.data = bpy.data.meshes.new_from_object(obj.evaluated_get(bpy.context.evaluated_depsgraph_get()))
        obj.modifiers.clear()
    print(name, len(piece), '->', len(obj.data.polygons), round(seen_, 2))
    out.setdefault(name, []).append(obj)

packed = {}
for name, objects in out.items():
    corners, triangles = [], []
    for o in objects:
        o.data.calc_loop_triangles()
        first = len(corners)
        corners += [v.co[:] for v in o.data.vertices]
        triangles += [[first + v for v in t.vertices] for t in o.data.loop_triangles]
    packed[name + ':corners'] = np.round(np.array(corners) * 1e4).astype('int16')
    packed[name + ':triangles'] = np.array(triangles, 'uint16')
    print(name, len(triangles))
np.savez_compressed(OUT, **packed)
