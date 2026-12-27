import feathersUrl from './feathers.webp';

/*
 * What is seen flying into the Sun: Icarus, who overtakes us on his wings, climbs ahead, and comes apart. The wax runs
 * off his wings, their feathers tear loose and burn, and he falls past us. All of it is a function of the seconds
 * since it began. He himself is a body of rounded limbs worked out for every point (BODY), so that he can turn; the
 * feathers are painted (three kinds side by side in feathers.webp, tip up); the wax is a smooth lump with light coming
 * through it. Places on screen are in points from the middle, up is up, towards us is forward. His own measures are in
 * metres from his hips: up is his head, forward is his back.
 */
const NOISE = `
float hash(vec2 p) { vec3 q = fract(p.xyx * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float noise(vec2 p) { vec2 i = floor(p), f = p - i; f = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x), mix(hash(i + vec2(0., 1.)), hash(i + vec2(1., 1.)), f.x), f.y); }`;

/** A flat piece of screen: `box` is its left, bottom, right and top */
const FLAT = `
attribute vec2 corner;
uniform vec2 screen;
uniform vec4 box;
varying vec2 at;
void main() { at = mix(box.xy, box.zw, corner * .5 + .5); gl_Position = vec4(at / screen, 0., 1.); }`;

const RAYS = `
precision highp float;
uniform float time;
uniform vec2 screen;
varying vec2 at;
${NOISE}
void main() {
  float far = length(at) / length(screen);
  vec2 way = at / max(length(at), 1.) + 3.7;
  float ray = noise(way * 5. + time * .16) * noise(way.yx * 11. - time * .23) * 1.6 + .25 * noise(way * 31.);
  float grow = smoothstep(.2, 5.6, time);
  float core = exp(-far * mix(7., 2.6, grow));
  vec3 light = vec3(1., .93, .74) * core * (.25 + .8 * grow) + vec3(1., .68, .3) * ray * exp(-far * 1.7) * (.16 + .42 * grow);
  // The edges sink into deep red, so that the middle blinds
  float dusk = smoothstep(.3, 1.02, far) * (.5 + .32 * grow);
  float a = max(core * .5 * grow, dusk);
  gl_FragColor = vec4(light * (1. - dusk * .6) + vec3(.46, .05, 0.) * dusk, a);
}`;

const FEATHER_V = `
attribute vec2 corner;
uniform vec2 screen;
uniform vec3 place;   // where it hangs, or its middle once loose
uniform vec4 shape;   // length, which kind, which way round, how curled
uniform float hinge;  // 0 turns about its foot, .5 about its middle
uniform mat3 turn;
varying vec2 uv, spot;
varying float facing;
void main() {
  float up = corner.y * .5 + .5;
  vec3 p = vec3(corner.x * shape.x * .165 * shape.z, (up - hinge) * shape.x, 0.);
  p.z = shape.w * shape.x * (up * up - .4 * corner.x * corner.x * .3);
  p.x += shape.w * shape.x * .18 * up * up * shape.z;
  p = turn * p + place;
  float near = 1100. / max(160., 1100. - p.z);
  spot = p.xy * near;
  facing = abs(turn[2][2]);
  uv = vec2((shape.y + corner.x * .5 + .5) / 3., 1. - up);
  gl_Position = vec4(spot / screen, 0., 1.);
}`;
const FEATHER_F = `
precision highp float;
uniform sampler2D map;
uniform float burn, seed, shade, haze;
uniform vec2 screen;
varying vec2 uv, spot;
varying float facing;
${NOISE}
void main() {
  vec4 c = texture2D(map, uv);
  if (c.a < .01) discard;
  vec3 skin = c.rgb / c.a;
  // Only the long flight feathers keep their dark ends
  float pale = floor(uv.x * 3.) < 1. ? .5 : .85;
  skin = mix(skin, pow(max(.001, dot(skin, vec3(.34))), .42) * vec3(1., .95, .85), pale);
  // The Sun is behind: most of what we see is light coming through the vanes
  float sun = exp(-length(spot) / length(screen) * 1.5);
  float thin = dot(skin, vec3(.34));
  vec3 lit = skin * (vec3(.8, .69, .57) + vec3(.3, .28, .24) * facing) + skin * thin * vec3(.95, .62, .28) * (.12 + .95 * sun);
  lit *= shade;
  // Fire eats it from the tip and the sides
  float rough = noise(uv * vec2(42., 14.) + seed) * .55 + noise(uv * vec2(150., 50.) + seed) * .25 + noise(uv * vec2(420., 90.) + seed) * .15;
  float left = uv.y * .8 + (.5 - abs(fract(uv.x * 3.) - .5)) * .5 + rough * .5 - burn * 1.9 + .1;
  if (burn > 0.) {
    if (left < 0.) discard;
    lit *= mix(.12, 1., smoothstep(.03, .22, left));
    lit += vec3(1., .36, .06) * smoothstep(.12, .015, left) * 1.7 + vec3(1., .85, .45) * smoothstep(.05, .0, left) * 2.;
  }
  float a = c.a * (1. - haze);
  gl_FragColor = vec4(lit, 1.) * a;
}`;

