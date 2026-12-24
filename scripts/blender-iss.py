"""Turn NASA's detailed ISS model into public/space/iss.glb, light enough for a phone.

Source: nasa/NASA-3D-Resources, "3D Models/International Space Station (ISS) (D) (IGOAL)/
International Space Station (ISS).glb" (96 MB, 2.7 million triangles, Draco compressed).

    blender -b --factory-startup --python-exit-code 1 --python scripts/blender-iss.py -- \
        SOURCE.glb public/space/iss.glb [PREVIEW_DIR]

The result uses the frame of src/space/iss.ts (metres, +Z forward, +Y away from Earth, +X port,
centred on the origin). Each part is one node whose name and `part` extra match iss.ts, so
three.js finds them in `userData.part`. It needs no decoder files: KHR_mesh_quantization and
WebP textures are both read by three's GLTFLoader as it is.
"""
import json
import math
import struct
import sys

import bmesh
import bpy
import numpy as np
from mathutils import Matrix, Vector

SOURCE, OUT, *REST = sys.argv[sys.argv.index('--') + 1:]
PREVIEWS = REST[0] if REST else None

TRIANGLES = 112_000  # to aim at; the limit is 200,000
TEXTURE = 512
INCH = 0.0254
SMALLEST = 1.4  # metres: loose pieces smaller than this are dropped

# Rounded parts keep smooth normals. The rest is boxes and flat panels: leaving their normals out
# saves a third of the file, and three.js then shades them flat.
ROUNDED = {'Unity', 'Destiny', 'Harmony', 'Columbus', 'Kibo', 'Tranquility', 'Cupola', 'Leonardo',
           'BEAM', 'Quest', 'Zarya', 'Zvezda', 'Poisk', 'Nauka', 'Prichal', 'Rassvet'}

# The robot arm is thin and jointed: cut like the rest it falls apart into loose tubes.
ARM_SMALLEST = 0.25
ARM_RATIO = 0.18 # of its triangles, at least

# Too fine to see at phone size, or a logo.
DROP = ('handrail', 'connector', 'logo', 'decal', 'sticker', 'strap', 'target', 'lettering')

PARTS = {
    'Main truss': 'The backbone, about 94 m long. It holds the big solar wings and the radiators.',
    'Solar wings P6': 'The outermost port pair of wings, with newer roll-out arrays laid over some.',
    'Solar wings P4': 'An inner port pair of wings, with newer roll-out arrays laid over some.',
    'Solar wings S4': 'An inner starboard pair of wings, with newer roll-out arrays laid over them.',
    'Solar wings S6': 'The outermost starboard pair of wings, with newer roll-out arrays laid over some.',
    'Radiators': 'White panels that shed the heat of the whole station into space.',
    'Unity': 'Node 1, the first American piece, launched in 1998.',
    'Destiny': 'The American laboratory.',
    'Harmony': 'Node 2, where the European and Japanese labs and the US ships dock.',
    'Columbus': "Europe's laboratory.",
    'Kibo': "Japan's laboratory, the largest module, with a porch for experiments open to space.",
    'Tranquility': 'Node 3: life support, exercise machines and the way into the Cupola.',
    'Cupola': 'The seven-window dome that looks straight down at Earth.',
    'Leonardo': 'A storage module, once a cargo carrier flown in the Space Shuttle.',
    'BEAM': 'A test room made of fabric that was inflated in orbit in 2016.',
    'Quest': 'The airlock used for spacewalks.',
    'Canadarm2': "Canada's 17 m robot arm. It moves cargo, ships and astronauts around.",
    'Zarya': 'The very first module, launched by Russia in November 1998.',
    'Zvezda': 'The Russian service module: living quarters and engines.',
    'Poisk': 'A small Russian docking port and airlock.',
    'Nauka': 'The newest Russian laboratory, launched in 2021, with the European robot arm.',
    'Prichal': 'A ball-shaped docking hub with room for more Russian ships.',
    'Rassvet': 'A small Russian module for storage and docking.',
}

