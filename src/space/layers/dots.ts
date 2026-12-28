import { seeded } from '../clouds';
import { FLEETS, JUNK_COUNT } from './data';

/*
 * Every satellite and piece of junk as a point of its own. The graphics chip flies them (tens of thousands of them),
 * so turning them on costs the app almost nothing.
 */
const DEG = Math.PI / 180;
const TAU = Math.PI * 2;
const EARTH_KM = 6371;

/** Drawn distance from the Earth's centre (1 = the ground): heights keep their order but low orbits are lifted clear */
export function drawnHeight(km: number) {
  if (km <= 2000) return 1.12 + (km / 2000) ** 0.7 * 0.4;
  return 1.52 + ((km - 2000) / 33786) * 0.5;
}

const VERTEX = `
attribute vec3 p, q, colour;
attribute vec4 orbit;   // radius, radians a second, start, fleet
uniform vec2 half_, centre;
uniform float radius, turn, tilt, seconds, size, any;
uniform float picked[${FLEETS.length}];   // each fleet's dot size if picked, else 0
varying vec4 tint;
void main() {
  float a = orbit.z + seconds * orbit.y;
  vec3 o = (p * cos(a) + q * sin(a)) * orbit.x;
  vec3 u = vec3(o.x * cos(turn) - o.z * sin(turn), o.y, o.z * cos(turn) + o.x * sin(turn));
  vec3 s = vec3(u.x, u.y * cos(tilt) - u.z * sin(tilt), u.y * sin(tilt) + u.z * cos(tilt));
  float shade = s.z < 0. ? (dot(s.xy, s.xy) < 1. ? 0. : .5) : 1.;
  float own = any > 0. ? picked[int(orbit.w + .5)] : 0.;
  if (any > 0. && own == 0.) shade *= .07;
  tint = vec4(colour, shade);
  gl_Position = vec4((centre + s.xy * radius) / half_, 0., 1.);
  gl_PointSize = own > 0. ? own : size;
}`;
const FRAGMENT = `
precision mediump float;
uniform float shown;
varying vec4 tint;
void main() {
  float a = tint.a * shown;
  if (a <= 0.) discard;
  gl_FragColor = vec4(tint.rgb * a, a);
}`;

/** p and q: where it is at the start of its lap and a quarter of a lap later */
function points(count: number, make: (i: number) => [km: number, tilt: number, fleet: number, rgb: number[]], random: () => number) {
  const data = new Float32Array(count * 13);
  for (let i = 0; i < count; i++) {
    const [km, tilt, fleet, rgb] = make(i);
    const node = random() * TAU;
    const [cn, sn, ct, st] = [Math.cos(node), Math.sin(node), Math.cos(tilt * DEG), Math.sin(tilt * DEG)];
    // Higher is slower, as it really is; a lap at the station's height takes about a minute here
    const speed = 0.105 * ((EARTH_KM + 420) / (EARTH_KM + km)) ** 1.5;
    data.set([sn, 0, cn, ct * cn, st, -ct * sn, ...rgb, drawnHeight(km), speed, random() * TAU, fleet], i * 13);
  }
  return data;
}

const rgbOf = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);

function satellites() {
  const random = seeded(97);
  const list: [number, number, number, number[]][] = [];
  FLEETS.forEach((f, id) => {
    const colour = rgbOf(f.colour);
    let shell = 0;
    let upTo = f.shells[0][0];
    for (let i = 0; i < f.count; i++) {
      while ((i + 0.5) / f.count > upTo && shell < f.shells.length - 1) upTo += f.shells[++shell][0];
      const [, km, tilt] = f.shells[shell];
      // The geostationary ring is exact; other orbits spread a little
      list.push([km > 30000 ? km : km * (0.97 + random() * 0.06), tilt, id, colour]);
    }
  });
  // Mixed, so that no fleet is painted wholly over another
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return points(list.length, (i) => list[i], random);
}

