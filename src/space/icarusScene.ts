import feathersUrl from './feathers.webp';
import { add, by, cross, loadFigure, posed, product, spin, unit, type Figure, type Pose, type V3 } from './icarusBody';
import * as gls from './icarusShaders';
import { SUN } from './sunShader';

/*
 * The fall of Icarus, a film of 10.6 seconds (BURN_MS in SpaceView.tsx). A wing sweeps over us and blots out the light;
 * when it has passed there is a black sky, the Sun burning in it, and Icarus before it, seen only by the light behind
 * him. His wings catch fire from the tips and blow away as embers. He hangs there, then falls back upon us: for a moment
 * he covers the Sun, and it breaks out from behind him. Everything is a function of the seconds since it began: WAY is
 * his path, `stand` his pose, `feathers` his wings, and `draw` develops the picture. Lengths on screen are points from
 * the middle, up is up.
 */
const { EYE } = gls;
const smooth = (a: number, b: number, v: number) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
/** Always the same luck, so it always plays the same */
const luck = (n: number) => { const v = Math.sin(n * 127.1 + 11.7) * 43758.5453; return v - Math.floor(v); };

/** Seconds, then where he is on the screen (parts of the half screen), how near, and how he is rolled, leaning and turned */
const WAY = [
  [-0.5, -0.9, -4.6, 930, -0.5, -0.9, 0.3],
  [0.25, -0.35, -1.7, 900, -0.42, -0.95, 0.25],
  [0.85, -0.12, -0.5, 800, -0.3, -0.95, 0.2],
  [1.5, -0.02, -0.22, 560, -0.2, -0.85, 0.12],
  [2.5, 0, -0.08, 170, -0.08, -0.6, 0.05],
  [4, 0, -0.05, 0, 0, -0.34, 0],
  [5.6, 0.01, -0.02, -40, 0.05, -0.26, -0.05],
  [7.2, 0.02, 0, -30, 0.03, -0.12, -0.1],
  [8.2, 0.01, 0.02, 20, 0.02, 0.15, -0.08],
  [9.1, 0, -0.1, 520, 0.3, 0.42, 0],
  [9.7, 0.04, -0.6, 900, 0.46, 0.6, 0.05],
  [10.2, 0.25, -2.6, 965, 0.55, 0.6, 0.1],
  [10.8, 0.3, -5, 990, 0.5, 0.4, 0.1],
];
/** Between those, without a corner */
function way(t: number) {
  let i = 1;
  while (i < WAY.length - 3 && t > WAY[i + 1][0]) i++;
  const [a, b, c, d] = [WAY[i - 1], WAY[i], WAY[i + 1], WAY[i + 2]];
  const span = c[0] - b[0];
  const q = Math.min(1, Math.max(0, (t - b[0]) / span));
  return b.map((v, k) => {
    const m = ((c[k] - a[k]) / (c[0] - a[0])) * span;
    const n = ((d[k] - v) / (d[0] - b[0])) * span;
    return (2 * q ** 3 - 3 * q * q + 1) * v + (q ** 3 - 2 * q * q + q) * m + (3 * q * q - 2 * q ** 3) * c[k] + (q ** 3 - q * q) * n;
  });
}

/** His wings' beat: strong strokes that slow into a glide, a struggle as they burn, then nothing */
function stroke(t: number) {
  const beat = 6.283 * (3.1 * (1 - Math.exp(-t / 1.7)) + 0.16 * t);
  const glide = Math.sin(beat) * mix(0.62, 0.16, smooth(1.6, 3.2, t));
  const struggle = Math.sin(t * 8.5) * 0.3 + Math.sin(t * 13.1 + 1) * 0.12;
  return mix(mix(glide, struggle, smooth(4.7, 5.6, t)), 0, smooth(6.7, 7.5, t));
}

