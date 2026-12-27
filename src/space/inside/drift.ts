// The small things that float about in the rooms, let go of by somebody: slowly turning, never quite still, and off in
// a spin when pressed. They are made by scripts/iss-inside/drift.py; the blob of water is made here.
import * as THREE from 'three'
import type { GLTF } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { PUNCH } from './punch'
import { spot, type RoomId } from './rooms'

type Thing = 'drink' | 'soup' | 'pen' | 'spoon' | 'torch' | 'spanner' | 'water'

/** Clear of the ways through, and of where the visitor stops */
const THINGS: [RoomId, Thing, [number, number, number]][] = [
  ['tranquility', 'drink', [2.35, 0.42, -0.42]], ['tranquility', 'torch', [3.75, -0.62, 0.42]],
  ['unity', 'water', [1.75, 0.42, 0.2]], ['unity', 'soup', [2.15, -0.42, -0.1]], ['unity', 'spoon', [1.6, -0.2, -0.22]],
  ['destiny', 'pen', [5.3, 0.42, 0.42]], ['destiny', 'drink', [6.4, -0.45, -0.4]],
  ['harmony', 'soup', [2.5, 0.45, -0.42]], ['columbus', 'pen', [3.2, 0.45, 0.35]], ['columbus', 'drink', [4.1, -0.45, -0.35]],
  ['kibo', 'spanner', [6.2, -0.5, 0.42]], ['kibo', 'water', [7.0, 0.5, 0.3]], ['quest', 'spanner', [1.5, 0.05, -0.62]],
  ['leonardo', 'torch', [2.6, 0.1, 0.62]], ['beam', 'pen', [2.0, 0.55, 0.45]],
  ['zarya', 'torch', [6.0, 0.4, 0.45]], ['zarya', 'spanner', [4.5, -0.4, -0.3]],
  ['zvezda', 'water', [3.9, -0.35, 0.3]], ['zvezda', 'spoon', [4.0, -0.75, 0.1]], ['zvezda', 'drink', [5.15, -0.35, 0.25]], ['zvezda', 'pen', [9.95, -0.45, 0.2]],
  ['nauka', 'pen', [6.6, 0.42, 0.42]], ['nauka', 'soup', [7.4, -0.4, -0.4]], ['prichal', 'spoon', [2.3, 0.6, -0.5]],
]
/** Metres each drifts from its spot */
const REACH = 0.07

const vertex = /* glsl */ `
#ifndef PAINTED
  varying vec2 vUv2;
#endif
varying vec3 at, way, tint;
#ifdef WATER
  uniform float time;
  float swell(vec3 p) { return sin(p.x * 2.1 + time * 1.3) * .05 + sin(p.y * 2.7 - time * 1.7) * .045 + sin(p.z * 3.1 + time * 1.1 + p.x) * .04; }
#endif
void main() {
  vec3 p = position, n = normal;
  #ifdef WATER
    vec3 u = normalize(position), e = vec3(.02, 0., 0.);
    p *= 1. + swell(u);
    n = normalize(u - (vec3(swell(u + e.xyy), swell(u + e.yxy), swell(u + e.yyx)) - swell(u)) / .02);
    tint = vec3(1.);
  #elif defined(PAINTED)
    tint = color.rgb;
  #else
    tint = vec3(1.);
    vUv2 = uv;
  #endif
  vec4 world = modelMatrix * vec4(p, 1.);
  at = world.xyz;
  way = mat3(modelMatrix) * n;
  gl_Position = projectionMatrix * viewMatrix * world;
}`

/** Lit by the picture of the room that metal mirrors, blurred until only its light is left */
const fragment = /* glsl */ `
#ifndef PAINTED
  varying vec2 vUv2;
#endif
varying vec3 at, way, tint;
uniform samplerCube round;
uniform sampler2D sheet;
vec3 seen(vec3 d, float blur) { return textureLod(round, d * vec3(-1., 1., 1.), blur).rgb; }
void main() {
  vec3 n = normalize(way), v = normalize(at - cameraPosition);
  #ifdef WATER
    float edge = .03 + .97 * pow(1. - max(0., -dot(n, v)), 4.);
    vec3 through = refract(v, n, 1. / 1.33);
    vec3 col = mix(seen(reflect(through, n), 2.6) * vec3(.9, .96, 1.), seen(reflect(v, n), 2.), edge);
    col += pow(max(0., dot(reflect(v, n), normalize(vec3(.3, 1., .2)))), 90.) * 1.6;
  #else
    if (dot(n, v) > 0.) n = -n;
    vec3 base = tint;
    #ifndef PAINTED
      base = texture2D(sheet, vUv2).rgb;
    #endif
    vec3 light = (seen(n, 5.) * .65 + seen(vec3(0., 1., 0.), 6.) * .35) * 1.7;
    vec3 col = base * light + seen(reflect(v, n), 3.) * (.04 + .3 * pow(1. - abs(dot(n, v)), 4.));
  #endif
  gl_FragColor = vec4(col, 1.);
  #include <tonemapping_fragment>
  ${PUNCH}
  #include <colorspace_fragment>
}`

