import { seeded } from './clouds';
import { OURS } from './cosmos';
import type { Vec } from './craft';
import { SUN_AT } from './levels';

/*
 * Our galaxy in three dimensions, for a camera that can go anywhere in it. Plain WebGL2, no 3D library.
 * Same shape as the flat picture in cosmos.ts (bar, arms, the Sun's spur), with a thickness added.
 * Soft things (glow, dust, pink nebulae) are flat squares facing us, drawn small and stretched up, since they are
 * blurry anyway. Stars are points, drawn at full sharpness on top.
 * Units: 1 is the radius of the disc, z is up out of it.
 */
const TAU = Math.PI * 2;

export interface Camera {
  /** What we look at */
  at: Vec;
  /** How far from it */
  far: number;
  /** Turned round, and how steeply down (negative is from below), in radians */
  yaw: number;
  pitch: number;
  /** Half the height of the view at distance 1, if not the usual. Small is all but flat */
  lens?: number;
  /** Where `at` lands, in screen pixels right of and below the middle */
  shift?: [number, number];
}

/** Half the height of the view at distance 1 */
export const LENS = Math.tan((50 * Math.PI) / 360);
const smooth = (v: number) => { const t = Math.min(1, Math.max(0, v)); return t * t * (3 - 2 * t); };

/** The camera's place and its three directions */
export function eye({ at, far, yaw, pitch }: Camera) {
  const [cy, sy, cp, sp] = [Math.cos(yaw), Math.sin(yaw), Math.cos(pitch), Math.sin(pitch)];
  const right: Vec = [cy, -sy, 0];
  const up: Vec = [sy * sp, cy * sp, cp];
  const forward: Vec = [sy * cp, cy * cp, -sp];
  return { from: at.map((v, i) => v - forward[i] * far) as Vec, right, up, forward };
}

/** Where a point lands on a screen w by h, in pixels. Null if it is behind us */
export function project(p: Vec, c: Camera, w: number, h: number) {
  const { from, right, up, forward } = eye(c);
  const d = p.map((v, i) => v - from[i]);
  const dot = (a: Vec) => a[0] * d[0] + a[1] * d[1] + a[2] * d[2];
  const z = dot(forward);
  if (z < 0.02) return null;
  const s = h / 2 / (c.lens ?? LENS) / z;
  return { x: w / 2 + dot(right) * s, y: h / 2 - dot(up) * s, far: z };
}

/** Eight numbers each: place, size, colour, strength */
type Cloud = number[];

