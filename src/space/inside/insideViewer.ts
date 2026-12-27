// Inside the station: our own model of every room (scripts/iss-inside/) with its light painted on, the rest of the
// station outside the glass and the Earth going by. Drag to look, zoom, and float from place to place. Rooms load as
// one comes near them; a hatch to a room that isn't there yet is closed by a plain plug.
import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js'
import { fetchIss } from '../issModel'
import { earthView } from './earthView'
import { LAP, START, SUN, axes, below } from './lap'
import { driftingThings } from './drift'
import { PUNCH } from './punch'
import { PLACES, POINTS, doors, route, type PlaceId } from './places'
import { HATCHES, ROOMS, STATION, WINDOWS, seenFrom, spot, way, type RoomId, type Spot } from './rooms'

const BASE = import.meta.env.BASE_URL
/** The strength of light that is white in the painted light pictures (scripts/iss-inside/pack.py) */
const LIGHT_TOP = 4
const WIDE = 78
const CLOSE = 24
/** Metres a second, once under way */
const PACE = 2.1
/** How many rooms are kept, on a phone and elsewhere: the ones least lately seen go first */
const KEEP = [6, 9]
/** Metres behind a window within which our own model still shows, such as the Cupola's shutters */
const NEAR = 1.2

const smooth = (x: number) => x * x * x * (x * (x * 6 - 15) + 10)