interface Feather { side: number; s: number; row: number; kind: number; long: number; fire: number; seed: number; torn: number }
/** From the long flight feathers behind to the small ones that cover the arm, four rows on each side */
const FEATHERS: Feather[] = [27, 27, 30, 32].flatMap((count, row) => Array.from({ length: count }, (_, i) => {
  const s = i / (count - 1);
  return [-1, 1].map((side) => {
    const seed = row * 100 + i * 2 + (side > 0 ? 1 : 0);
    const long = [mix(0.62, 1.25, s ** 1.5) * (s > 0.96 ? 0.94 : 1), mix(0.42, 0.62, s), mix(0.27, 0.38, s), mix(0.17, 0.22, s)][row] * (0.95 + luck(seed) * 0.1);
    // The tips catch first, and the fire runs in along the arm
    const fire = 4.35 + (1 - s) * 1.95 + row * 0.12 + (luck(seed + 9) - 0.5) * 0.75;
    return { side, s, row, kind: row === 0 ? (s > 0.55 ? 0 : 1) : row === 1 ? 1 : 2, long, fire, seed, torn: row < 2 && luck(seed + 4) > 0.8 ? fire - 0.25 : 99 };
  });
})).flat();
const BURNS = 1.25;
const EMBERS = 15000;
const DUST = 900;
const DROPS = 150;

/** All of him at a moment, `W` and `H` being half the screen */
function stand(figure: Figure, t: number, W: number, H: number) {
  const [, sx, sy, z, roll, lean, yaw] = way(t);
  const size = Math.min(W * 0.72, H * 0.66);
  const near = EYE / (EYE - z);
  const flap = stroke(t);
  const lag = stroke(t - 0.16);
  const fall = smooth(7.9, 9, t);
  const spent = smooth(6.8, 7.8, t);
  const place: V3 = [(sx * W) / near, (sy * H) / near - flap * size * 0.06, z];
  const turn = product(spin([0, 0, 1], roll), product(spin([1, 0, 0], lean), spin([0, 1, 0], yaw)));
  const X: V3 = [1, 0, 0];
  const arch = 0.1 + 0.2 * spent - 0.5 * fall + flap * 0.12;
  const pose: Pose = {
    spine_01: { turn: spin(X, arch * 0.7) }, spine_02: { turn: spin(X, arch * 0.7) }, spine_03: { turn: spin(X, arch * 0.6) },
    neck_01: { turn: spin(X, 0.1 + 0.18 * spent + 0.35 * fall) }, head: { turn: spin(X, 0.12 + 0.25 * spent + 0.3 * fall) },
  };
  for (const side of [-1, 1]) {
    const l = side < 0 ? '_l' : '_r';
    // The arms: open like the wings they carry, then reaching for the light he is falling from
    const reach = (rise: number, open: number): V3 => [side * Math.cos(rise) * Math.cos(open), Math.sin(rise), Math.cos(rise) * Math.sin(open)];
    const own = Math.sin(t * 5.3 + side) * 0.1 * smooth(4.8, 5.6, t) * (1 - spent);
    const rise = mix(0.5 + 0.1 * flap, 0.55 + side * 0.12, spent) + own;
    const open = mix(flap, -0.12, spent) - 1.05 * fall;
    pose[`clavicle${l}`] = { turn: spin([0, 0, side], 0.12 + rise * 0.25) };
    pose[`upperarm${l}`] = { to: reach(rise, open) };
    pose[`lowerarm${l}`] = { to: reach(mix(rise - 0.3, rise + 0.2, spent), mix(lag * 1.15 - 0.06, -0.3, spent) - 0.95 * fall) };
    pose[`hand${l}`] = { to: reach(mix(rise - 0.62, rise - 0.12, spent), mix(lag * 1.25 - 0.05, -0.25, spent) - 0.7 * fall) };
    for (const [k, f] of ['thumb', 'index', 'middle', 'ring', 'pinky'].entries()) {
      const curl = mix(0.1, 0.16 + 0.07 * k, spent);
      for (const j of ['01', '02', '03']) pose[`${f}_${j}${l}`] = { turn: spin(unit([0, -side * 0.98, 0.2]), k ? curl * side * -side : 0) };
    }
    // The legs trail, one a little bent as sculptors like it; falling, they are the last to follow
    const sway = Math.sin(t * 2.3 + (side > 0 ? 0 : 1.9)) * mix(0.07, 0.24, smooth(4.8, 5.8, t) * (1 - spent));
    const swing = mix(side > 0 ? 0.02 : -0.2, side > 0 ? -0.02 : -0.24, fall) + sway;
    const bend = mix(side > 0 ? 0.16 : 0.62, side > 0 ? 0.22 : 0.7, fall) + Math.abs(sway) * 1.4;
    const leg = (a: number, out: number): V3 => [side * out, -Math.cos(a), Math.sin(a)];
    pose[`thigh${l}`] = { to: leg(swing, mix(0.09, 0.13, fall)) };
    pose[`calf${l}`] = { to: leg(swing + bend, 0.02) };
    pose[`foot${l}`] = { to: leg(swing + bend - 0.35, 0.08) };
  }
  const { skin, spot } = posed(figure, pose);
  /** Along the arm that carries a wing: 0 at the back, 1 at the fingertips */
  const joints = (side: number) => {
    const l = side < 0 ? '_l' : '_r';
    const back = spot(`upperarm${l}`);
    const hand = spot(`hand${l}`);
    return [add(back, [-side * 0.1, 0.0, 0.05]), add(back, [0, 0.02, 0.05]), add(spot(`lowerarm${l}`), [0, 0.01, 0.045]), add(hand, [0, 0, 0.035]), add(hand, unit(add(spot(`middle_03${l}`), hand, -1)), 0.2)];
  };
  return { size, place, turn, skin, near, flap, lag, fall, spent, arms: [joints(-1), joints(1)] };
}
type Stand = ReturnType<typeof stand>;

