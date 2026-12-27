// What there is to ask about in each room: a marker, and a line or two once it is pressed
import { spot, type Spot } from './rooms'
import type { PlaceId } from './places'

export interface Point {
  id: string
  name: string
  note: string
  at: Spot
  /** The places it can be seen from */
  from: PlaceId[]
}

/*
 * Facts read December 2026 on the pages listed under INSIDE_SOURCES. Where each thing hangs is our own arrangement, so
 * no note says which wall it is on.
 */
export const POINTS: Point[] = [
  { id: 'window', name: 'The round window', note: '80 cm across, the largest window ever flown in space.', at: spot('tranquility', 4.3, -0.44, -3.02), from: ['cupola'] },
  { id: 'shutters', name: 'Side windows', note: 'Outside, each has a shutter that shuts out heat and tiny flying debris. The crew opens it to look out.', at: spot('tranquility', 3.62, 0, -2.72), from: ['cupola'] },
  { id: 'arm', name: 'Robot arm controls', note: 'One of the two desks from which Canadarm2 is driven, here with a view of what it is doing.', at: spot('tranquility', 5.08, 0.3, -1.98), from: ['cupola'] },
  { id: 'camera', name: 'Camera', note: 'Taking pictures of the Earth is a favourite way to spend free time.', at: spot('tranquility', 3.88, 0.36, -2.16), from: ['cupola'] },
  { id: 'toilet', name: 'Toilet', note: 'With no gravity to help, a stream of air pulls everything down. The urine goes on to become drinking water.', at: spot('tranquility', 1.2, 1.55, -0.45), from: ['hatch'] },
  { id: 'water', name: 'Water recovery', note: 'Urine is boiled in a spinning drum: without gravity, steam and water don’t part by themselves.', at: spot('tranquility', 1.13, -1.05, 0.1), from: ['hatch'] },
  { id: 'oxygen', name: 'Oxygen maker', note: 'Splits water into oxygen to breathe and hydrogen, which goes overboard.', at: spot('tranquility', 2.05, 1.05, 0.15), from: ['hatch', 'middle'] },
  { id: 'treadmill', name: 'Treadmill', note: 'Bungee cords hold the runner down. It is called COLBERT: the comedian’s fans voted to name this whole module after him, and NASA gave him the treadmill.', at: spot('tranquility', 2.2, -0.95, -0.35), from: ['hatch', 'middle'] },
  { id: 'lifter', name: 'Weight machine', note: 'Weights weigh nothing here, so the bar pulls against two cylinders of vacuum, with up to 272 kg.', at: spot('tranquility', 5.3, 0, -0.25), from: ['hatch', 'middle'] },
  { id: 'duct', name: 'Air duct', note: 'Warm air doesn’t rise here. Without fans, the breath of someone asleep would gather round their head.', at: spot('tranquility', 3.4, 0.66, 0.66), from: ['hatch', 'middle'] },
  { id: 'rails', name: 'Blue rails', note: 'Crews pull themselves along by hand, and hook a foot under a rail to stay put.', at: spot('tranquility', 2.7, -1, 0.35), from: ['middle'] },
  { id: 'leonardo', name: 'Hatch to Leonardo', note: 'The store room lies behind it.', at: spot('tranquility', 4.3, -1.45, 0), from: ['middle'] },
  { id: 'beam', name: 'Hatch to BEAM', note: 'A room of folded fabric, blown up like a tent once it was in place.', at: spot('tranquility', 4.3, 1.45, 0), from: ['middle'] },
]

export const INSIDE_SOURCES: [string, string][] = [
  ['ESA, Cupola', 'https://www.esa.int/Science_Exploration/Human_and_Robotic_Exploration/Node-3_Cupola/Cupola'],
  ['ESA, Oxygen Generation System', 'https://www.esa.int/Our_Activities/Human_Spaceflight/Node-3_Cupola/Oxygen_Generation_System_Rack'],
  ['ESA, how air moves on board', 'https://blogs.esa.int/astronauts/?p=301'],
  ['Wikipedia, Tranquility', 'https://en.wikipedia.org/wiki/Tranquility_(ISS_module)'],
  ['Wikipedia, weight machine (ARED)', 'https://en.wikipedia.org/wiki/Advanced_Resistive_Exercise_Device'],
  ['Wikipedia, treadmill', 'https://en.wikipedia.org/wiki/Treadmill_with_Vibration_Isolation_Stabilization'],
  ['Inside view: our own model, after NASA photographs. Ground: NASA Blue Marble', 'https://science.nasa.gov/earth/earth-observatory/blue-marble-next-generation/'],
]
