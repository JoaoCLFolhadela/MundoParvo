// The Earth as it looks from 420 km up: every ray that misses the station is followed down to the ground here.
// Sharp strips of ground under the path (track/), the globe's own photograph beyond them, and clouds made up.
import * as THREE from 'three'
import { PUNCH } from './punch'
import { DRIFT, HEIGHT, LON0, SUN, TILT, axes } from './lap'

const BASE = import.meta.env.BASE_URL
const STRIPS = 8

const vertex = /* glsl */ `
varying vec3 ray;
uniform mat4 unproject;
uniform mat3 facing;
void main() {
  vec4 far = unproject * vec4(position.xy, 1., 1.);
  ray = facing * (far.xyz / far.w);
  gl_Position = vec4(position.xy, 1., 1.);
}`

const fragment = /* glsl */ `
varying vec3 ray;
uniform mat3 place;       // from the station's axes (left, up, ahead) to the stars'
uniform float phase, time;
uniform vec3 sun;
uniform sampler2D globe, lamps, here, next;
uniform vec3 have;        // whether the globe, this strip and the next have come
uniform float strip;
const float PI = 3.14159265, HIGH = ${(1 + HEIGHT).toFixed(6)};
const float CT = ${Math.cos(TILT).toFixed(7)}, ST = ${Math.sin(TILT).toFixed(7)}, DRIFT = ${DRIFT.toFixed(7)}, LON0 = ${LON0.toFixed(7)};

float hash(vec3 p) { p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
float noise(vec3 p) {
  vec3 i = floor(p), f = p - i; f = f * f * (3. - 2. * f);
  return mix(mix(mix(hash(i), hash(i + vec3(1,0,0)), f.x), mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x), mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y), f.z);
}
/** Turned between octaves, so that the grain of the noise never lines up into a grid */
const mat3 ASKEW = mat3(.0, .8, .6, -.8, .36, -.48, -.6, -.48, .64);
/** Clouds over a spot on the turning Earth, 0-1. far drops the finest puffs, which would only shimmer there */
float cloud(vec3 g, float far) {
  vec3 bend = vec3(noise(g * 9.), noise(g * 9. + 7.3), noise(g * 9. - 4.1)) - .5;
  vec3 q = g + bend * .11;
  float big = noise(q * 7. + 3.) * .6 + noise(ASKEW * q * 19.) * .4;
  float mid = noise(q * vec3(70., 46., 70.)) * .55 + noise(ASKEW * q * 150.) * .45;
  float fine = noise(g * 420. + bend * 30.) * .5 + noise(ASKEW * g * 980. + bend * 30.) * .3;
  fine += far > .5 ? .1 : noise(g * 2300.) * .12 + noise(ASKEW * g * 5200.) * .08;
  // Fields of small puffs over the warm seas, broad sheets elsewhere
  float d = big * .95 + (mid - .5) * .62 + (fine - .5) * .8;
  return smoothstep(.60, .84, d);
}
vec3 turn(vec3 v, float a) { float c = cos(a), s = sin(a); return vec3(v.x * c - v.y * s, v.x * s + v.y * c, v.z); }

void main() {
  vec3 d = normalize(ray);
  vec3 look = place * d;
  float b = d.y * HIGH;
  float low = sqrt(max(0., HIGH * HIGH - b * b));      // how near the middle of the Earth the ray passes
  vec3 col = vec3(0.);
  float reach = b * b - (HIGH * HIGH - 1.);
  bool ground = b < 0. && reach > 0.;
  float above = b < 0. ? low - 1. : 1.;
  // The Sun, and the air lit along the Earth's rim
  vec3 rim = normalize(vec3(d.x, d.y, d.z) * max(0., -b) + vec3(0., HIGH, 0.));
  float day = smoothstep(-.18, .14, dot(place * rim, sun));
  if (!ground) {
    float s = dot(look, sun);
    col += vec3(1., .95, .86) * (smoothstep(.99988, .99995, s) * 60. + pow(max(0., s), 900.) * 3. + pow(max(0., s), 60.) * .10);
    vec3 cell = floor(look * 260.);
    float star = hash(cell);
    col += step(.9985, star) * smoothstep(.5, .1, length(fract(look * 260.) - .5)) * .5 * (1. - day * .85);
    float air = exp(-max(0., above) / .0022), high = exp(-max(0., above) / .006);
    float dusk = smoothstep(-.2, 0., dot(place * rim, sun)) * (1. - smoothstep(.0, .22, dot(place * rim, sun)));
    col += (vec3(.35, .62, 1.) * air * 1.5 + vec3(.05, .16, .5) * high) * day;
    col += vec3(1., .42, .12) * air * dusk * 1.1;
    col += vec3(.10, .32, .12) * exp(-abs(above - .0145) / .0016) * .16;   // the faint green line of airglow
    gl_FragColor = vec4(col, 1.);
  } else {
    float t = -b - sqrt(reach);
    vec3 p = vec3(0., HIGH, 0.) + d * t;               // on the ground, in the station's axes
    vec3 n = place * p;                                // and among the stars
    float slant = clamp(-dot(d, p), 0., 1.);
    // Its place on the map
    float lat = asin(clamp(n.z, -1., 1.)), lon = atan(n.y, n.x) + LON0 - DRIFT * phase;
    vec3 g = vec3(cos(lat) * cos(lon), cos(lat) * sin(lon), sin(lat));
    vec2 map = vec2(fract(lon / (2. * PI) + .5), lat / PI + .5);
    vec2 dx = dFdx(map), dy = dFdy(map);
    dx.x -= floor(dx.x + .5); dy.x -= floor(dy.x + .5);
    vec3 land = have.x > .5 ? textureGrad(globe, map, dx, dy).rgb : vec3(.004, .012, .035);
    // The strip lies along the path as the Earth turns, so look twice for where the spot falls on it
    float along = 0., across = 0.;
    vec3 m = n;
    for (int k = 0; k < 3; k++) {
      m = turn(n, DRIFT * along);
      vec3 o = vec3(m.x, m.y * CT + m.z * ST, -m.y * ST + m.z * CT);
      along = atan(o.y, o.x) - phase;
      along -= 2. * PI * floor(along / (2. * PI) + .5);
      across = asin(clamp(o.z, -1., 1.));
    }
    vec2 at = vec2((phase + along) / (PI / 4.) - strip, .5 + across / (PI / 16.));
    at.x = mod(at.x + .5, 8.) - .5;
    vec2 ax = dFdx(at), ay = dFdy(at);
    float edge = smoothstep(.5, .42, abs(at.y - .5));
    if (at.x >= 0. && at.x < 1. && have.y > .5) land = mix(land, textureGrad(here, at, ax, ay).rgb, edge);
    else if (at.x >= 1. && at.x < 2. && have.z > .5) land = mix(land, textureGrad(next, vec2(at.x - 1., at.y), ax, ay).rgb, edge);
    // Colours nearer to what crews photograph: the sea bed under water is only a drawing
    float sea = smoothstep(.44, .58, (land.b + .001) / (land.r + land.g + land.b + .0012));
    vec3 water = mix(vec3(.008, .035, .10), vec3(.012, .085, .17), smoothstep(.02, .2, land.g));
    float detail = noise(g * 1500.) * .5 + noise(g * 4200.) * .5;
    vec3 soil = land * (1.25 + (detail - .5) * .55);
    vec3 base = mix(soil, water, sea);
    float high = dot(n, sun);
    float light = max(0., high) * 1.25;
    float shine = smoothstep(-.06, .12, high);
    vec3 toSun = transpose(place) * sun;
    vec3 half_ = normalize(toSun - d);
    float near = dot(half_, p);
    float far = smoothstep(.12, .3, t);
    // Clouds, and their shadows cast away from the Sun
    float c = cloud(g, far);
    vec3 off = normalize(sun - n * high) * .0016;
    vec3 gs = turn(n + off, LON0 - DRIFT * phase);
    float shade = far > .9 ? c : cloud(gs, 1.);
    vec3 warm = mix(vec3(1., .55, .3), vec3(1., .97, .92), smoothstep(0., .3, high));
    col = base * light * warm * (1. - .55 * shade * (1. - c));
    col += sea * warm * (pow(max(0., near), 90.) * .5 + pow(max(0., near), 900.) * 1.2) * shine * (1. - c);
    float lumps = .82 + .3 * c + (c - shade) * .55;
    col = mix(col, vec3(.86, .88, .92) * warm * light * clamp(lumps, .4, 1.25), c * .94);
    // The blue of the air, thicker towards the horizon
    float haze = 1. - exp(-.075 / max(slant, .02));
    col = mix(col, vec3(.20, .42, .82) * shine * (.35 + .65 * light), clamp(haze * .85, 0., .92));
    // Night: towns, dimmed under cloud
    float dark = 1. - smoothstep(-.12, .04, high);
    if (dark > 0.) {
      float towns = textureGrad(lamps, map, dx, dy).r;
      col += vec3(1., .66, .3) * towns * (.35 + 1.3 * noise(g * 1700.)) * dark * (1. - c * .8) * 1.8;
      col += vec3(.022, .034, .062) * dark * (.35 + c) * (1. + haze);
    }
    col += vec3(1., .42, .12) * haze * smoothstep(-.2, 0., high) * (1. - smoothstep(0., .2, high)) * .35;
    gl_FragColor = vec4(col, 1.);
  }
  gl_FragColor.rgb *= 1.15;
  #include <tonemapping_fragment>
  ${PUNCH}
  #include <colorspace_fragment>
}`

