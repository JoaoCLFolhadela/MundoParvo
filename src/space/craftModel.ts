// NASA's models of the other spacecraft (scripts/slim-craft.sh), fetched when one is visited
import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js'

/** How big each is made, whatever its own units: the viewer is set up for something about as big as the station */
const SIZE = 100

/** A loader for one of them, turned by `turn` (radians about x, y and z) to show its better side */
export function craftModel(id: string, turn: [number, number, number] = [0, 0, 0]) {
  return async () => {
    const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
    const model = (await loader.loadAsync(`${import.meta.env.BASE_URL}space/${id}.glb`)).scene
    model.traverse((object) => {
      if (!(object instanceof THREE.Mesh)) return
      // With nothing round them to mirror, bare metal would show black
      for (const material of [object.material].flat() as THREE.MeshStandardMaterial[]) material.metalness = Math.min(material.metalness, 0.35)
    })
    model.rotation.set(...turn)
    const size = new THREE.Box3().setFromObject(model).getSize(new THREE.Vector3())
    const made = new THREE.Group()
    made.add(model)
    made.scale.setScalar(SIZE / Math.max(size.x, size.y, size.z))
    return made
  }
}