/** His limbs, each a line from one round end to another. The last is his head */
const LIMBS = 26;
const BODY = `
precision highp float;
uniform vec3 eye;          // where we are, in his measures
uniform mat3 turn;         // from his way up to ours
uniform vec3 place;
uniform float size, time, fade;
uniform vec4 from[${LIMBS}], to[${LIMBS}];
uniform float blend[${LIMBS}]; // how softly each runs into the ones before it
uniform vec3 hem;          // where his tunic is blown to
varying vec2 at;
${NOISE}
float limb(vec3 p, vec4 a, vec4 b) {
  vec3 d = b.xyz - a.xyz, q = p - a.xyz;
  float t = clamp(dot(q, d) / dot(d, d), 0., 1.);
  return length(q - d * t) - mix(a.w, b.w, t);
}
float join(float a, float b, float k) { float h = max(k - abs(a - b), 0.) / k; return min(a, b) - h * h * k * .25; }
float curls(vec3 p) { return sin(p.x * 62. + sin(p.y * 40.) * 2.) * sin(p.y * 58. + sin(p.z * 44.) * 2.) * sin(p.z * 60. + p.x * 20.); }
float skin(vec3 p) {
  float d = 9.;
  for (int i = 0; i < ${LIMBS - 1}; i++) d = join(d, limb(p, from[i], to[i]), blend[i]);
  // The furrow of his spine, and the blades of his shoulders
  float back = smoothstep(.02, .1, p.z);
  d += .016 * back * exp(-p.x * p.x * 900.) * smoothstep(-.08, .05, p.y) * smoothstep(.5, .4, p.y);
  vec2 blade = vec2(abs(p.x) - .095, p.y - .36);
  d -= .012 * back * exp(-dot(blade, blade) * 260.);
  return d;
}
float hair(vec3 p) {
  float d = limb(p, from[${LIMBS - 1}], to[${LIMBS - 1}]);
  return d < .06 ? d - .008 - .011 * curls(p + vec3(0., 0., time * .03)) : d;
}
float cloth(vec3 p) {
  // A short tunic: gathered at the belt, opening into folds that the wind pulls about
  float q = clamp((.09 - p.y) / .34, 0., 1.);
  vec3 c = p - hem * q * q;
  float round = atan(c.x, c.z);
  float fold = sin(round * 9. + sin(p.y * 9. + time * 5.) * .9) * .5 + sin(round * 17. - time * 7. + p.y * 14.) * .22;
  float wide = mix(.128, .2, pow(q, .8)) + fold * .02 * q - .008 * exp(-pow((p.y - .07) / .014, 2.));
  float d = (length(c.xz * vec2(1., 1.22)) - wide) * .72;
  float wave = .02 * sin(round * 5. + time * 8.);
  return max(d, max(p.y - .1, -.28 + wave - p.y + hem.y * .3));
}
vec2 nearest(vec3 p) {
  float s = skin(p), h = hair(p), c = cloth(p);
  // Where the tunic covers him it lies over what is under it
  float over = step(p.y, .1) * step(-.27, p.y) * step(c, .035);
  s -= over * .004;
  float d = min(s, min(h, c));
  return vec2(d, d == h ? 1. : d == s ? 2. * over : 2.);
}
void main() {
  vec3 way = normalize((vec3(at, 0.) - vec3(0., 0., 1100.)) * turn);
  // Only inside a ball around him is there anything to look for
  vec3 mid = eye + vec3(0., .08, 0.);
  float b = dot(mid, way), h = b * b - dot(mid, mid) + 1.21;
  if (h < 0.) discard;
  h = sqrt(h);
  float t = -b - h, end = -b + h, near = 1.;
  vec2 d = vec2(1.);
  bool hit = false;
  for (int i = 0; i < 44; i++) {
    d = nearest(eye + way * t);
    near = min(near, d.x);
    if (d.x < .0012) { hit = true; break; }
    t += d.x * .92;
    if (t > end) break;
  }
  // Skimming along a fold for so long counts as touching it
  hit = hit || t < end;
  float dotSize = t / 1100.;
  float edge = hit ? 1. : 1. - smoothstep(0., 1.3 * dotSize, near);
  if (edge <= 0.) discard;
  vec3 p = eye + way * min(t, end);
  if (!hit) { d = nearest(p); }
  vec2 e = vec2(.004, -.004);
  vec3 n = normalize(e.xyy * nearest(p + e.xyy).x + e.yyx * nearest(p + e.yyx).x + e.yxy * nearest(p + e.yxy).x + e.xxx * nearest(p + e.xxx).x);
  float open = clamp(nearest(p + n * .07).x / .07, .25, 1.);
  float under = smoothstep(-.35, -.8, n.y);
  n = turn * n;
  vec3 v = -(turn * way);
  vec3 sun = normalize(vec3(-place.xy, -520.));
  float rim = pow(1. - max(0., dot(n, v)), 2.6);
  float lit = max(0., dot(n, sun) + .35) / 1.35;
  float soft = max(0., dot(n, normalize(vec3(-.45, .75, .6))));
  vec3 paint;
  if (d.y < .5) {
    paint = vec3(.68, .37, .2);
    // The harness that holds the wings
    float strap = min(abs(p.x * .8 - (p.y - .27) * .62), abs(p.x * .8 + (p.y - .27) * .62));
    if (p.y > .08 && p.y < .5 && abs(p.x) < .2) paint = mix(vec3(.2, .08, .03), paint, smoothstep(.013, .018, strap));
  } else if (d.y < 1.5) paint = vec3(.26, .12, .05) * (1. + .5 * curls(p + vec3(0., 0., time * .03)));
  else {
    paint = vec3(.93, .84, .68);
    paint = mix(paint, vec3(.5, .22, .05), smoothstep(.02, .012, abs(p.y - .07)));
    // Shade inside it
    if (p.y < -.15) paint *= mix(vec3(1.), vec3(.55, .36, .25), under);
  }
  vec3 col = paint * (vec3(.3, .13, .07) + vec3(.95, .72, .5) * soft * .85 + vec3(.5, .2, .08) * (1. - soft) * .3) * open;
  // Light gets round his edges and through the cloth
  col += paint * vec3(1.6, .8, .3) * lit * (d.y > 1.5 ? .7 : .4);
  col += vec3(1., .72, .32) * rim * (.45 + 1.1 * lit) * open * open;
  float shine = pow(max(0., dot(reflect(-v, n), normalize(vec3(-.4, .8, .35)))), 18.);
  col += vec3(1., .8, .5) * shine * (d.y < .5 ? .22 : .06);
  gl_FragColor = vec4(col, 1.) * edge * fade;
}`;