function junk() {
  const random = seeded(41);
  const colour = rgbOf('#b9a58c');
  return points(JUNK_COUNT, () => {
    const s = random();
    // Mostly low down and on orbits over the poles, thinning with height; a little as far as the geostationary ring
    // Three random numbers added make a hump: the thickest band is 750 to 1,000 km
    const km = s < 0.52 ? 620 + (random() + random() + random()) * 170 : s < 0.86 ? 300 + random() * 1700 : s < 0.96 ? 2000 + random() * 20000 : 35786 + (random() - 0.5) * 600;
    const tilt = km > 30000 ? random() * 15 : random() < 0.6 ? 70 + random() * 32 : 20 + random() * 60;
    return [km, tilt, 0, colour];
  }, random);
}

export interface Sky {
  w: number;
  h: number;
  x: number;
  y: number;
  radius: number;
  turn: number;
  tilt: number;
  seconds: number;
  shown: number;
}

/** Null if this device has no WebGL to spare */
export function makeDots(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext('webgl', { alpha: true });
  if (!gl) return null;
  const program = gl.createProgram();
  for (const [type, code] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, code);
    gl.compileShader(s);
    gl.attachShader(program, s);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  const load = (data: Float32Array) => {
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    return { buffer, count: data.length / 13 };
  };
  const made: Partial<Record<'sats' | 'junk', ReturnType<typeof load>>> = {};
  const attributes = ([['p', 3, 0], ['q', 3, 3], ['colour', 3, 6], ['orbit', 4, 9]] as const).map(([name, n, from]) => {
    const at = gl.getAttribLocation(program, name);
    gl.enableVertexAttribArray(at);
    return { at, n, from };
  });
  const u = (name: string) => gl.getUniformLocation(program, name);
  const at = { half: u('half_'), centre: u('centre'), radius: u('radius'), turn: u('turn'), tilt: u('tilt'), seconds: u('seconds'), size: u('size'), any: u('any'), picked: u('picked[0]'), shown: u('shown') };
  let dpr = 1;
  let width = 0;
  let height = 0;
  return {
    draw(sky: Sky, show: { sats: boolean; junk: boolean }, picks: number[]) {
      if (sky.w !== width || sky.h !== height) {
        [width, height, dpr] = [sky.w, sky.h, Math.min(2, window.devicePixelRatio || 1)];
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
        gl.viewport(0, 0, canvas.width, canvas.height);
      }
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform2f(at.half, sky.w / 2, sky.h / 2);
      gl.uniform2f(at.centre, sky.x - sky.w / 2, sky.h / 2 - sky.y);
      gl.uniform1f(at.radius, sky.radius);
      gl.uniform1f(at.turn, sky.turn);
      gl.uniform1f(at.tilt, sky.tilt);
      gl.uniform1f(at.seconds, sky.seconds);
      for (const kind of ['junk', 'sats'] as const) {
        if (!show[kind]) continue;
        const set = (made[kind] ||= load(kind === 'sats' ? satellites() : junk()));
        gl.bindBuffer(gl.ARRAY_BUFFER, set.buffer);
        for (const a of attributes) gl.vertexAttribPointer(a.at, a.n, gl.FLOAT, false, 52, a.from * 4);
        gl.uniform1f(at.size, (kind === 'sats' ? 1.5 : 1.1) * dpr);
        const any = kind === 'sats' && picks.length > 0;
        gl.uniform1f(at.any, any ? 1 : 0);
        // A handful of satellites needs big dots to be found; thousands would merge into a ball
        gl.uniform1fv(at.picked, FLEETS.map((f, i) => (picks.includes(i) ? (f.count < 100 ? 5 : f.count < 1000 ? 3 : 1.9) * dpr : 0)));
        gl.uniform1f(at.shown, sky.shown * (kind === 'sats' ? (any ? 0.95 : 0.8) : 0.55));
        gl.drawArrays(gl.POINTS, 0, set.count);
      }
    },
    dispose() {
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    },
  };
}
