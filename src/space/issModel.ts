// The station as shown: NASA's model slimmed for the web (scripts/blender-iss.py), named and annotated from our
// own simple one, whose visiting ships it borrows. If it can't be fetched, our own stands in.
import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { buildIss, type IssPart } from './iss'

/** How far each of our ships moves to sit at its port on NASA's model, whose middle is elsewhere (metres) */
const PORTS: Record<string, [number, number, number]> = {
  'Crew Dragon': [0, 1.8, -3.8],
  Soyuz: [0, 2, -4.5],
  Progress: [0, 1.9, -4.9],
  Cygnus: [0, 2, -6],
}

let file: Promise<ArrayBuffer> | null = null

/** NASA's model, fetched once. Asked for ahead of time, so that there is nothing to wait for on the way in */
export function fetchIss() {
  file ??= fetch(`${import.meta.env.BASE_URL}space/iss.glb`).then((r) => {
    if (!r.ok) throw new Error(String(r.status))
    return r.arrayBuffer()
  })
  file.catch(() => (file = null))
  return file
}

export async function loadIss(): Promise<THREE.Group> {
  const own = buildIss()
  let nasa: THREE.Group
  try {
    nasa = (await new GLTFLoader().parseAsync(await fetchIss(), '')).scene
  } catch {
    return own
  }
  const notes = new Map<string, IssPart>()
  own.traverse((object) => {
    const part = object.userData.part as IssPart | undefined
    if (part) notes.set(part.name, part)
  })
  // The loader takes spaces out of names and keeps the real one beside
  for (const node of nasa.children) node.userData.part = notes.get((node.userData.name as string) ?? node.name)
  // Listed in the order of our own, which goes side by side through the station
  const order = [...notes.keys()]
  const at = (node: THREE.Object3D) => order.indexOf((node.userData.part as IssPart | undefined)?.name ?? '')
  nasa.children.sort((a, b) => at(a) - at(b))
  const ships = own.getObjectByName('ships')!
  for (const ship of ships.children) ship.position.set(...PORTS[(ship.userData.part as IssPart).name])
  nasa.add(ships)
  return nasa
}