/** Threads and pieces of arm the wax of one wing is made of */
const DRIPS = 8;
const BONES = 6;
const WAX = `
precision highp float;
uniform float time, fade, soft;
uniform vec2 screen;
uniform vec4 drip[${DRIPS}];   // where it hangs from (x, y), how far down it has got, the size of its drop
uniform vec4 loose[${DRIPS}];  // how wide its thread is; the drop that has come off: y, size, how stretched
uniform vec4 bone[${BONES}];   // from, to
uniform vec2 thick[${BONES}];  // how thick at each end
varying vec2 at;
${NOISE}
// How far outside the wax a point is, and how thick the wax is about there. Lumps near each other run together
vec2 join(vec2 a, vec2 b, float k) {
  float h = clamp(.5 + .5 * (b.x - a.x) / k, 0., 1.);
  return vec2(mix(b.x, a.x, h) - k * h * (1. - h), mix(b.y, a.y, h));
}
vec2 wax(vec2 p) {
  vec2 w = vec2(1e4, 10.);
  float lump = (noise(p * .045 + vec2(0., time * .5)) - .5);
  for (int i = 0; i < ${BONES}; i++) {
    vec4 b = bone[i];
    if (thick[i].x <= 0.) continue;
    vec2 d = b.zw - b.xy;
    float t = clamp(dot(p - b.xy, d) / dot(d, d), 0., 1.);
    float r = mix(thick[i].x, thick[i].y, t);
    w = join(w, vec2(length(p - b.xy - d * t) - r * (1. + lump * .7), r), r * .06);
  }
  for (int i = 0; i < ${DRIPS}; i++) {
    vec4 d = drip[i];
    vec4 l = loose[i];
    if (d.w <= 0. || abs(p.x - d.x) > d.w * 5. + 30.) continue;
    float down = d.y - p.y, hung = clamp(down, 0., d.z), q = clamp(down / max(d.z, d.w * 3.), 0., 1.);
    float x = p.x - d.x - (noise(vec2(p.y * .012, d.x)) - .5) * d.w * .7 * q;
    // Wide where it leaves, drawn thin, heavy at the end
    float r = l.x * (.5 + .7 * pow(1. - q, 3.) + .16 * sin(down * .05 - time * 3. + d.x));
    // Rounded along their middles, so that where they run into the rest there is no crease
    vec2 string = vec2(length(vec3(x, down - hung, r * .6)) - r * 1.17, r);
    vec2 ball = vec2(length(vec3(x, down - d.z, d.w * .5)) - d.w * 1.12, d.w);
    w = join(w, join(string, ball, d.w * 1.5), d.w * 1.1);
    if (l.z > 0.) {
      vec2 o = vec2(p.x - d.x, p.y - l.y);
      // The tail of a falling drop is drawn out behind it
      float tail = l.z * l.w * 1.5, up = clamp(o.y / tail, 0., 1.), thin = l.z * (.1 + .88 * pow(1. - up, 1.7));
      vec2 body = vec2(length(vec3(o.x, o.y - up * tail, thin * .5)) - thin * 1.12, l.z);
      w = join(w, body, l.z * .3);
    }
  }
  return w;
}
float rise(vec2 p) {
  vec2 w = wax(p);
  float q = clamp(-w.x / w.y, 0., 1.);
  return w.y * sqrt(q * (2. - q));
}
vec3 fire(vec2 p) {
  float h = noise(p * .012 + time * .1) * .55 + noise(p * .034 - time * .2) * .3 + noise(p * .09) * .15;
  return mix(vec3(.85, .2, .01), vec3(1., .8, .36), smoothstep(.25, .75, h));
}
void main() {
  vec2 w = wax(at);
  if (w.x > soft * 3.) discard;
  float in_ = smoothstep(.7, -.7, w.x);
  // The dark it casts on what is behind it
  vec4 c = vec4(.56, .25, .05, 1.) * .3 * exp(-max(w.x, 0.) / soft) * smoothstep(soft * 3., soft * 1.5, w.x);
  if (in_ > 0.) {
    float z = rise(at);
    float e = 1.3;
    vec2 slope = vec2(rise(at + vec2(e, 0.)) - rise(at - vec2(e, 0.)), rise(at + vec2(0., e)) - rise(at - vec2(0., e))) / (2. * e);
    // Slow ripples in the skin of it
    vec2 q = at * .06 + vec2(0., time * .8);
    slope += (vec2(noise(q + 7.), noise(q + 19.)) - .5) * .5;
    vec3 n = normalize(vec3(-slope, 1.));
    vec2 sun = -at / max(length(at), 1.);
    float close = exp(-length(at) / length(screen) * 1.3);
    // Light through it: bright gold where it is thin, deep honey where it is thick
    float clear = exp(-z / 9.);
    vec3 behind = fire(at + n.xy * (18. + z * 1.6)) * vec3(1.05, 1., .8) + vec3(0., .1, .08);
    vec3 body = mix(vec3(.72, .4, .13), vec3(1., .9, .66), clamp(.36 + .55 * n.y + .24 * n.z, 0., 1.));
    vec3 col = mix(body, behind, .1 + .55 * clear);
    // A lump of wax gathers the light on the side away from the Sun
    float lens = max(0., dot(n.xy, -sun)) * n.z * 2.;
    col += vec3(1., .5, .12) * lens * lens * (.3 + .5 * close);
    float edge = max(0., dot(n.xy, sun));
    col += vec3(1., .74, .36) * pow(edge, 2.5) * (.35 + .7 * close);
    // Wet shine: a small hard light, and the sky of fire in its rim
    vec3 half1 = normalize(vec3(-.42, .62, 1.05)), half2 = normalize(vec3(sun * .9, .75));
    col += vec3(1., .97, .88) * (pow(max(0., dot(n, half1)), 140.) * 1.15 + pow(max(0., dot(n, half1)), 18.) * .16);
    col += vec3(1., .84, .55) * pow(max(0., dot(n, half2)), 46.) * .5;
    col += vec3(1., .62, .25) * pow(1. - n.z, 3.) * .4;
    c = mix(c, vec4(col, 1.), in_);
  }
  gl_FragColor = c * fade;
}`;

