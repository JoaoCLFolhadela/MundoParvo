import { geoNaturalEarth1Raw } from 'd3-geo';
import { merge, mesh } from 'topojson-client';
import type { MultiPolygon, Position } from 'geojson';
import { world } from '../data/worldShapes';

/*
 * The Earth as one sheet: laid flat it is the app's own map (Natural Earth projection), folded it is a globe.
 * Written straight in WebGL, so space needs no 3D library: the graphics chip bends the sheet, which keeps it smooth.
 */
const COLS = 144;
const ROWS = 72;

const VERTEX = `
attribute vec2 place;   // longitude, latitude
attribute vec2 flatAt;  // where it lies on the flat map, 1 = half the map's width
uniform vec2 half_, centre;
uniform float fold, radius, spread, lon, lat;
varying vec2 uv;
varying float facing;
void main() {
  float l = place.x - lon, p = place.y;
  vec3 a = vec3(cos(p) * sin(l), sin(p), cos(p) * cos(l));
  vec3 s = vec3(a.x, a.y * cos(lat) - a.z * sin(lat), a.y * sin(lat) + a.z * cos(lat));
  vec3 at = mix(vec3(flatAt * spread, 0.), s * radius, fold);
  uv = vec2(place.x / 6.2831853 + .5, .5 - place.y / 3.14159265);
  facing = s.z;
  gl_Position = vec4((centre + at.xy) / half_, -at.z / (radius * 2.), 1.);
}`;

// The picture holds what is where (red land, green coast, blue borders); the colours are mixed here,
// from the map's sea and parchment to the blues of space
const FRAGMENT = `
precision highp float;
uniform sampler2D picture;
uniform float fold, cold;
varying vec2 uv;
varying float facing;
void main() {
  vec3 m = texture2D(picture, uv).rgb;
  vec3 warm = mix(vec3(.27, .41, .43), vec3(.86, .81, .7), m.r);
  warm = mix(warm, vec3(.23, .165, .1), max(m.g * .8, m.b * .5));
  vec3 blue = mix(vec3(.03, .1, .235), vec3(.105, .33, .57), m.r);
  blue = mix(blue, vec3(.25, .62, .8), m.b * .4);
  blue = mix(blue, vec3(.33, .9, .9), m.g);
  vec3 c = mix(warm, blue, cold);
  float edge = 1. - clamp(facing, 0., 1.);
  c *= 1. - fold * .35 * edge;
  c += vec3(.33, .8, 1.) * pow(edge, 4.) * .7 * fold * cold;
  gl_FragColor = vec4(c, 1.);
}`;

export interface Pose {
  /** 0 flat, 1 globe */
  fold: number;
  /** 0 the map's colours, 1 the colours of space */
  cold: number;
  /** All in screen points, the centre measured from the middle of the screen */
  radius: number;
  halfWidth: number;
  x: number;
  y: number;
  /** The spot on Earth facing us, in radians */
  lon: number;
  lat: number;
}

/** Half the width of the flat Natural Earth map, in its own units */
const FLAT_HALF = geoNaturalEarth1Raw(Math.PI, 0)[0];

function paint(size: number) {
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size / 2;
  const g = c.getContext('2d')!;
  g.fillStyle = '#000';
  g.fillRect(0, 0, size, size / 2);
  g.lineJoin = 'round';
  g.globalCompositeOperation = 'lighter';
  return { c, g };
}

const wait = () => new Promise<void>((done) => requestAnimationFrame(() => setTimeout(done, 0)));