/** In small steps, so that nothing stutters while it is made */
function* build() {
  const r = seeded(OURS.seed);
  const bell = () => (r() + r() + r() - 1.5) / 1.5;
  const total = OURS.arms.reduce((sum, a) => sum + a.strong, 0);
  const rgb = (s: string) => s.split(',').map((v) => Number(v) / 255);
  const WARM = rgb(OURS.core);
  const BLUE = rgb('104,150,240');
  const PINK = rgb('255,120,175');
  const put = (to: Cloud, p: number[], size: number, c: number[], alpha: number) => to.push(p[0], p[1], p[2], size, c[0], c[1], c[2], alpha);
  /** A spot on one of the arms; `off` shifts it sideways, for the dust along the inner edge */
  const along = (off = 0, tight = 1): [number, number, number] => {
    let pick = r() * total;
    const arm = OURS.arms.find((a) => (pick -= a.strong) <= 0) ?? OURS.arms[0];
    const q = arm.from + (arm.to - arm.from) * r() ** 0.85;
    const a = arm.a + Math.log(q / arm.from) / arm.wind + (bell() * arm.wide * tight + off) * (0.6 + 0.25 / q) + bell() * 0.05;
    const far = q + bell() * 0.02;
    return [Math.cos(a) * far, Math.sin(a) * far, q];
  };
  const anywhere = (): [number, number, number] => {
    const q = Math.sqrt(r()) * 0.98;
    const a = r() * TAU;
    return [Math.cos(a) * q, Math.sin(a) * q, q];
  };
  const [half, turn] = OURS.bar!;
  /** A spot in the bar of old stars, or in the round bulge in the middle */
  const middle = (): Vec => {
    if (r() < 0.55) {
      const [x, y] = [bell() * half * 1.5, bell() * half * 0.45];
      return [x * Math.cos(turn) - y * Math.sin(turn), x * Math.sin(turn) + y * Math.cos(turn), bell() * 0.09];
    }
    return [bell() * 0.22, bell() * 0.22, bell() * 0.15];
  };
  /** The disc is thin, and a little thicker further in */
  const lift = (q: number, by: number) => bell() * by * (1.3 - q);

  // Soft light, kept apart above and below the middle of the disc so that the dust can go between
  const above: Cloud = [];
  const below: Cloud = [];
  const glow = (p: number[], size: number, c: number[], alpha: number) => put(p[2] >= 0 ? above : below, p, size, c, alpha);
  for (let i = 0; i < 2600; i++) {
    const [x, y, q] = along();
    glow([x, y, lift(q, 0.028)], 0.018 + r() ** 2 * 0.06, r() > q * 2.4 - 0.45 ? WARM : BLUE, 0.075 * (1.25 - q));
  }
  for (let i = 0; i < 520; i++) {
    const [x, y, q] = anywhere();
    glow([x, y, lift(q, 0.02)], 0.09 + r() * 0.07, q < 0.45 ? WARM : BLUE, 0.022 * (1.15 - q));
  }
  for (let i = 0; i < 620; i++) {
    const p = middle();
    glow(p, 0.03 + r() * 0.07, WARM, 0.05);
  }
  for (let i = 0; i < 40; i++) glow([bell() * 0.04, bell() * 0.04, bell() * 0.03], 0.05 + r() * 0.08, rgb('255,238,205'), 0.11);

  // Pink clouds where stars are being born
  const nebulae: Cloud = [];
  for (let i = 0; i < 220; i++) {
    const [x, y] = along(0, 0.6);
    put(nebulae, [x, y, bell() * 0.012], 0.005 + r() ** 2 * 0.012, PINK, 0.5);
  }

  // Dark lanes of dust, very flat, along the inner edges
  const dust: Cloud = [];
  for (let i = 0; i < 2100; i++) {
    const [x, y, q] = along(0.17, 0.45);
    put(dust, [x, y, bell() * 0.008], 0.01 + r() * 0.026, [0, 0, 0], 0.17 * (1.15 - q * 0.6));
  }
  for (let i = 0; i < 260; i++) {
    const [x, y, q] = anywhere();
    put(dust, [x, y, bell() * 0.006], 0.03 + r() * 0.04, [0, 0, 0], 0.07 * (1.1 - q));
  }

  const stars: Cloud = [];
  const tint = () => {
    const k = r();
    return k < 0.25 ? rgb('255,230,196') : k < 0.5 ? rgb('255,255,255') : rgb('169,200,255');
  };
  const star = (p: number[], q: number, c = tint()) => {
    const big = r() ** 6;
    put(stars, p, 0.0006 + big * 0.0026, c, (0.25 + r() * 0.75) * (1.1 - Math.min(1, q) * 0.6));
  };
  for (let i = 0; i < 46000; i++) {
    if (i % 3000 === 0) yield;
    const [x, y, q] = along();
    star([x, y, lift(q, 0.032)], q);
  }
  for (let i = 0; i < 30000; i++) {
    if (i % 3000 === 0) yield;
    const [x, y, q] = anywhere();
    star([x, y, lift(q, 0.045)], q);
  }
  for (let i = 0; i < 16000; i++) {
    if (i % 3000 === 0) yield;
    const p = middle();
    star(p, 0.3, r() < 0.7 ? WARM : rgb('255,244,224'));
  }
  // A thin ball of old stars all around, with a few tight clusters in it
  const around = (q: number): number[] => {
    const z = r() * 2 - 1;
    const a = r() * TAU;
    const s = Math.sqrt(1 - z * z);
    return [Math.cos(a) * s * q, Math.sin(a) * s * q, z * q * 0.75];
  };
  for (let i = 0; i < 3500; i++) star(around(0.1 + r() ** 1.6 * 1.3), 0.8);
  for (let i = 0; i < 90; i++) {
    const c = around(0.15 + r() * 0.85);
    for (let k = 0; k < 45; k++) star(around(0.014 * r() ** 2).map((v, j) => v + c[j]), 0.5, rgb('255,238,210'));
  }
  // Thick around the Sun, so that there is something to fly past there
  for (let i = 0; i < 5000; i++) star([SUN_AT[0] + bell() * 0.16, SUN_AT[1] + bell() * 0.16, bell() * 0.05], 0.55);

  // Mixed up, so that any first part of them is a fair sample: all that is drawn when the galaxy is small
  for (let i = stars.length / 8 - 1; i > 0; i--) {
    if (i % 12000 === 0) yield;
    const k = Math.floor(r() * (i + 1));
    for (let j = 0; j < 8; j++) [stars[i * 8 + j], stars[k * 8 + j]] = [stars[k * 8 + j], stars[i * 8 + j]];
  }

  // Stars so far off that they only turn with us
  const sky: Cloud = [];
  for (let i = 0; i < 1400; i++) put(sky, around(1), 0.6 + r() ** 4 * 1.8, tint(), 0.15 + r() * 0.5);

  return { above, below, nebulae, dust, stars, sky };
}