export function earthView(changed: () => void) {
  const loader = new THREE.TextureLoader()
  const small = window.matchMedia('(max-width: 700px)').matches
  const blank = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1)
  blank.needsUpdate = true
  const have = new THREE.Vector3()
  const uniforms = {
    unproject: { value: new THREE.Matrix4() }, facing: { value: new THREE.Matrix3() }, place: { value: new THREE.Matrix3() },
    phase: { value: 0 }, time: { value: 0 }, sun: { value: SUN }, strip: { value: -1 }, have: { value: have },
    globe: { value: blank as THREE.Texture }, lamps: { value: blank as THREE.Texture }, here: { value: blank as THREE.Texture }, next: { value: blank as THREE.Texture },
  }
  let gone = false
  const colour = (file: string, then: (t: THREE.Texture) => void) =>
    loader.load(`${BASE}${file}`, (t) => {
      if (gone) return t.dispose()
      t.colorSpace = THREE.SRGBColorSpace
      t.anisotropy = 8
      then(t)
      changed()
    })
  colour(`earth/day${small ? '-small' : ''}.jpg`, (t) => {
    t.wrapS = THREE.RepeatWrapping
    uniforms.globe.value = t
    have.x = 1
  })
  colour(`night/globe${small ? '-small' : ''}.jpg`, (t) => {
    t.wrapS = THREE.RepeatWrapping
    uniforms.lamps.value = t
  })
  /** The strips at hand, by number: the one we are over and the one ahead */
  const strips = new Map<number, THREE.Texture | null>()
  const lay = () => {
    const k = uniforms.strip.value
    const [a, b] = [strips.get(k), strips.get((k + 1) % STRIPS)]
    uniforms.here.value = a ?? blank
    uniforms.next.value = b ?? blank
    have.y = a ? 1 : 0
    have.z = b ? 1 : 0
  }

  const material = new THREE.ShaderMaterial({
    vertexShader: vertex,
    fragmentShader: fragment,
    uniforms,
    depthWrite: false,
  })
  const sheet = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material)
  sheet.frustumCulled = false
  // Last, at the far end of the depth, so that only what shows through the windows is worked out
  sheet.renderOrder = 10

  return {
    sheet,
    /** Fly to an angle along the lap. The strip behind stays until the ground behind is out of sight */
    move(phase: number, camera: THREE.PerspectiveCamera) {
      const turn = ((phase % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI)
      uniforms.phase.value = turn
      axes(turn, uniforms.place.value)
      uniforms.unproject.value.copy(camera.projectionMatrixInverse)
      uniforms.facing.value.setFromMatrix4(camera.matrixWorld)
      const k = (Math.floor((turn - 0.09) / (Math.PI / 4)) + STRIPS) % STRIPS
      if (k === uniforms.strip.value) return
      uniforms.strip.value = k
      for (const [old, t] of strips) {
        if (old === k || old === (k + 1) % STRIPS) continue
        t?.dispose()
        strips.delete(old)
      }
      for (const want of [k, (k + 1) % STRIPS]) {
        if (strips.has(want)) continue
        strips.set(want, null)
        colour(`space/inside/track/${want}.jpg`, (t) => {
          if (!strips.has(want)) return t.dispose()
          strips.set(want, t)
          lay()
        })
      }
      lay()
    },
    dispose() {
      gone = true
      for (const t of [uniforms.globe.value, uniforms.lamps.value, blank, ...strips.values()]) t?.dispose()
      material.dispose()
      sheet.geometry.dispose()
    },
  }
}
