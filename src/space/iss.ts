// The International Space Station, built from simple shapes: our own model, so there is no licence to follow.
// Units are metres. +Z is the direction of flight, +Y points away from Earth, +X is port (starboard is -X).
// Sizes and positions are close to the real ones but simplified. Layout checked December 2026.
import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'

export interface IssPart {
  name: string
  note: string
}

type Vec = [number, number, number]

/** A repeating picture of solar cells: `base` cells divided by `line` gaps. */
function cellTexture(base: string, alt: string, line: string, cols: number, rows: number) {
  const size = 256
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = size
  const g = canvas.getContext('2d')!
  g.fillStyle = line
  g.fillRect(0, 0, size, size)
  const w = size / cols
  const h = size / rows
  for (let x = 0; x < cols; x++)
    for (let y = 0; y < rows; y++) {
      g.fillStyle = (x * 7 + y * 3) % 5 === 0 ? alt : base
      g.fillRect(x * w + 1.5, y * h + 1.5, w - 3, h - 3)
    }
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 8
  return texture
}

function makeMaterials() {
  const flat = (color: number, metalness = 0.15, roughness = 0.65) =>
    new THREE.MeshStandardMaterial({ color, metalness, roughness })
  const cells = (map: THREE.Texture) =>
    new THREE.MeshStandardMaterial({
      map,
      metalness: 0.35,
      roughness: 0.45,
      side: THREE.DoubleSide,
      emissive: 0xffffff,
      emissiveMap: map,
      emissiveIntensity: 0.16,
    })
  return {
    hull: flat(0xd9d6cf),
    white: flat(0xf1f0ea, 0.05, 0.8),
    russian: flat(0xb9b3a4, 0.1, 0.8),
    grey: flat(0x8b919b, 0.5, 0.45),
    dark: flat(0x272b33, 0.4, 0.5),
    gold: flat(0xc79a45, 0.7, 0.35),
    glass: new THREE.MeshStandardMaterial({ color: 0x0b1d30, metalness: 0.9, roughness: 0.08, emissive: 0x0d3550 }),
    oldCells: cells(cellTexture('#a9712f', '#96611f', '#3a2712', 8, 16)),
    newCells: cells(cellTexture('#1c2d5c', '#24386e', '#8b93ad', 8, 16)),
    ruCells: cells(cellTexture('#2b3566', '#343f74', '#9a9482', 6, 14)),
  }
}

type Materials = ReturnType<typeof makeMaterials>
type Paint = keyof Materials

/** Collects shapes for one named part and merges them, one mesh per material. */
class Part {
  private shapes = new Map<Paint, THREE.BufferGeometry[]>()

  private add(paint: Paint, geometry: THREE.BufferGeometry, at: Vec, turn?: THREE.Quaternion) {
    if (turn) geometry.applyQuaternion(turn)
    geometry.translate(...at)
    const list = this.shapes.get(paint) ?? []
    list.push(geometry.index ? geometry.toNonIndexed() : geometry)
    this.shapes.set(paint, list)
  }

  box(paint: Paint, size: Vec, at: Vec, turn?: THREE.Euler) {
    this.add(paint, new THREE.BoxGeometry(...size), at, turn && new THREE.Quaternion().setFromEuler(turn))
  }

