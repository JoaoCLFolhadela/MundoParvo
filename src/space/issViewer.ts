// A starry scene that shows the ISS model: drag to turn, pinch or scroll to zoom, tap a part for its name.
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import type { IssPart } from './iss'
import { loadIss } from './issModel'

const smooth = (x: number) => x * x * (3 - 2 * x)

function stars(count: number) {
  const positions = new Float32Array(count * 3)
  const colors = new Float32Array(count * 3)
  let seed = 7
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  for (let i = 0; i < count; i++) {
    const v = new THREE.Vector3().setFromSphericalCoords(900, Math.acos(2 * random() - 1), random() * Math.PI * 2)
    positions.set([v.x, v.y, v.z], i * 3)
    const glow = 0.25 + random() ** 3 * 0.75
    colors.set([glow * 0.8, glow * 0.9, glow], i * 3)
  }
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3))
  return new THREE.Points(geometry, new THREE.PointsMaterial({ size: 1.6, sizeAttenuation: false, vertexColors: true }))
}

/** The flight between the Earth and the station. `away` is 0 up close and 1 where the station is a speck by the Earth */
export interface IssFlight {
  onFlight: (away: number) => void
  /** All the way out again */
  onLeft: () => void
}

/** How far a zoom out from the whole station goes before the station is a speck: the log of how many times smaller */
const OUT = Math.log(40)
/** Let go past this much of the way out and it carries on to the Earth, otherwise back to the station */
const CARRY_ON = 0.1
/** And only once the zoom has been quiet this long, so a mouse wheel's clicks add up */
const LET_GO_MS = 450
const IN_MS = 1600
const OUT_MS = 1100
/** A zoom that has been quiet this long is over */
const PAUSE_MS = 250

