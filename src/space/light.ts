/*
 * The oldest light there is. It comes from every direction, so first a ball of it closes over everything, and then we
 * are inside: it fills the screen and can be looked round in. The specks are our own drawing, with the typical size of
 * the real ones (about a degree). ESA's Planck map itself may not be used commercially without asking, so it isn't here.
 */
const COLS = 144;
const ROWS = 96;

const COVER = `
attribute vec2 place;
varying vec2 at;
void main() { at = place; gl_Position = vec4(place, 0., 1.); }`;

/** Specks of every size on a ball, strongest at about a degree. Drawn once, onto the six sides of a box around it,
 *  so they stay sharp at the poles too. */
const SPECKS = `
precision highp float;
uniform vec3 side, right, up;
varying vec2 at;
vec3 hash(vec3 p) {
  p = fract(p * vec3(.1031, .1030, .0973));
  p += dot(p, p.yxz + 33.33);
  return fract((p.xxy + p.yxx) * p.zyx) * 2. - 1.;
}
float noise(vec3 p) {
  vec3 i = floor(p), f = p - i, u = f * f * f * (f * (f * 6. - 15.) + 10.);
  #define G(o) dot(hash(i + o + 200.), f - o)
  return mix(mix(mix(G(vec3(0,0,0)), G(vec3(1,0,0)), u.x), mix(G(vec3(0,1,0)), G(vec3(1,1,0)), u.x), u.y),
             mix(mix(G(vec3(0,0,1)), G(vec3(1,0,1)), u.x), mix(G(vec3(0,1,1)), G(vec3(1,1,1)), u.x), u.y), u.z);
}
void main() {
  vec3 p = normalize(side + at.x * right + at.y * up);
  float v = .3 * noise(p * 3. + 7.) + .35 * noise(p * 7. + 3.) + .5 * noise(p * 15. + 11.)
    + .8 * noise(p * 29. + 5.) + 1. * noise(p * 47. + 2.) + .6 * noise(p * 78. + 9.);
  gl_FragColor = vec4(vec3(.5 + v * .52), 1.);
}`;

const BALL = `
attribute vec2 place;   // longitude, latitude
uniform vec2 half_, centre;
uniform float radius, tilt, turn;
varying vec3 way;
varying float facing;
void main() {
  float l = place.x, p = place.y;
  vec3 a = vec3(cos(p) * sin(l), sin(p), cos(p) * cos(l));
  vec3 s = vec3(a.x, a.y * cos(tilt) - a.z * sin(tilt), a.y * sin(tilt) + a.z * cos(tilt));
  way = vec3(cos(p) * sin(l + turn), sin(p), cos(p) * cos(l + turn));
  facing = s.z;
  gl_Position = vec4((centre + s.xy * radius) / half_, -s.z * .5, 1.);
}`;

// Cool specks in the blues of space, warm ones in pale gold
const COLOURS = `
precision highp float;
uniform samplerCube picture;
varying vec3 way;
vec3 colour() {
  float v = textureCube(picture, way).r;
  vec3 c = mix(vec3(.02, .07, .3), vec3(.07, .3, .74), smoothstep(.2, .46, v));
  c = mix(c, vec3(.33, .8, .9), smoothstep(.44, .6, v));
  c = mix(c, vec3(.98, .94, .78), smoothstep(.6, .73, v));
  return mix(c, vec3(.95, .62, .28), smoothstep(.74, .88, v));
}`;

// From outside: at first a faint glow behind the last galaxies, then the ball closes over everything
const OUTSIDE = `${COLOURS}
uniform float solid, shown;
varying float facing;
void main() {
  float rim = pow(1. - clamp(facing, 0., 1.), 2.5);
  vec3 c = colour() * (1. - .45 * rim) + vec3(.2, .5, .7) * rim * .5;
  float a = shown * mix(.16 + rim * .7, 1., solid);
  if (facing < 0.) a = 0.;
  gl_FragColor = vec4(c * a, a);
}`;

// From inside: each point of the screen looks its own way
const AROUND = `
attribute vec2 place;
uniform vec2 half_;
uniform float focal, turn, tilt;
varying vec3 way;
varying vec2 edge;
void main() {
  vec3 r = vec3(place * half_, -focal);
  r = vec3(r.x, r.y * cos(tilt) - r.z * sin(tilt), r.y * sin(tilt) + r.z * cos(tilt));
  way = vec3(r.x * cos(turn) + r.z * sin(turn), r.y, r.z * cos(turn) - r.x * sin(turn));
  edge = place;
  gl_Position = vec4(place, 0., 1.);
}`;

// A little darker towards the edges, where the names and buttons are
const INSIDE = `${COLOURS}
uniform float shown;
varying vec2 edge;
void main() {
  vec3 c = colour() * (1. - .2 * dot(edge, edge));
  gl_FragColor = vec4(c * shown, shown);
}`;

/** How far off the picture is, for a screen: a right angle across its longer side */
export const focalOf = (w: number, h: number) => Math.max(w, h) / 2;