  /** A tube or cone from `a` to `b`, with radius `ra` at `a` and `rb` at `b`. */
  tube(paint: Paint, a: Vec, b: Vec, ra: number, rb = ra, sides = 24) {
    const from = new THREE.Vector3(...a)
    const along = new THREE.Vector3(...b).sub(from)
    const length = along.length()
    const geometry = new THREE.CylinderGeometry(rb, ra, length, sides)
    const turn = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), along.normalize())
    const mid = from.addScaledVector(along, length / 2)
    this.add(paint, geometry, [mid.x, mid.y, mid.z], turn)
  }

  ball(paint: Paint, at: Vec, r: number) {
    this.add(paint, new THREE.SphereGeometry(r, 24, 16), at)
  }

  ring(paint: Paint, at: Vec, r: number, thick: number, axis: 'x' | 'y' | 'z') {
    const geometry = new THREE.TorusGeometry(r, thick, 8, 32)
    if (axis === 'x') geometry.rotateY(Math.PI / 2)
    if (axis === 'y') geometry.rotateX(Math.PI / 2)
    this.add(paint, geometry, at)
  }

  /**
   * A pressurised module from end `a` to end `b`: barrel, sloped end cones, hatch rings and the
   * raised bands and handrails that keep it from looking like a plain pipe.
   */
  module(paint: Paint, a: Vec, b: Vec, r: number, bands = 3) {
    const from = new THREE.Vector3(...a)
    const to = new THREE.Vector3(...b)
    const dir = to.clone().sub(from)
    const length = dir.length()
    dir.normalize()
    const at = (d: number) => from.clone().addScaledVector(dir, d).toArray() as Vec
    const cone = Math.min(r * 0.45, length * 0.2)
    this.tube(paint, at(0), at(cone), r * 0.6, r)
    this.tube(paint, at(cone), at(length - cone), r)
    this.tube(paint, at(length - cone), at(length), r, r * 0.6)
    this.tube('grey', at(-0.25), at(0.25), r * 0.5)
    this.tube('grey', at(length - 0.25), at(length + 0.25), r * 0.5)
    for (let i = 0; i < bands; i++) {
      const d = cone + ((length - 2 * cone) * (i + 0.5)) / bands
      this.tube('grey', at(d - 0.09), at(d + 0.09), r * 1.035)
    }
    const side = new THREE.Vector3(0, 1, 0)
    if (Math.abs(dir.y) > 0.9) side.set(1, 0, 0)
    for (let k = 0; k < 4; k++) {
      const out = side.clone().applyAxisAngle(dir, Math.PI / 4 + (k * Math.PI) / 2).multiplyScalar(r * 1.06)
      const p = new THREE.Vector3(...at(cone)).add(out)
      const q = new THREE.Vector3(...at(length - cone)).add(out)
      this.tube('gold', p.toArray() as Vec, q.toArray() as Vec, 0.05, 0.05, 6)
    }
  }

  /** An open girder along X between `x0` and `x1`, centred on (y, z). */
  girder(x0: number, x1: number, y: number, z: number, half: number, step = 3.2) {
    const count = Math.max(1, Math.round((x1 - x0) / step))
    const corners: [number, number][] = [[half, half], [-half, half], [-half, -half], [half, -half]]
    for (const [dy, dz] of corners) this.tube('grey', [x0, y + dy, z + dz], [x1, y + dy, z + dz], 0.16, 0.16, 6)
    for (let i = 0; i <= count; i++) {
      const x = x0 + ((x1 - x0) * i) / count
      for (let c = 0; c < 4; c++) {
        const [ay, az] = corners[c]
        const [by, bz] = corners[(c + 1) % 4]
        this.tube('grey', [x, y + ay, z + az], [x, y + by, z + bz], 0.09, 0.09, 5)
        if (i < count) {
          const nx = x0 + ((x1 - x0) * (i + 1)) / count
          const [sy, sz, ey, ez] = i % 2 ? [ay, az, by, bz] : [by, bz, ay, az]
          this.tube('grey', [x, y + sy, z + sz], [nx, y + ey, z + ez], 0.07, 0.07, 5)
        }
      }
    }
  }

  build(materials: Materials, info: IssPart) {
    const group = new THREE.Group()
    group.name = info.name
    group.userData = { part: info }
    for (const [paint, list] of this.shapes) {
      group.add(new THREE.Mesh(mergeGeometries(list), materials[paint]))
      for (const geometry of list) geometry.dispose()
    }
    return group
  }
}

/** One of the eight big wings, growing along `dir` (+1 or -1) on the Z axis from the girder at `x`. */
function mainWing(part: Part, x: number, dir: 1 | -1) {
  const z = (d: number) => dir * d
  part.tube('gold', [x, 0, z(1.5)], [x, 0, z(37)], 0.22, 0.22, 8)
  part.box('dark', [2.4, 0.9, 1.4], [x, 0, z(2.6)])
  part.box('grey', [12.4, 0.3, 0.4], [x, 0, z(36.8)])
  for (const side of [-1, 1]) {
    part.box('oldCells', [4.7, 0.06, 33.5], [x + side * 3.35, 0, z(20)])
    part.box('gold', [4.9, 0.16, 0.3], [x + side * 3.35, 0, z(3.1)])
  }
  // The newer roll-out array, laid over the inner part of the old one and tilted up from it.
  const tilt = new THREE.Euler(-dir * 0.16, 0, 0)
  const rise = (d: number) => 0.5 + (d - 4) * Math.sin(0.16)
  part.box('newCells', [6, 0.07, 19], [x, rise(13.5), z(13.5)], tilt)
  for (const side of [-1, 1]) part.box('white', [0.3, 0.3, 19.2], [x + side * 3.1, rise(13.5), z(13.5)], tilt)
  part.box('grey', [6.6, 0.5, 0.5], [x, rise(23), z(23)])
}

