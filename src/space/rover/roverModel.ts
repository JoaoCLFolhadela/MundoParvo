// NASA's models of Perseverance and Ingenuity (scripts/mars-rover.py), standing on the floor of Jezero
import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js'
import type { IssPart } from '../iss'

/** Units to a metre: the viewer is set up for something about 100 across */
export const METRE = 32

const part = (name: string, note: string): IssPart => ({ name, note })
/** The rover's pieces, told apart by the names NASA gave them in the model */
const PARTS: [RegExp, IssPart][] = [
  [/^(Cylinder|Armature)$/, part('Mast', 'Its head, about two metres up: the zoom cameras, and a laser that reads what a rock is made of from a few metres away.')],
  [/^(arm|lab|Down_Look)/, part('Arm', 'Two metres long, with a drill that cuts rock cores the size of a stick of chalk and instruments that look at them closely.')],
  [/^(Wheels|suspension|Body\.?00[23]$)/, part('Wheels', 'Six aluminium wheels, each with its own motor. It can turn on the spot.')],
  [/^rtg/, part('Nuclear battery', 'Heat from decaying plutonium, turned into electricity. No solar panels to get dusty.')],
  [/^antenna/, part('Antennas', 'It talks to Earth mostly by way of orbiters passing overhead.')],
  [/^microphones/, part('Microphone', 'It has recorded the wind, the crunch of its own wheels and the buzz of the helicopter.')],
  [/^(hazcams|Up_Look)/, part('Cameras', 'Small cameras that watch for rocks and drop-offs as it drives itself.')],
  [/^RIMFAX/, part('Ground radar', 'Looks under the wheels, at layers of rock down to about ten metres.')],
  [/^Name_Chips/, part('Names', 'Chips carrying the names of almost 11 million people who asked to be sent.')],
  [/^(probe|base)/, part('Weather station', 'Measures wind, temperature, pressure and dust.')],
  [/^calibration/, part('Calibration target', 'A patch of known colours that its cameras check themselves against.')],
]
const BODY = part('Rover', 'About the size of a small car, and just over a tonne on Earth.')
const HELICOPTER = part('Ingenuity', 'The first helicopter to fly on another planet. It was meant to fly five times and flew 72. It rests now where it broke a rotor in January 2024, not really beside the rover.')

export async function loadRover() {
  const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
  const [rover, helicopter] = await Promise.all(
    ['perseverance', 'ingenuity'].map(async (name) => (await loader.loadAsync(`${import.meta.env.BASE_URL}space/${name}.glb`)).scene),
  )
  for (const child of rover.children) child.userData.part = PARTS.find(([name]) => name.test(child.name))?.[1] ?? BODY
  helicopter.userData.part = HELICOPTER
  for (const model of [rover, helicopter]) {
    model.traverse((object) => {
      if (!(object instanceof THREE.Mesh)) return
      for (const material of [object.material].flat() as THREE.MeshStandardMaterial[]) material.metalness = Math.min(material.metalness, 0.35)
    })
  }
  // The rover's middle is the middle of the scene
  const middle = new THREE.Box3().setFromObject(rover).getCenter(new THREE.Vector3())
  rover.position.sub(middle)
  helicopter.position.set(-2.6 - middle.x, -middle.y, 0.6 - middle.z)
  helicopter.rotation.y = 0.7
  const made = new THREE.Group()
  made.add(rover, helicopter)
  made.scale.setScalar(METRE)
  return made
}
