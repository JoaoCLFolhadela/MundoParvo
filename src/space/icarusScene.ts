import feathersUrl from './feathers.webp';

/*
 * What is seen flying into the Sun on wings held together with wax: our own two wings, spread in front of the light,
 * their wax running, dripping and letting go of the feathers, which tumble past us and burn. All of it is a function
 * of the seconds since it began. The feathers are painted (three kinds side by side in feathers.webp, tip up); the wax
 * is worked out for every point as a smooth lump with light coming through it. Places are in screen points from the
 * middle, up is up.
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

/** Threads and pieces of arm the wax of one part of the screen is made of */
const DRIPS = 8;
const BONES = 6;
const WAX = `
precision highp float;
uniform float time, top, melt;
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
  if (top > 0.) {
    float y = screen.y - top * (.62 + .5 * noise(vec2(p.x * .011, 3.)) + .22 * noise(vec2(p.x * .031, time * .12)));
    w = vec2((y - p.y) * .92, top * (.9 + .2 * noise(vec2(p.x * .02, p.y * .03 + time * .15))));
  }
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
    // Up in the band the thread is lost in it
    if (top > 0.) string.x += max(0., p.y - screen.y + top * .55) * 1.6;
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
  if (w.x > 26.) discard;
  float in_ = smoothstep(.7, -.7, w.x);
  // The dark it casts on what is behind it
  vec4 c = vec4(.16, .03, 0., 1.) * .42 * exp(-max(w.x, 0.) / 7.) * step(w.x, 26.);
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
  gl_FragColor = c * melt;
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

interface Feather { side: number; s: number; row: number; kind: number; long: number; off: number; seed: number }
/** Long flight feathers behind, two rows of shorter ones laid over them, from the wing's tip in */
const WING: Feather[] = [[0, 23], [1, 22], [2, 24]].flatMap(([row, count]) => Array.from({ length: count }, (_, i) => {
  const s = 1 - i / (count - 1);
  const seed = row * 40 + i;
  const long = [mix(0.62, 1.06, s ** 0.8), 0.5, 0.27][row] * (0.94 + luck(seed) * 0.12);
  // The wax gives out at the tips first
  const off = [1.5, 2.1, 2.9][row] + (1 - s) * [2.3, 2, 1.6][row] + (luck(seed + 9) - 0.5) * 1.3;
  return [-1, 1].map((side) => ({ side, s, row, kind: row === 0 ? (s > 0.5 ? 0 : 1) : row === 1 ? 1 : 2, long, off: off + (luck(seed + side) - 0.5) * 0.7, seed: seed + side * 0.5 }));
})).flat();

/** Threads of wax: where along (the wing or the top, 0–1), size, how far, when it starts and when its drop comes off */
const TOP_DRIPS = [[0.05, 1, 0.34, 0.5, 4.3], [0.2, 0.62, 0.17, 1.3, 9], [0.31, 1.25, 0.46, 0.2, 3.7], [0.45, 0.55, 0.13, 1.9, 9], [0.62, 0.8, 0.2, 1, 4.6], [0.73, 1.35, 0.52, 0.35, 4.1], [0.86, 0.7, 0.24, 1.5, 9], [0.96, 1.05, 0.38, 0.7, 4.9]];
const WING_DRIPS = [[0.2, 0.8, 0.2, 0.9, 2.9], [0.36, 0.55, 0.13, 1.5, 3.4], [0.48, 0.9, 0.27, 0.6, 2.6], [0.62, 0.65, 0.2, 1.2, 3.1], [0.74, 0.85, 0.32, 0.8, 2.8], [0.88, 0.6, 0.22, 1.4, 3.6]];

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
  if (!rays || !feather || !wax || !spark) return null;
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
  return {
    get ready() { return painted; },
    resize(w: number, h: number) {
      [W, H] = [w / 2, h / 2];
      dpr = Math.min(1.75, window.devicePixelRatio || 1) * ease;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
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
        gl.uniform2f(p.u('screen'), W, H);
        gl.uniform4fv(p.u('box'), box);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      };
      gl.bindBuffer(gl.ARRAY_BUFFER, square);
      gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
      gl.useProgram(rays.program);
      gl.uniform1f(rays.u('time'), t);
      flat(rays, [-W, -H, W, H]);

      // The wings swing up into view, beat slowly, and shake harder as they fail
      const X = Math.min(W, H * 1.3);
      const spread = smooth(-0.1, 1.5, t);
      const beat = Math.sin(t * 2.5 - 0.6) * 0.055 + Math.sin(t * 23) * 0.006 * smooth(1, 4, t);
      const wide = smooth(0.5, 1.4, W / H);
      const size = 0.5 * (X + H * 0.62);
      const arm = (side: number, s: number): [number, number] => {
        const [ax, ay, bx, by, cx, cy] = [0.12 * X, -1.2 * H, mix(0.92, 0.7, wide) * X, mix(-0.62, -0.86, wide) * H, mix(0.44, 0.88, wide) * X, mix(-0.7, mix(0.2, 0.36, wide), spread) * H];
        const q = 1 - s;
        const lift = (beat * s * 1.5) * H * 0.5 - (1 - spread) * H * 0.55;
        return [side * (q * q * ax + 2 * q * s * bx + s * s * cx), q * q * ay + 2 * q * s * by + s * s * cy + lift];
      };
      if (painted) {
        gl.useProgram(feather.program);
        gl.uniform2f(feather.u('screen'), W, H);
        const one = (place: number[], turn: number[], long: number, kind: number, side: number, curl: number, hinge: number, burn: number, shade: number, haze: number, seed: number) => {
          gl.uniform3fv(feather.u('place'), place);
          gl.uniformMatrix3fv(feather.u('turn'), false, turn);
          gl.uniform4f(feather.u('shape'), long, kind, side, curl);
          gl.uniform1f(feather.u('hinge'), hinge);
          gl.uniform1f(feather.u('burn'), burn);
          gl.uniform1f(feather.u('shade'), shade);
          gl.uniform1f(feather.u('haze'), haze);
          gl.uniform1f(feather.u('seed'), seed * 3.1);
          gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        };
        const flying: (() => void)[] = [];
        for (const f of WING) {
          const [x, y] = arm(f.side, f.s);
          const long = f.long * size;
          const lean = mix(2.75, 0.42, f.s ** 0.75) * mix(0.75, 1, spread) + (f.row ? 0.12 * f.row : 0) + (luck(f.seed + 3) - 0.5) * 0.07 - beat * 1.4 * f.s;
          const loose = t - f.off;
          if (loose < 0) {
            // About to go, it trembles and slips
            const slip = smooth(-0.8, 0, loose);
            const z = -f.side * (lean + slip * 0.2 + Math.sin(t * 34 + f.seed) * 0.05 * slip);
            one([x, y - slip * 9, f.row * 14], turned(z, -0.12, 0.18 * f.side), long, f.kind, f.side, 0.05 + 0.03 * Math.sin(t * 5 + f.seed), 0, 0, [0.8, 0.9, 1][f.row] * (0.92 + luck(f.seed + 5) * 0.14), 0, f.seed);
            continue;
          }
          // Torn off: the air throws it past us, turning over and over, and some catch fire
          const a = -f.side * lean;
          const [mx, my] = [x - Math.sin(a) * long / 2, y + Math.cos(a) * long / 2];
          const [r1, r2, r3] = [luck(f.seed + 21), luck(f.seed + 33), luck(f.seed + 47)];
          const px = mx + f.side * (40 + 130 * r1) * loose * loose - f.side * 150 * r2 * loose + Math.sin(loose * 3 + r3 * 6) * 34 * Math.min(1, loose);
          const py = my + (60 + 250 * r2) * loose + (150 * r3 - 40) * loose * loose;
          const z = 40 + (r3 > 0.35 ? 330 : -70) * loose * loose * 0.6;
          const spin = turned(a + (r1 - 0.5) * 5 * loose, (r2 - 0.4) * 4.6 * loose, (r3 - 0.5) * 4.6 * loose);
          flying.push(() => one([px, py, z], spin, long, f.kind, f.side, 0.05 + 0.16 * Math.min(1, loose) * (r1 - 0.2), 0.5, r2 > 0.3 ? Math.max(0, loose - 0.25) * (0.35 + r1 * 0.4) : 0, 1.05, Math.max(0, (z - 700) / 250), f.seed));
        }
        for (const go of flying) go();
      }

      gl.useProgram(wax.program);
      gl.uniform1f(wax.u('time'), t);
      const unit = Math.max(9, Math.min(Math.sqrt(W * H) * 0.036, 19));
      /** Runs, sticks and runs on. Then its drop is too heavy and falls, and the thread springs back */
      const threads = (all: number[][], from: (s: number) => [number, number], reach: number, before = 0) => {
        const drip: number[] = [];
        const drop: number[] = [];
        for (let i = 0; i < DRIPS; i++) {
          const d = all[i];
          if (!d || t < d[3]) { drip.push(0, 0, 0, 0); drop.push(0, 0, 0, 1); continue; }
          const [s, big, far, start, fall] = d;
          const [x, y] = from(s);
          const u = (t - start) / 3.6;
          const slide = Math.min(1.15, u ** 1.5) + 0.035 * Math.sin(u * 13);
          const gone = t - fall;
          const b = unit * big * smooth(0, 0.7, t - start);
          const len = before + Math.max(0, slide * far * reach) * (gone > 0 ? 1 - 0.3 * smooth(0, 0.25, gone) + 0.05 * Math.sin(gone * 22) * Math.exp(-gone * 5) : 1);
          const pinch = smooth(-0.5, 0, gone);
          drip.push(x, y, len, b * (gone > 0 ? 0.5 + 0.12 * Math.min(2, gone) : 1));
          drop.push(b * mix(0.62, 0.3, gone > 0 ? 0.6 : pinch), gone > 0 ? y - before - slide * far * reach - 70 * gone - 900 * gone * gone : 0, gone > 0 ? b * 0.96 : 0, 1.3 + Math.min(1.6, Math.max(0, gone) * 4));
        }
        gl.uniform4fv(wax.u('drip'), drip);
        gl.uniform4fv(wax.u('loose'), drop);
      };
      const melt = smooth(0.3, 1.1, t);
      gl.uniform1f(wax.u('melt'), 1);
      // The wax along each arm, thinning as it runs off
      gl.uniform1f(wax.u('top'), 0);
      for (const side of [-1, 1]) {
        const stops = [0.02, 0.2, 0.38, 0.55, 0.71, 0.86, 0.98].map((s) => arm(side, s));
        gl.uniform4fv(wax.u('bone'), Array.from({ length: BONES }, (_, i) => [...stops[i], ...stops[i + 1]]).flat());
        const thick = (i: number) => unit * mix(1.15, 0.42, i / BONES) * (1 - 0.35 * smooth(2.5, 6, t));
        gl.uniform2fv(wax.u('thick'), Array.from({ length: BONES }, (_, i) => [thick(i), thick(i + 1)]).flat());
        threads(WING_DRIPS.map((d) => [d[0], d[1], d[2], d[3] + (side > 0 ? 0.25 : 0), d[4] + (side > 0 ? 0.3 : 0)]), (s) => arm(side, s), H * 2);
        flat(wax, side < 0 ? [-W, -H, 0, Math.min(H, stops[6][1] + 60)] : [0, -H, W, Math.min(H, stops[6][1] + 60)]);
      }
      // And over our eyes
      if (melt > 0) {
        gl.uniform1f(wax.u('top'), melt * unit * 2.6);
        gl.uniform2fv(wax.u('thick'), new Array(BONES * 2).fill(0));
        threads(TOP_DRIPS, (s) => [mix(-W, W, s), H + unit * 3], H * 1.5, unit * 3 + melt * unit * 1.4);
        flat(wax, [-W, t > 3.6 ? -H : -H * 0.6, W, H]);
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