/** Smoothly through the joints */
function along(p: V3[], s: number): V3 {
  const u = Math.min(0.9999, Math.max(0, s)) * (p.length - 1);
  const i = Math.floor(u);
  const q = u - i;
  const [a, b, c, d] = [p[Math.max(0, i - 1)], p[i], p[i + 1], p[Math.min(p.length - 1, i + 2)]];
  return [0, 1, 2].map((k) => 0.5 * (2 * b[k] + (c[k] - a[k]) * q + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * q * q + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * q ** 3)) as V3;
}

/** Each feather's foot, its way across and its way along, on the screen; 15 numbers each, as FEATHER_V takes them */
const EACH = 15;
function feathers(t: number, him: Stand, into: Float32Array) {
  const { size, place, turn } = him;
  const push = him.flap - him.lag;
  FEATHERS.forEach((f, i) => {
    const arm = him.arms[f.side < 0 ? 0 : 1];
    // The flight feathers grow closer together at the hand
    const s = f.s ** 0.86;
    const foot = along(arm, s);
    const out = unit(add(along(arm, s + 0.06), along(arm, s - 0.06), -1));
    const down = unit(add([0, -1, 0], out, out[1]));
    // Folded in along the body, spread like fingers at the tip
    const fan = mix(1.74, -0.06, smooth(0.1, 1.06, f.s) ** 1.25) - f.row * 0.2 * (1 - f.s * 0.6) + (luck(f.seed + 3) - 0.5) * 0.05;
    const shake = smooth(4.4, 5.4, t) * Math.sin(t * 31 + f.seed * 2) * 0.05;
    const up = unit(add([out[0] * Math.cos(fan + shake), out[1] * Math.cos(fan + shake), out[2] * Math.cos(fan + shake)], down, Math.sin(fan + shake)));
    let face = unit(cross(out, down).map((v) => v * -f.side) as V3);
    // Each lies a little over the next
    face = unit(add(face, cross(up, face), 0.1 * f.side));
    // The innermost go under his back
    const at = add(add(add(foot, face, 0.006 + f.row * 0.013), up, -0.03), [0, 0, -0.13], 1 - smooth(0.22, 0.6, f.s));
    let [p, x, y] = [add(place, by(turn, at), size), by(turn, cross(up, face)), by(turn, up)];
    let burn = Math.max(0, (t - f.fire) / BURNS);
    let bend = -0.1 * push * f.s - 0.05 + (f.row ? 0 : 0.07 * f.s);
    if (t > f.torn) {
      // Some are torn off whole, and tumble at us
      const a = t - f.torn;
      const [r1, r2, r3] = [luck(f.seed + 21), luck(f.seed + 33), luck(f.seed + 47)];
      const k = size / 200;
      const m = product(spin(unit([r1 - 0.5, r2 - 0.5, 0.4]), a * (1.2 + 2.4 * r3) * (r1 > 0.5 ? 1 : -1)), spin([1, 0, 0], a * (r2 - 0.4) * 3));
      p = add(p, [k * (f.side * (50 + 90 * r1) * a + Math.sin(a * 2.6 + r3 * 6) * 24 * a), k * ((50 - 130 * r2) * a - 14 * a * a), k * (70 * a + (60 + 420 * r3 * r3) * a * a)]);
      x = by(m, x);
      y = by(m, y);
      burn = Math.max(0, (a - 0.5) * (0.12 + 0.4 * r2));
      bend = 0.14 * Math.sin(a * 3 + r1 * 6);
    }
    const hot = smooth(3, 6, t) * (0.5 + 0.5 * luck(f.seed + 8));
    into.set([...p, ...x, ...add([0, 0, 0], y, f.long * size), f.kind, bend, Math.min(2, burn), luck(f.seed + 5), t > f.torn ? -0.01 : [0.12, 0.22, 0.34, 0.5][f.row] + (1 - f.s) * 0.16, hot], i * EACH);
  });
}