# Source object name -> part. The nearest listed ancestor of a mesh wins.
SOURCE_PARTS = {
    'P1_Radiator': 'Radiators', 'S1_Radiator': 'Radiators',
    'Truss_P6': 'Solar wings P6', 'Truss_P4': 'Solar wings P4', 'Truss_P5': 'Solar wings P4',
    'Truss_S4': 'Solar wings S4', 'Truss_S5': 'Solar wings S4', 'Truss_S6': 'Solar wings S6',
    'Truss_P1': 'Main truss', 'Truss_P3': 'Main truss', 'Truss_S0': 'Main truss',
    'Truss_S1': 'Main truss', 'Truss_S3': 'Main truss', 'Z1': 'Main truss',
    'MT_Location': 'Main truss', 'AMS': 'Main truss',
    'ELC_1': 'Main truss', 'ELC_2': 'Main truss', 'ELC_3': 'Main truss', 'ELC_4': 'Main truss',
    'ESP1': 'Main truss', 'ESP2': 'Main truss', 'ESP3': 'Main truss',
    'SSRMS_Base': 'Canadarm2', 'SPDM_LEE_Base': 'Canadarm2',
    'Node1': 'Unity', 'PMA1': 'Unity', 'USLab': 'Destiny',
    'Node2': 'Harmony', 'PMA2': 'Harmony', 'PMA3': 'Harmony',
    'Columbus': 'Columbus', 'JEM_PM': 'Kibo', 'JEM_PS': 'Kibo', 'JEM_EF': 'Kibo',
    'Node3': 'Tranquility', 'Bishop_Airlock': 'Tranquility', 'Cupola': 'Cupola',
    'PMM': 'Leonardo', 'BEAM': 'BEAM', 'Airlock': 'Quest',
    'Zarya_FGB': 'Zarya', 'Zvezda_SM': 'Zvezda', 'MRM2': 'Poisk', 'MLM': 'Nauka',
    'MRM1': 'Rassvet', 'Russian_RSNode_DockingModule': 'Prichal',
}

# NASA's insignia may not be reused, so it is painted out. Fractions of the texture from its top left.
LOGOS = {
    'Airlock_Diffuse': (0.675, 0.615, 0.815, 0.755),
    'Node1_Diffuse': (0.685, 0.490, 0.752, 0.555),
    'Node2_Node3_Diffuse': (0.287, 0.403, 0.404, 0.524),
    'PMM_Diffuse': (0.552, 0.426, 0.673, 0.549),
    'USLab_diffuse': (0.870, 0.868, 1.000, 1.000),
}


def paint_out(image, box):
    w, h = image.size
    pixels = np.empty(w * h * 4, np.float32)
    image.pixels.foreach_get(pixels)
    pixels = pixels.reshape(h, w, 4)
    x0, x1 = int(box[0] * w), min(w, math.ceil(box[2] * w))
    y0, y1 = int((1 - box[3]) * h), min(h, math.ceil((1 - box[1]) * h))
    pad = max(2, w // 200)
    ring = np.zeros((h, w), bool)
    ring[max(0, y0 - pad):y1 + pad, max(0, x0 - pad):x1 + pad] = True
    ring[y0:y1, x0:x1] = False
    pixels[y0:y1, x0:x1] = np.median(pixels[ring], axis=0)
    image.pixels.foreach_set(pixels.ravel())
    image.update()
    image.pack()


def part_of(obj):
    while obj:
        if obj.name in SOURCE_PARTS:
            return SOURCE_PARTS[obj.name]
        obj = obj.parent
    return None


def drop_small_pieces(mesh, smallest):
    bm = bmesh.new()
    bm.from_mesh(mesh)
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=0.004)
    seen, doomed = set(), []
    for start in bm.verts:
        if start in seen:
            continue
        seen.add(start)
        island, todo = [], [start]
        while todo:
            v = todo.pop()
            island.append(v)
            for e in v.link_edges:
                other = e.other_vert(v)
                if other not in seen:
                    seen.add(other)
                    todo.append(other)
        lo = [min(v.co[i] for v in island) for i in range(3)]
        hi = [max(v.co[i] for v in island) for i in range(3)]
        if math.dist(lo, hi) < smallest:
            doomed += island
    bmesh.ops.delete(bm, geom=doomed, context='VERTS')
    bmesh.ops.triangulate(bm, faces=bm.faces)
    bm.to_mesh(mesh)
    bm.free()


def triangles(obj):
    return sum(len(p.vertices) - 2 for p in obj.data.polygons)


