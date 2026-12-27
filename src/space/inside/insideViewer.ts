// Inside the station: Tranquility and the Cupola, our own model (scripts/iss-inside/) with its light painted on, the
// rest of the station outside the glass and the Earth going by. Drag to look, zoom, and drift from place to place.
import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js'
import { fetchIss } from '../issModel'
import { earthView } from './earthView'
import { LAP, START, SUN, axes, below } from './lap'
import { PUNCH } from './punch'
import { PLACES, POINTS, type PlaceId, type Spot } from './places'

const BASE = import.meta.env.BASE_URL
/** The strength of light that is white in the painted light pictures (scripts/iss-inside/pack.py) */
const LIGHT_TOP = 4
/** Where our model's hatch to Unity is on NASA's model of the station */
const STATION = new THREE.Vector3(-2.34, -1.86, 4.45)
const WIDE = 78
const CLOSE = 24
const DRIFT_MS = 2600

const smooth = (x: number) => x * x * x * (x * (x * 6 - 15) + 10)

const vertex = /* glsl */ `
varying vec2 lit;
varying vec3 at, way;
varying vec2 vUv2;
varying vec3 tint;
void main() {
  lit = LIGHT_UV;
  #ifdef SHEET
    vUv2 = uv;
    tint = vec3(1.);
  #else
    vUv2 = vec2(0.);
    tint = color.rgb;
  #endif
  vec4 world = modelMatrix * vec4(position, 1.);
  at = world.xyz;
  #ifdef SHINY
    way = mat3(modelMatrix) * normal;
  #endif
  gl_Position = projectionMatrix * viewMatrix * world;
}`

const fragment = /* glsl */ `
varying vec2 lit;
varying vec3 at, way;
varying vec2 vUv2;
varying vec3 tint;
uniform sampler2D lamps, earth, sheet;
uniform samplerCube round;
uniform vec3 daylight;
uniform float glow;
void main() {
  vec3 base = tint;
  #ifdef SHEET
    base = texture2D(sheet, vUv2).rgb;
  #endif
  vec3 a = texture2D(lamps, lit).rgb, b = texture2D(earth, lit).rgb;
  vec3 light = (a * a + b * b * daylight) * ${LIGHT_TOP.toFixed(1)};
  vec3 col = base * (light + glow);
  #ifdef SHINY
    vec3 n = normalize(way), v = normalize(at - cameraPosition);
    if (dot(n, v) > 0.) n = -n;
    float edge = pow(1. - abs(dot(n, v)), 4.);
    vec3 seen = textureLod(round, reflect(v, n) * vec3(-1., 1., 1.), 2.).rgb;
    col = base * light * .45 + seen * mix(base, vec3(1.), edge) * .7 * smoothstep(0., .25, light.g);
  #endif
  gl_FragColor = vec4(col, 1.);
  #include <tonemapping_fragment>
  ${PUNCH}
  #include <colorspace_fragment>
}`

const glassFragment = /* glsl */ `
varying vec3 at, way;
uniform samplerCube round;
void main() {
  vec3 n = normalize(way), v = normalize(at - cameraPosition);
  if (dot(n, v) > 0.) n = -n;
  float edge = .025 + .5 * pow(1. - abs(dot(n, v)), 4.);
  gl_FragColor = vec4(textureLod(round, reflect(v, n) * vec3(-1., 1., 1.), 1.).rgb * edge, 1.);
  #include <tonemapping_fragment>
  ${PUNCH}
  #include <colorspace_fragment>
}`

export interface Seen {
  /** Where each marker is on the canvas, in pixels, or null when it is out of view */
  spots: Map<string, [number, number] | null>
}

export interface InsideEvents {
  onReady: () => void
  onFailed: () => void
  /** Drifting (null) or arrived somewhere */
  onPlace: (place: PlaceId | null) => void
  onFrame: (seen: Seen) => void
  /** What is under the windows, when that changes */
  onBelow: (name: string | undefined) => void
  /** Zoomed all the way out, back out of the station */
  onLeave: () => void
}

