import type { Look } from './bodies';
import { SUN, SUN_REACH } from './sunShader';

/*
 * Planets and moons, near or far, as round, lit balls with their real surface. Each is a flat square facing us on which the graphics
 * chip works out, for every point, which spot of the ball is behind it: perfectly round at any size, with no 3D library.
 */
const VERTEX = `
attribute vec2 corner;
uniform vec2 half_, centre;
uniform float reach;
varying vec2 at;
void main() { at = corner * reach; gl_Position = vec4((centre + at * 1.) / half_, 0., 1.); }`;

const FRAGMENT = `
precision highp float;
uniform sampler2D map;
uniform float radius, shown, mapped, cloudy, rings, bare;
uniform vec3 colour, air, east, side, pole;   // the ball's own directions: longitude 0, longitude 90 east, north
uniform vec3 light;   // where the sunlight comes from: right, up, towards us
varying vec2 at;

float grain(float x) { float i = floor(x), f = x - i; f = f * f * (3. - 2. * f);
  return mix(fract(sin(i * 91.7) * 4371.3), fract(sin((i + 1.) * 91.7) * 4371.3), f); }

float lattice(vec3 p) { return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 4375.5); }
float rough(vec3 p) {
  vec3 i = floor(p), f = p - i; f = f * f * (3. - 2. * f);
  vec2 o = vec2(0., 1.);
  return mix(mix(mix(lattice(i), lattice(i + o.yxx), f.x), mix(lattice(i + o.xyx), lattice(i + o.yyx), f.x), f.y),
             mix(mix(lattice(i + o.xxy), lattice(i + o.yxy), f.x), mix(lattice(i + o.xyy), lattice(i + o.yyy), f.x), f.y), f.z);
}
// A thin line that keeps its weight when it is finer than a pixel
float line(float off, float wide, float blur) { float w = wide + blur; return smoothstep(w, 0., abs(off)) * wide / w; }
// How dense a ring is at a distance from the middle, in planet radii
float ringAt(float d, float blur) {
  if (rings > 1.5) return (line(d - 2., .012, blur) * .5 + line(d - 1.87, .008, blur) * .16 + line(d - 1.75, .008, blur) * .16);
  // Fine ringlets blur into an even sheet once they are thinner than the screen can show
  float fine = mix(.86, .72 + .56 * grain(d * 60.) * grain(d * 23. + 4.), smoothstep(.03, .008, blur));
  float e = .008 + blur;
  float c = smoothstep(1.25 - e, 1.25 + e, d) * (1. - smoothstep(1.52 - e, 1.52 + e, d)) * .22;
  float b = smoothstep(1.54 - e, 1.54 + e, d) * (1. - smoothstep(1.95 - e, 1.95 + e, d)) * .95;
  float a = smoothstep(2.027 - e, 2.027 + e, d) * (1. - smoothstep(2.267 - e, 2.267 + e, d)) * .68 * (1. - line(d - 2.214, .008, blur) * .9);
  return (c + b + a) * fine;
}

void main() {
  vec2 p = at / radius;
  float q = dot(p, p), px = 1.1 / radius;
  float ball = smoothstep(1. + px, 1. - px, sqrt(q));
  vec3 n = vec3(p, sqrt(max(0., 1. - q)));
  vec4 c = vec4(0.);
  if (ball > 0.) {
    vec3 b = vec3(dot(n, east), dot(n, side), dot(n, pole));
    vec3 skin = colour;
    if (mapped > 0.) skin = mix(colour, texture2D(map, vec2(atan(b.y, b.x) / 6.2831853 + .5, .5 - asin(clamp(b.z, -1., 1.)) / 3.14159265)).rgb, mapped);
    // Small moons without a map get plain, uneven ground
    if (bare > .5) skin *= .62 + .3 * rough(b * 3.) + .25 * rough(b * 9. + 5.) + .16 * rough(b * 26. + 9.);
    float sun = dot(n, light);
    float lit = mix(smoothstep(-.06, .55, sun), smoothstep(-.35, .8, sun), cloudy);
    // Night is kept faintly visible, so there is something to look at on that side too
    skin *= .09 + 1.05 * lit;
    skin *= mix(1., .5 + .5 * pow(n.z, .45), cloudy);
    if (rings > .5 && rings < 1.5) {
      // The rings' shadow on the clouds
      float up = dot(n, pole), rise = dot(light, pole);
      float s = -up / rise;
      if (s > 0.) skin *= 1. - .6 * ringAt(length(n + light * s), .02);
    }
    skin += air * pow(1. - n.z, 3.) * .55 * smoothstep(-.3, .6, sun);
    c = vec4(skin, 1.) * ball;
  }
  // A thin veil of air just outside the edge
  float veil = exp(-max(0., sqrt(q) - 1.) * 26.) * (1. - ball) * step(.01, air.r) * smoothstep(-.4, .7, dot(normalize(vec3(p, .15)), light));
  c += vec4(air, .6) * veil * .32;
  if (rings > .5 && abs(pole.z) > .001) {
    vec3 on = vec3(p, -dot(p, pole.xy) / pole.z);
    float d = length(on);
    // How far apart two pixels are on the ring's plane, across the ringlets
    float blur = px * .6 * length(vec2(1., (dot(on, vec3(-pole.xy / max(.001, length(pole.xy)), 0.)) / d) * (1. / abs(pole.z) - 1.)));
    float dense = d < 2.4 ? ringAt(d, blur) : 0.;
    if (dense > 0. && (on.z > n.z || q > 1.)) {
      // Dark where the planet stands between the ring and the Sun
      float along = dot(on, light);
      float dark = along < 0. ? smoothstep(1.03, .97, length(on - light * along)) : 0.;
      vec3 ice = mix(vec3(.72, .64, .52), vec3(.93, .86, .74), grain(d * 31.)) * (1. - .88 * dark);
      if (rings > 1.5) ice = vec3(.62, .68, .7);
      c = mix(c, vec4(ice, 1.), dense);
    }
  }
  gl_FragColor = c * shown;
}`;

