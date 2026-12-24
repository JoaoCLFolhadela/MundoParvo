// A starry scene that shows the ISS model: drag to turn, pinch or scroll to zoom, tap a part for its name.
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import type { IssPart } from './iss'
import { loadIss } from './issModel'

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

export function showIss(
  canvas: HTMLCanvasElement,
  onPick: (part: IssPart | null) => void,
  onReady?: (parts: IssPart[]) => void,
) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  const scene = new THREE.Scene()
  scene.background = new THREE.Color(0x03060d)
  scene.add(stars(1800))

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
  /** Seconds left of the arrival, during which the station grows from far off */
  let coming = still ? 0 : 1.1
  let distance = 0
  const place = () => camera.position.copy(view).multiplyScalar(Math.min(590, distance * (1 + 3 * (coming / 1.1) ** 3)))
  const resize = () => {
    const { clientWidth: w, clientHeight: h } = canvas
    if (!w || !h) return
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    camera.updateProjectionMatrix()
    if (held || !station.children.length) return
    // On a tall screen the long girder is stood up, so the station isn't a thin strip.
    pivot.quaternion.setFromAxisAngle(view, camera.aspect < 0.85 ? -1.05 : 0)
    // Far enough that the whole station fits, on a tall phone too.
    distance = fitDistance()
    controls.autoRotate = false
    camera.position.copy(view)
    controls.update()
    place()
    controls.autoRotate = !still
  }
  const observer = new ResizeObserver(resize)
  observer.observe(canvas)
  resize()

  let shipsOn = true
  let gone = false
  loadIss().then((model) => {
    if (gone) return
    model.position.sub(new THREE.Box3().setFromObject(model).getCenter(new THREE.Vector3()))
    station.add(model)
    model.getObjectByName('ships')!.visible = shipsOn
    resize()
    const parts = new Map<string, IssPart>()
    model.traverse((object) => {
      const part = object.userData.part as IssPart | undefined
      if (part) parts.set(part.name, part)
    })
    onReady?.([...parts.values()])
  })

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
  const onDown = (e: PointerEvent) => (down = [e.clientX, e.clientY])
  const onUp = (e: PointerEvent) => {
    if (Math.hypot(e.clientX - down[0], e.clientY - down[1]) < 6) pick(e.clientX, e.clientY)
  }
  canvas.addEventListener('pointerdown', onDown)
  canvas.addEventListener('pointerup', onUp)

  let last = 0
  renderer.setAnimationLoop((now: number) => {
    if (coming > 0 && !held) {
      coming = Math.max(0, coming - Math.min(0.05, last ? (now - last) / 1000 : 0))
      place()
    }
    last = now
    controls.update()
    renderer.render(scene, camera)
  })

  return {
    light,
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
      canvas.removeEventListener('pointerdown', onDown)
      canvas.removeEventListener('pointerup', onUp)
      renderer.dispose()
    },
  }
}