/** A pair of small wings for Russian modules and visiting ships, reaching out along X. */
function smallWings(part: Part, centre: Vec, gap: number, span: number, width: number) {
  const [x, y, z] = centre
  for (const side of [-1, 1]) {
    part.tube('grey', [x, y, z], [x + side * (gap + span), y, z], 0.09, 0.09, 6)
    const panel = span / 3
    for (let i = 0; i < 3; i++)
      part.box('ruCells', [panel - 0.2, 0.06, width], [x + side * (gap + panel * (i + 0.5)), y, z])
  }
}

export function buildIss(): THREE.Group {
  const materials = makeMaterials()
  const station = new THREE.Group()
  station.name = 'ISS'
  const add = (name: string, note: string, draw: (p: Part) => void, into: THREE.Object3D = station) => {
    const part = new Part()
    draw(part)
    into.add(part.build(materials, { name, note }))
  }

  // ---- Main girder, joints and power ----
  const TY = 5.2 // height of the girder above the module axis
  const TZ = 7 // over the Destiny lab

  add('Main truss', 'The backbone, about 94 m long. It holds the big solar wings and the radiators.', (p) => {
    p.girder(-29, 29, TY, TZ, 1.6)
    for (const x of [-22, -15, -8, -2, 4, 11, 20, 26]) {
      p.box('white', [2.6, 1.3, 1.6], [x, TY + 1.9, TZ])
      p.box(x % 2 ? 'gold' : 'dark', [1.8, 1.1, 2.2], [x + 2.3, TY - 1.7, TZ])
    }
    p.module('grey', [0, 2.2, 0], [0, TY - 1.6, 0], 1.3, 1) // Z1, on top of Unity
    for (const x of [-2, 2]) p.tube('grey', [x, 2.1, TZ], [x, TY - 1.5, TZ], 0.2)
  })

  for (const [x, name] of [[48, 'P6'], [33, 'P4'], [-33, 'S4'], [-48, 'S6']] as const) {
    const side = Math.sign(x)
    const info = {
      name: `Solar wings ${name}`,
      note: 'Old gold wings, 35 m long, with newer dark roll-out arrays laid over them.',
    }
    const mount = new Part()
    mount.girder(x - 4, x + 4, TY, TZ, 1.3, 2.7)
    mount.ring('dark', [x - side * 4.4, TY, TZ], 1.7, 0.45, 'x')
    mount.box('white', [2.4, 2.4, 2.4], [x, TY, TZ])
    mount.box('white', [0.12, 11, 3.2], [x - side * 6.6, TY - 7.6, TZ]) // cools this wing's electronics
    mount.tube('grey', [x - side * 4, TY - 1.2, TZ], [x - side * 6.6, TY - 2.2, TZ], 0.15)
    const group = mount.build(materials, info)

    const wings = new Part()
    mainWing(wings, 0, 1)
    mainWing(wings, 0, -1)
    const panels = wings.build(materials, info)
    panels.position.set(x, TY, TZ)
    panels.rotation.x = -0.42 // turned towards the Sun
    group.add(panels)
    station.add(group)
  }

  add('Alpha joints', 'Two big rotating rings that keep the outer wings facing the Sun.', (p) => {
    for (const x of [-27, 27]) {
      p.ring('gold', [x, TY, TZ], 2.3, 0.4, 'x')
      p.tube('dark', [x - 1, TY, TZ], [x + 1, TY, TZ], 1.7)
    }
  })

  add('Radiators', 'White panels that shed the heat of the whole station into space.', (p) => {
    for (const x of [-13, 13])
      for (const dx of [-3.7, 0, 3.7]) {
        p.tube('grey', [x + dx, TY - 1, TZ - 1.6], [x + dx, TY - 2, TZ - 3.6], 0.15)
        for (let i = 0; i < 7; i++)
          p.box('white', [3.3, 0.1, 2.9], [x + dx, TY - 2 - i * 0.75, TZ - 5 - i * 3.05], new THREE.Euler(-0.24, 0, 0))
      }
  })

  // ---- American, European and Japanese segment ----
  add('Unity', 'Node 1, the first American piece, launched in 1998.', (p) => {
    p.module('hull', [0, 0, -2.7], [0, 0, 2.8], 2.2, 2)
    p.tube('dark', [0, 0, -4.8], [0, 0, -2.7], 1.0, 1.4) // PMA-1, the link to Zarya
  })
  add('Destiny', 'The American laboratory.', (p) => {
    p.module('hull', [0, 0, 3.1], [0, 0, 11.6], 2.15, 4)
    p.tube('glass', [0, -2.1, 7], [0, -2.3, 7], 0.55)
  })
  add('Harmony', 'Node 2, where the European and Japanese labs and the US ships dock.', (p) => {
    p.module('hull', [0, 0, 11.9], [0, 0, 19], 2.2, 3)
    p.tube('dark', [0, 0, 19], [0, 0, 20.8], 1.4, 0.9)
    p.ring('gold', [0, 0, 21], 0.85, 0.18, 'z')
    p.tube('dark', [0, 2.1, 15.4], [0, 3.9, 15.4], 1.4, 0.9)
  })
  add('Columbus', "Europe's laboratory.", (p) => {
    p.module('white', [-2.2, 0, 15.4], [-9.1, 0, 15.4], 2.25, 3)
    for (const z of [14.3, 16.5]) p.box('gold', [1.2, 1.4, 1.2], [-9.8, 0, z])
  })
  add('Kibo', "Japan's laboratory, the largest module, with a porch for experiments open to space.", (p) => {
    p.module('white', [2.2, 0, 15.4], [13.4, 0, 15.4], 2.2, 5)
    p.module('white', [10.8, 2.1, 15.4], [10.8, 6, 15.4], 2.1, 2) // storage room on top
    p.box('grey', [5.2, 1.1, 5], [16.4, -0.7, 15.4])
    for (const x of [14.8, 16.6, 18.2])
      for (const z of [13.9, 16.9]) p.box(x > 16 ? 'gold' : 'white', [1.3, 1.1, 1.2], [x, 0.4, z])
    p.tube('white', [13.3, 1.4, 16.5], [17, 4.4, 17.8], 0.18)
    p.tube('white', [17, 4.4, 17.8], [20, 2.2, 15.5], 0.15)
    p.ball('dark', [17, 4.4, 17.8], 0.35)
  })
  add('Tranquility', 'Node 3: life support, exercise machines and the way into the Cupola.', (p) => {
    p.module('hull', [2.2, 0, 0], [8.8, 0, 0], 2.2, 3)
    p.module('white', [8.8, 0, 0], [11, 0, 0], 0.9, 1) // Bishop airlock
  })
  add('Cupola', 'The seven-window dome that looks straight down at Earth.', (p) => {
    p.tube('grey', [5.6, -2.1, 0], [5.6, -2.8, 0], 1.45)
    p.tube('glass', [5.6, -2.8, 0], [5.6, -3.6, 0], 1.4, 0.85, 6)
    p.tube('grey', [5.6, -3.6, 0], [5.6, -3.75, 0], 0.9, 0.9, 6)
    p.tube('glass', [5.6, -3.75, 0], [5.6, -3.82, 0], 0.55)
  })
  add('Leonardo', 'A storage module, once a cargo carrier flown in the Space Shuttle.', (p) => {
    p.module('hull', [6.4, 0, 2.2], [6.4, 0, 8.6], 2.2, 3)
  })
  add('BEAM', 'A test room made of fabric that was inflated in orbit in 2016.', (p) => {
    p.tube('russian', [6.4, 0, -2.2], [6.4, 0, -3.3], 1.0, 1.65)
    p.tube('russian', [6.4, 0, -3.3], [6.4, 0, -5], 1.65)
    p.tube('russian', [6.4, 0, -5], [6.4, 0, -6], 1.65, 1.1)
  })
  add('Quest', 'The airlock used for spacewalks.', (p) => {
    p.module('hull', [-2.2, 0, 0], [-5.4, 0, 0], 2.0, 1)
    p.module('white', [-5.4, 0, 0], [-7.6, 0, 0], 1.25, 1)
    for (const z of [-1.9, 1.9]) p.ball('grey', [-3.4, 0.9, z], 0.55)
    for (const z of [-1.9, 1.9]) p.ball('grey', [-4.6, -0.5, z], 0.55)
  })
  add('Canadarm2', "Canada's 17 m robot arm. It moves cargo, ships and astronauts around.", (p) => {
    const joints: Vec[] = [[-1.6, 2.1, 8], [-4.5, 9.2, 10.5], [-9.5, 6.8, 16], [-10.6, 5.2, 17]]
    for (let i = 0; i + 1 < joints.length; i++) p.tube('white', joints[i], joints[i + 1], 0.3)
    for (const j of joints) p.ball('dark', j, 0.48)
  })

  // ---- Russian segment ----
  add('Zarya', 'The very first module, launched by Russia in November 1998.', (p) => {
    p.module('russian', [0, 0, -5], [0, 0, -17.4], 2.05, 5)
    smallWings(p, [0, 0, -11], 2.1, 9, 3)
  })
  add('Zvezda', 'The Russian service module: living quarters and engines.', (p) => {
    p.ball('russian', [0, 0, -19.2], 1.7)
    p.module('russian', [0, 0, -20.2], [0, 0, -30.4], 2.05, 3)
    p.tube('russian', [0, 0, -17.4], [0, 0, -19], 1.1)
    smallWings(p, [0, 0, -25.5], 2.1, 12.5, 3.4)
    p.tube('grey', [0, 2, -28], [0, 4.6, -29], 0.08)
    p.ball('white', [0, 4.8, -29.1], 0.6)
  })
  add('Poisk', 'A small Russian docking port and airlock.', (p) => {
    p.module('russian', [0, 1.6, -19.2], [0, 5.6, -19.2], 1.25, 2)
  })
  add('Nauka', 'The newest Russian laboratory, launched in 2021, with the European robot arm.', (p) => {
    p.module('russian', [0, -1.6, -19.2], [0, -13.2, -19.2], 2.1, 5)
    smallWings(p, [0, -10.5, -19.2], 2.1, 9.5, 3)
    p.tube('white', [1.9, -4, -19.2], [6, -6.5, -16.5], 0.2)
    p.tube('white', [6, -6.5, -16.5], [7.5, -11, -19], 0.18)
    p.ball('dark', [6, -6.5, -16.5], 0.4)
  })
  add('Prichal', 'A ball-shaped docking hub with room for more Russian ships.', (p) => {
    p.ball('russian', [0, -15, -19.2], 1.75)
    p.tube('grey', [-2, -15, -19.2], [2, -15, -19.2], 0.55)
    p.tube('grey', [0, -15, -21.2], [0, -15, -17.2], 0.55)
  })
  add('Rassvet', 'A small Russian module for storage and docking.', (p) => {
    p.module('russian', [0, -1.8, -7.4], [0, -7.6, -7.4], 1.2, 3)
  })

  // ---- Visiting ships, as docked in late December 2026 (they come and go) ----
  const ships = new THREE.Group()
  ships.name = 'ships'
  station.add(ships)
  add('Crew Dragon', "SpaceX's capsule for astronauts.", (p) => {
    p.tube('white', [0, 4, 15.4], [0, 5.6, 15.4], 0.9, 1.95)
    p.tube('dark', [0, 5.6, 15.4], [0, 5.9, 15.4], 2)
    p.tube('white', [0, 5.9, 15.4], [0, 9.6, 15.4], 1.85)
    // Solar cells cover only one side of the trunk.
    for (let k = -2; k <= 2; k++) {
      const turn = Math.PI + k * 0.5
      p.box('newCells', [0.9, 3.3, 0.06], [Math.sin(turn) * 1.9, 7.75, 15.4 + Math.cos(turn) * 1.9], new THREE.Euler(0, turn, 0))
    }
    for (const x of [-2.2, 2.2]) p.box('white', [0.7, 2.2, 0.15], [x, 8.5, 15.4])
  }, ships)
  add('Soyuz', 'The Russian crew ship, flying since the 1960s in updated versions.', (p) => {
    p.ball('dark', [0, -17.7, -19.2], 1.1)
    p.tube('russian', [0, -18.6, -19.2], [0, -20.6, -19.2], 0.9, 1.15)
    p.tube('white', [0, -20.6, -19.2], [0, -23.2, -19.2], 1.35)
    smallWings(p, [0, -22, -19.2], 1.4, 4, 1.5)
  }, ships)
  add('Progress', 'A Russian cargo ship with no crew.', (p) => {
    p.ball('russian', [0, 0, -31.9], 1.15)
    p.tube('russian', [0, 0, -32.6], [0, 0, -34.6], 1.0)
    p.tube('dark', [0, 0, -34.6], [0, 0, -37.4], 1.35)
    smallWings(p, [0, 0, -36], 1.4, 4, 1.5)
  }, ships)
  add('Cygnus', 'An American cargo ship with two round, fan-like solar arrays.', (p) => {
    p.module('white', [0, -2.6, 0], [0, -7.6, 0], 1.55, 3)
    p.tube('gold', [0, -7.6, 0], [0, -8.8, 0], 1.5)
    for (const x of [-3.7, 3.7]) {
      p.tube('grey', [0, -8.2, 0], [x, -8.2, 0], 0.1)
      p.tube('ruCells', [x, -8.17, 0], [x, -8.23, 0], 1.9, 1.9, 12)
    }
  }, ships)

  return station
}