const SPARK_V = `
attribute float seed;
uniform vec2 screen;
uniform float time, dpr;
varying float glow;
float h(float k) { return fract(sin(seed * 91.17 + k * 47.3) * 43758.5453); }
void main() {
  float life = 1.1 + h(1.) * 1.7, t = time - .5 - h(2.) * 1.6, turn = floor(t / life), q = fract(t / life);
  float a = 6.2831853 * fract(h(3.) + turn * .37);
  float far = length(screen) * (.12 + .5 * h(4.) + q * q * (.5 + h(5.)));
  vec2 p = vec2(cos(a), sin(a)) * far + vec2(sin(q * 9. + seed), cos(q * 7. + seed * 2.)) * 16.;
  gl_Position = vec4(p / screen, 0., 1.);
  gl_PointSize = dpr * (3. + 9. * h(6.) * (.4 + q));
  glow = step(0., t) * smoothstep(0., .15, q) * smoothstep(1., .55, q) * (.6 + .4 * sin(time * 30. * h(7.)));
}`;
const SPARK_F = `
precision mediump float;
varying float glow;
void main() { float d = length(gl_PointCoord - .5) * 2.; gl_FragColor = vec4(vec3(1., .62, .2) * exp(-d * d * 4.) + vec3(1., .9, .7) * exp(-d * d * 22.), 0.) * glow; }`;

const SPARKS = 150;
const smooth = (a: number, b: number, v: number) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
/** Always the same luck, so it always plays the same */
const luck = (n: number) => { const v = Math.sin(n * 127.1 + 11.7) * 43758.5453; return v - Math.floor(v); };
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/** Turned about the line of sight, then leaning up and sideways. Column by column, as the graphics chip wants it */
function turned(z: number, x: number, y: number) {
  const [cz, sz, cx, sx, cy, sy] = [Math.cos(z), Math.sin(z), Math.cos(x), Math.sin(x), Math.cos(y), Math.sin(y)];
  return [cz * cy - sz * sx * sy, sz * cy + cz * sx * sy, -cx * sy, -sz * cx, cz * cx, sx, cz * sy + sz * sx * cy, sz * sy - cz * sx * cy, cx * cy];
}

type V3 = [number, number, number];
const add = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const unitOf = (a: V3): V3 => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
/** `m` is column by column, as the graphics chip wants it */
const by = (m: number[], p: V3): V3 => [m[0] * p[0] + m[3] * p[1] + m[6] * p[2], m[1] * p[0] + m[4] * p[1] + m[7] * p[2], m[2] * p[0] + m[5] * p[1] + m[8] * p[2]];
const back = (m: number[], p: V3): V3 => [m[0] * p[0] + m[1] * p[1] + m[2] * p[2], m[3] * p[0] + m[4] * p[1] + m[5] * p[2], m[6] * p[0] + m[7] * p[1] + m[8] * p[2]];
const product = (a: number[], b: number[]) => [0, 3, 6].flatMap((i) => by(a, [b[i], b[i + 1], b[i + 2]]));

