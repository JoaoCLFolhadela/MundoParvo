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
}

/** Half the height of the view at distance 1 */
export const LENS = Math.tan((50 * Math.PI) / 360);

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
  const s = h / 2 / LENS / z;
  return { x: w / 2 + dot(right) * s, y: h / 2 - dot(up) * s, far: z };
}

/** Eight numbers each: place, size, colour, strength */
type Cloud = number[];

function build() {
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
    const [x, y, q] = along();
    star([x, y, lift(q, 0.032)], q);
  }
  for (let i = 0; i < 30000; i++) {
    const [x, y, q] = anywhere();
    star([x, y, lift(q, 0.045)], q);
  }
  for (let i = 0; i < 16000; i++) {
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

  // Stars so far off that they only turn with us
  const sky: Cloud = [];
  for (let i = 0; i < 1400; i++) put(sky, around(1), 0.6 + r() ** 4 * 1.8, tint(), 0.15 + r() * 0.5);

  return { above, below, nebulae, dust, stars, sky };
}

const SOFT_VS = `#version 300 es
layout(location=0) in vec4 place; layout(location=1) in vec4 colour;
uniform vec3 from, right, up, forward; uniform vec2 lens; uniform float weight;
out vec2 spot; out vec4 tone;
void main() {
  vec2 corner = vec2(gl_VertexID & 1, gl_VertexID >> 1) * 2.0 - 1.0;
  vec3 d = place.xyz - from;
  float z = dot(d, forward);
  // What we are about to fly into fades away, so that it never fills the screen
  float near = smoothstep(place.w * 1.5, place.w * 5.0 + 0.04, z);
  spot = corner;
  tone = vec4(colour.rgb, colour.a * near * weight);
  gl_Position = near <= 0.0 ? vec4(2.0, 2.0, 2.0, 1.0)
    : vec4((dot(d, right) + corner.x * place.w) / lens.x, (dot(d, up) + corner.y * place.w) / lens.y, 0.0, z);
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
uniform vec3 from, right, up, forward; uniform vec2 lens; uniform float px, faint, sky;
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
  gl_Position = z <= 0.004 ? vec4(2.0, 2.0, 2.0, 1.0) : vec4(dot(d, right) / lens.x, dot(d, up) / lens.y, 0.0, z);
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
in vec2 uv; uniform sampler2D picture; uniform float fade; out vec4 paint;
void main() {
  // The black hole's picture is finished already: it only fades in over the galaxy
  if (fade > 0.0) { paint = vec4(texture(picture, uv).rgb, 1.0) * fade; return; }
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
/** As close as we go */
export const CLOSEST = HOLE * 11;
const HOLE_FS = `#version 300 es
precision highp float;
in vec2 uv; uniform vec3 from, right, up, forward; uniform vec2 lens; uniform float seconds; out vec4 paint;
float hash(vec3 p) { p = fract(p * 0.3183099 + vec3(0.1, 0.17, 0.23)); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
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
  vec2 s = uv * 2.0 - 1.0;
  vec3 v = normalize(forward + right * s.x * lens.x + up * s.y * lens.y);
  vec3 p = from;
  // Far out light goes straight, so start where the bending begins
  const float EDGE = 34.0;
  float b = dot(p, v);
  float miss = b * b - dot(p, p) + EDGE * EDGE;
  if (miss <= 0.0) { paint = vec4(sky(v), 1.0); return; }
  p += v * max(0.0, -b - sqrt(miss));
  vec3 turn = cross(p, v);
  float h2 = dot(turn, turn);
  vec3 lit = vec3(0.0);
  float clear = 1.0;
  bool gone = false;
  for (int i = 0; i < 160; i++) {
    float r2 = dot(p, p);
    float r = sqrt(r2);
    if (r < 1.0) { gone = true; break; }
    if (r > EDGE + 1.0 && dot(p, v) > 0.0) break;
    float step = clamp((r - 0.9) * 0.14, 0.03, 2.5);
    v -= 1.5 * h2 * p / (r2 * r2 * r) * step;
    vec3 next = p + v * step;
    if (p.z * next.z < 0.0) {
      // Through the flat ring of hot gas
      vec3 hit = mix(p, next, p.z / (p.z - next.z));
      float q = length(hit.xy);
      if (q > 2.6 && q < 11.0) {
        float a = atan(hit.y, hit.x) - seconds * 5.0 / pow(q, 1.5);
        float streak = 0.62 + 0.2 * sin(a * 3.0 + q * 2.3) + 0.18 * sin(a * 7.0 - q * 5.1) * sin(q * 3.7);
        float body = smoothstep(2.6, 3.4, q) * smoothstep(11.0, 5.0, q) * streak;
        vec3 hot = mix(vec3(1.0, 0.36, 0.08), vec3(1.0, 0.9, 0.68), smoothstep(7.0, 2.8, q));
        // The side coming towards us is brighter
        vec3 flow = vec3(-hit.y, hit.x, 0.0) / q;
        float coming = 1.0 + 0.55 * dot(flow, -normalize(v)) * sqrt(3.0 / q);
        lit += clear * hot * body * coming * coming * 1.5;
        clear *= 1.0 - min(0.9, body);
      }
    }
    p = next;
  }
  if (!gone) lit += clear * sky(normalize(v));
  // Bright places level off instead of turning flat white
  vec3 c = mix(lit, 1.0 - exp(-lit * 1.3), smoothstep(0.2, 0.7, max(lit.r, lit.g)));
  paint = vec4(c, 1.0);
}`;

/** Null if this device can't draw it */
export function makeGalaxy(canvas: HTMLCanvasElement) {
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
    return { p, from: at('from'), right: at('right'), up: at('up'), forward: at('forward'), lens: at('lens'), px: at('px'), weight: at('weight'), seconds: at('seconds'), fade: at('fade'), faint: at('faint'), sky: at('sky') };
  };
  const soft = program(SOFT_VS, SOFT_FS);
  const points = program(STAR_VS, STAR_FS);
  const copy = program(COPY_VS, COPY_FS);
  const hole = program(COPY_VS, HOLE_FS);
  const dark = gl.createTexture();
  const darkFrame = gl.createFramebuffer();
  let fine: [number, number] = [1, 1];

  const data = build();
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
  const above = list(data.above, 1);
  const below = list(data.below, 1);
  const nebulae = list(data.nebulae, 1);
  const dust = list(data.dust, 1);
  const stars = list(data.stars, 0);
  const sky = list(data.sky, 0);
  const none = gl.createVertexArray();

  // More room than 0 to 1 for adding up light, where the device allows it
  const deep = !!gl.getExtension('EXT_color_buffer_float');
  const picture = gl.createTexture();
  const frame = gl.createFramebuffer();
  let w = 0;
  let h = 0;
  let small: [number, number] = [1, 1];
  let sharp = 1;

  const draw = (c: Camera, seconds = 0) => {
    // How much of the view is the black hole's own picture: only close in, and only looking at it
    const dive = Math.hypot(...c.at) > 0.02 ? 0 : Math.min(1, Math.max(0, Math.log(0.11 / c.far) / Math.log(0.11 / 0.045)));
    const { from, right, up, forward } = eye(c);
    const lens: [number, number] = [LENS * (w / h), LENS];
    const bind = (s: typeof soft) => {
      gl.useProgram(s.p);
      gl.uniform3fv(s.from, from);
      gl.uniform3fv(s.right, right);
      gl.uniform3fv(s.up, up);
      gl.uniform3fv(s.forward, forward);
      gl.uniform2fv(s.lens, lens);
    };
    const fall = () => {
      gl.bindFramebuffer(gl.FRAMEBUFFER, darkFrame);
      gl.viewport(0, 0, ...fine);
      gl.disable(gl.BLEND);
      bind(hole);
      gl.uniform3fv(hole.from, from.map((v) => v / HOLE));
      gl.uniform1f(hole.seconds, seconds);
      gl.bindVertexArray(none);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.useProgram(copy.p);
      gl.uniform1f(copy.fade, dive);
      gl.bindTexture(gl.TEXTURE_2D, dark);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    if (dive >= 1) return fall();
    const squares = (l: { vao: WebGLVertexArrayObject; n: number }) => {
      gl.bindVertexArray(l.vao);
      gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, l.n);
    };

    gl.bindFramebuffer(gl.FRAMEBUFFER, frame);
    gl.viewport(0, 0, ...small);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.enable(gl.BLEND);
    bind(soft);
    gl.uniform1f(soft.weight, 1);
    const add = () => gl.blendFunc(gl.ONE, gl.ONE);
    // Far side of the disc, then the dust in its middle, then the near side
    const [behind, front] = from[2] >= 0 ? [below, above] : [above, below];
    add();
    squares(behind);
    gl.blendFunc(gl.ZERO, gl.ONE_MINUS_SRC_ALPHA);
    squares(dust);
    add();
    squares(front);
    squares(nebulae);
    // Seen from the side, the dust lies across the near half too: the dark lane along the middle
    const edge = 1 - Math.min(1, Math.abs(forward[2]) / 0.35);
    if (edge > 0) {
      gl.blendFunc(gl.ZERO, gl.ONE_MINUS_SRC_ALPHA);
      gl.uniform1f(soft.weight, edge);
      squares(dust);
    }

    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.useProgram(copy.p);
    gl.uniform1f(copy.fade, 0);
    gl.bindTexture(gl.TEXTURE_2D, picture);
    gl.bindVertexArray(none);
    add();
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    bind(points);
    const pixels = canvas.height / 2 / LENS;
    gl.uniform1f(points.sky, 1);
    gl.uniform1f(points.px, sharp);
    gl.uniform1f(points.faint, 0.8);
    gl.bindVertexArray(sky.vao);
    gl.drawArrays(gl.POINTS, 0, sky.n);
    gl.uniform1f(points.sky, 0);
    gl.uniform1f(points.px, pixels);
    // Close in there are fewer stars in view, so each may shine more
    gl.uniform1f(points.faint, Math.min(1, 0.62 + 0.25 / (c.far + 0.3)));
    gl.bindVertexArray(stars.vao);
    gl.drawArrays(gl.POINTS, 0, stars.n);
    if (dive > 0) fall();
    gl.bindVertexArray(null);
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
      const by = Math.min(1.25, sharp);
      fine = [Math.max(1, Math.round(w * by)), Math.max(1, Math.round(h * by))];
      gl.bindTexture(gl.TEXTURE_2D, dark);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, ...fine, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.bindFramebuffer(gl.FRAMEBUFFER, darkFrame);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, dark, 0);
    },
    draw,
    dispose() {
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    },
  };
}
