import { geoNaturalEarth1Raw } from 'd3-geo';
import { merge, mesh } from 'topojson-client';
import type { MultiPolygon, Position } from 'geojson';
import { world } from '../data/worldShapes';
import { CLOSE_LIGHT, type Triple } from './ball';

/*
 * The Earth as one sheet: laid flat it is the app's own map (Natural Earth projection), folded it is a globe.
 * Written straight in WebGL, so space needs no 3D library: the graphics chip bends the sheet, which keeps it smooth.
 */
const COLS = 144;
const ROWS = 72;

/** How far from the pole the polar pictures reach, in degrees */
const CAP = 32;
const CAP_SIZE = 1024;

const VERTEX = `
#define CAP ${((CAP * Math.PI) / 180).toFixed(6)}
attribute vec2 place;   // longitude, latitude
attribute vec2 flatAt;  // where it lies on the flat map, 1 = half the map's width
uniform vec2 half_, centre;
uniform float fold, radius, spread, lon, lat;
varying vec2 uv, cap;
varying float facing, north;
varying vec3 out_;   // which way the ground faces: right, up, towards us
void main() {
  float l = place.x - lon, p = place.y;
  vec3 a = vec3(cos(p) * sin(l), sin(p), cos(p) * cos(l));
  vec3 s = vec3(a.x, a.y * cos(lat) - a.z * sin(lat), a.y * sin(lat) + a.z * cos(lat));
  vec3 at = mix(vec3(flatAt * spread, 0.), s * radius, fold);
  uv = vec2(place.x / 6.2831853 + .5, .5 - place.y / 3.14159265);
  // The same spot on the picture of the nearer pole, which has the pole in its middle
  north = p;
  float away = (1.5707963 - abs(p)) / CAP;
  cap = vec2(sin(place.x), cos(place.x)) * away;
  facing = s.z;
  out_ = s;
  gl_Position = vec4((centre + at.xy) / half_, -at.z / (radius * 2.), 1.);
}`;

// The picture holds what is where (red land, green coast, blue borders); the colours are mixed here,
// from the map's sea and parchment to the blues of space
const FRAGMENT = `
precision highp float;
uniform sampler2D picture, northCap, southCap;
uniform float fold, cold, night, tiny;
uniform sampler2D lamps, day, cloudy, monthFrom, monthTo;
uniform float natural, clouds, daynight, seasons, turning;
uniform vec3 sun, key;
varying vec2 uv, cap;
varying float facing, north;
varying vec3 out_;
uniform vec3 sunlight;
void main() {
  vec3 m = texture2D(picture, uv).rgb;
  // A flat picture of the world is stretched thin at the poles and turns blurry there once it is round
  vec2 at = cap * .5 + .5;
  vec3 polar = north > 0. ? texture2D(northCap, at).rgb : texture2D(southCap, at).rgb;
  m = mix(m, polar, smoothstep(.98, .85, length(cap)) * smoothstep(.2, .5, fold));
  vec3 warm = mix(vec3(.27, .41, .43), vec3(.86, .81, .7), m.r);
  warm = mix(warm, vec3(.23, .165, .1), max(m.g * .8, m.b * .5));
  vec3 blue = mix(vec3(.03, .1, .235), vec3(.105, .33, .57), m.r);
  blue = mix(blue, vec3(.25, .62, .8), m.b * .4);
  blue = mix(blue, vec3(.33, .9, .9), m.g);
  vec3 c = mix(warm, blue, cold);
  // The photographs: the Earth's own colours, lit as the other planets are, or by the Sun where it is now
  float photo = min(1., natural + clouds + daynight + seasons);
  if (photo > 0.) {
    vec3 bare = texture2D(day, uv).rgb;
    vec3 ground = bare * natural + texture2D(cloudy, uv).rgb * clouds;
    // Between two months one picture melts into the next
    if (seasons > 0.) ground += mix(texture2D(monthFrom, uv).rgb, texture2D(monthTo, uv).rgb, turning) * seasons;
    ground /= max(.001, natural + clouds + seasons);
    ground *= .3 + .85 * smoothstep(-.15, .8, dot(out_, key));
    if (daynight > 0.) {
      float up = dot(out_, sun);
      float l = texture2D(lamps, uv).r;
      vec3 after = bare * .07 + mix(vec3(.84, .5, .2), vec3(1., .95, .8), l) * min(1., pow(l, .7) * 1.15);
      vec3 lit = mix(after, bare * (.25 + .9 * smoothstep(0., .6, up)), smoothstep(-.12, .1, up));
      // A warm rim of dusk where one turns into the other
      lit += vec3(.11, .045, .01) * smoothstep(.1, 0., abs(up));
      ground = mix(ground, lit, daynight / max(.001, natural + clouds + daynight + seasons));
    }
    c = mix(c, ground, photo);
  }
  if (night > 0.) {
    // The sun down: dark land and sea, faint coasts and borders, and the lamps
    vec3 dark = mix(vec3(.012, .022, .05), vec3(.07, .1, .17), m.r);
    dark = mix(dark, vec3(.3, .42, .65), max(m.g * .45, m.b * .3));
    float l = texture2D(lamps, uv).r;
    dark = mix(dark, mix(vec3(.84, .5, .2), vec3(1., .95, .8), l), min(1., pow(l, .7) * 1.15));
    c = mix(c, dark, night * (1. - tiny));   // shrunk among the planets, it is in daylight like them
  }
  float edge = 1. - clamp(facing, 0., 1.);
  c *= 1. - fold * .35 * edge;
  c += mix(vec3(.33, .8, 1.), vec3(.3, .55, .95), photo) * pow(edge, mix(4., 2.6, photo)) * .7 * fold * cold;
  // Shrunk to a dot it would be lost against the dark, so it brightens on the way
  c = mix(c, c * 1.9 + vec3(.03, .08, .12), tiny);
  // and, out among the other planets, it has a day and a night like them
  c *= mix(1., .2 + .95 * smoothstep(-.06, .55, dot(out_, sunlight)), tiny);
  gl_FragColor = vec4(c, 1.);
}`;