const SOFT_VS = `#version 300 es
layout(location=0) in vec4 place; layout(location=1) in vec4 colour;
uniform vec3 from, right, up, forward; uniform vec2 lens, shift; uniform float weight, glare;
out vec2 spot; out vec4 tone;
void main() {
  vec2 corner = vec2(gl_VertexID & 1, gl_VertexID >> 1) * 2.0 - 1.0;
  vec3 d = place.xyz - from;
  float z = dot(d, forward);
  // What we are about to fly into fades away, so that it never fills the screen
  float near = smoothstep(place.w * 1.5, place.w * 5.0 + 0.04, z);
  spot = corner;
  // The glow in the very middle can be eased off by itself
  tone = vec4(colour.rgb, colour.a * near * weight * mix(glare, 1.0, smoothstep(0.15, 0.45, length(place.xy))));
  gl_Position = near <= 0.0 ? vec4(2.0, 2.0, 2.0, 1.0)
    : vec4((dot(d, right) + corner.x * place.w) / lens.x + shift.x * z, (dot(d, up) + corner.y * place.w) / lens.y + shift.y * z, 0.0, z);
}`;
const SOFT_FS = `#version 300 es
precision mediump float;
in vec2 spot; in vec4 tone; out vec4 paint;
void main() {
  float a = max(0.0, 1.0 - length(spot)) * tone.a;
  paint = vec4(tone.rgb * a, a);
}`;
const STAR_VS = `#version 300 es
layout(location=0) in vec4 place; layout(location=1) in vec4 colour;
uniform vec3 from, right, up, forward; uniform vec2 lens, shift; uniform float px, faint, sky;
out vec4 tone;
void main() {
  vec3 d = place.xyz - from * (1.0 - sky);
  float z = dot(d, forward);
  // px is how many pixels one unit covers at distance 1; the sky's sizes are in points
  float size = sky > 0.5 ? place.w * px : place.w * px / max(z, 0.001);
  float low = sky > 0.5 ? 1.0 : 1.4;
  // Smaller than a pixel: dimmer instead
  float dim = sky > 0.5 ? 1.0 : clamp(size / low, 0.45, 1.0);
  tone = vec4(colour.rgb, colour.a * dim * faint * smoothstep(0.004, 0.03, z));
  gl_PointSize = clamp(size, low, 7.0);
  gl_Position = z <= 0.004 ? vec4(2.0, 2.0, 2.0, 1.0) : vec4(dot(d, right) / lens.x + shift.x * z, dot(d, up) / lens.y + shift.y * z, 0.0, z);
}`;
const STAR_FS = `#version 300 es
precision mediump float;
in vec4 tone; out vec4 paint;
void main() {
  float a = tone.a * clamp(2.0 - length(gl_PointCoord - 0.5) * 3.6, 0.0, 1.0);
  paint = vec4(tone.rgb * a, a);
}`;
const COPY_VS = `#version 300 es
out vec2 uv;
void main() {
  uv = vec2(gl_VertexID & 1, gl_VertexID >> 1) * 2.0;
  gl_Position = vec4(uv * 2.0 - 1.0, 0.0, 1.0);
}`;
const COPY_FS = `#version 300 es
precision mediump float;
in vec2 uv; uniform sampler2D picture; uniform float plain; out vec4 paint;
void main() {
  // The black hole's picture is finished already
  if (plain > 0.5) { paint = texture(picture, uv); return; }
  vec3 c = texture(picture, uv).rgb;
  // Bright places level off instead of turning flat white
  c = 1.0 - exp(-c * 1.25);
  paint = vec4(c, max(c.r, max(c.g, c.b)));
}`;

/*
 * The black hole in the middle, much bigger than it is: at true size it would be nothing at all beside the galaxy.
 * Each pixel follows its ray of light back as the hole bends it (the usual shortcut for a hole that does not spin),
 * so the far side of the glowing gas shows above and below the shadow. Lengths are in radii of the hole itself.
 */