export function makeIcarus(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext('webgl2', { alpha: true, antialias: false, powerPreference: 'high-performance' });
  if (!gl || !(gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float'))) return null;
  gl.getExtension('OES_texture_float_linear');
  const build = (vertex: string, fragment: string) => {
    const program = gl.createProgram();
    for (const [type, code] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, code);
      gl.compileShader(s);
      gl.attachShader(program, s);
    }
    gl.bindAttribLocation(program, 0, 'corner');
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(`Icarus could not be drawn: ${gl.getProgramInfoLog(program)} ${gl.getAttachedShaders(program)!.map((s) => gl.getShaderInfoLog(s)).join(' ')}`);
    const known = new Map<string, WebGLUniformLocation | null>();
    return { program, u: (name: string) => { if (!known.has(name)) known.set(name, gl.getUniformLocation(program, name)); return known.get(name)!; } };
  };
  type Program = ReturnType<typeof build>;
  const sunP = build(gls.SUN_V, SUN);
  const bodyP = build(gls.BODY_V.replace(' point; ', ' corner; ').replaceAll('point.', 'corner.'), gls.BODY_F);
  const featherP = build(gls.FEATHER_V, gls.FEATHER_F);
  const emberP = build(gls.EMBER_V, gls.EMBER_F);
  const [stageP, brightP, shaftP, downP, upP, filmP] = [gls.STAGE_F, gls.BRIGHT_F, gls.SHAFT_F, gls.DOWN_F, gls.UP_F, gls.FILM_F].map((f) => build(gls.SCREEN_V, f));

  const buffer = (data: BufferSource | number, kind: number = gl.ARRAY_BUFFER, use: number = gl.STATIC_DRAW) => {
    const b = gl.createBuffer();
    gl.bindBuffer(kind, b);
    if (typeof data === 'number') gl.bufferData(kind, data, use);
    else gl.bufferData(kind, data, use);
    return b;
  };
  const take = (at: number, count: number, stride = 0, from = 0, every = 0) => {
    gl.enableVertexAttribArray(at);
    gl.vertexAttribPointer(at, count, gl.FLOAT, false, stride * 4, from * 4);
    gl.vertexAttribDivisor(at, every);
  };
  const square = buffer(new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]));
  const flat = gl.createVertexArray();
  gl.bindVertexArray(flat);
  gl.bindBuffer(gl.ARRAY_BUFFER, square);
  take(0, 2);

  // A feather is a strip of ten steps
  const strip = gl.createVertexArray();
  gl.bindVertexArray(strip);
  buffer(new Float32Array(Array.from({ length: 11 }, (_, i) => [-1, i / 10, 1, i / 10]).flat()));
  take(0, 2);
  const plume = new Float32Array(FEATHERS.length * EACH);
  const plumeB = buffer(plume.byteLength, gl.ARRAY_BUFFER, gl.DYNAMIC_DRAW);
  [[1, 3, 0], [2, 3, 3], [3, 3, 6], [4, 4, 9], [5, 2, 13]].forEach(([at, count, from]) => take(at, count, EACH, from, 1));

  const specks = EMBERS + DUST + DROPS;
  const spray = gl.createVertexArray();
  gl.bindVertexArray(spray);
  gl.bindBuffer(gl.ARRAY_BUFFER, square);
  take(0, 2);
  const speckB = buffer(specks * 36);
  take(1, 4, 9, 0, 1);
  take(2, 4, 9, 4, 1);
  take(3, 1, 9, 8, 1);

  let figure: Figure | null = null;
  let gone = false;
  const skinned = gl.createVertexArray();
  loadFigure().then((f) => {
    if (gone) return;
    gl.bindVertexArray(skinned);
    buffer(new Uint8Array(f.data, f.start, f.points * 20));
    const n = f.points;
    for (const at of [0, 1, 2, 3]) gl.enableVertexAttribArray(at);
    gl.vertexAttribPointer(0, 4, gl.SHORT, true, 0, 0);
    gl.vertexAttribPointer(1, 4, gl.BYTE, true, 0, n * 8);
    gl.vertexAttribIPointer(2, 4, gl.UNSIGNED_BYTE, 0, n * 12);
    gl.vertexAttribPointer(3, 4, gl.UNSIGNED_BYTE, true, 0, n * 16);
    buffer(new Uint8Array(f.data, f.start + n * 20, f.corners * 2), gl.ELEMENT_ARRAY_BUFFER);
    gl.bindVertexArray(null);
    figure = f;
    light();
  }, () => {});

  const feather = gl.createTexture();
  let painted = false;
  const img = new Image();
  img.onload = () => {
    if (gone) return;
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, feather);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    painted = true;
  };
  img.src = feathersUrl;

  interface Plate { frame: WebGLFramebuffer; texture: WebGLTexture; w: number; h: number }
  const plates: Plate[] = [];
  const plate = (w: number, h: number): Plate => {
    [w, h] = [Math.max(2, Math.round(w)), Math.max(2, Math.round(h))];
    const texture = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA16F, w, h);
    for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
    const frame = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, frame);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0);
    const p = { frame, texture, w, h };
    plates.push(p);
    return p;
  };
  /** Where he is drawn: several samples a point, so that his outline is clean */
  let fine: { frame: WebGLFramebuffer; stores: WebGLRenderbuffer[] } | null = null;
  let set!: { sun: Plate; him: Plate; stage: Plate; shafts: Plate[]; down: Plate[]; up: Plate[] };

  let W = 1;
  let H = 1;
  let dpr = 1;
  /** A device that can't keep up draws it on fewer points */
  let ease = 1;
  let late = 0;
  let last = 0;

  /** Where and when every ember leaves the feather it was part of */
  function light() {
    if (!figure || W < 2) return;
    const data = new Float32Array(specks * 9);
    const step = 0.05;
    const wings = new Map<number, Float32Array>();
    const wing = (k: number) => {
      let w = wings.get(k);
      if (!w) {
        w = new Float32Array(plume.length);
        feathers(k * step, stand(figure!, k * step, W, H), w);
        wings.set(k, w);
      }
      return w;
    };
    // Longer feathers give more of them
    const share = FEATHERS.flatMap((f, i) => (f.torn < 99 ? [] : Array.from({ length: Math.ceil(f.long * 20) }, () => i)));
    for (let i = 0; i < EMBERS; i++) {
      const [r1, r2, r3, r4] = [luck(i + 0.1), luck(i + 0.37), luck(i + 0.61), luck(i + 0.83)];
      const n = share[Math.floor(r1 * share.length)];
      const f = FEATHERS[n];
      const up = r2;
      const born = f.fire + BURNS * (0.12 + 0.72 * (1 - up)) + (r3 - 0.5) * 0.22;
      const w = wing(Math.round(born / step));
      const q = n * EACH;
      const side = (r4 - 0.5) * 0.14 * f.long;
      const size = Math.hypot(w[q + 6], w[q + 7], w[q + 8]) / f.long;
      for (let k = 0; k < 3; k++) data[i * 9 + k] = w[q + k] + w[q + 6 + k] * up + w[q + 3 + k] * side * size;
      data.set([born, luck(i + 7.3), luck(i + 3.9), r3, luck(i + 5.5), 0], i * 9 + 3);
    }
    for (let i = EMBERS; i < EMBERS + DUST; i++) {
      data.set([(luck(i) * 2 - 1) * W * 1.3, (luck(i + 0.5) * 2 - 1) * H * 1.3, luck(i + 0.7) * 700 - 200, luck(i + 0.2) * 5 - 5, luck(i + 0.9), luck(i + 1.3), luck(i + 1.7), luck(i + 2.1), 1], i * 9);
    }
    for (let i = EMBERS + DUST; i < specks; i++) {
      const born = 3.6 + 3.6 * luck(i + 0.3) ** 0.8;
      const him = stand(figure, born, W, H);
      const p = add(him.place, by(him.turn, along(him.arms[luck(i) > 0.5 ? 0 : 1], luck(i + 0.6))), him.size);
      data.set([...p, born, luck(i + 0.9), luck(i + 1.3), luck(i + 1.7), luck(i + 2.1), 2], i * 9);
    }
    gl!.bindBuffer(gl!.ARRAY_BUFFER, speckB);
    gl!.bufferData(gl!.ARRAY_BUFFER, data, gl!.STATIC_DRAW);
  }

  function size() {
    canvas.width = Math.round(W * 2 * dpr * ease);
    canvas.height = Math.round(H * 2 * dpr * ease);
    for (const p of plates) { gl!.deleteFramebuffer(p.frame); gl!.deleteTexture(p.texture); }
    plates.length = 0;
    if (fine) { gl!.deleteFramebuffer(fine.frame); fine.stores.forEach((s) => gl!.deleteRenderbuffer(s)); }
    const [w, h] = [canvas.width, canvas.height];
    set = {
      sun: plate(w, h), him: plate(w, h), stage: plate(w, h),
      shafts: [plate(w / 3, h / 3), plate(w / 3, h / 3)],
      down: [2, 4, 8, 16, 32].map((k) => plate(w / k, h / k)), up: [2, 4, 8, 16].map((k) => plate(w / k, h / k)),
    };
    const frame = gl!.createFramebuffer();
    gl!.bindFramebuffer(gl!.FRAMEBUFFER, frame);
    const most = Math.min(4, (gl!.getInternalformatParameter(gl!.RENDERBUFFER, gl!.RGBA16F, gl!.SAMPLES) as Int32Array)[0] ?? 0);
    const stores = [[gl!.RGBA16F, gl!.COLOR_ATTACHMENT0], [gl!.DEPTH_COMPONENT24, gl!.DEPTH_ATTACHMENT]].map(([format, to]) => {
      const s = gl!.createRenderbuffer();
      gl!.bindRenderbuffer(gl!.RENDERBUFFER, s);
      gl!.renderbufferStorageMultisample(gl!.RENDERBUFFER, most, format, w, h);
      gl!.framebufferRenderbuffer(gl!.FRAMEBUFFER, to, gl!.RENDERBUFFER, s);
      return s;
    });
    fine = { frame, stores };
  }

  return {
    get ready() { return painted && !!figure; },
    resize(w: number, h: number) {
      [W, H] = [w / 2, h / 2];
      dpr = Math.min(1.8, window.devicePixelRatio || 1);
      size();
      light();
    },
    draw(t: number) {
      late = t - last > 0.037 && t - last < 1 ? late + 1 : Math.max(0, late - 0.5);
      last = t;
      if (late > 9 && ease > 0.5) {
        ease *= 0.78;
        late = 0;
        size();
      }
      const him = figure && painted ? stand(figure, t, W, H) : null;
      const [w, h] = [canvas.width, canvas.height];
      const small = Math.min(W, H);

      // The Sun swells all the while. It is steadier than he is: we barely sway
      const middle = [Math.sin(t * 0.7) * small * 0.012, small * 0.03 + Math.sin(t * 0.9 + 1) * small * 0.012];
      const radius = Math.min(W * 0.62, H * 0.5) * mix(0.86, 1.12, smooth(0, 9, t));
      const sun: V3 = [middle[0] * 1.9, middle[1] * 1.9, -900];
      const out = smooth(9.78, 10.25, t);
      const power = mix(2.6, 3.1, smooth(3, 8, t)) + out * 14;

      const pass = (p: Program, to: Pick<Plate, 'frame' | 'w' | 'h'> | null, textures: Record<string, WebGLTexture>, numbers: Record<string, number | number[]>, over = false) => {
        gl.bindFramebuffer(gl.FRAMEBUFFER, to?.frame ?? null);
        gl.viewport(0, 0, to?.w ?? w, to?.h ?? h);
        gl.useProgram(p.program);
        Object.entries(textures).forEach(([name, x], i) => {
          gl.activeTexture(gl.TEXTURE0 + i);
          gl.bindTexture(gl.TEXTURE_2D, x);
          gl.uniform1i(p.u(name), i);
        });
        for (const [name, v] of Object.entries({ screen: [W, H], ...numbers })) {
          if (typeof v === 'number') gl.uniform1f(p.u(name), v);
          else if (v.length === 2) gl.uniform2fv(p.u(name), v);
          else if (v.length === 3) gl.uniform3fv(p.u(name), v);
          else gl.uniformMatrix3fv(p.u(name), false, v);
        }
        if (over) return;
        gl.bindVertexArray(flat);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      };
      gl.disable(gl.BLEND);
      gl.disable(gl.DEPTH_TEST);
      const spun = t * 0.004;
      pass(sunP, set.sun, {}, { middle, radius, shown: 1, mapped: 0, pale: 0, time: t * 2, east: [Math.cos(spun), 0, Math.sin(spun)], side: [Math.sin(spun), 0, -Math.cos(spun)], pole: [0, 1, 0] });

      gl.bindFramebuffer(gl.FRAMEBUFFER, fine!.frame);
      gl.viewport(0, 0, w, h);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      if (him && figure) {
        const onto = { frame: fine!.frame, w, h };
        gl.enable(gl.DEPTH_TEST);
        const shine = power * (1 - 0.55 * smooth(8.9, 9.6, t) * (1 - out));
        pass(bodyP, onto, {}, { place: him.place, wind: [0.02 * Math.sin(t * 2.1), mix(-0.02, 0.06, him.fall), mix(0.04, -0.03, him.fall)], reach: figure.reach, size: him.size, time: t, turn: him.turn, sun, power: shine, glow: smooth(4.8, 6, t) * (1 - 0.8 * smooth(6.8, 8.4, t)) * (0.8 + 0.2 * Math.sin(t * 17)) * 1.5 }, true);
        gl.uniformMatrix4fv(bodyP.u('bones'), false, him.skin);
        gl.bindVertexArray(skinned);
        gl.drawElements(gl.TRIANGLES, figure.corners, gl.UNSIGNED_SHORT, 0);
        if (t < 9.2) {
          feathers(t, him, plume);
          gl.bindBuffer(gl.ARRAY_BUFFER, plumeB);
          gl.bufferSubData(gl.ARRAY_BUFFER, 0, plume);
          pass(featherP, onto, { map: feather }, { sun, power: shine, radius, time: t }, true);
            gl.enable(gl.SAMPLE_ALPHA_TO_COVERAGE);
          gl.bindVertexArray(strip);
          gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 22, FEATHERS.length);
          gl.disable(gl.SAMPLE_ALPHA_TO_COVERAGE);
        }
        gl.disable(gl.DEPTH_TEST);
      }
      gl.bindFramebuffer(gl.READ_FRAMEBUFFER, fine!.frame);
      gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, set.him.frame);
      gl.blitFramebuffer(0, 0, w, h, 0, 0, w, h, gl.COLOR_BUFFER_BIT, gl.NEAREST);

      pass(stageP, set.stage, { sunlight: set.sun.texture, him: set.him.texture }, { middle, radius, power, time: t, crown: 1 });
      pass(brightP, set.shafts[0], { stage: set.stage.texture, him: set.him.texture }, { middle, radius });
      const eye = [middle[0] / W / 2 + 0.5, middle[1] / H / 2 + 0.5];
      const run = 0.92;
      [run / 8, run / 64, run / 512].forEach((step_, i) => pass(shaftP, set.shafts[(i + 1) % 2], { from: set.shafts[i % 2].texture }, { sun: eye, step_ }));

      // What flies is light alone, added to the picture
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE);
      pass(emberP, set.stage, {}, { time: t, unit: him ? him.size / 200 : 1, sun }, true);
      gl.bindVertexArray(spray);
      if (figure) gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, specks);
      gl.disable(gl.BLEND);

      let from = set.stage;
      for (const d of set.down) { pass(downP, d, { from: from.texture }, { dot_: [1 / from.w, 1 / from.h] }); from = d; }
      for (let i = set.up.length - 1; i >= 0; i--) { pass(upP, set.up[i], { from: from.texture, over: set.down[i].texture }, { dot_: [1 / from.w, 1 / from.h], much: 0.9 }); from = set.up[i]; }

      // The eye is dazzled at first, and again when the Sun breaks out
      const expose = mix(1.5, 0.95, smooth(0.7, 2.2, t));
      pass(filmP, null, { stage: set.stage.texture, shafts: set.shafts[1].texture, bloom: from.texture, him: set.him.texture }, { expose, shaft: mix(0.6, 0.9, smooth(2, 5, t)) + out * 1.5, time: t, cover: smooth(0.3, 0.95, t), white: smooth(9.95, 10.5, t) ** 2 });
    },
    dispose() {
      gone = true;
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    },
  };
}