export interface Pose {
  /** 0 flat, 1 globe */
  fold: number;
  /** 0 the map's colours, 1 the colours of space */
  cold: number;
  /** 0–1: the sun goes down and the lamps come on */
  night: number;
  /** 0–1 each: how much the photographs show in place of the atlas */
  natural: number;
  clouds: number;
  daynight: number;
  seasons: number;
  /** Which month the seasons show: 0 is the middle of January, and 11.5 is half way from December back to it */
  month: number;
  /** All in screen points, the centre measured from the middle of the screen */
  radius: number;
  halfWidth: number;
  x: number;
  y: number;
  /** The spot on Earth facing us, in radians */
  lon: number;
  lat: number;
  /** Where the sunlight comes from, which only shows once it is small among the planets */
  light?: Triple;
}

/** Where the Sun is at this moment, as seen: right, up, towards us */
function sunNow(lon: number, lat: number): Triple {
  const now = new Date();
  const days = (now.getTime() - Date.UTC(now.getUTCFullYear(), 0, 1)) / 86400000;
  const rad = Math.PI / 180;
  const north = -23.44 * rad * Math.cos((2 * Math.PI * (days + 10)) / 365.25);
  // Overhead at Greenwich around noon there, moving west 15 degrees an hour
  const l = -15 * rad * (now.getUTCHours() + now.getUTCMinutes() / 60 - 12) - lon;
  const [x, y, z] = [Math.cos(north) * Math.sin(l), Math.sin(north), Math.cos(north) * Math.cos(l)];
  return [x, y * Math.cos(lat) - z * Math.sin(lat), y * Math.sin(lat) + z * Math.cos(lat)];
}

/** Half the width of the flat Natural Earth map, in its own units */
const FLAT_HALF = geoNaturalEarth1Raw(Math.PI, 0)[0];

function paint(width: number, height: number) {
  const c = document.createElement('canvas');
  c.width = width;
  c.height = height;
  const g = c.getContext('2d')!;
  g.fillStyle = '#000';
  g.fillRect(0, 0, width, height);
  g.lineJoin = 'round';
  g.globalCompositeOperation = 'lighter';
  return { c, g };
}

const wait = () => new Promise<void>((done) => requestAnimationFrame(() => setTimeout(done, 0)));

/**
 * Builds the globe in small steps, one a frame, so the clouds in front of it keep moving.
 * `mapCentre` is the longitude in the middle of the flat map.
 */