export const HOLE = 0.0008;
const HOLE_FS = `#version 300 es
precision highp float;
in vec2 uv; uniform vec3 from, right, up, forward; uniform vec2 lens, shift; uniform float seconds, appear, behind, tall; out vec4 paint;
float hash(vec3 p) { p = fract(p * 0.3183099 + vec3(0.1, 0.17, 0.23)); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float noise(vec3 p) {
  vec3 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(hash(i), hash(i + vec3(1, 0, 0)), f.x), mix(hash(i + vec3(0, 1, 0)), hash(i + vec3(1, 1, 0)), f.x), f.y),
    mix(mix(hash(i + vec3(0, 0, 1)), hash(i + vec3(1, 0, 1)), f.x), mix(hash(i + vec3(0, 1, 1)), hash(i + vec3(1, 1, 1)), f.x), f.y), f.z);
}
/* The gas is combed into fine lines that follow its turning, of every width: these stand still, as a ring looks the same
 * however it turns. What shows the movement is the light that runs along them: bright streaks going round, faster further in */
/* Where the bending squeezes the gas together, lines finer than a pixel would break up into jagged patterns: they melt into
 * their average instead. blur is how much of the disc one pixel spans there */
float melt(vec3 p, float blur) { return mix(noise(p), 0.5, smoothstep(0.45, 1.1, blur)); }
float lines(float q, float blur) {
  return melt(vec3(q * 2.1, 3.0, 1.0), blur * 2.1) * 0.3 + melt(vec3(q * 5.3, 7.0, 2.0), blur * 5.3) * 0.4 + melt(vec3(q * 11.0, 1.0, 5.0), blur * 11.0) * 0.3;
}
/* x is long soft arcs, y short keen streaks */
vec2 runners(float q, float a, float age, float which, float blur, float swing) {
  float turned = a - age * 5.5 / pow(q, 1.5) + which * 2.4;
  vec2 round = vec2(cos(turned), sin(turned));
  return vec2(melt(vec3(round * 1.4, q * 2.3 + which * 9.0), max(blur * 2.3, swing * 1.4)), melt(vec3(round * 2.6, q * 9.0 + which * 17.0), max(blur * 9.0, swing * 2.6)));
}
/* Left to go on, the faster inside would wind the streaks up ever finer, so two lots take turns, each starting afresh
 * while it is out of sight */
vec2 running(float q, float a, float blur, float swing) {
  float one = fract(seconds / 6.0), two = fract(seconds / 6.0 + 0.5);
  float share = abs(one * 2.0 - 1.0);
  vec2 first = runners(q, a, one * 6.0 - 3.0, 0.0, blur, swing), second = runners(q, a, two * 6.0 - 3.0, 1.0, blur, swing);
  return vec2(mix(first.x, second.x, share), max(smoothstep(0.62, 0.86, first.y) * (1.0 - share), smoothstep(0.62, 0.86, second.y) * share));
}
/* The stars behind, seen along a direction: crowded, as they are in the middle of a galaxy */
vec3 sky(vec3 d) {
  vec3 c = vec3(0.012, 0.018, 0.038) + vec3(0.16, 0.11, 0.07) * exp(-d.z * d.z * 14.0);
  for (int i = 0; i < 2; i++) {
    vec3 q = d * (i == 0 ? 55.0 : 130.0);
    vec3 cell = floor(q);
    float k = hash(cell);
    if (k > 0.82) {
      vec3 spot = cell + 0.25 + 0.5 * vec3(hash(cell + 1.0), hash(cell + 2.0), hash(cell + 3.0));
      float far = length(q - spot);
      float tint = hash(cell + 4.0);
      vec3 colour = tint < 0.4 ? vec3(1.0, 0.84, 0.62) : tint < 0.7 ? vec3(1.0) : vec3(0.7, 0.8, 1.0);
      c += colour * smoothstep(0.24, 0.0, far) * (k - 0.82) * 5.5;
    }
  }
  return c;
}
void main() {
  vec2 s = uv * 2.0 - 1.0 - shift;
  vec3 v = normalize(forward + right * s.x * lens.x + up * s.y * lens.y);
  vec3 p = from;
  // Far out light goes straight, so start where the bending begins
  const float EDGE = 34.0;
  float b = dot(p, v);
  float miss = b * b - dot(p, p) + EDGE * EDGE;
  // Only close in do the stars behind take over from the galaxy
  if (miss <= 0.0) { paint = vec4(sky(v), 1.0) * behind; return; }
  p += v * max(0.0, -b - sqrt(miss));
  vec3 turn = cross(p, v);
  float h2 = dot(turn, turn);
  vec3 lit = vec3(0.0);
  float clear = 1.0;
  bool gone = false;
  // Where the ray goes through the flat ring of hot gas, up to three times, and how squarely that gas comes towards us
  vec3 hits[3] = vec3[3](vec3(0.0), vec3(0.0), vec3(0.0));
  int n = 0;
  for (int i = 0; i < 230; i++) {
    float r = length(p);
    if (r < 1.0) { gone = true; break; }
    if (r > EDGE + 1.0 && dot(p, v) > 0.0) break;
    float step = clamp((r - 0.9) * 0.09, 0.025, 2.0);
    // Half the way, the bend as it is there, then the other half: neighbouring rays stay in step with each other
    vec3 mid = p + v * step * 0.5;
    float m2 = dot(mid, mid);
    v -= 1.5 * h2 * mid / (m2 * m2 * sqrt(m2)) * step;
    vec3 next = mid + v * step * 0.5;
    if (p.z * next.z < 0.0 && n < 3) {
      vec3 hit = mix(p, next, p.z / (p.z - next.z));
      vec3 at = vec3(hit.xy, dot(vec3(-hit.y, hit.x, 0.0), -normalize(v)) / length(hit.xy));
      if (n == 0) hits[0] = at; else if (n == 1) hits[1] = at; else hits[2] = at;
      n++;
    }
    p = next;
  }
  // The gas is painted afterwards, when it can be told how far apart neighbouring pixels landed on it
  for (int i = 0; i < 3; i++) {
    vec3 hit = hits[i];
    float q = length(hit.xy);
    float blur = fwidth(q);
    float swing = length(fwidth(hit.xy / max(q, 0.01)));
    if (q <= 2.6 || q >= 12.0) continue;
    vec2 run = running(q, atan(hit.y, hit.x), blur, swing);
    float line = smoothstep(0.34, 0.7, lines(q, blur) + (run.x - 0.5) * 0.6);
    float reach = smoothstep(2.6, 2.75 + blur, q) * smoothstep(12.0, 6.0, q);
    float body = reach * (0.12 + 0.88 * line);
    vec3 hot = mix(vec3(0.95, 0.3, 0.05), vec3(1.0, 0.64, 0.26), smoothstep(8.5, 5.0, q));
    hot = mix(hot, vec3(1.0, 0.94, 0.82), smoothstep(5.4, 2.9, q));
    // The side coming towards us is brighter
    float coming = 1.0 + 0.55 * hit.z * sqrt(3.0 / q);
    // A keen bright rim where the gas ends on the inside
    float wide = max(0.12, blur);
    float rim = exp(-pow((q - 2.85) / wide, 2.0)) * 0.12 / wide;
    // The last time round is a hair-thin ring already drawn below: only a breath of it here
    float share = i == 2 ? 0.25 : 1.0;
    lit += share * clear * mix(hot, vec3(1.0, 0.9, 0.7), run.y * 0.55) * (body * (0.2 + line * 0.5) + reach * run.y * 2.6 + rim * (0.6 + run.x * 0.6)) * coming * coming * 1.2;
    clear *= 1.0 - share * min(0.92, body + rim * 0.5 + reach * run.y * 0.5);
  }
  if (!gone) {
    lit += clear * behind * sky(normalize(v));
    // Light that went round the hole before reaching us: a hair of a ring just outside the shadow, however close we are
    float passes = sqrt(h2);
    float wide = max(0.035, length(from) * lens.y * 2.0 / tall);
    lit += vec3(1.0, 0.82, 0.55) * exp(-pow((passes - 2.66) / wide, 2.0)) * 0.9;
  }
  // Bright places level off instead of turning flat white
  vec3 c = mix(lit, 1.0 - exp(-lit * 1.3), smoothstep(0.2, 0.7, max(lit.r, lit.g)));
  float solid = gone ? 1.0 : 1.0 - clear * (1.0 - behind);
  paint = vec4(c, solid) * max(appear, behind);
}`;

