"""Makes src/space/icarusBody.bin: the body of Icarus (icarusScene.ts), from MakeHuman's own body, which is CC0.

    pip download anny==0.6.2 --no-deps      # carries MakeHuman's data; unzip the wheel
    python3 scripts/icarus-body.py <unzipped>/anny/data/mpfb2 src/space/icarusBody.bin

A young athlete, with a short cloth from MakeHuman's skirt and curls of our own. In the file: a line of JSON (its length
first, padded to 4 bytes) with the bones and the counts, then positions, normals, bones, weights, part and triangles.
Places are in metres from his hips: up is his head, and he looks away from us.
"""
import gzip, json, math, struct, sys
import numpy as np

src, out = sys.argv[1:3]
verts, faces, group = [], {}, None
for line in open(f'{src}/3dobjs/base.obj'):
    w = line.split()
    if not w: continue
    if w[0] == 'v': verts.append([float(x) for x in w[1:4]])
    elif w[0] == 'g': group = w[1]
    elif w[0] == 'f': faces.setdefault(group, []).append([int(x.split('/')[0]) - 1 for x in w[1:]])
v = np.array(verts)

def target(name, much):
    for line in gzip.open(f'{src}/targets/macrodetails/{name}.target.gz', 'rt'):
        w = line.split()
        if len(w) == 4 and w[0] != '#': v[int(w[0])] += much * np.array([float(x) for x in w[1:]])
target('caucasian-male-young', 1)
target('universal-male-young-maxmuscle-averageweight', .72)
target('universal-male-young-averagemuscle-averageweight', .28)
target('proportions/male-young-maxmuscle-averageweight-idealproportions', .8)

rig = json.load(open(f'{src}/rigs/standard/rig.game_engine.json'))
rig = rig.get('bones', rig)
weights = json.load(open(f'{src}/rigs/standard/weights.game_engine.json'))['weights']
def place(end):
    if end['strategy'] == 'CUBE': return v[sorted({i for f in faces[end['cube_name']] for i in f})].mean(0)
    if end['strategy'] == 'VERTEX': return v[end['vertex_index']]
    if end['strategy'] == 'MEAN': return v[end['vertex_indices']].mean(0)
    raise SystemExit(end)
names = []
def walk(parent):
    for n, b in rig.items():
        if (b.get('parent') or '') == parent: names.append(n); walk(n)
walk('')
heads = np.array([place(rig[n]['head']) for n in names]); tails = np.array([place(rig[n]['tail']) for n in names])

W = np.zeros((len(v), len(names)))
for n, list_ in weights.items():
    if n in names:
        for i, w in list_: W[i, names.index(n)] = w

body = faces['body']; cloth = faces['helper-skirt']
# A short cloth, cut slanting across the thighs: what hangs lower goes, and the edge is drawn up to the line
hip = heads[names.index('pelvis')][1]
hem = lambda p: hip - 2.6 - .16 * p[0]
cloth = [f for f in cloth if any(v[i][1] > hem(v[i]) for i in f)]
for i in {i for f in cloth for i in f}: v[i][1] = max(v[i][1], hem(v[i]))
print(names, len(body), len(cloth))
tris, part = [], np.zeros(len(v), int)
for f in body + cloth:
    for k in range(1, len(f) - 1): tris.append((f[0], f[k], f[k + 1]))
part[sorted({i for f in cloth for i in f})] = 1
# How far down the cloth, for the wind
used = sorted({i for t in tris for i in t}); at = {i: k for k, i in enumerate(used)}
P = v[used]; T = np.array([[at[i] for i in t] for t in tris]); W = W[used]; part = part[used]

# Curls: little springs all over the scalp, standing away from it
top = P[:, 1].max(); head = names.index('head'); rng = np.random.default_rng(7)
def normals(P, T):
    n = np.zeros_like(P); f = np.cross(P[T[:, 1]] - P[T[:, 0]], P[T[:, 2]] - P[T[:, 0]])
    for k in range(3): np.add.at(n, T[:, k], f)
    return n / np.maximum(np.linalg.norm(n, axis=1, keepdims=True), 1e-9)