export type Triple = [number, number, number];
export interface Shape {
  look: Look;
  /** Its middle from the middle of the screen (right, down), and its radius, in screen points */
  x: number;
  y: number;
  radius: number;
  shown: number;
  /** Which way its longitude 0, longitude 90 east and north point, seen on screen: right, up, towards us */
  east: Triple;
  side: Triple;
  pole: Triple;
  /** Where the sunlight comes from, if not from the usual place for a close look */
  light?: Triple;
  /** For the Sun: how much it has turned into a plain bright disc, 0–1 */
  pale?: number;
}

/** Up close the Sun always stands over our left shoulder */
export const CLOSE_LIGHT: Triple = [-0.56, 0.42, 0.714];

/** Smaller copies of a map, so a far-off ball doesn't sparkle */
const WIDTHS = [2048, 512, 128, 32];

const UNIFORMS = ['half_', 'centre', 'reach', 'radius', 'shown', 'mapped', 'cloudy', 'rings', 'bare', 'pale', 'time', 'colour', 'air', 'east', 'side', 'pole', 'light'];

export function makeBalls(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext('webgl', { alpha: true, antialias: false });
  if (!gl) return null;
  const build = (fragment: string) => {
    const program = gl.createProgram();
    for (const [type, code] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, fragment]] as const) {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, code);
      gl.compileShader(s);
      gl.attachShader(program, s);
    }
    gl.bindAttribLocation(program, 0, 'corner');
    gl.linkProgram(program);
    if (gl.getProgramParameter(program, gl.LINK_STATUS)) {
      const u = Object.fromEntries(UNIFORMS.map((n) => [n, gl.getUniformLocation(program, n)]));
      return { program, u };
    }
    console.warn('Planets could not be drawn', gl.getProgramInfoLog(program));
    return null;
  };
  const plain = build(FRAGMENT);
  if (!plain) return null;
  /** The Sun's own, made when it is first gone to */
  let sun: typeof plain | null = null;
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  /** Maps by address: asked for, then here, then faded in */
  const maps = new Map<string, { sizes: WebGLTexture[]; since: number }>();
  const load = (url: string) => {
    if (maps.has(url)) return;
    const entry = { sizes: [] as WebGLTexture[], since: 0 };
    maps.set(url, entry);
    const img = new Image();
    // Without a connection the ball simply keeps its plain colour, and the next visit tries again
    img.onerror = () => maps.delete(url);
    img.onload = () => {
      if (gl.isContextLost()) return;
      for (const width of WIDTHS) {
        const w = Math.min(width, img.width);
        const c = document.createElement('canvas');
        c.width = w;
        c.height = w / 2;
        const g = c.getContext('2d')!;
        g.imageSmoothingQuality = 'high';
        g.drawImage(img, 0, 0, w, w / 2);
        const t = gl.createTexture();
        gl.bindTexture(gl.TEXTURE_2D, t);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, c);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        entry.sizes.push(t);
      }
      entry.since = performance.now();
    };
    img.src = url;
  };
  /** A map that has arrived, asking for it if need be */
  const fetched = (url: string) => {
    load(url);
    const m = maps.get(url);
    return m?.since ? m : undefined;
  };
  const rgb = (hex: string): Triple => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255) as Triple;

  let w = 1;
  let h = 1;
  let dpr = 1;
  /** The Sun fills the screen with sums: a device that can't keep up draws it on fewer points */
  let ease = 1;
  let late = 0;
  let before = 0;
  const fit = () => {
    dpr = Math.min(2, window.devicePixelRatio || 1) * ease;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    gl.viewport(0, 0, canvas.width, canvas.height);
  };
  const pace = () => {
    const now = performance.now();
    const took = now - before;
    before = now;
    // Longer gaps are a hidden tab, not a slow frame
    if (took > 1000) return;
    late = Math.max(0, late + (took > 26 ? 1 : -2));
    if (late < 25 || ease < 0.4) return;
    late = 0;
    ease *= 0.75;
    fit();
  };
  return {
    /** Fetches a surface ahead of time */
    load: (look: Look | undefined) => { if (look?.map) load(look.map); },
    resize(width: number, height: number) {
      w = width;
      h = height;
      fit();
    },
    /** Furthest first. `seconds` moves the Sun's gas */
    draw(all: Shape[], seconds: number) {
      if (all.some((s) => s.look.glows && s.pale !== 1)) pace();
      gl.clear(gl.COLOR_BUFFER_BIT);
      for (const s of all) {
        const reach = s.radius * (s.look.glows ? SUN_REACH : s.look.rings ? 2.4 : 1.2) + 2;
        if (s.shown <= 0 || Math.abs(s.x) - reach > w / 2 || Math.abs(s.y) - reach > h / 2) continue;
        const need = s.radius * dpr * 2.6;
        // From far off the tiny copy shows all there is to see; it also stands in while the full one is on its way
        const far = s.look.small ? fetched(s.look.small) : undefined;
        const near = s.look.map && !(far && need <= 128) ? fetched(s.look.map) : undefined;
        const m = near ?? far;
        let mapped = 0;
        if (m) {
          // The full map takes over from the tiny one at once; a ball with neither fades in from its plain colour
          mapped = near && far ? 1 : Math.min(1, (performance.now() - m.since) / 400);
          gl.bindTexture(gl.TEXTURE_2D, m.sizes[need > 512 ? 0 : need > 128 ? 1 : need > 40 ? 2 : 3] ?? m.sizes[0]);
        }
        const { program, u } = (s.look.glows && (sun ??= build(SUN))) || plain;
        gl.useProgram(program);
        gl.uniform2f(u.half_, (w / 2) * dpr, (h / 2) * dpr);
        gl.uniform2f(u.centre, s.x * dpr, -s.y * dpr);
        gl.uniform1f(u.reach, reach * dpr);
        gl.uniform1f(u.radius, s.radius * dpr);
        gl.uniform1f(u.shown, s.shown);
        gl.uniform1f(u.mapped, mapped);
        gl.uniform1f(u.cloudy, s.look.cloudy ? 1 : 0);
        gl.uniform1f(u.bare, s.look.map ? 0 : 1);
        gl.uniform1f(u.pale, s.pale ?? 0);
        gl.uniform1f(u.time, seconds);
        gl.uniform1f(u.rings, s.look.rings === 'saturn' ? 1 : s.look.rings ? 2 : 0);
        gl.uniform3fv(u.colour, rgb(s.look.colour));
        gl.uniform3fv(u.air, s.look.air ?? [0, 0, 0]);
        gl.uniform3fv(u.east, s.east);
        gl.uniform3fv(u.side, s.side);
        gl.uniform3fv(u.pole, s.pole);
        gl.uniform3fv(u.light, s.light ?? CLOSE_LIGHT);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      }
    },
    dispose() {
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    },
  };
}