/*
 * Inside the black hole. Nobody knows what that looks like, so this is ours: down a throat of drawn-out light, faster and
 * faster, from ember to white to blue, until it all shrinks to a point and goes out.
 */
const PLUNGE_FS = `#version 300 es
precision highp float;
in vec2 uv; uniform vec2 lens, shift; uniform float seconds; out vec4 paint;
float hash(vec3 p) { p = fract(p * 0.3183099 + vec3(0.1, 0.17, 0.23)); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float noise(vec3 p) {
  vec3 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(hash(i), hash(i + vec3(1, 0, 0)), f.x), mix(hash(i + vec3(0, 1, 0)), hash(i + vec3(1, 1, 0)), f.x), f.y),
    mix(mix(hash(i + vec3(0, 0, 1)), hash(i + vec3(1, 0, 1)), f.x), mix(hash(i + vec3(0, 1, 1)), hash(i + vec3(1, 1, 1)), f.x), f.y), f.z);
}
void main() {
  float p = seconds;
  vec2 s = (uv * 2.0 - 1.0 - shift) * lens;
  float r = length(s) + 1e-4;
  // How far down the throat we see here, and how far we have come
  float deep = 0.45 / r;
  float come = p * 1.5 + p * p * 7.0;
  float a = atan(s.y, s.x) + deep * 0.22 + p * p * 2.5;
  vec2 round = vec2(cos(a), sin(a));
  float pull = mix(1.6, 0.22, smoothstep(0.1, 0.7, p));
  float broad = noise(vec3(round * 3.0, (deep + come) * pull));
  float fine = noise(vec3(round * 15.0, (deep + come) * pull * 1.4 + 9.0));
  float hair = noise(vec3(round * 42.0, (deep + come) * pull * 0.8 + 20.0));
  float light = smoothstep(0.45, 0.95, broad) * 0.55 + pow(fine, 4.0) * 1.7 + pow(hair, 7.0) * 2.6;
  vec3 ember = mix(vec3(1.0, 0.2, 0.02), vec3(1.0, 0.6, 0.2), fine);
  vec3 cold = mix(vec3(0.24, 0.5, 1.0), vec3(0.95, 0.98, 1.0), smoothstep(0.35, 0.9, fine));
  vec3 c = light * mix(ember, cold, smoothstep(0.42, 0.74, p));
  // Dark down the middle, and coming in from the edges at first
  c *= smoothstep(0.02, 0.5, r) * smoothstep(1.3 - p * 5.0, 1.9 - p * 5.0, r + 0.25);
  c *= 0.75 + p * 1.1;
  // The end: everything draws in to a point
  float end = smoothstep(0.74, 0.95, p);
  float rim = 2.3 * (1.0 - end) * (1.0 - end);
  c *= mix(1.0, smoothstep(rim + 0.02, rim * 0.75, r), step(0.0001, end));
  c += vec3(0.8, 0.9, 1.0) * end * exp(-pow((r - rim) / (0.01 + rim * 0.022), 2.0)) * 1.2;
  c *= 1.0 - smoothstep(0.93, 0.985, p);
  c = 1.0 - exp(-c * 1.5);
  paint = vec4(c, 1.0) * smoothstep(0.02, 0.18, p);
}`;