N = normals(P, T)
scalp = np.array(sorted({i for f in faces['helper-hair'] for i in f}))
H = v[scalp]; mid = np.array([0, H[:, 1].max() - 1.0, H[:, 2].mean()])
near = [i for i in range(len(P)) if part[i] == 0 and P[i, 1] > top - 1.75 and W[i, head] > .5
        # not the face, not the ears
        and not (P[i, 2] > mid[2] + .28 and P[i, 1] < top - .62) and not (abs(P[i, 0]) > .62 and P[i, 1] < top - .9 and P[i, 2] > mid[2] - .25)]
pick = []
for i in rng.permutation(near):
    if N[i] @ (P[i] - mid) > 0 and all(np.linalg.norm(P[i] - P[j]) > .125 for j in pick): pick.append(i)
newP, newT = [], []
for i in pick:
    n = N[i]; a = np.cross(n, [0, 1, .3]); a /= np.linalg.norm(a); b = np.cross(n, a)
    big = rng.uniform(.085, .14); turn = rng.uniform(0, 6.28); steps, sides = 11, 4
    lay = a * math.cos(turn) + b * math.sin(turn); other = np.cross(n, lay)
    line = []
    for s in range(steps):
        q = s / (steps - 1); ang = q * 6.28 * 1.35
        r = big * (1 - .45 * q)
        line.append(P[i] + n * (.02 + r + r * -math.cos(ang) + q * .05) + lay * r * math.sin(ang) + other * (q - .4) * .15 + np.array([0, -.09, 0]) * q)
    base = len(P) + len(newP)
    for s in range(steps):
        d = line[min(s + 1, steps - 1)] - line[max(s - 1, 0)]; d /= np.linalg.norm(d)
        x = np.cross(d, other + n * .2); x /= np.linalg.norm(x); y = np.cross(d, x)
        thick = .058 * math.sin(math.pi * min(1, .28 + .72 * s / (steps - 1)) ** .8) + .008
        for k in range(sides):
            g = 6.2832 * k / sides; newP.append(line[s] + (x * math.cos(g) + y * math.sin(g)) * thick)
            if s: 
                p, q_ = base + (s - 1) * sides, base + s * sides; k2 = (k + 1) % sides
                newT += [(p + k, q_ + k, q_ + k2), (p + k, q_ + k2, p + k2)]
P = np.vstack([P, newP]); T = np.vstack([T, newT]); part = np.concatenate([part, np.full(len(newP), 2)])
Wh = np.zeros((len(newP), W.shape[1])); Wh[:, head] = 1; W = np.vstack([W, Wh])
N = normals(P, T)

hips = heads[names.index('pelvis')]; tall = top - P[part == 0][:, 1].min(); scale = 1.8 / tall
def ours(p): p = (p - hips) * scale; return p * np.array([-1, 1, -1])
P, heads, tails = ours(P), ours(heads), ours(tails); N = N * np.array([-1, 1, -1])
order = np.argsort(-W, axis=1)[:, :4]; w4 = np.take_along_axis(W, order, 1)
print('unweighted', int((w4.sum(1) < .01).sum()))
low = w4.sum(1) < .01; w4[low, 0] = 1; order[low, 0] = names.index('pelvis')
w4 /= w4.sum(1, keepdims=True); w8 = np.round(w4 * 255).astype(int); w8[:, 0] += 255 - w8.sum(1)
reach = float(np.abs(P).max())
info = json.dumps({'reach': round(reach, 5), 'points': len(P), 'corners': len(T) * 3,
  'bones': [[n, names.index(rig[n]['parent']) if rig[n].get('parent') else -1, *[round(float(x), 4) for x in (*heads[k], *tails[k])]] for k, n in enumerate(names)]}, separators=(',', ':')).encode()
info += b' ' * (-len(info) % 4)
four = lambda a, s: np.hstack([a, np.zeros((len(a), 1), a.dtype)]).astype(s)
with open(out, 'wb') as f:
    f.write(struct.pack('<I', len(info))); f.write(info)
    f.write(np.hstack([np.round(P / reach * 32767), part[:, None]]).astype('<i2').tobytes())
    f.write(four(np.round(N * 127), 'i1').tobytes()); f.write(order.astype('u1').tobytes()); f.write(w8.astype('u1').tobytes())
    f.write(T.astype('<u2').tobytes())
print(len(P), 'points', len(T), 'triangles', len(pick), 'curls')