export async function makeGlobe(canvas: HTMLCanvasElement, sharp: boolean, mapCentre: number, progress: (p: number) => void) {
  const gl = canvas.getContext('webgl', { antialias: true, alpha: true });
  if (!gl) throw new Error('No WebGL');
  progress(0.1);
  await wait();

  const size = sharp && gl.getParameter(gl.MAX_TEXTURE_SIZE) >= 4096 ? 4096 : 2048;
  const { c: picture, g: flat } = paint(size, size / 2);
  type Plot = (at: Position) => [number, number];
  const world2d: Plot = ([lon, lat]) => [((lon + 180) / 360) * size, ((90 - lat) / 180) * (size / 2)];
  const trace = (line: Position[], plot = world2d, g = flat) => {
    let pen = false;
    for (const at of line) {
      const [x, y] = plot(at);
      if (pen) g.lineTo(x, y);
      else g.moveTo(x, y);
      pen = true;
    }
  };
  const countries = world.objects.countries;
  const land = merge(world, countries.geometries as Parameters<typeof merge>[1]) as MultiPolygon;
  progress(0.3);
  await wait();
  flat.beginPath();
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
  flat.fillStyle = '#f00';
  flat.fill('evenodd');
  progress(0.4);
  await wait();
  const width = size / 2048;
  // The map is cut open down the Pacific and along the south pole: those cuts are not coast
  const isCut = (a: Position, b: Position) => Math.abs(a[0] - b[0]) > 180 || (Math.abs(a[0]) > 179.9 && Math.abs(b[0]) > 179.9) || (a[1] < -89 && b[1] < -89);
  const coast: Position[][] = [];
  for (const line of mesh(world, countries, (a, b) => a === b).coordinates) {
    for (let i = 1, from = 0; i <= line.length; i++) {
      if (i < line.length && !isCut(line[i - 1], line[i])) continue;
      coast.push(line.slice(from, i));
      from = i;
    }
  }
  const borders = mesh(world, countries, (a, b) => a !== b).coordinates;
  const rule = (g: CanvasRenderingContext2D, lines: Position[][], colour: string, lineWidth: number, plot?: Plot) => {
    g.beginPath();
    for (const line of lines) trace(line, plot, g);
    g.strokeStyle = colour;
    g.lineWidth = lineWidth;
    g.stroke();
  };
  rule(flat, coast, '#0f0', 1.7 * width);
  progress(0.5);
  await wait();
  rule(flat, borders, '#00f', 1.2 * width);
  progress(0.55);
  await wait();

  // Each pole again, seen from straight above
  const caps: HTMLCanvasElement[] = [];
  const perDegree = CAP_SIZE / 2 / CAP;
  for (const side of [1, -1]) {
    const { c, g } = paint(CAP_SIZE, CAP_SIZE);
    const away = (at: Position) => 90 - side * at[1];
    const plot: Plot = (at) => {
      const lon = (at[0] * Math.PI) / 180;
      return [CAP_SIZE / 2 + Math.sin(lon) * away(at) * perDegree, CAP_SIZE / 2 + Math.cos(lon) * away(at) * perDegree];
    };
    const near = (line: Position[]) => line.some((at) => away(at) < CAP * 1.5);
    g.beginPath();
    for (const ring of land.coordinates.flat()) if (near(ring)) trace(ring, plot, g);
    g.fillStyle = '#f00';
    g.fill('evenodd');
    // The same thickness on the globe as elsewhere, but for the coast, a touch finer to keep the small Arctic islands clear
    const same = (perDegree * 360) / 2048;
    rule(g, coast.filter(near), '#0f0', 1.3 * same, plot);
    rule(g, borders.filter(near), '#00f', 1.2 * same, plot);
    caps.push(c);
    progress(0.6);
    await wait();
  }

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
      const across = (c / COLS - 0.5) * Math.PI * 2;
      const lon = across + (mapCentre * Math.PI) / 180;
      const lat = (r / ROWS - 0.5) * Math.PI;
      const [x, y] = geoNaturalEarth1Raw(across, lat);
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

  // Keeps the coasts crisp towards the edge of the globe
  const crisp = gl.getExtension('EXT_texture_filter_anisotropic');
  for (const [unit, [name, from]] of ([['picture', picture], ['northCap', caps[0]], ['southCap', caps[1]]] as const).entries()) {
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, from);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    // The world carries on past the picture's edge when the map isn't centred on Greenwich
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, unit ? gl.CLAMP_TO_EDGE : gl.REPEAT);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    if (crisp) gl.texParameterf(gl.TEXTURE_2D, crisp.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(8, gl.getParameter(crisp.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));
    gl.uniform1i(gl.getUniformLocation(program, name), unit);
    // The picture now lives on the graphics chip: give its memory back
    from.width = from.height = 0;
  }
  // The lamps and the photographs are only fetched if they are ever shown; a single black dot stands in until then
  const later = (unit: number, name: string, url: string) => {
    const texture = gl.createTexture();
    let asked = false;
    const made = {
      ready: false,
      /** Puts the picture on one of the chip's units */
      use(on: number) {
        gl.activeTexture(gl.TEXTURE0 + on);
        gl.bindTexture(gl.TEXTURE_2D, texture);
      },
      fetch() {
        if (asked) return;
        asked = true;
        const image = new Image();
        image.onload = () => {
          hang(image);
          made.ready = true;
        };
        image.src = `${import.meta.env.BASE_URL}${url}`;
      },
    };
    const hang = (from: TexImageSource | null) => {
      gl.activeTexture(gl.TEXTURE0 + unit);
      gl.bindTexture(gl.TEXTURE_2D, texture);
      if (!from) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, 1, 1, 0, gl.RGB, gl.UNSIGNED_BYTE, new Uint8Array(3));
      else {
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, from);
        gl.generateMipmap(gl.TEXTURE_2D);
      }
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, from ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      if (crisp && from) gl.texParameterf(gl.TEXTURE_2D, crisp.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(8, gl.getParameter(crisp.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));
    };
    hang(null);
    gl.uniform1i(gl.getUniformLocation(program, name), unit);
    return made;
  };
  const sharpness = size === 4096 ? '' : '-small';
  const lamps = later(3, 'lamps', `night/globe${sharpness}.jpg`);
  const day = later(4, 'day', `earth/day${sharpness}.jpg`);
  gl.uniform1i(gl.getUniformLocation(program, 'monthTo'), 7);
  const cloudy = later(5, 'cloudy', `earth/clouds${sharpness}.jpg`);
  // Twelve pictures, fetched together the first time the seasons are asked for. Two at a time are on the chip's units
  let months: ReturnType<typeof later>[] | undefined;
  gl.enable(gl.DEPTH_TEST);
  progress(0.95);
  await wait();

  const u = (name: string) => gl.getUniformLocation(program, name);
  const at = { half: u('half_'), centre: u('centre'), fold: u('fold'), cold: u('cold'), night: u('night'), tiny: u('tiny'), sunlight: u('sunlight'), natural: u('natural'), clouds: u('clouds'), daynight: u('daynight'), seasons: u('seasons'), turning: u('turning'), sun: u('sun'), key: u('key'), radius: u('radius'), spread: u('spread'), lon: u('lon'), lat: u('lat') };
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
      gl.uniform1f(at.night, p.night);
      if (p.night > 0 || p.daynight > 0) lamps.fetch();
      if (p.natural > 0 || p.daynight > 0) day.fetch();
      if (p.clouds > 0) cloudy.fetch();
      // Until a picture has come the atlas stays
      gl.uniform1f(at.natural, day.ready ? p.natural : 0);
      gl.uniform1f(at.clouds, cloudy.ready ? p.clouds : 0);
      gl.uniform1f(at.daynight, day.ready ? p.daynight : 0);
      if (p.seasons > 0) {
        months ??= Array.from({ length: 12 }, (_, i) => later(6, 'monthFrom', `earth/months/${String(i + 1).padStart(2, '0')}.jpg`));
        for (const m of months) m.fetch();
      }
      const all = !!months?.every((m) => m.ready);
      if (all) {
        const from = Math.floor(p.month) % 12;
        months![from].use(6);
        months![(from + 1) % 12].use(7);
        gl.uniform1f(at.turning, p.month % 1);
      }
      gl.uniform1f(at.seasons, all ? p.seasons : 0);
      gl.uniform3fv(at.sun, sunNow(p.lon, p.lat));
      gl.uniform3fv(at.key, CLOSE_LIGHT);
      gl.uniform1f(at.radius, p.radius);
      gl.uniform1f(at.tiny, p.fold * Math.max(0, Math.min(1, (36 - p.radius) / 26)));
      gl.uniform1f(at.spread, p.halfWidth);
      gl.uniform1f(at.lon, p.lon);
      gl.uniform1f(at.lat, p.lat);
      gl.uniform3fv(at.sunlight, p.light ?? CLOSE_LIGHT);
      gl.drawElements(gl.TRIANGLES, faces.length, gl.UNSIGNED_SHORT, 0);
    },
    dispose() {
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    },
  };
}