interface Item { room: RoomId; group: THREE.Group; home: THREE.Vector3; axis: THREE.Vector3; seed: number; angle: number; spin: number; push: THREE.Vector3 }

export function driftingThings(model: GLTF, round: { value: THREE.Texture }, sheet: (name: string) => { value: THREE.Texture }) {
  const root = new THREE.Group()
  const time = { value: 0 }
  const make = (defines: Record<string, string>, on?: string) => new THREE.ShaderMaterial({
    vertexShader: vertex, fragmentShader: fragment, defines, vertexColors: 'PAINTED' in defines, side: THREE.DoubleSide,
    uniforms: { round, time, sheet: on ? sheet(on) : { value: null } },
  })
  const painted = make({ PAINTED: '' })
  const wet = make({ WATER: '' })
  wet.side = THREE.FrontSide
  const parts: THREE.Mesh[] = []
  model.scene.traverse((o) => o instanceof THREE.Mesh && parts.push(o))
  for (const p of parts) {
    const on = p.name.split('-')[1]
    p.material = on === 'paint' ? painted : make({}, on)
  }
  const drop = new THREE.Mesh(new THREE.IcosahedronGeometry(0.045, 12), wet)

  const items = THINGS.map(([room, thing, at], k): Item => {
    const group = new THREE.Group()
    for (const p of thing === 'water' ? [drop] : parts.filter((p) => p.name.startsWith(`${thing}-`))) {
      const copy = new THREE.Mesh(p.geometry, p.material)
      copy.quaternion.copy(p.quaternion)
      copy.scale.copy(p.scale)
      group.add(copy)
    }
    // A finger needs more to press than a pen
    const touch = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 6), new THREE.MeshBasicMaterial({ visible: false }))
    group.add(touch)
    const home = new THREE.Vector3(...spot(room, ...at))
    group.position.copy(home)
    root.add(group)
    const axis = new THREE.Vector3(Math.sin(k * 7.1), Math.sin(k * 3.7 + 1), Math.sin(k * 5.3 + 2)).normalize()
    return { room, group, home, axis, seed: k * 11.3, angle: k * 1.9, spin: 0, push: new THREE.Vector3() }
  })

  const ray = new THREE.Raycaster()
  ray.far = 6
  return {
    root,
    show(drawn: (id: RoomId) => boolean) {
      for (const i of items) i.group.visible = drawn(i.room)
    },
    move(now: number, dt: number, still: boolean) {
      const s = now / 1000
      time.value = still ? 0 : s
      for (const i of items) {
        if (!i.group.visible) continue
        i.angle += (dt / 1000) * ((still ? 0 : 0.14) + i.spin)
        i.spin *= Math.exp(-dt / 2600)
        i.push.multiplyScalar(Math.exp(-dt / 3200))
        i.group.quaternion.setFromAxisAngle(i.axis, i.angle)
        i.group.position.copy(i.home).add(i.push)
        if (!still) i.group.position.add(new THREE.Vector3(Math.sin(s / 7.3 + i.seed), Math.sin(s / 9.1 + i.seed * 2), Math.sin(s / 8.2 + i.seed * 3)).multiplyScalar(REACH))
      }
    },
    /** A press: whatever is there goes off spinning, a little further away */
    poke(at: THREE.Vector2, camera: THREE.Camera): boolean {
      ray.setFromCamera(at, camera)
      const hit = ray.intersectObjects(items.filter((i) => i.group.visible).map((i) => i.group))[0]
      const item = hit && items.find((i) => i.group === hit.object.parent)
      if (!item) return false
      item.spin = 3.2
      item.push.addScaledVector(ray.ray.direction, 0.08).clampLength(0, 0.16)
      return true
    },
    dispose() {
      root.traverse((o) => {
        if (!(o instanceof THREE.Mesh)) return
        o.geometry.dispose();
        (o.material as THREE.Material).dispose()
      })
    },
  }
}