/** His way: seconds, where (parts of the half screen, and how near), then how he is rolled, leaning and turned */
const WAY = [
  [-0.6, -1.25, -1.9, 620, -0.75, -0.8, 0.5],
  [0.3, -0.72, -0.95, 430, -0.62, -0.8, 0.45],
  [1.3, -0.3, -0.3, 200, -0.38, -0.72, 0.3],
  [2.5, 0, 0, 20, -0.12, -0.6, 0.08],
  [3.6, 0.04, 0.1, -60, 0.05, -0.36, -0.1],
  [4.4, 0.08, 0.08, -30, 0.3, 0, -0.25],
  [5.1, 0.15, -0.12, 90, 1.05, 0.3, -0.35],
  [5.9, 0.3, -0.62, 300, 2.1, 0.4, -0.3],
  [6.8, 0.46, -1.9, 560, 3.2, 0.3, -0.2],
  [7.8, 0.6, -3.4, 700, 4.2, 0.2, 0],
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

/** How far his wings are beaten back (above) or down: strong strokes, then frantic ones, then nothing left */
function stroke(t: number) {
  const fail = smooth(3.1, 4.1, t);
  const limp = smooth(4.5, 5.2, t);
  const beat = Math.sin(t * 7.2 + 0.4) * 0.52 + Math.sin(t * 14.4 + 1.2) * 0.09;
  return mix(mix(beat + 0.1, Math.sin(t * 15) * 0.42 + Math.sin(t * 9.3) * 0.2, fail), -0.55 + Math.sin(t * 11) * 0.16, limp);
}

interface Feather { side: number; s: number; row: number; kind: number; long: number; off: number; seed: number }
/** Long flight feathers, two rows of shorter ones laid over them, from the wing's tip in */
const WING: Feather[] = [[0, 21], [1, 20], [2, 21]].flatMap(([row, count]) => Array.from({ length: count }, (_, i) => {
  const s = 1 - i / (count - 1);
  const seed = row * 40 + i;
  const long = [mix(0.52, 1, s ** 0.8), 0.43, 0.24][row] * (0.94 + luck(seed) * 0.12);
  // The wax gives out at the tips first
  const off = [2.5, 3, 3.5][row] + (1 - s) * [1.9, 1.7, 1.5][row] + (luck(seed + 9) - 0.5) * 0.9;
  return [-1, 1].map((side) => ({ side, s, row, kind: row === 0 ? (s > 0.5 ? 0 : 1) : row === 1 ? 1 : 2, long, off: off + (luck(seed + side) - 0.5) * 0.7, seed: seed + side * 0.5 }));
})).flat();

/** Threads of wax: where along the wing, size, how far, when it starts and when its drop comes off */
const WING_DRIPS = [[0.14, 0.7, 0.24, 2.2, 3.7], [0.33, 1.15, 0.55, 1.6, 3.2], [0.47, 0.6, 0.18, 2.9, 4.1], [0.68, 1.25, 0.7, 1.8, 3.5], [0.9, 0.8, 0.34, 2.4, 3.9]];

/** All of him at a moment, `W` and `H` being half the screen */
function pose(t: number, W: number, H: number) {
  const [, px, py, z, roll, lean, yaw] = way(t);
  const size = Math.min(W * 0.66, H * 0.66);
  const flap = stroke(t);
  const place: V3 = [px * W, py * H - flap * size * 0.07, z * (size / 220)];
  const turn = turned(roll, lean, yaw);
  const fail = smooth(3.2, 4.4, t);
  /** Along a wing: 0 at the shoulder, 1 at its last joint */
  const wing = (side: number, s: number): V3 => {
    const late = stroke(t - 0.09) * 1.15;
    const wild = fail * Math.sin(t * 6.1 + side * 1.4) * 0.2;
    const [a, b] = [flap + wild, late + wild * 1.6 - 0.12];
    const [r1, r2] = [0.62 - fail * 0.2, 0.08 + fail * 0.15];
    const elbow: V3 = [0.11 + 0.44 * Math.cos(a) * Math.cos(r1), 0.42 + 0.44 * Math.sin(r1), 0.07 + 0.44 * Math.sin(a) * Math.cos(r1)];
    const tip = add(elbow, [0.52 * Math.cos(b) * Math.cos(r2), 0.52 * Math.sin(r2), 0.52 * Math.sin(b) * Math.cos(r2)]);
    const q = 1 - s;
    const at = [0, 1, 2].map((k) => q * q * [0.09, 0.4, 0.08][k] + 2 * q * s * (elbow[k] * 1.12) + s * s * tip[k]) as V3;
    return [at[0] * side, at[1], at[2]];
  };
  const toScreen = (p: V3) => add(place, by(turn, p), size);
  return { size, place, turn, wing, toScreen, flap, fail };
}
type Pose = ReturnType<typeof pose>;

/** His limbs: ends and how thick they are there */
function limbs(p: Pose, t: number) {
  const list: [V3, number, V3, number, number][] = [];
  const [SOFT, SAME] = [0.045, 0.002];
  const kick = mix(0.16, 0.75, p.fail);
  list.push([[0, -0.02, 0], 0.115, [0, 0.27, 0], 0.13, SOFT], [[-0.165, 0.405, 0], 0.074, [0.165, 0.405, 0], 0.074, SOFT]);
  for (const side of [-1, 1]) {
    list.push([[side * 0.1, 0.34, 0], 0.1, [side * 0.045, 0.08, 0], 0.09, SOFT], [[side * 0.068, -0.07, 0.03], 0.09, [side * 0.075, -0.1, 0.025], 0.086, SOFT], [[side * 0.14, 0.42, 0.01], 0.05, [side * 0.03, 0.51, 0.005], 0.045, SOFT]);
  }
  for (const side of [-1, 1]) {
    const swing = -0.12 + Math.sin(t * mix(3.6, 8, p.fail) + (side > 0 ? 0 : 2.4)) * kick;
    const bend = (side > 0 ? 0.25 : 0.7) + (0.5 + 0.5 * Math.sin(t * mix(3.6, 7, p.fail) + (side > 0 ? 1.2 : 3.6))) * mix(0.35, 1.2, p.fail);
    const hip: V3 = [side * 0.085, -0.08, 0];
    const out = side * mix(0.1, 0.3, p.fail);
    const knee = add(hip, [Math.sin(out) * 0.43, -Math.cos(swing) * 0.43, Math.sin(swing) * 0.43]);
    const shin: V3 = [Math.sin(out * 0.4), -Math.cos(swing + bend), Math.sin(swing + bend)];
    const ankle = add(knee, shin, 0.42);
    const heelward = unitOf([0, Math.sin(swing + bend), Math.cos(swing + bend)]);
    const calf = add(add(knee, shin, 0.14), heelward, 0.014);
    const heel = add(add(ankle, shin, 0.02), heelward, 0.026);
    // Toes pointed, as a swimmer's
    const ball = add(ankle, unitOf([side * 0.12, -Math.cos(swing + bend - 0.55), Math.sin(swing + bend - 0.55)]), 0.13);
    list.push([hip, 0.09, knee, 0.052, SOFT], [knee, 0.046, calf, 0.055, 0.035], [calf, 0.055, ankle, 0.029, SAME], [ankle, 0.029, heel, 0.027, 0.02], [ankle, 0.03, ball, 0.031, 0.02]);
    // His arms lie along the wings, just under them
    const under = (s: number): V3 => add(p.wing(side, s), [0, -0.02, -0.035]);
    list.push([[side * 0.17, 0.41, 0], 0.062, under(0.36), 0.042, SOFT], [under(0.36), 0.042, under(0.66), 0.026, SAME], [under(0.66), 0.027, under(0.74), 0.024, SAME]);
  }
  const look = mix(0.03, 0.07, p.fail) * Math.sin(t * 2.1);
  const crown: V3 = [look, 0.67, mix(0.035, -0.02, p.fail)];
  list.push([[0, 0.44, 0], 0.066, [look * 0.6, 0.57, 0.01], 0.056, SOFT]);
  list.push([[look * 0.8, 0.6, -0.005], 0.074, crown, 0.09, SOFT]);
  return list;
}

export function makeIcarus(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext('webgl', { alpha: true, antialias: true });
  if (!gl) return null;
  const build = (vertex: string, fragment: string, first: string) => {
    const program = gl.createProgram();
    for (const [type, code] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, code);
      gl.compileShader(s);
      gl.attachShader(program, s);
    }
    gl.bindAttribLocation(program, 0, first);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.warn('Icarus could not be drawn', gl.getProgramInfoLog(program));
      return null;
    }
    const known = new Map<string, WebGLUniformLocation | null>();
    return { program, u: (name: string) => { if (!known.has(name)) known.set(name, gl.getUniformLocation(program, name)); return known.get(name)!; } };
  };
  const rays = build(FLAT, RAYS, 'corner');
  const feather = build(FEATHER_V, FEATHER_F, 'corner');
  const wax = build(FLAT, WAX, 'corner');
  const spark = build(SPARK_V, SPARK_F, 'seed');
  const body = build(FLAT, BODY, 'corner');
  if (!rays || !feather || !wax || !spark || !body) return null;
  const square = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, square);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const seeds = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, seeds);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(Array.from({ length: SPARKS }, (_, i) => i)), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  let painted = false;
  const img = new Image();
  img.onload = () => {
    if (gl.isContextLost()) return;
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    // Smaller copies need sides that are powers of two
    const c = document.createElement('canvas');
    c.width = c.height = 1024;
    c.getContext('2d')!.drawImage(img, 0, 0, 1024, 1024);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    painted = true;
  };
  img.src = feathersUrl;

  let W = 1;
  let H = 1;
  let dpr = 1;
  /** A device that can't keep up draws it on fewer points */
  let ease = 1;
  let late = 0;
  let last = 0;
  /** Where each feather was, and how it lay, as it came off */
  let torn = new Map<Feather, { at: V3; turn: number[]; long: number }>();
  /** A feather in its place on the wing: its foot, how it lies and its length */
  const lay = (f: Feather, p: Pose, t: number, slip = 0) => {
    const at = p.wing(f.side, f.s);
    const along = unitOf(add(p.wing(f.side, Math.min(1, f.s + 0.05)), p.wing(f.side, Math.max(0, f.s - 0.05)), -1));
    const down = unitOf(add([0, -1, 0], along, along[1]));
    // Fanned: straight down by the body, on outwards at the tip
    const fan = mix(1.72, 0.12, f.s ** 1.25) + f.row * 0.1 + (luck(f.seed + 3) - 0.5) * 0.07 + slip * 0.25 + Math.sin(t * 34 + f.seed) * 0.05 * slip;
    const up = unitOf(add([along[0] * Math.cos(fan), along[1] * Math.cos(fan), along[2] * Math.cos(fan)], down, Math.sin(fan)));
    const out = unitOf(cross(along, down).map((v) => v * -f.side) as V3);
    const foot = add(at, out, 0.012 + f.row * 0.016);
    const m = [...cross(up, out), ...up, ...out];
    return { at: p.toScreen(foot), turn: product(p.turn, m), long: f.long * p.size };
  };
  return {
    get ready() { return painted; },
    resize(w: number, h: number) {
      [W, H] = [w / 2, h / 2];
      dpr = Math.min(1.75, window.devicePixelRatio || 1) * ease;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
      torn = new Map(WING.map((f) => [f, lay(f, pose(f.off, W, H), f.off, 1)]));
    },
    draw(t: number) {
      late = t - last > 0.027 && t - last < 1 ? late + 1 : 0;
      last = t;
      if (late > 12 && ease > 0.45) {
        ease *= 0.75;
        late = 0;
        this.resize(W * 2, H * 2);
      }
      gl.clear(gl.COLOR_BUFFER_BIT);
      const flat = (p: NonNullable<typeof rays>, box: number[]) => {
        const [x0, y0, x1, y1] = [Math.max(-W, box[0]), Math.max(-H, box[1]), Math.min(W, box[2]), Math.min(H, box[3])];
        if (x0 >= x1 || y0 >= y1) return;
        gl.uniform2f(p.u('screen'), W, H);
        gl.uniform4f(p.u('box'), x0, y0, x1, y1);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      };
      gl.bindBuffer(gl.ARRAY_BUFFER, square);
      gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
      gl.useProgram(rays.program);
      gl.uniform1f(rays.u('time'), t);
      flat(rays, [-W, -H, W, H]);

      const him = pose(t, W, H);
      const { size, place, turn } = him;
      const near = (p: V3) => 1100 / Math.max(160, 1100 - p[2]);

      const middle = him.toScreen([0, -0.08, 0]);
      const reach = 1.12 * size * near(middle) * 1.12;
      gl.useProgram(body.program);
      gl.uniform3fv(body.u('eye'), back(turn, add([0, 0, 1100], place, -1)).map((v) => v / size));
      gl.uniformMatrix3fv(body.u('turn'), false, turn);
      gl.uniform3fv(body.u('place'), place);
      gl.uniform1f(body.u('size'), size);
      gl.uniform1f(body.u('time'), t);
      gl.uniform1f(body.u('fade'), 1);
      const all = limbs(him, t);
      gl.uniform4fv(body.u('from'), all.flatMap(([a, ra]) => [...a, ra]));
      gl.uniform4fv(body.u('to'), all.flatMap(([, , b, rb]) => [...b, rb]));
      gl.uniform1fv(body.u('blend'), all.map((l) => l[4]));
      gl.uniform3f(body.u('hem'), 0.03 * Math.sin(t * 4), 0, mix(0.03, 0.09, him.fail) + 0.02 * Math.sin(t * 6.3));
      const [mx, my] = [middle[0] * near(middle), middle[1] * near(middle)];
      flat(body, [mx - reach, my - reach, mx + reach, my + reach]);

      if (painted) {
        gl.useProgram(feather.program);
        gl.uniform2f(feather.u('screen'), W, H);
        const one = (at: V3, lie: number[], long: number, f: Feather, curl: number, hinge: number, burn: number, shade: number, haze: number) => {
          gl.uniform3fv(feather.u('place'), at);
          gl.uniformMatrix3fv(feather.u('turn'), false, lie);
          gl.uniform4f(feather.u('shape'), long, f.kind, f.side, curl);
          gl.uniform1f(feather.u('hinge'), hinge);
          gl.uniform1f(feather.u('burn'), burn);
          gl.uniform1f(feather.u('shade'), shade);
          gl.uniform1f(feather.u('haze'), haze);
          gl.uniform1f(feather.u('seed'), f.seed * 3.1);
          gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        };
        const push = stroke(t) - stroke(t - 0.06);
        const flying: (() => void)[] = [];
        for (const f of WING) {
          const loose = t - f.off;
          const [r1, r2, r3] = [luck(f.seed + 21), luck(f.seed + 33), luck(f.seed + 47)];
          if (loose < 0) {
            // About to go, it trembles, slips and starts to smoulder
            const slip = smooth(-0.8, 0, loose);
            const { at, turn: lie, long } = lay(f, him, t, slip);
            one(at, lie, long, f, -0.05 - push * 0.9 * f.s, 0, r2 > 0.45 ? slip * 0.2 : 0, [0.8, 0.9, 1][f.row] * (0.92 + luck(f.seed + 5) * 0.14), 0);
            continue;
          }
          // Torn off: the air throws it past us, turning over and over, and most catch fire
          const was = torn.get(f)!;
          const half = add(was.at, by(was.turn, [0, 1, 0]), was.long / 2);
          const k = size / 220;
          const at: V3 = [
            half[0] + k * (f.side * (60 + 120 * r1) * loose + (r3 - 0.5) * 160 * loose * loose + Math.sin(loose * 3 + r3 * 6) * 30 * Math.min(1, loose)),
            half[1] + k * ((70 - 190 * r2) * loose - 60 * r3 * loose * loose),
            half[2] + k * (60 + 260 * r3) * loose * loose,
          ];
          const lie = product(turned((r1 - 0.5) * 5 * loose, (r2 - 0.4) * 4.6 * loose, (r3 - 0.5) * 4.6 * loose), was.turn);
          const burn = r2 > 0.2 ? (r2 > 0.45 ? 0.2 : 0) + loose * (0.3 + r1 * 0.4) : 0;
          if (burn < 1.2) flying.push(() => one(at, lie, was.long, f, 0.16 * Math.min(1, loose) * (r1 - 0.2), 0.5, burn, 1.05, Math.max(0, (at[2] - 700) / 250)));
        }
        for (const go of flying) go();
      }

      // The wax along the front of each wing, thinning as it runs off
      gl.useProgram(wax.program);
      gl.uniform1f(wax.u('time'), t);
      gl.uniform1f(wax.u('fade'), 1);
      const unit = size * 0.036 * near(place);
      gl.uniform1f(wax.u('soft'), unit * 0.6);
      for (const side of [-1, 1]) {
        const on = (s: number): [number, number] => {
          const p = him.toScreen(add(him.wing(side, s), [0, 0.012, 0.05]));
          return [p[0] * near(p), p[1] * near(p)];
        };
        const stops = Array.from({ length: BONES + 1 }, (_, i) => on(0.02 + (0.98 * i) / BONES));
        gl.uniform4fv(wax.u('bone'), Array.from({ length: BONES }, (_, i) => [...stops[i], ...stops[i + 1]]).flat());
        const thick = (i: number) => unit * mix(1.05, 0.5, i / BONES) * (1 - 0.5 * smooth(2.5, 5, t));
        gl.uniform2fv(wax.u('thick'), Array.from({ length: BONES }, (_, i) => [thick(i), thick(i + 1)]).flat());
        // Each thread runs, sticks and runs on. Then its drop is too heavy and falls, and the thread springs back
        const drip: number[] = [];
        const drop: number[] = [];
        let low = Math.min(...stops.map((p) => p[1]));
        for (let i = 0; i < DRIPS; i++) {
          const d = WING_DRIPS[i];
          const start = d ? d[3] + (side > 0 ? 0.2 : 0) : 99;
          if (!d || t < start) { drip.push(0, 0, 0, 0); drop.push(0, 0, 0, 1); continue; }
          const [s, big, far, , fall] = d;
          const u = (t - start) / 2.4;
          const slide = Math.min(1.15, u ** 1.4) + 0.035 * Math.sin(u * 13);
          const gone = t - fall - (side > 0 ? 0.25 : 0);
          const b = unit * big * smooth(0, 0.6, t - start);
          const len = Math.max(0, slide * far * size * near(place)) * (1 - 0.75 * smooth(4.3, 5.2, t)) * (gone > 0 ? 1 - 0.3 * smooth(0, 0.25, gone) + 0.05 * Math.sin(gone * 22) * Math.exp(-gone * 5) : 1);
          const [x, y] = on(s);
          drip.push(x, y, len, b * (gone > 0 ? 0.55 : 1));
          const at = y - slide * far * size * near(place) - unit * 4 * gone - unit * 70 * gone * gone;
          drop.push(b * mix(0.62, 0.36, smooth(-0.5, 0, gone)), gone > 0 ? at : 0, gone > 0 ? b * 0.96 : 0, 1.3 + Math.min(1.6, Math.max(0, gone) * 4));
          low = Math.min(low, y - len - b * 2, gone > 0 ? at - b * 2 : low);
        }
        gl.uniform4fv(wax.u('drip'), drip);
        gl.uniform4fv(wax.u('loose'), drop);
        const xs = stops.map((p) => p[0]);
        flat(wax, [Math.min(...xs) - 60, low - 30, Math.max(...xs) + 60, Math.max(...stops.map((p) => p[1])) + 50]);
      }

      gl.bindBuffer(gl.ARRAY_BUFFER, seeds);
      gl.vertexAttribPointer(0, 1, gl.FLOAT, false, 0, 0);
      gl.useProgram(spark.program);
      gl.uniform2f(spark.u('screen'), W, H);
      gl.uniform1f(spark.u('time'), t);
      gl.uniform1f(spark.u('dpr'), dpr);
      gl.drawArrays(gl.POINTS, 0, SPARKS);
    },
    dispose() {
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    },
  };
}