export function showIss(
  canvas: HTMLCanvasElement,
  onPick: (part: IssPart | null) => void,
  onReady?: (parts: IssPart[]) => void,
  flight?: IssFlight,
  /** Where the model comes from. Its parts, if any, carry `userData.part`, and a child named `ships` can be hidden */
  load: () => Promise<THREE.Group> = loadIss,
) {
  // With a flight the sky is see-through, for the Earth to show behind on the way
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: !!flight })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  const scene = new THREE.Scene()
  if (!flight) scene.background = new THREE.Color(0x03060d)
  const sky = stars(1800)
  const starlight = sky.material as THREE.PointsMaterial
  starlight.transparent = true
  scene.add(sky)

  const sun = new THREE.DirectionalLight(0xfff2de, 3.2)
  sun.position.set(40, 80, 60)
  const earthshine = new THREE.DirectionalLight(0x5a9ad8, 1.1)
  earthshine.position.set(-20, -80, 10)
  scene.add(sun, earthshine, new THREE.AmbientLight(0x8a93a8, 1))

  const station = new THREE.Group() // empty until the model has come
  const pivot = new THREE.Group() // turns the station about its own middle
  pivot.add(station)
  scene.add(pivot)

  const camera = new THREE.PerspectiveCamera(32, 1, 1, 2000)
  const view = new THREE.Vector3(0.62, 0.55, 0.62).normalize()
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const controls = new OrbitControls(camera, canvas)
  controls.enableDamping = true
  controls.enablePan = false
  // Pinch and scroll are ours, so that a zoom out can carry on back to the Earth
  controls.enableZoom = false
  controls.minDistance = 25
  controls.maxDistance = 600
  controls.autoRotate = !still
  controls.autoRotateSpeed = 0.4
  controls.addEventListener('start', () => (controls.autoRotate = false))

  /** How far the camera must be for every part to be on screen, with room for the title. */
  const fitDistance = () => {
    const half = Math.tan((camera.fov * Math.PI) / 360) * 0.86
    const right = new THREE.Vector3(0, 1, 0).cross(view).normalize()
    const up = view.clone().cross(right)
    const corner = new THREE.Vector3()
    let distance = controls.minDistance
    pivot.updateMatrixWorld(true)
    pivot.traverse((object) => {
      if (!(object instanceof THREE.Mesh)) return
      const geometry = object.geometry as THREE.BufferGeometry
      const points = geometry.getAttribute('position')
      for (let i = 0; i < points.count; i++) {
        corner.fromBufferAttribute(points, i).applyMatrix4(object.matrixWorld)
        const wide = Math.abs(corner.dot(right)) / (half * camera.aspect)
        const high = Math.abs(corner.dot(up)) / half
        distance = Math.max(distance, corner.dot(view) + Math.max(wide, high))
      }
    })
    return distance
  }

  // The station is kept whole in view until the visitor takes hold of it
  let held = false
  controls.addEventListener('start', () => (held = true))
  /** The distance that shows the whole station */
  let distance = 0
  /** The zoom, as the log of the distance over that one: below 0 closer, above 0 on the way out */
  let z = 0
  let goal = 0
  let way: 'in' | 'here' | 'out' = flight && !still ? 'in' : 'here'
  /** How much of the way in has been flown, 0–1 */
  let flown = 0
  let ready = false
  let left = false
  /** When the last zoom came, whether it was outwards, and how many fingers are pinching */
  let zoomed = performance.now()
  let outwards = false
  let pinch = 0
  const place = () => {
    if (distance) camera.position.setLength(distance * Math.exp(Math.min(0, z)))
  }
  const resize = () => {
    const { clientWidth: w, clientHeight: h } = canvas
    if (!w || !h) return
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    camera.updateProjectionMatrix()
    if (!station.children.length) return
    if (held) return
    // On a tall screen the long girder is stood up, so the station isn't a thin strip.
    pivot.quaternion.setFromAxisAngle(view, camera.aspect < 0.85 ? -1.05 : 0)
    // Far enough that the whole station fits, on a tall phone too.
    distance = fitDistance()
    controls.autoRotate = false
    camera.position.copy(view).multiplyScalar(distance)
    controls.update()
    place()
    controls.autoRotate = !still
  }
  const observer = new ResizeObserver(resize)
  observer.observe(canvas)
  resize()

  let shipsOn = true
  let gone = false
  load().then(async (model) => {
    if (gone) return
    model.position.sub(new THREE.Box3().setFromObject(model).getCenter(new THREE.Vector3()))
    station.add(model)
    const ships = model.getObjectByName('ships')
    if (ships) ships.visible = shipsOn
    resize()
    const parts = new Map<string, IssPart>()
    model.traverse((object) => {
      const part = object.userData.part as IssPart | undefined
      if (part) parts.set(part.name, part)
    })
    onReady?.([...parts.values()])
    // Made ready for the graphics card first, so that the flight doesn't stutter as it appears
    await renderer.compileAsync(scene, camera).catch(() => {})
    ready = true
  })

  const leave = () => {
    if (left || way === 'out') return
    if (still || !flight) {
      left = true
      flight?.onLeft()
      return
    }
    if (way === 'in') z = goal = OUT * away()
    way = 'out'
  }
  /** How far from the station we are, 0–1 */
  const away = () => (way === 'in' ? 1 - smooth(flown) : Math.max(0, z / OUT))
  /** Positive zooms out */
  const zoom = (by: number) => {
    const now = performance.now()
    const fresh = now - zoomed > PAUSE_MS
    zoomed = now
    if (way === 'in') {
      // The tail of the zoom that brought us here is not a change of mind, but a new one outwards is
      if (fresh && by > 0) leave()
      return
    }
    if (way === 'out' || left) return
    held = true
    controls.autoRotate = false
    outwards = by > 0
    const closest = distance ? Math.log(controls.minDistance / distance) : -2
    goal = Math.max(closest, Math.min(flight ? OUT : Math.log(600 / (distance || 200)), goal + by))
  }

  // A tap (not a drag) picks a part and lights it up.
  const ray = new THREE.Raycaster()
  let down: [number, number] = [0, 0]
  let lit: { mesh: THREE.Mesh; was: THREE.Material | THREE.Material[] }[] = []
  const light = (name: string | null) => {
    for (const { mesh, was } of lit) {
      ;(mesh.material as THREE.Material).dispose()
      mesh.material = was
    }
    lit = []
    if (!name) return
    station.traverse((object) => {
      if ((object.userData.part as IssPart | undefined)?.name !== name) return
      object.traverse((child) => {
        if (!(child instanceof THREE.Mesh) || lit.some((l) => l.mesh === child)) return
        lit.push({ mesh: child, was: child.material })
        const glow = (child.material as THREE.MeshStandardMaterial).clone()
        glow.emissive.set(0x1fd6e8)
        glow.emissiveMap = null
        glow.emissiveIntensity = 0.55
        child.material = glow
      })
    })
  }
  const pick = (x: number, y: number) => {
    const box = canvas.getBoundingClientRect()
    ray.setFromCamera(new THREE.Vector2(((x - box.left) / box.width) * 2 - 1, 1 - ((y - box.top) / box.height) * 2), camera)
    let hit: THREE.Object3D | null = ray.intersectObject(station)[0]?.object ?? null
    while (hit && !hit.userData.part) hit = hit.parent
    const part = (hit?.userData.part as IssPart | undefined) ?? null
    light(part?.name ?? null)
    onPick(part)
  }
  // Listened for around the canvas, which shrinks away on the way out
  const stage = canvas.parentElement ?? canvas
  const onWheel = (e: WheelEvent) => {
    e.preventDefault()
    const px = e.deltaMode ? e.deltaY * 30 : e.deltaY
    zoom(e.ctrlKey ? px * 0.012 : Math.max(-80, Math.min(80, px)) * 0.004)
  }
  let gap = 0
  const spread = (e: TouchEvent) => Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY) || 1
  const onTouch = (e: TouchEvent) => {
    pinch = e.touches.length
    gap = pinch === 2 ? spread(e) : 0
  }
  const onPinch = (e: TouchEvent) => {
    if (!gap || e.touches.length !== 2) return
    e.preventDefault()
    const now = spread(e)
    zoom(Math.log(gap / now) * 1.8)
    gap = now
  }
  stage.addEventListener('wheel', onWheel, { passive: false })
  stage.addEventListener('touchstart', onTouch)
  stage.addEventListener('touchmove', onPinch, { passive: false })
  stage.addEventListener('touchend', onTouch)
  stage.addEventListener('touchcancel', onTouch)

  const onDown = (e: PointerEvent) => (down = [e.clientX, e.clientY])
  const onUp = (e: PointerEvent) => {
    if (Math.hypot(e.clientX - down[0], e.clientY - down[1]) < 6) pick(e.clientX, e.clientY)
  }
  canvas.addEventListener('pointerdown', onDown)
  canvas.addEventListener('pointerup', onUp)

  let last = 0
  const frame = (now: number) => {
    const dt = Math.min(50, last ? now - last : 16)
    last = now
    if (way === 'in') {
      // Setting off at once; while the model is on its way we only lean in towards it
      flown = ready ? Math.min(1, flown + dt / IN_MS) : Math.min(0.2, flown + dt / 4000)
      if (flown === 1) way = 'here'
    } else {
      if (way === 'out') goal = Math.min(OUT, Math.max(goal, z) + (dt / OUT_MS) * OUT)
      // Let go part of the way out and it finishes one way or the other
      else if (flight && goal > 0 && !pinch && now - zoomed > LET_GO_MS) {
        if (outwards && goal > OUT * CARRY_ON) way = 'out'
        else goal = 0
      }
      const next = still ? goal : z + (goal - z) * (1 - Math.exp(-dt / 90))
      if (next !== z) {
        z = Math.abs(goal - next) < 0.001 ? goal : next
        place()
      }
    }
    const gone = away()
    starlight.opacity = (1 - gone) ** 3
    flight?.onFlight(gone)
    controls.update()
    renderer.render(scene, camera)
    if (gone > 0.999 && way !== 'in' && !left) {
      left = true
      flight?.onLeft()
    }
  }
  renderer.setAnimationLoop(frame)

  return {
    light,
    leave,
    /** Stop drawing while something covers the view */
    rest(on: boolean) {
      last = 0
      renderer.setAnimationLoop(on ? null : frame)
    },
    showShips(on: boolean) {
      shipsOn = on
      const ships = station.getObjectByName('ships')
      if (ships) ships.visible = on
    },
    dispose() {
      gone = true
      station.traverse((object) => {
        if (!(object instanceof THREE.Mesh)) return
        object.geometry.dispose()
        for (const material of [object.material].flat() as THREE.MeshStandardMaterial[]) {
          material.map?.dispose()
          material.dispose()
        }
      })
      renderer.setAnimationLoop(null)
      observer.disconnect()
      controls.dispose()
      stage.removeEventListener('wheel', onWheel)
      stage.removeEventListener('touchstart', onTouch)
      stage.removeEventListener('touchmove', onPinch)
      stage.removeEventListener('touchend', onTouch)
      stage.removeEventListener('touchcancel', onTouch)
      canvas.removeEventListener('pointerdown', onDown)
      canvas.removeEventListener('pointerup', onUp)
      renderer.dispose()
    },
  }
}