const vertex = /* glsl */ `
#ifdef FABRIC
  attribute vec3 _lamps, _earth;
  varying vec3 lampsHere, earthHere;
#else
  varying vec2 lit;
#endif
varying vec3 at, way;
varying vec2 vUv2;
varying vec3 tint;
void main() {
  #ifdef FABRIC
    lampsHere = _lamps;
    earthHere = _earth;
  #else
    lit = LIGHT_UV;
  #endif
  #ifdef SHEET
    vUv2 = uv;
    #ifdef FABRIC
      tint = color.rgb;
    #else
      tint = vec3(1.);
    #endif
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
#ifdef FABRIC
  varying vec3 lampsHere, earthHere;
#else
  varying vec2 lit;
#endif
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
    base *= texture2D(sheet, vUv2).rgb;
  #endif
  #ifdef FABRIC
    vec3 a = lampsHere, b = earthHere;
  #else
    vec3 a = texture2D(lamps, lit).rgb, b = texture2D(earth, lit).rgb;
  #endif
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
  /** Under way (null) or arrived somewhere */
  onPlace: (place: PlaceId | null) => void
  /** Passing through a room */
  onRoom: (room: RoomId) => void
  /** Waiting for a room on the way to load, or no longer */
  onWait: (waiting: boolean) => void
  onFrame: (seen: Seen) => void
  /** What is under the windows, when that changes */
  onBelow: (name: string | undefined) => void
  /** Zoomed all the way out, back out of the station */
  onLeave: () => void
}

export function showInside(canvas: HTMLCanvasElement, start: PlaceId, on: InsideEvents) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, stencil: true })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.toneMapping = THREE.AgXToneMapping
  renderer.toneMappingExposure = 1.35
  const small = window.matchMedia('(max-width: 700px)').matches
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const scene = new THREE.Scene()
  scene.background = new THREE.Color(0x0a0a0a)
  const camera = new THREE.PerspectiveCamera(WIDE, 1, 0.03, 200)
  const earth = earthView(() => {})
  scene.add(earth.sheet)

  // What is outside is drawn through the windows only, so that no hull has to be cut away where our rooms are. Each
  // pane marks what shows through it (1), and where nothing of ours is close behind it (2) the picture starts afresh
  const outsideOnly = (m: THREE.Material) => Object.assign(m, { stencilWrite: true, stencilRef: 0, stencilFunc: THREE.NotEqualStencilFunc })
  outsideOnly(earth.sheet.material)
  const unseen = { colorWrite: false, depthWrite: false, stencilWrite: true, stencilZPass: THREE.ReplaceStencilOp, side: THREE.DoubleSide }
  const pane = new THREE.MeshBasicMaterial({ ...unseen, stencilRef: 1 })
  const beyond = new THREE.ShaderMaterial({
    ...unseen, stencilRef: 2, stencilFuncMask: 1, stencilFunc: THREE.NotEqualStencilFunc,
    vertexShader: `void main() { vec3 to = position - cameraPosition; gl_Position = projectionMatrix * viewMatrix * vec4(position + normalize(to) * ${NEAR.toFixed(1)}, 1.); }`,
    fragmentShader: 'void main() { gl_FragColor = vec4(1.); }',
  })
  const afresh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
    depthFunc: THREE.AlwaysDepth, stencilWrite: true, stencilRef: 2, stencilFunc: THREE.EqualStencilFunc,
    vertexShader: 'void main() { gl_Position = vec4(position.xy, 1., 1.); }', fragmentShader: 'void main() { gl_FragColor = vec4(0., 0., 0., 1.); }',
  }))
  afresh.frustumCulled = false
  afresh.renderOrder = 3
  scene.add(afresh)

  // Outside, the Sun and the Earth's glow light the rest of the station
  const sun = new THREE.DirectionalLight(0xfff4e4, 3.4)
  const earthshine = new THREE.DirectionalLight(0x6aa2dc, 1.2)
  earthshine.position.set(0, -10, 0)
  scene.add(sun, sun.target, earthshine, new THREE.AmbientLight(0x8a93a8, 0.25))

  // Metal and glass mirror what is around the visitor, painted once on arriving somewhere
  const around = new THREE.WebGLCubeRenderTarget(128, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter })
  const mirror = new THREE.CubeCamera(0.05, 50, around)
  scene.add(mirror)
  const none = new THREE.DataTexture(new Uint8Array(4), 1, 1)
  none.needsUpdate = true
  const shared = { round: { value: around.texture }, daylight: { value: new THREE.Color(0, 0, 0) } }

  let gone = false
  const picture = async (file: string, srgb = false) => {
    const t = await new THREE.TextureLoader().loadAsync(`${BASE}space/inside/${file}.webp`)
    t.flipY = false
    if (srgb) t.colorSpace = THREE.SRGBColorSpace
    t.anisotropy = srgb ? 8 : 1
    return t
  }
  /** The painted sheets are shared between rooms, and fetched with the first that needs one */
  const sheets = new Map<string, { value: THREE.Texture }>()
  const sheet = async (name: string) => {
    if (sheets.has(name)) return
    const uniform = { value: none as THREE.Texture }
    sheets.set(name, uniform)
    uniform.value = await picture(`sheet-${name}${small ? '-small' : ''}`, true)
  }

  interface Loaded { group: THREE.Group; shiny: THREE.Object3D[]; panes: THREE.Mesh[]; pictures: THREE.Texture[]; seen: number }
  const rooms = new Map<RoomId, Loaded>()
  const coming = new Map<RoomId, Promise<void>>()

  const dress = (mesh: THREE.Mesh, light: { lamps: { value: THREE.Texture }; earth: { value: THREE.Texture } }) => {
    const [name, on] = mesh.name.split('-')
    if (name === 'glass') {
      mesh.material = new THREE.ShaderMaterial({
        vertexShader: `varying vec3 at, way; void main() { vec4 w = modelMatrix * vec4(position, 1.); at = w.xyz; way = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * w; }`,
        fragmentShader: glassFragment, uniforms: { round: shared.round }, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide,
      })
      mesh.renderOrder = 5
      return
    }
    const defines: Record<string, string> = { LIGHT_UV: on ? 'uv1' : 'uv' }
    if (on) defines.SHEET = ''
    if (name === 'metal') defines.SHINY = ''
    // Cloth carries its light at its corners (light_corners in scripts/iss-inside/kit.py)
    const fabric = name === 'fabric'
    if (fabric) defines.FABRIC = ''
    mesh.material = new THREE.ShaderMaterial({
      vertexShader: (on && !fabric ? 'attribute vec2 uv1;\n' : '') + vertex, fragmentShader: fragment, defines, vertexColors: !on || fabric, side: THREE.DoubleSide,
      uniforms: { ...shared, ...light, sheet: on ? sheets.get(on)! : { value: none }, glow: { value: name === 'glow' ? 1.5 : 0 } },
    })
  }

  /** The panes of a room's windows, picked out of all its glass */
  const windowsOf = (id: RoomId, glass: THREE.Mesh | undefined): THREE.Mesh[] => {
    if (!glass || !WINDOWS[id]) return []
    const flat = glass.geometry.index ? glass.geometry.toNonIndexed() : glass.geometry
    const from = flat.getAttribute('position')
    const kept: number[] = []
    const corners = [0, 1, 2].map(() => new THREE.Vector3())
    for (let k = 0; k < from.count; k += 3) {
      corners.forEach((c, i) => c.fromBufferAttribute(from, k + i).applyMatrix4(glass.matrixWorld))
      if (WINDOWS[id].some(([at, r]) => corners.every((c) => c.distanceTo(w.set(...spot(id, ...at))) < r))) corners.forEach((c) => kept.push(...c))
    }
    const shape = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(kept, 3))
    return [pane, beyond].map((material, k) => {
      const mesh = new THREE.Mesh(shape, material)
      mesh.renderOrder = 1 + k
      return mesh
    })
  }

  const fetchRoom = async (id: RoomId) => {
    const [model, lamps, daylight] = await Promise.all([
      new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).loadAsync(`${BASE}space/inside/${id}.glb`),
      picture(`${id}-lamps`), WINDOWS[id] ? picture(`${id}-earth`) : none,
    ])
    // The loader hangs a mesh's name on its node
    const meshes: THREE.Mesh[] = []
    model.scene.traverse((o) => o instanceof THREE.Mesh && meshes.push(o))
    await Promise.all(meshes.map((m) => m.name.split('-')[1]).filter(Boolean).map(sheet))
    if (gone) return
    const light = { lamps: { value: lamps }, earth: { value: daylight } }
    meshes.forEach((m) => dress(m, light))
    await renderer.compileAsync(model.scene, camera, scene).catch(() => {})
    if (gone) return
    for (const t of [lamps, daylight]) renderer.initTexture(t)
    model.scene.visible = false
    model.scene.updateMatrixWorld(true)
    const panes = windowsOf(id, meshes.find((m) => m.name === 'glass'))
    if (panes.length) model.scene.add(...panes)
    scene.add(model.scene)
    rooms.set(id, { group: model.scene, shiny: meshes.filter((m) => /^(metal|glass)/.test(m.name)), panes, pictures: [lamps, daylight], seen: 0 })
    show()
  }
  const ensure = (ids: Iterable<RoomId>) => Promise.all([...ids].filter((id) => !rooms.has(id)).map((id) => {
    if (!coming.has(id)) coming.set(id, fetchRoom(id).finally(() => coming.delete(id)))
    return coming.get(id)!
  }))
  const drop = (id: RoomId) => {
    const { group, pictures } = rooms.get(id)!
    rooms.delete(id)
    scene.remove(group)
    group.traverse((o) => {
      if (!(o instanceof THREE.Mesh)) return
      o.geometry.dispose()
      if (o.material !== pane && o.material !== beyond) (o.material as THREE.Material).dispose()
    })
    for (const t of pictures) if (t !== none) t.dispose()
  }

  /** A blank face for every hatch, shown while only one of its two rooms is */
  const plugs = HATCHES.map(([a, b, at, ahead]) => {
    // Russian hatches are round and smaller
    const shape = ['zarya', 'zvezda', 'nauka'].some((id) => id === a || id === b) ? new THREE.CircleGeometry(0.46, 32) : new THREE.PlaneGeometry(1.4, 1.4)
    const mesh = new THREE.Mesh(shape, new THREE.MeshBasicMaterial({ color: 0x55534e, side: THREE.DoubleSide }))
    mesh.position.set(...spot(a, ...at))
    mesh.lookAt(mesh.position.clone().add(new THREE.Vector3(...way(a, ...ahead))))
    mesh.visible = false
    scene.add(mesh)
    return { a, b, mesh }
  })
  /** What floats about in the rooms, once it is there */
  let things: ReturnType<typeof driftingThings> | null = null
  const letGo = async () => {
    const [model] = await Promise.all([new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).loadAsync(`${BASE}space/inside/drift.glb`), sheet('lab')])
    if (gone) return
    things = driftingThings(model, shared.round, (name) => sheets.get(name)!)
    scene.add(things.root)
    show()
  }
  /** What is drawn: everything that can be seen from the room one is in, or from those a trip passes */
  let wanted = new Set<RoomId>()
  const show = () => {
    const now = performance.now()
    for (const [id, r] of rooms) {
      r.group.visible = wanted.has(id)
      if (r.group.visible) r.seen = now
    }
    const drawn = (id: RoomId) => wanted.has(id) && rooms.has(id)
    for (const p of plugs) p.mesh.visible = drawn(p.a) !== drawn(p.b)
    things?.show(drawn)
  }
  const want = (ids: RoomId[]) => {
    wanted = new Set(ids.flatMap((id) => [...seenFrom(id, small)]))
    show()
    const windows = [...wanted].some((id) => WINDOWS[id])
    earth.sheet.visible = afresh.visible = windows
    cuts.forEach((c) => c.at.setW(wanted.has(c.id) ? c.r : 0))
    if (windows) outside().catch(() => {})
    if (station) station.visible = windows
    const spare = [...rooms.entries()].filter(([id]) => !wanted.has(id)).sort((a, b) => a[1].seen - b[1].seen)
    while (rooms.size > KEEP[small ? 0 : 1] && spare.length) drop(spare.shift()![0])
  }

  /** NASA's model, seen through the windows. Round those of the rooms that are drawn, its hull is cut open */
  let station: THREE.Object3D | null = null
  let asked = false
  const cuts = (Object.keys(WINDOWS) as RoomId[]).flatMap((id) => WINDOWS[id]!.map(([at, r]) => ({ id, r, at: new THREE.Vector4(...spot(id, ...at), 0) })))
  const outside = async () => {
    if (asked) return
    asked = true
    const model = (await new GLTFLoader().parseAsync((await fetchIss()).slice(0), '')).scene
    if (gone) return
    model.getObjectByName('Cupola')?.removeFromParent()
    model.position.set(...STATION)
    model.traverse((o) => {
      if (!(o instanceof THREE.Mesh)) return
      const m = o.material as THREE.MeshStandardMaterial
      m.metalness = Math.min(m.metalness, 0.35)
      outsideOnly(m)
      o.renderOrder = 4
      m.onBeforeCompile = (shader) => {
        shader.uniforms.cuts = { value: cuts.map((c) => c.at) }
        shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 spot;').replace('#include <project_vertex>', '#include <project_vertex>\nspot = (modelMatrix * vec4(transformed, 1.)).xyz;')
        shader.fragmentShader = shader.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 spot;\nuniform vec4 cuts[${cuts.length}];`).replace('void main() {', `void main() {
  for (int k = 0; k < ${cuts.length}; k++) if (distance(spot, cuts[k].xyz) < cuts[k].w) discard;`)
      }
    })
    station = model
    scene.add(model)
  }

  // ---- where the visitor is and looks

  const look = (ahead: THREE.Vector3, up: THREE.Vector3) => new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().lookAt(new THREE.Vector3(), ahead, up))
  /** Each place has its own idea of level: in the Cupola the Earth is straight ahead */
  const base = (id: PlaceId) => look(new THREE.Vector3(...PLACES[id].ahead), new THREE.Vector3(...PLACES[id].up))
  let place = start
  let level = base(place)
  const eye = new THREE.Vector3(...PLACES[place].at)
  let [yaw, pitch] = [0, 0]
  let [toYaw, toPitch] = [0, 0]
  let fov = WIDE
  let toFov = WIDE
  interface Trip {
    path: THREE.CatmullRomCurve3
    from: THREE.Quaternion
    /** Where to look at the end: the place's own level, turned this far */
    level: THREE.Quaternion
    yaw: number
    to: PlaceId
    since: number
    ms: number
    /** Whether one looks where one is going, and what is up meanwhile */
    ahead: boolean
    up: THREE.Vector3
  }
  let trip: Trip | null = null
  let waiting = false
  /** The places come through, to go back by */
  const trail: PlaceId[] = []
  const v = new THREE.Vector3()
  const w = new THREE.Vector3()
  const gaze = new THREE.Euler(0, 0, 0, 'YXZ')
  const turned = () => level.clone().multiply(new THREE.Quaternion().setFromEuler(gaze.set(pitch, yaw, 0)))
  /** On a tall screen the same view is kept across, up to a point */
  const lens = () => {
    const tall = camera.aspect < 1 ? Math.min(1.24, 1 / camera.aspect ** 0.35) : 1
    camera.fov = Math.min(98, fov * tall)
    camera.updateProjectionMatrix()
  }

  const reflect = () => {
    const drawn = [...rooms.values()].filter((r) => r.group.visible)
    // The outside needs the windows' marks, which this picture has no room for
    const hidden = [earth.sheet, afresh, station, things?.root, ...drawn.flatMap((r) => [...r.shiny, ...r.panes])].filter((o) => o?.visible) as THREE.Object3D[]
    for (const o of hidden) o.visible = false
    mirror.position.copy(eye)
    const tone = renderer.toneMapping
    renderer.toneMapping = THREE.NoToneMapping
    mirror.update(renderer, scene)
    renderer.toneMapping = tone
    for (const o of hidden) o.visible = true
  }

  const go = async (to: PlaceId, back = false) => {
    if (trip || waiting || to === place) return
    const { path: spots, places } = route(place, to)
    const passed = [...new Set(places.map((p) => PLACES[p].room))]
    if (!passed.every((r) => rooms.has(r))) {
      waiting = true
      on.onWait(true)
      await ensure(passed).catch(() => {})
      if (gone) return
      waiting = false
      on.onWait(false)
      if (!passed.every((r) => rooms.has(r))) return
    }
    want(passed)
    if (!back) trail.push(place)
    const path = new THREE.CatmullRomCurve3([eye.clone(), ...spots.map((p) => new THREE.Vector3(...p))], false, 'centripetal')
    path.arcLengthDivisions = 60 * spots.length
    const far = path.getLength()
    // Arriving, one keeps looking the way one came, unless the place is one for looking at something
    const end = base(to)
    let turn = 0
    if (!PLACES[to].fixed) {
      const dir = path.getPointAt(1).sub(path.getPointAt(Math.max(0, 1 - 1.2 / far))).multiplyScalar(back ? -1 : 1).applyQuaternion(end.clone().invert())
      if (Math.hypot(dir.x, dir.z) > 0.3 * dir.length()) turn = Math.atan2(-dir.x, -dir.z)
    }
    trip = {
      path, from: turned(), level: end, yaw: turn, to, since: performance.now(), ms: Math.min(17000, 1500 + (far / PACE) * 1000),
      ahead: !back && far > 3, up: new THREE.Vector3(0, 1, 0).applyQuaternion(camera.quaternion),
    }
    toFov = WIDE
    on.onPlace(null)
  }
  /** Along the way: slow off the mark, slow to stop, steady between */
  const pace = (t: number) => {
    const e = 0.22
    const v = 1 / (1 - e)
    return t < e ? (v * t * t) / (2 * e) : t > 1 - e ? 1 - (v * (1 - t) ** 2) / (2 * e) : v * (t - e / 2)
  }
  const ends = new THREE.Quaternion()
  const course = new THREE.Quaternion()
  const fly = (now: number, dt: number) => {
    const { path, from, to, since, ms, ahead, up, yaw: turn } = trip!
    const t = still ? 1 : Math.min(1, (now - since) / ms)
    const u = pace(t)
    path.getPointAt(u, eye)
    ends.copy(trip!.level).multiply(new THREE.Quaternion().setFromEuler(gaze.set(0, turn, 0)))
    if (ahead && t < 1) {
      const reach = 1.1 / path.getLength()
      const to_ = path.getPointAt(Math.min(1, u + reach)).sub(path.getPointAt(Math.max(0, Math.min(1, u + reach) - 1.6 * reach))).normalize()
      // What is up is carried along, and leans towards what it will be at the end
      up.lerp(v.set(0, 1, 0).applyQuaternion(ends), Math.min(1, (dt / 1000) * 0.9)).addScaledVector(to_, -up.dot(to_)).normalize()
      course.copy(look(to_, up))
      camera.quaternion.slerpQuaternions(from, course, smooth(Math.min(1, t * 4.5)))
      camera.quaternion.slerp(ends, smooth(THREE.MathUtils.clamp((t - 0.72) / 0.28, 0, 1)))
    } else camera.quaternion.slerpQuaternions(from, ends, smooth(Math.min(1, t * 1.05)))
    if (t < 1) return
    place = to
    level = trip!.level
    yaw = toYaw = turn
    pitch = toPitch = 0
    trip = null
    past = 0
    want([PLACES[place].room])
    reflect()
    on.onPlace(place)
    ensure(seenFrom(PLACES[place].room, small)).then(() => !gone && !trip && reflect()).catch(() => {})
  }

  // ---- hands

  let ready = false
  const fingers = new Map<number, [number, number]>()
  let gap = 0
  /** Where and when a press began, as long as it hasn't turned into a drag */
  let press: { x: number; y: number; at: number } | null = null
  /** Zooming out from the widest view leads back the way we came */
  let past = 0
  let quiet = 0
  const zoom = (by: number) => {
    if (trip || waiting) return
    const now = performance.now()
    const fresh = now - quiet > 250
    quiet = now
    if (by > 0 && toFov >= WIDE) {
      // Only a new zoom, so that the one which widened the view doesn't also carry us off
      if (fresh || past > 0) past += by
      if (past < 0.35) return
      past = -1e9
      const back = trail.pop() ?? PLACES[place].back
      if (back) go(back, true)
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
    press = fingers.size === 1 ? { x: e.clientX, y: e.clientY, at: performance.now() } : null
    if (fingers.size === 2) gap = spread()
  }
  const move = (e: PointerEvent) => {
    const was = fingers.get(e.pointerId)
    if (!was) return
    fingers.set(e.pointerId, [e.clientX, e.clientY])
    if (press && Math.hypot(e.clientX - press.x, e.clientY - press.y) > 8) press = null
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
    if (e.type === 'pointerup' && press && performance.now() - press.at < 400) {
      const r = canvas.getBoundingClientRect()
      things?.poke(new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2), camera)
    }
    press = null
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
    const here = PLACES[place].room
    await ensure([here])
    if (gone) return
    want([here])
    reflect()
    ready = true
    on.onReady()
    on.onPlace(place)
    // The rooms next door can come after
    await ensure(seenFrom(here, small)).catch(() => {})
    if (!gone && !trip) reflect()
    letGo().catch(() => {})
  }
  load().catch(() => !gone && on.onFailed())

  // ---- each frame

  const spots = new Map<string, [number, number] | null>()
  const project = (key: string, spot: Spot) => {
    v.set(...spot).project(camera)
    const inside = v.z < 1 && Math.abs(v.x) < 0.98 && Math.abs(v.y) < 0.96
    spots.set(key, inside ? [((v.x + 1) / 2) * canvas.clientWidth, ((1 - v.y) / 2) * canvas.clientHeight] : null)
  }
  const seen: Seen = { spots }
  const toStars = new THREE.Matrix3()
  /** The room one is passing through */
  let passing: RoomId | undefined
  const nearest = () => (Object.keys(ROOMS) as RoomId[]).find((id) => {
    const p = v.copy(eye).sub(w.set(...STATION))
    const [lo, hi] = ROOMS[id].box
    return p.x > lo[0] && p.y > lo[1] && p.z > lo[2] && p.x < hi[0] && p.y < hi[1] && p.z < hi[2]
  })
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
      fly(now, dt)
      const here = nearest()
      if (here && here !== passing) on.onRoom((passing = here))
    } else camera.quaternion.copy(turned())
    camera.position.copy(eye)
    // Nobody floats quite still
    if (!still) camera.position.add(v.set(Math.sin(now / 2900), Math.sin(now / 3700), Math.sin(now / 3300)).multiplyScalar(0.012))
    camera.updateMatrixWorld()

    things?.move(now, dt, still)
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
    if (ready && !trip) {
      for (const p of POINTS) if (p.from.includes(place)) project(p.id, p.at)
      for (const d of doors(place)) project(`to:${d.to}`, d.mark)
      on.onFrame(seen)
      const name = below(phase)
      if (name !== under) on.onBelow((under = name))
    }
  }
  renderer.setAnimationLoop(draw)

  return {
    go: (to: PlaceId) => void go(to),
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
      for (const { pictures } of rooms.values()) for (const t of pictures) t.dispose()
      for (const t of sheets.values()) t.value.dispose()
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
