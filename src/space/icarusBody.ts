import file from './icarusBody.bin?url';

/*
 * The body of Icarus (icarusScene.ts): MakeHuman's, which is public domain, readied by scripts/icarus-body.py. Its
 * bones are turned here by pointing them somewhere. Measures are metres from his hips: up is his head, forward his back.
 */
export type V3 = [number, number, number];
export const add = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
export const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export const unit = (a: V3): V3 => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
/** `m` is column by column, as the graphics chip wants it */
export const by = (m: number[], p: V3): V3 => [m[0] * p[0] + m[3] * p[1] + m[6] * p[2], m[1] * p[0] + m[4] * p[1] + m[7] * p[2], m[2] * p[0] + m[5] * p[1] + m[8] * p[2]];
export const product = (a: number[], b: number[]) => [0, 3, 6].flatMap((i) => by(a, [b[i], b[i + 1], b[i + 2]]));
/** About an axis */
export function spin(k: V3, a: number) {
  const [x, y, z] = k;
  const [c, s] = [Math.cos(a), Math.sin(a)];
  const q = 1 - c;
  return [c + x * x * q, y * x * q + z * s, z * x * q - y * s, x * y * q - z * s, c + y * y * q, z * y * q + x * s, x * z * q + y * s, y * z * q - x * s, c + z * z * q];
}
/** The shortest turn from one way to another */
function towards(a: V3, b: V3) {
  const k = cross(a, b);
  const s = Math.hypot(...k);
  return s < 1e-6 ? [1, 0, 0, 0, 1, 0, 0, 0, 1] : spin(unit(k), Math.atan2(s, dot(a, b)));
}

interface Bone { name: string; parent: number; head: V3; tail: V3 }
export interface Figure { reach: number; points: number; corners: number; bones: Bone[]; data: ArrayBuffer; start: number }

let waiting: Promise<Figure> | null = null;
export const loadFigure = () => (waiting ??= fetch(file).then(async (r) => {
  if (!r.ok) throw new Error('No Icarus');
  const data = await r.arrayBuffer();
  const long = new DataView(data).getUint32(0, true);
  const { reach, points, corners, bones } = JSON.parse(new TextDecoder().decode(new Uint8Array(data, 4, long)));
  return { reach, points, corners, data, start: 4 + long, bones: bones.map(([name, parent, ...p]: [string, number, ...number[]]) => ({ name, parent, head: p.slice(0, 3), tail: p.slice(3) })) as Bone[] };
}).catch((e) => {
  waiting = null;
  throw e;
}));

/** Where a bone is made to point, or how far it is turned from where the one before it leaves it */
export type Pose = Record<string, { to: V3 } | { turn: number[] }>;

export function posed(figure: Figure, pose: Pose) {
  const turns: number[][] = [];
  const heads: V3[] = [];
  const skin = new Float32Array(figure.bones.length * 16);
  figure.bones.forEach((b, i) => {
    const up = figure.bones[b.parent];
    let turn = up ? turns[b.parent] : [1, 0, 0, 0, 1, 0, 0, 0, 1];
    const head = up ? add(heads[b.parent], by(turn, add(b.head, up.head, -1))) : b.head;
    const p = pose[b.name];
    if (p) turn = 'to' in p ? product(towards(by(turn, unit(add(b.tail, b.head, -1))), unit(p.to)), turn) : product(p.turn, turn);
    turns.push(turn);
    heads.push(head);
    const at = add(head, by(turn, b.head), -1);
    skin.set([turn[0], turn[1], turn[2], 0, turn[3], turn[4], turn[5], 0, turn[6], turn[7], turn[8], 0, ...at, 1], i * 16);
  });
  const spot = (name: string): V3 => heads[figure.bones.findIndex((b) => b.name === name)];
  return { skin, spot };
}