/** Builds the globe in small steps, one a frame, so the clouds in front of it keep moving. */
export async function makeGlobe(canvas: HTMLCanvasElement, sharp: boolean, progress: (p: number) => void) {
  const gl = canvas.getContext('webgl', { antialias: true, alpha: true });
  if (!gl) throw new Error('No WebGL');
  progress(0.1);
  await wait();

  const size = sharp && gl.getParameter(gl.MAX_TEXTURE_SIZE) >= 4096 ? 4096 : 2048;
  const { c: picture, g } = paint(size);
  const trace = (line: Position[]) => {
    let pen = false;
    for (const [lon, lat] of line) {
      const x = ((lon + 180) / 360) * size;
      const y = ((90 - lat) / 180) * (size / 2);
      if (pen) g.lineTo(x, y);
      else g.moveTo(x, y);
      pen = true;
    }
  };
  const countries = world.objects.countries;
  const land = merge(world, countries.geometries as Parameters<typeof merge>[1]) as MultiPolygon;
  progress(0.3);
  await wait();
  g.beginPath();
  for (const ring of land.coordinates.flat()) {
    // A ring that steps over the date line (eastern Russia) carries on past the edge, and is drawn again on the other side
    let shift = 0;
    const whole = ring.map(([lon, lat], i) => {
      const step = i && lat > -89 ? lon - ring[i - 1][0] : 0;
      if (Math.abs(step) > 180) shift -= Math.sign(step) * 360;
      return [lon + shift, lat];
    });
    const over = whole.some(([lon]) => Math.abs(lon) > 180.01);
    // A ring that goes all the way round (Antarctica's coast) has a pole inside it: close it along that edge
    const [first, end] = [whole[0], whole[whole.length - 1]];
    if (Math.abs(end[0] - first[0]) > 359) {
      const pole = first[1] < 0 ? -90 : 90;
      whole.push([end[0], pole], [first[0], pole]);
    }
    for (const by of over ? [-360, 0, 360] : [0]) trace(whole.map(([lon, lat]) => [lon + by, lat]));
  }
  g.fillStyle = '#f00';
  g.fill('evenodd');
  progress(0.4);
  await wait();
  const width = size / 2048;
  // The map is cut open down the Pacific and along the south pole: those cuts are not coast
  const isCut = (a: Position, b: Position) => Math.abs(a[0] - b[0]) > 180 || (Math.abs(a[0]) > 179.9 && Math.abs(b[0]) > 179.9) || (a[1] < -89 && b[1] < -89);
  g.beginPath();
  for (const line of mesh(world, countries, (a, b) => a === b).coordinates) {
    for (let i = 1, from = 0; i <= line.length; i++) {
      if (i < line.length && !isCut(line[i - 1], line[i])) continue;
      trace(line.slice(from, i));
      from = i;
    }
  }
  g.strokeStyle = '#0f0';
  g.lineWidth = 1.7 * width;
  g.stroke();
  progress(0.5);
  await wait();
  g.beginPath();
  for (const line of mesh(world, countries, (a, b) => a !== b).coordinates) trace(line);
  g.strokeStyle = '#00f';
  g.lineWidth = 1.2 * width;
  g.stroke();
  progress(0.6);
  await wait();

  const program = gl.createProgram();
  for (const [type, code] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, code);
    gl.compileShader(s);
    gl.attachShader(program, s);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program) ?? 'Shader failed');
  gl.useProgram(program);

  const points: number[] = [];
  const faces: number[] = [];
  for (let r = 0; r <= ROWS; r++) {
    for (let c = 0; c <= COLS; c++) {
      const lon = (c / COLS - 0.5) * Math.PI * 2;
      const lat = (r / ROWS - 0.5) * Math.PI;
      const [x, y] = geoNaturalEarth1Raw(lon, lat);
      points.push(lon, lat, x / FLAT_HALF, y / FLAT_HALF);
      if (c === COLS || r === ROWS) continue;
      const i = r * (COLS + 1) + c;
      faces.push(i, i + 1, i + COLS + 1, i + 1, i + COLS + 2, i + COLS + 1);
    }
  }
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(points), gl.STATIC_DRAW);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(faces), gl.STATIC_DRAW);
  for (const [name, offset] of [['place', 0], ['flatAt', 8]] as const) {
    const at = gl.getAttribLocation(program, name);
    gl.enableVertexAttribArray(at);
    gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 16, offset);
  }
  progress(0.75);
  await wait();

  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, picture);
  gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  // Keeps the coasts crisp towards the edge of the globe
  const crisp = gl.getExtension('EXT_texture_filter_anisotropic');
  if (crisp) gl.texParameterf(gl.TEXTURE_2D, crisp.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(8, gl.getParameter(crisp.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));
  // The picture now lives on the graphics chip: give its memory back
  picture.width = picture.height = 0;
  gl.enable(gl.DEPTH_TEST);
  progress(0.95);
  await wait();

  const u = (name: string) => gl.getUniformLocation(program, name);
  const at = { half: u('half_'), centre: u('centre'), fold: u('fold'), cold: u('cold'), radius: u('radius'), spread: u('spread'), lon: u('lon'), lat: u('lat') };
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
    draw(p: Pose) {
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.uniform2f(at.half, w / 2, h / 2);
      gl.uniform2f(at.centre, p.x, -p.y);
      gl.uniform1f(at.fold, p.fold);
      gl.uniform1f(at.cold, p.cold);
      gl.uniform1f(at.radius, p.radius);
      gl.uniform1f(at.spread, p.halfWidth);
      gl.uniform1f(at.lon, p.lon);
      gl.uniform1f(at.lat, p.lat);
      gl.drawElements(gl.TRIANGLES, faces.length, gl.UNSIGNED_SHORT, 0);
    },
    dispose() {
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    },
  };
}