export function showInside(canvas: HTMLCanvasElement, start: PlaceId, on: InsideEvents) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.toneMapping = THREE.AgXToneMapping
  renderer.toneMappingExposure = 1.35
  const small = window.matchMedia('(max-width: 700px)').matches
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(WIDE, 1, 0.03, 200)
  const earth = earthView(() => {})
  scene.add(earth.sheet)

  // Outside, the Sun and the Earth's glow light the rest of the station
  const sun = new THREE.DirectionalLight(0xfff4e4, 3.4)
  const earthshine = new THREE.DirectionalLight(0x6aa2dc, 1.2)
  earthshine.position.set(0, -10, 0)
  scene.add(sun, sun.target, earthshine, new THREE.AmbientLight(0x8a93a8, 0.25))

  // Metal and glass mirror what is around the visitor, painted once on arriving somewhere
  const around = new THREE.WebGLCubeRenderTarget(128, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter })
  const mirror = new THREE.CubeCamera(0.05, 50, around)
  scene.add(mirror)
  const shared = {
    lamps: { value: null as THREE.Texture | null }, earth: { value: null as THREE.Texture | null }, sheet: { value: null as THREE.Texture | null },
    round: { value: around.texture }, daylight: { value: new THREE.Color(0, 0, 0) },
  }
  const room = new THREE.Group()
  const shiny: THREE.Object3D[] = []
  scene.add(room)

  let gone = false
  const picture = async (file: string, srgb = false) => {
    const t = await new THREE.TextureLoader().loadAsync(`${BASE}space/inside/${file}`)
    t.flipY = false
    if (srgb) t.colorSpace = THREE.SRGBColorSpace
    t.anisotropy = srgb ? 8 : 1
    return t
  }
  const dress = (mesh: THREE.Mesh) => {
    const name = mesh.name
    const sheet = name === 'faces' || name === 'glow'
    if (name === 'glass') {
      mesh.material = new THREE.ShaderMaterial({
        vertexShader: `varying vec3 at, way; void main() { vec4 w = modelMatrix * vec4(position, 1.); at = w.xyz; way = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * w; }`,
        fragmentShader: glassFragment, uniforms: { round: shared.round }, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide,
      })
      mesh.renderOrder = 5
      shiny.push(mesh)
      return
    }
    const defines: Record<string, string> = { LIGHT_UV: sheet ? 'uv1' : 'uv' }
    if (sheet) defines.SHEET = ''
    if (name === 'metal') {
      defines.SHINY = ''
      shiny.push(mesh)
    }
    mesh.material = new THREE.ShaderMaterial({
      vertexShader: (sheet ? 'attribute vec2 uv1;\n' : '') + vertex, fragmentShader: fragment, defines, vertexColors: !sheet, side: THREE.DoubleSide,
      uniforms: { ...shared, glow: { value: name === 'glow' ? 1.5 : 0 } },
    })
  }

  /** NASA's model, seen through the glass. What we are inside of is cut away round the Cupola */
  const outside = async () => {
    const station = (await new GLTFLoader().parseAsync((await fetchIss()).slice(0), '')).scene
    if (gone) return
    station.getObjectByName('Cupola')?.removeFromParent()
    station.position.copy(STATION)
    station.traverse((o) => {
      if (!(o instanceof THREE.Mesh)) return
      const m = o.material as THREE.MeshStandardMaterial
      m.metalness = Math.min(m.metalness, 0.35)
      m.onBeforeCompile = (shader) => {
        shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 spot;').replace('#include <project_vertex>', '#include <project_vertex>\nspot = (modelMatrix * vec4(transformed, 1.)).xyz;')
        shader.fragmentShader = shader.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 spot;').replace('void main() {', `void main() {
  if (spot.y < 0. && length(spot.xz - vec2(${PLACES.cupola.at[0].toFixed(2)}, 0.)) < 1.35) discard;
  if (spot.x > -2.8 && spot.x < 7.2 && spot.y > -1.55 && spot.y < 1.5 && abs(spot.z) < 1.95) discard;`)
      }
    })
    scene.add(station)
  }

  // ---- where the visitor is and looks

  /** Each place has its own idea of level: in the Cupola the Earth is straight ahead */
  const base = (id: PlaceId) => {
    const { ahead, up } = PLACES[id]
    return new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().lookAt(new THREE.Vector3(), new THREE.Vector3(...ahead), new THREE.Vector3(...up)))
  }
  let place = start
  let level = base(place)
  const eye = new THREE.Vector3(...PLACES[place].at)
  let [yaw, pitch] = [0, 0]
  let [toYaw, toPitch] = [0, 0]
  let fov = WIDE
  let toFov = WIDE
  let trip: { path: THREE.CatmullRomCurve3; from: THREE.Quaternion; to: PlaceId; since: number } | null = null
  const gaze = new THREE.Euler(0, 0, 0, 'YXZ')
  const turned = () => level.clone().multiply(new THREE.Quaternion().setFromEuler(gaze.set(pitch, yaw, 0)))
  /** On a tall screen the same view is kept across, up to a point */
  const lens = () => {
    const tall = camera.aspect < 1 ? Math.min(1.24, 1 / camera.aspect ** 0.35) : 1
    camera.fov = Math.min(98, fov * tall)
    camera.updateProjectionMatrix()
  }

  const reflect = () => {
    for (const o of shiny) o.visible = false
    mirror.position.copy(eye)
    const tone = renderer.toneMapping
    renderer.toneMapping = THREE.NoToneMapping
    earth.sheet.visible = false
    mirror.update(renderer, scene)
    earth.sheet.visible = true
    renderer.toneMapping = tone
    for (const o of shiny) o.visible = true
  }

  const go = (to: PlaceId) => {
    if (trip || to === place) return
    const via = PLACES[place].way[to] ?? []
    const path = new THREE.CatmullRomCurve3([eye.clone(), ...via.map((p) => new THREE.Vector3(...p)), new THREE.Vector3(...PLACES[to].at)], false, 'centripetal')
    trip = { path, from: turned(), to, since: performance.now() }
    toFov = WIDE
    on.onPlace(null)
  }

  // ---- hands

  let ready = false
  const fingers = new Map<number, [number, number]>()
  let gap = 0
  /** Zooming out from the widest view leads back the way we came */
  let past = 0
  let quiet = 0
  const zoom = (by: number) => {
    if (trip) return
    const now = performance.now()
    const fresh = now - quiet > 250
    quiet = now
    if (by > 0 && toFov >= WIDE) {
      // Only a new zoom, so that the one which widened the view doesn't also carry us off
      if (fresh || past > 0) past += by
      if (past < 0.35) return
      past = -1e9
      const back = PLACES[place].back
      if (back) go(back)
      else on.onLeave()
      return
    }
    past = 0
    toFov = THREE.MathUtils.clamp(toFov * Math.exp(by), CLOSE, WIDE)
  }
  const spread = () => {
    const [a, b] = [...fingers.values()]
    return Math.hypot(a[0] - b[0], a[1] - b[1]) || 1
  }
  const down = (e: PointerEvent) => {
    canvas.setPointerCapture(e.pointerId)
    fingers.set(e.pointerId, [e.clientX, e.clientY])
    if (fingers.size === 2) gap = spread()
  }
  const move = (e: PointerEvent) => {
    const was = fingers.get(e.pointerId)
    if (!was) return
    fingers.set(e.pointerId, [e.clientX, e.clientY])
    if (fingers.size === 2) {
      const now = spread()
      zoom(Math.log(gap / now) * 1.3)
      gap = now
      return
    }
    if (fingers.size > 2 || trip) return
    const each = (camera.fov * Math.PI) / 180 / canvas.clientHeight
    toYaw += (e.clientX - was[0]) * each * 1.15
    toPitch = THREE.MathUtils.clamp(toPitch + (e.clientY - was[1]) * each * 1.15, -1.5, 1.5)
  }
  const up = (e: PointerEvent) => {
    fingers.delete(e.pointerId)
    if (!fingers.size) past = 0
  }
  const wheel = (e: WheelEvent) => {
    e.preventDefault()
    const px = e.deltaMode ? e.deltaY * 30 : e.deltaY
    if (performance.now() - quiet > 250) past = 0
    zoom(e.ctrlKey ? px * 0.01 : Math.max(-80, Math.min(80, px)) * 0.0022)
  }
  const key = (e: KeyboardEvent) => {
    const step = { ArrowLeft: [0.25, 0], ArrowRight: [-0.25, 0], ArrowUp: [0, 0.2], ArrowDown: [0, -0.2] }[e.key]
    if (!step || trip) return
    e.preventDefault()
    toYaw += step[0]
    toPitch = THREE.MathUtils.clamp(toPitch + step[1], -1.5, 1.5)
  }
  canvas.addEventListener('pointerdown', down)
  canvas.addEventListener('pointermove', move)
  canvas.addEventListener('pointerup', up)
  canvas.addEventListener('pointercancel', up)
  canvas.addEventListener('wheel', wheel, { passive: false })
  canvas.addEventListener('keydown', key)

  const resize = () => {
    const { clientWidth: w, clientHeight: h } = canvas
    if (!w || !h) return
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    lens()
  }
  const observer = new ResizeObserver(resize)
  observer.observe(canvas)
  resize()

  const load = async () => {
    const [model, lamps, daylight, sheet] = await Promise.all([
      new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).loadAsync(`${BASE}space/inside/inside.glb`),
      picture('lamps.webp'), picture('earth.webp'), picture(`faces${small ? '-small' : ''}.webp`, true),
    ])
    if (gone) return
    shared.lamps.value = lamps
    shared.earth.value = daylight
    shared.sheet.value = sheet
    // The loader hangs a mesh's name on its node
    const meshes: THREE.Mesh[] = []
    model.scene.traverse((o) => o instanceof THREE.Mesh && meshes.push(o))
    meshes.forEach(dress)
    room.add(model.scene)
    await renderer.compileAsync(scene, camera).catch(() => {})
    if (gone) return
    reflect()
    ready = true
    on.onReady()
    on.onPlace(place)
    // The rest of the station can come after: only the Cupola looks out on it
    outside().catch(() => {})
  }
  load().catch(() => !gone && on.onFailed())

  // ---- each frame

  const spots = new Map<string, [number, number] | null>()
  const v = new THREE.Vector3()
  const project = (key: string, spot: Spot) => {
    v.set(...spot).project(camera)
    const inside = v.z < 1 && Math.abs(v.x) < 0.98 && Math.abs(v.y) < 0.96
    spots.set(key, inside ? [((v.x + 1) / 2) * canvas.clientWidth, ((1 - v.y) / 2) * canvas.clientHeight] : null)
  }
  const seen: Seen = { spots }
  const toStars = new THREE.Matrix3()
  let phase = START
  let last = 0
  let under: string | undefined
  const draw = (now: number) => {
    const dt = Math.min(60, last ? now - last : 16)
    last = now
    if (ready) phase += ((dt / 1000) * 2 * Math.PI) / LAP
    const ease = 1 - Math.exp(-dt / 70)
    yaw += (toYaw - yaw) * ease
    pitch += (toPitch - pitch) * ease
    if (Math.abs(toFov - fov) > 0.02) {
      fov += (toFov - fov) * (1 - Math.exp(-dt / 110))
      lens()
    }
    if (trip) {
      const t = still ? 1 : Math.min(1, (now - trip.since) / DRIFT_MS)
      trip.path.getPoint(smooth(t), eye)
      camera.quaternion.slerpQuaternions(trip.from, base(trip.to), smooth(Math.min(1, t * 1.08)))
      if (t === 1) {
        place = trip.to
        level = base(place)
        yaw = pitch = toYaw = toPitch = 0
        trip = null
        past = 0
        reflect()
        on.onPlace(place)
      }
    } else camera.quaternion.copy(turned())
    camera.position.copy(eye)
    // Nobody floats quite still
    if (!still) camera.position.add(v.set(Math.sin(now / 2900), Math.sin(now / 3700), Math.sin(now / 3300)).multiplyScalar(0.012))
    camera.updateMatrixWorld()

    earth.move(phase, camera)
    axes(phase, toStars)
    // The Sun in the station's own axes, and how bright the ground below is
    sun.position.copy(SUN).applyMatrix3(toStars.transpose()).multiplyScalar(50)
    const high = sun.position.y / 50
    const day = THREE.MathUtils.smoothstep(high, -0.12, 0.35)
    shared.daylight.value.setRGB(0.012 + day * 1.05, 0.016 + day * 1.1, 0.03 + day * 1.2)
    // From up here the Sun stays in sight a little after it has set on the ground
    sun.intensity = 3.4 * THREE.MathUtils.smoothstep(high, -0.36, -0.3)
    earthshine.intensity = 0.05 + 1.3 * day

    renderer.render(scene, camera)
    if (ready) {
      for (const p of POINTS) if (p.from.includes(place)) project(p.id, p.at)
      for (const [to, at] of Object.entries(PLACES[place].doors)) project(`to:${to}`, at)
      on.onFrame(seen)
      const name = below(phase)
      if (name !== under) on.onBelow((under = name))
    }
  }
  renderer.setAnimationLoop(draw)

  return {
    go,
    /** Turn towards something */
    face(at: Spot) {
      if (trip) return
      v.set(...at).sub(eye).normalize().applyQuaternion(level.clone().invert())
      const yawTo = Math.atan2(-v.x, -v.z)
      toYaw = yaw + Math.atan2(Math.sin(yawTo - yaw), Math.cos(yawTo - yaw))
      toPitch = Math.asin(THREE.MathUtils.clamp(v.y, -1, 1))
    },
    /** For the test page: stand still at a moment and a look */
    pose(p: { phase?: number; yaw?: number; pitch?: number; fov?: number }) {
      if (p.phase !== undefined) phase = p.phase
      if (p.yaw !== undefined) yaw = toYaw = p.yaw
      if (p.pitch !== undefined) pitch = toPitch = p.pitch
      if (p.fov !== undefined) {
        fov = toFov = p.fov
        lens()
      }
    },
    dispose() {
      gone = true
      renderer.setAnimationLoop(null)
      observer.disconnect()
      canvas.removeEventListener('pointerdown', down)
      canvas.removeEventListener('pointermove', move)
      canvas.removeEventListener('pointerup', up)
      canvas.removeEventListener('pointercancel', up)
      canvas.removeEventListener('wheel', wheel)
      canvas.removeEventListener('keydown', key)
      earth.dispose()
      around.dispose()
      for (const t of [shared.lamps, shared.earth, shared.sheet]) t.value?.dispose()
      scene.traverse((o) => {
        if (!(o instanceof THREE.Mesh)) return
        o.geometry.dispose()
        for (const m of [o.material].flat() as THREE.MeshStandardMaterial[]) {
          m.map?.dispose()
          m.dispose()
        }
      })
      renderer.dispose()
    },
  }
}