/** Null if this device can't draw it */
/** `withSky` adds far stars of its own, where there are none behind it */
export function makeGalaxy(canvas: HTMLCanvasElement, withSky = true) {
  const gl = canvas.getContext('webgl2', { antialias: false, alpha: true, powerPreference: 'high-performance' });
  if (!gl) return null;
  const shader = (type: number, source: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, source);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.warn(gl.getShaderInfoLog(s));
    return s;
  };
  const program = (vs: string, fs: string) => {
    const p = gl.createProgram();
    gl.attachShader(p, shader(gl.VERTEX_SHADER, vs));
    gl.attachShader(p, shader(gl.FRAGMENT_SHADER, fs));
    gl.linkProgram(p);
    const at = (n: string) => gl.getUniformLocation(p, n);
    return { p, from: at('from'), right: at('right'), up: at('up'), forward: at('forward'), lens: at('lens'), px: at('px'), weight: at('weight'), glare: at('glare'), seconds: at('seconds'), appear: at('appear'), behind: at('behind'), shift: at('shift'), tall: at('tall'), plain: at('plain'), faint: at('faint'), sky: at('sky') };
  };
  const soft = program(SOFT_VS, SOFT_FS);
  const points = program(STAR_VS, STAR_FS);
  const copy = program(COPY_VS, COPY_FS);
  const hole = program(COPY_VS, HOLE_FS);
  const throat = program(COPY_VS, PLUNGE_FS);
  const dark = gl.createTexture();
  const darkFrame = gl.createFramebuffer();
  let fine: [number, number] = [1, 1];

  const list = (items: Cloud, each: number) => {
    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(items), gl.STATIC_DRAW);
    for (const i of [0, 1]) {
      gl.enableVertexAttribArray(i);
      gl.vertexAttribPointer(i, 4, gl.FLOAT, false, 32, i * 16);
      // Once per square for the soft things, once per point for stars
      gl.vertexAttribDivisor(i, each);
    }
    gl.bindVertexArray(null);
    return { vao, n: items.length / 8 };
  };
  const fill = (data: ReturnType<typeof build> extends Generator<unknown, infer T> ? T : never) => ({
    above: list(data.above, 1),
    below: list(data.below, 1),
    nebulae: list(data.nebulae, 1),
    dust: list(data.dust, 1),
    stars: list(data.stars, 0),
    sky: list(data.sky, 0),
  });
  const work = build();
  let made: ReturnType<typeof fill> | null = null;
  const none = gl.createVertexArray();

  // More room than 0 to 1 for adding up light, where the device allows it
  const deep = !!gl.getExtension('EXT_color_buffer_float');
  const picture = gl.createTexture();
  const frame = gl.createFramebuffer();
  let w = 0;
  let h = 0;
  let small: [number, number] = [1, 1];
  let sharp = 1;

  /** Pixels of the black hole's picture to each point of the screen: fewer if the frames come slowly */
  let detail = 1.75;
  let slow = 0;
  let before = 0;
  const size = (by: number) => {
    fine = [Math.max(1, Math.round(w * by)), Math.max(1, Math.round(h * by))];
    gl.bindTexture(gl.TEXTURE_2D, dark);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, ...fine, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
  };
  /** Only while it fills much of the screen, which is when it costs */
  const pace = (close: boolean) => {
    const now = performance.now();
    const took = now - before;
    before = now;
    slow = close && took < 200 ? Math.max(0, slow + (took > 24 ? 1 : -0.25)) : 0;
    if (slow > 40 && detail > 1) {
      detail -= 0.25;
      slow = 0;
      size(Math.min(detail, sharp));
    }
  };

  const draw = (c: Camera, seconds = 0) => {
    while (!made) step();
    const { above, below, nebulae, dust, stars, sky } = made;
    const { from, right, up, forward } = eye(c);
    const tall = c.lens ?? LENS;
    const lens: [number, number] = [tall * (w / h), tall];
    const shift: [number, number] = c.shift ? [(c.shift[0] * 2) / w, (-c.shift[1] * 2) / h] : [0, 0];
    /** Pixels of the screen for one unit where we look */
    const scale = h / 2 / tall / c.far;
    // The black hole grows out of nothing as we near it, and only close in does its sky take over from the galaxy
    const across = 11 * HOLE * scale;
    const appear = smooth((across - 3) / 27);
    const behind = smooth(Math.log(across / 40) / Math.log(230 / 40));
    pace(behind > 0.3);
    const bind = (s: typeof soft) => {
      gl.useProgram(s.p);
      gl.uniform3fv(s.from, from);
      gl.uniform3fv(s.right, right);
      gl.uniform3fv(s.up, up);
      gl.uniform3fv(s.forward, forward);
      gl.uniform2fv(s.lens, lens);
      gl.uniform2fv(s.shift, shift);
    };
    const add = () => gl.blendFunc(gl.ONE, gl.ONE);
    const over = () => gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    const squares = (l: { vao: WebGLVertexArrayObject; n: number }) => {
      gl.bindVertexArray(l.vao);
      gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, l.n);
    };
    const screen = () => {
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    const fall = () => {
      const middle = project([0, 0, 0], c, w, h);
      // Far off, only the patch around it needs working out
      const reach = middle ? 36 * HOLE * (h / 2 / tall / middle.far) : 0;
      if (appear <= 0 || (behind <= 0 && !middle)) return;
      gl.bindFramebuffer(gl.FRAMEBUFFER, darkFrame);
      gl.viewport(0, 0, ...fine);
      gl.disable(gl.BLEND);
      gl.clear(gl.COLOR_BUFFER_BIT);
      if (behind <= 0 && middle) {
        const by = fine[0] / w;
        const [mx, my] = [middle.x + (c.shift?.[0] ?? 0), middle.y + (c.shift?.[1] ?? 0)];
        gl.enable(gl.SCISSOR_TEST);
        gl.scissor(Math.floor((mx - reach) * by), Math.floor((h - my - reach) * by), Math.ceil(reach * 2 * by), Math.ceil(reach * 2 * by));
      }
      bind(hole);
      gl.uniform3fv(hole.from, from.map((v) => v / HOLE));
      gl.uniform1f(hole.seconds, seconds);
      gl.uniform1f(hole.appear, appear);
      gl.uniform1f(hole.behind, behind);
      gl.uniform1f(hole.tall, fine[1]);
      gl.bindVertexArray(none);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      gl.disable(gl.SCISSOR_TEST);
      gl.enable(gl.BLEND);
      screen();
      over();
      gl.useProgram(copy.p);
      gl.uniform1f(copy.plain, 1);
      gl.bindTexture(gl.TEXTURE_2D, dark);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    gl.enable(gl.BLEND);
    gl.clearColor(0, 0, 0, 0);
    if (behind >= 1) {
      screen();
      gl.clear(gl.COLOR_BUFFER_BIT);
      fall();
      gl.bindVertexArray(null);
      return;
    }
    gl.bindFramebuffer(gl.FRAMEBUFFER, frame);
    gl.viewport(0, 0, ...small);
    gl.clear(gl.COLOR_BUFFER_BIT);
    bind(soft);
    gl.uniform1f(soft.weight, 1);
    // Going into the middle, its glow eases off instead of turning everything white
    gl.uniform1f(soft.glare, Math.min(1, Math.max(0.16, 500 / scale)));
    // Far side of the disc, then the dust in its middle, then the near side
    const [far, near] = from[2] >= 0 ? [below, above] : [above, below];
    add();
    squares(far);
    gl.blendFunc(gl.ZERO, gl.ONE_MINUS_SRC_ALPHA);
    squares(dust);
    add();
    squares(near);
    squares(nebulae);
    // Seen from the side, the dust lies across the near half too: the dark lane along the middle
    const edge = 1 - Math.min(1, Math.abs(forward[2]) / 0.35);
    if (edge > 0) {
      gl.blendFunc(gl.ZERO, gl.ONE_MINUS_SRC_ALPHA);
      gl.uniform1f(soft.weight, edge);
      squares(dust);
    }

    screen();
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.useProgram(copy.p);
    gl.uniform1f(copy.plain, 0);
    gl.bindTexture(gl.TEXTURE_2D, picture);
    gl.bindVertexArray(none);
    add();
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    bind(points);
    if (withSky) {
      gl.uniform1f(points.sky, 1);
      gl.uniform1f(points.px, sharp);
      gl.uniform1f(points.faint, 0.8);
      gl.bindVertexArray(sky.vao);
      gl.drawArrays(gl.POINTS, 0, sky.n);
    }
    // A small galaxy shows fewer and fainter stars, or they would pile up into a white blot
    const size = Math.min(1, scale / 170);
    gl.uniform1f(points.sky, 0);
    gl.uniform1f(points.px, scale * sharp * c.far);
    // Close in there are fewer stars in view, so each may shine more
    gl.uniform1f(points.faint, Math.min(1, 0.62 + 0.25 / (170 / scale * 4 + 0.3)) * size);
    gl.bindVertexArray(stars.vao);
    gl.drawArrays(gl.POINTS, 0, Math.ceil(stars.n * Math.max(0.08, size)));
    fall();
    gl.bindVertexArray(null);
  };

  /** One small step of making the stars. True once it can be drawn */
  const step = () => {
    if (!made) {
      const next = work.next();
      if (next.done) made = fill(next.value);
    }
    return made !== null;
  };

  return {
    resize(width: number, height: number) {
      sharp = Math.min(2, window.devicePixelRatio || 1);
      w = width;
      h = height;
      canvas.width = Math.round(w * sharp);
      canvas.height = Math.round(h * sharp);
      // The soft picture has 0.6 of the screen's points each way: it is all blur, and a phone has a third of the work
      small = [Math.max(1, Math.round(w * 0.6)), Math.max(1, Math.round(h * 0.6))];
      gl.bindTexture(gl.TEXTURE_2D, picture);
      gl.texImage2D(gl.TEXTURE_2D, 0, deep ? gl.RGBA16F : gl.RGBA8, ...small, 0, gl.RGBA, deep ? gl.HALF_FLOAT : gl.UNSIGNED_BYTE, null);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.bindFramebuffer(gl.FRAMEBUFFER, frame);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, picture, 0);
      size(Math.min(detail, sharp));
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.bindFramebuffer(gl.FRAMEBUFFER, darkFrame);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, dark, 0);
    },
    step,
    draw,
    /** The fall, from 0 to 1, over whatever is drawn. `down` is how far below the screen's middle it goes */
    plunge(p: number, down: number) {
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.viewport(0, 0, canvas.width, canvas.height);
      if (p >= 0.18) gl.clear(gl.COLOR_BUFFER_BIT);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.useProgram(throat.p);
      gl.uniform2f(throat.lens, w / h, 1);
      gl.uniform2f(throat.shift, 0, (-down * 2) / h);
      gl.uniform1f(throat.seconds, Math.min(1, p));
      gl.bindVertexArray(none);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      gl.bindVertexArray(null);
    },
    get lost() {
      return gl.isContextLost();
    },
    dispose() {
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    },
  };
}