def simplify_materials():
    """Keep only the colour of each material: the normal and metal maps cost more than they show."""
    for material in bpy.data.materials:
        if not material.use_nodes:
            continue
        nodes = material.node_tree.nodes
        shader = next((n for n in nodes if n.type == 'BSDF_PRINCIPLED'), None)
        if not shader:
            continue
        colour = list(shader.inputs['Base Color'].default_value)
        image = None
        link = shader.inputs['Base Color'].links
        todo = [link[0].from_node] if link else []
        while todo:
            node = todo.pop()
            if node.type == 'TEX_IMAGE':
                image = node.image
                break
            todo += [l.from_node for i in node.inputs for l in i.links]
        nodes.clear()
        shader = nodes.new('ShaderNodeBsdfPrincipled')
        output = nodes.new('ShaderNodeOutputMaterial')
        material.node_tree.links.new(shader.outputs['BSDF'], output.inputs['Surface'])
        shader.inputs['Metallic'].default_value = 0.2
        shader.inputs['Roughness'].default_value = 0.6
        shader.inputs['Base Color'].default_value = colour
        if image:
            texture = nodes.new('ShaderNodeTexImage')
            texture.image = image
            material.node_tree.links.new(texture.outputs['Color'], shader.inputs['Base Color'])
        material.use_backface_culling = False


def build():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=SOURCE)
    bpy.context.view_layer.update()

    for name, box in LOGOS.items():
        paint_out(bpy.data.images[name], box)

    # The source's root mirrors the station. Undo it, which leaves NASA's own frame in inches
    # (X forward, Y starboard, Z towards Earth), then turn that into Blender's frame for a glTF
    # with +X port, +Y up and +Z forward.
    root = next(o for o in bpy.data.objects if o.name == 'SSREF_IGOAL')
    turn = Matrix(((0, -1, 0, 0), (-1, 0, 0, 0), (0, 0, -1, 0), (0, 0, 0, 1)))
    place = turn @ Matrix.Scale(INCH, 4) @ root.matrix_world.inverted()

    kept = []
    for obj in [o for o in bpy.data.objects if o.type == 'MESH']:
        name = obj.name.lower()
        part = part_of(obj)
        if not part or any(word in name for word in DROP):
            continue
        matrix = place @ obj.matrix_world
        mesh = obj.data.copy()
        mesh.transform(matrix)
        if matrix.determinant() < 0:
            mesh.flip_normals()
        kept.append((obj, mesh, part))

    scene = bpy.context.scene
    pieces = []
    for obj, mesh, part in kept:
        drop_small_pieces(mesh, ARM_SMALLEST if part == 'Canadarm2' else SMALLEST)
        if not mesh.polygons:
            continue
        piece = bpy.data.objects.new('piece', mesh)
        piece['piece_of'] = part
        scene.collection.objects.link(piece)
        pieces.append(piece)
    for obj in [o for o in bpy.data.objects if 'piece_of' not in o]:
        bpy.data.objects.remove(obj)

    # Share the triangles out by both size and detail, so big plain shapes keep their form.
    weight = {p: math.sqrt(triangles(p) * sum(f.area for f in p.data.polygons)) for p in pieces}
    ratio = {}
    free, budget = set(pieces), TRIANGLES
    while free:
        scale = budget / sum(weight[p] for p in free)
        full = {p for p in free if weight[p] * scale >= triangles(p)}
        if not full:
            ratio.update({p: weight[p] * scale / triangles(p) for p in free})
            break
        for p in full:
            ratio[p] = 1
            budget -= triangles(p)
        free -= full

    for piece in pieces:
        if piece['piece_of'] == 'Canadarm2':
            ratio[piece] = max(ratio[piece], ARM_RATIO)
        bpy.context.view_layer.objects.active = piece
        if ratio[piece] < 1:
            modifier = piece.modifiers.new('slim', 'DECIMATE')
            modifier.ratio = ratio[piece]
            modifier.use_collapse_triangulate = True
            bpy.ops.object.modifier_apply(modifier=modifier.name)
        mesh = piece.data
        if mesh.has_custom_normals:
            bpy.ops.mesh.customdata_custom_splitnormals_clear()
        mesh.shade_smooth()
        if piece['piece_of'] in ROUNDED:
            mesh.set_sharp_from_angle(angle=math.radians(50))
        while len(mesh.uv_layers) > 1:
            mesh.uv_layers.remove(mesh.uv_layers[-1])
        if mesh.uv_layers:
            mesh.uv_layers[0].name = 'UVMap'  # one name, so that joining keeps them together
        while mesh.color_attributes:
            mesh.color_attributes.remove(mesh.color_attributes[0])

    joined = []
    for part, note in PARTS.items():
        group = [p for p in pieces if p.get('piece_of') == part]
        if not group:
            print('NO SOURCE FOR', part)
            continue
        bpy.ops.object.select_all(action='DESELECT')
        for piece in group:
            piece.select_set(True)
        bpy.context.view_layer.objects.active = group[0]
        if len(group) > 1:
            bpy.ops.object.join()
        obj = bpy.context.view_layer.objects.active
        pieces = [p for p in pieces if p not in group]
        del obj['piece_of']
        obj.name = part
        obj['part'] = {'name': part, 'note': note}
        joined.append(obj)

    corners = [v.co for o in joined for v in o.data.vertices]
    centre = Vector([(min(c[i] for c in corners) + max(c[i] for c in corners)) / 2 for i in range(3)])
    for obj in joined:
        obj.data.transform(Matrix.Translation(-centre))

    simplify_materials()
    for image in bpy.data.images:
        if max(image.size) > TEXTURE:
            k = TEXTURE / max(image.size)
            image.scale(round(image.size[0] * k), round(image.size[1] * k))
            image.pack()

    bpy.ops.export_scene.gltf(
        filepath=OUT, export_format='GLB', export_extras=True, export_yup=True,
        export_image_format='WEBP', export_image_quality=80, export_image_webp_fallback=False,
        export_animations=False, export_skins=False, export_morph=False, export_tangents=False,
        export_cameras=False, export_lights=False, export_draco_mesh_compression_enable=False)