export interface LightPose {
  /** Its middle, from the middle of the screen */
  x: number;
  y: number;
  radius: number;
  /** 0 the ball seen from outside, 1 all around us */
  inside: number;
  /** 0 only its rim, 1 closed over everything inside */
  solid: number;
  shown: number;
  /** Turned round, and tipped, in radians */
  turn: number;
  tilt: number;
  /** Where we look from inside, and how far the sky has fallen back on the way into the dark, 0–1 */
  lookUp: number;
  away: number;
}

export function makeLight(canvas: HTMLCanvasElement, sharp: boolean) {
  const gl = canvas.getContext('webgl', { antialias: true, alpha: true });
  if (!gl) return null;
  const build = (vertex: string, fragment: string) => {
    const program = gl.createProgram();
    for (const [type, code] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, code);
      gl.compileShader(s);
      gl.attachShader(program, s);
    }
    gl.bindAttribLocation(program, 0, 'place');
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program) ?? 'Shader failed');
    return program;
  };
  const cover = build(COVER, SPECKS);
  const program = build(BALL, OUTSIDE);
  const around = build(AROUND, INSIDE);

  // The picture, drawn once by the graphics chip itself
  const size = sharp ? 1024 : 512;
  gl.bindTexture(gl.TEXTURE_CUBE_MAP, gl.createTexture());
  const sides = [
    [[1, 0, 0], [0, 0, -1], [0, -1, 0]], [[-1, 0, 0], [0, 0, 1], [0, -1, 0]],
    [[0, 1, 0], [1, 0, 0], [0, 0, 1]], [[0, -1, 0], [1, 0, 0], [0, 0, -1]],
    [[0, 0, 1], [1, 0, 0], [0, -1, 0]], [[0, 0, -1], [-1, 0, 0], [0, -1, 0]],
  ];
  for (let i = 0; i < 6; i++) gl.texImage2D(gl.TEXTURE_CUBE_MAP_POSITIVE_X + i, 0, gl.RGBA, size, size, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
  const frame = gl.createFramebuffer();
  gl.bindFramebuffer(gl.FRAMEBUFFER, frame);
  gl.viewport(0, 0, size, size);
  gl.useProgram(cover);
  const screen = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, screen);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  for (const [i, box] of sides.entries()) {
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_CUBE_MAP_POSITIVE_X + i, gl.getParameter(gl.TEXTURE_BINDING_CUBE_MAP), 0);
    ['side', 'right', 'up'].forEach((name, k) => gl.uniform3fv(gl.getUniformLocation(cover, name), box[k]));
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  gl.deleteFramebuffer(frame);
  gl.generateMipmap(gl.TEXTURE_CUBE_MAP);
  gl.texParameteri(gl.TEXTURE_CUBE_MAP, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);

  gl.useProgram(program);
  const points: number[] = [];
  const faces: number[] = [];
  for (let r = 0; r <= ROWS; r++) {
    const lat = (r / ROWS - 0.5) * Math.PI;
    for (let c = 0; c <= COLS; c++) {
      const lon = (c / COLS - 0.5) * Math.PI * 2;
      points.push(lon, lat);
      if (c === COLS || r === ROWS) continue;
      const i = r * (COLS + 1) + c;
      faces.push(i, i + 1, i + COLS + 1, i + 1, i + COLS + 2, i + COLS + 1);
    }
  }
  const ball = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, ball);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(points), gl.STATIC_DRAW);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(faces), gl.STATIC_DRAW);
  // Both take their points from the first slot
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  const named = (p: WebGLProgram, names: string[]) => Object.fromEntries(names.map((n) => [n, gl.getUniformLocation(p, n)]));
  const u = named(program, ['half_', 'centre', 'radius', 'tilt', 'solid', 'shown', 'turn']);
  const v = named(around, ['half_', 'focal', 'turn', 'tilt', 'shown']);

  let w = 1;
  let h = 1;
  return {
    resize(width: number, height: number) {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      w = width;
      h = height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
    },
    draw(p: LightPose) {
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      if (p.inside < 1) {
        gl.useProgram(program);
        gl.enable(gl.DEPTH_TEST);
        gl.disable(gl.BLEND);
        gl.bindBuffer(gl.ARRAY_BUFFER, ball);
        gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
        gl.uniform2f(u.half_, w / 2, h / 2);
        gl.uniform2f(u.centre, p.x, -p.y);
        gl.uniform1f(u.radius, p.radius);
        gl.uniform1f(u.tilt, p.tilt);
        gl.uniform1f(u.solid, p.solid);
        gl.uniform1f(u.shown, p.shown);
        gl.uniform1f(u.turn, p.turn);
        gl.drawElements(gl.TRIANGLES, faces.length, gl.UNSIGNED_SHORT, 0);
      }
      if (p.inside > 0) {
        gl.useProgram(around);
        gl.disable(gl.DEPTH_TEST);
        gl.enable(gl.BLEND);
        gl.bindBuffer(gl.ARRAY_BUFFER, screen);
        gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
        gl.uniform2f(v.half_, w / 2, h / 2);
        gl.uniform1f(v.focal, focalOf(w, h) * (1 - 0.45 * p.away));
        gl.uniform1f(v.turn, p.turn);
        gl.uniform1f(v.tilt, p.lookUp);
        gl.uniform1f(v.shown, p.shown * p.inside);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      }
    },
    dispose() {
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    },
  };
}