def quantize(path):
    """Store positions in 16 bits, the normals that are kept in 8 and UVs in 16 (KHR_mesh_quantization)."""
    with open(path, 'rb') as f:
        data = f.read()
    length = struct.unpack_from('<I', data, 12)[0]
    gltf = json.loads(data[20:20 + length])
    binary = data[20 + length + 8:]
    kinds = {5121: np.uint8, 5123: np.uint16, 5125: np.uint32, 5126: np.float32}
    widths = {'SCALAR': 1, 'VEC2': 2, 'VEC3': 3, 'VEC4': 4}
    old_views, old_accessors = gltf['bufferViews'], gltf['accessors']

    def read(index):
        accessor = old_accessors[index]
        view = old_views[accessor['bufferView']]
        assert 'byteStride' not in view
        width = widths[accessor['type']]
        start = view.get('byteOffset', 0) + accessor.get('byteOffset', 0)
        array = np.frombuffer(binary, kinds[accessor['componentType']], accessor['count'] * width, start)
        return array.reshape(accessor['count'], width)

    out = bytearray()
    views, accessors = [], []

    def view(raw, **extra):
        while len(out) % 4:
            out.append(0)
        views.append({'buffer': 0, 'byteOffset': len(out), 'byteLength': len(raw), **extra})
        out.extend(raw)
        return len(views) - 1

    def attribute(array, component, kind, normalized=False, bounds=False):
        count, width = array.shape
        stride = (width * array.dtype.itemsize + 3) // 4 * 4
        rows = np.zeros((count, stride // array.dtype.itemsize), array.dtype)
        rows[:, :width] = array
        accessor = {'bufferView': view(rows.tobytes(), byteStride=stride, target=34962),
                    'componentType': component, 'count': count, 'type': kind}
        if normalized:
            accessor['normalized'] = True
        if bounds:
            accessor['min'] = array.min(0).tolist()
            accessor['max'] = array.max(0).tolist()
        accessors.append(accessor)
        return len(accessors) - 1

    def texture_of(material):
        return gltf['materials'][material].get('pbrMetallicRoughness', {}).get('baseColorTexture')

    # Where each material's UVs lie, so that tiled ones fit in 16 bits too.
    span = {}
    for primitive in (p for m in gltf['meshes'] for p in m['primitives']):
        material = primitive['material']
        if texture_of(material):
            uv = read(primitive['attributes']['TEXCOORD_0'])
            lo, hi = span.get(material, (uv.min(0), uv.max(0)))
            span[material] = (np.minimum(lo, uv.min(0)), np.maximum(hi, uv.max(0)))
    for material, (lo, hi) in span.items():
        texture_of(material).setdefault('extensions', {})['KHR_texture_transform'] = {
            'offset': [float(v) for v in lo], 'scale': [float(v) for v in np.maximum(hi - lo, 1e-6)]}

    for node in gltf['nodes']:
        if 'mesh' not in node:
            continue
        assert not {'translation', 'rotation', 'scale', 'matrix'} & set(node)
        primitives = gltf['meshes'][node['mesh']]['primitives']
        positions = [read(p['attributes']['POSITION']) for p in primitives]
        lo = np.min([p.min(0) for p in positions], axis=0)
        hi = np.max([p.max(0) for p in positions], axis=0)
        centre = (lo + hi) / 2
        step = float((hi - lo).max() / 2 / 32767)
        node['translation'] = [float(v) for v in centre]
        node['scale'] = [step] * 3
        for primitive, position in zip(primitives, positions):
            source = primitive['attributes']
            packed = np.round((position - centre) / step).astype(np.int16)
            done = {'POSITION': attribute(packed, 5122, 'VEC3', bounds=True)}
            if node['name'] in ROUNDED:
                normal = np.round(read(source['NORMAL']) * 127).astype(np.int8)
                done['NORMAL'] = attribute(normal, 5120, 'VEC3', normalized=True)
            if primitive['material'] in span:
                lo, hi = span[primitive['material']]
                uv = (read(source['TEXCOORD_0']) - lo) / np.maximum(hi - lo, 1e-6)
                done['TEXCOORD_0'] = attribute(
                    np.round(uv * 65535).astype(np.uint16), 5123, 'VEC2', normalized=True)
            indices = read(primitive['indices'])
            small = len(position) < 65535
            indices = indices.astype(np.uint16 if small else np.uint32)
            accessors.append({'bufferView': view(indices.tobytes(), target=34963),
                              'componentType': 5123 if small else 5125, 'count': len(indices), 'type': 'SCALAR'})
            primitive['attributes'] = done
            primitive['indices'] = len(accessors) - 1

    for image in gltf.get('images', []):
        old = old_views[image['bufferView']]
        start = old.get('byteOffset', 0)
        image['bufferView'] = view(binary[start:start + old['byteLength']])

    gltf['bufferViews'], gltf['accessors'] = views, accessors
    needed = {'KHR_mesh_quantization'} | ({'KHR_texture_transform'} if span else set())
    for key in ('extensionsUsed', 'extensionsRequired'):
        gltf[key] = sorted(set(gltf.get(key, [])) | needed)
    gltf['asset']['copyright'] = 'Model: NASA (3D Resources), simplified for Mundo Parvo'
    while len(out) % 4:
        out.append(0)
    gltf['buffers'] = [{'byteLength': len(out)}]
    text = json.dumps(gltf, separators=(',', ':')).encode()
    text += b' ' * (-len(text) % 4)
    with open(path, 'wb') as f:
        f.write(struct.pack('<III', 0x46546C67, 2, 28 + len(text) + len(out)))
        f.write(struct.pack('<II', len(text), 0x4E4F534A) + text)
        f.write(struct.pack('<II', len(out), 0x004E4942) + out)

    total = sum(accessors[p['indices']]['count'] // 3 for m in gltf['meshes'] for p in m['primitives'])
    print(f'RESULT {total} triangles, {(28 + len(text) + len(out)) / 1e6:.2f} MB, {len(gltf["meshes"])} parts')


def previews(folder):
    """Render the finished file from three sides, to look it over."""
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=OUT)
    scene = bpy.context.scene
    scene.render.engine = 'CYCLES'
    scene.cycles.samples = 24
    scene.render.resolution_x, scene.render.resolution_y = 1600, 1100
    scene.view_settings.view_transform = 'Standard'
    world = scene.world = bpy.data.worlds.new('sky')
    world.use_nodes = True
    background = world.node_tree.nodes['Background']
    background.inputs['Color'].default_value = (0.03, 0.04, 0.07, 1)
    fill = 3
    background.inputs['Strength'].default_value = fill
    sun = bpy.data.objects.new('sun', bpy.data.lights.new('sun', 'SUN'))
    sun.data.energy = 2.6
    sun.rotation_euler = (math.radians(35), math.radians(20), 0)
    scene.collection.objects.link(sun)
    camera = bpy.data.objects.new('camera', bpy.data.cameras.new('camera'))
    scene.collection.objects.link(camera)
    scene.camera = camera
    camera.data.lens = 70
    # Blender's axes here: X port, -Y forward, Z away from Earth.
    views = {'front-above': (0.6, -0.7, 0.55, 230), 'below-aft': (-0.55, 0.75, -0.5, 230),
             'modules': (0.55, -0.6, 0.45, 100)}
    for name, (x, y, z, distance) in views.items():
        away = Vector((x, y, z)).normalized()
        camera.location = away * distance
        camera.rotation_euler = (-away).to_track_quat('-Z', 'Y').to_euler()
        scene.render.filepath = f'{folder}/iss-{name}.png'
        bpy.ops.render.render(write_still=True)


build()
quantize(OUT)
if PREVIEWS:
    previews(PREVIEWS)
