// Where one can float inside the station, and what there is to ask about. Metres, in the frame of scripts/iss-inside/:
// x to port, y away from the Earth, z the way the station flies, from Tranquility's hatch to Unity.

export type Spot = [number, number, number]
export type PlaceId = 'hatch' | 'middle' | 'cupola' | 'glass'

interface Place {
  /** The part of the station it is in, by its name in iss.ts */
  part: 'Tranquility' | 'Cupola'
  at: Spot
  /** What is straight ahead on arriving, and what is up. In weightlessness that is anyone's choice */
  ahead: Spot
  up: Spot
  /** The places in reach, and where the marker that leads there hangs */
  doors: Partial<Record<PlaceId, Spot>>
  /** What to steer round on the way */
  way: Partial<Record<PlaceId, Spot[]>>
  /** Where zooming out leads. Nowhere: out of the station */
  back?: PlaceId
}

export const PLACES: Record<PlaceId, Place> = {
  hatch: {
    part: 'Tranquility', at: [0.95, 0.12, 0], ahead: [1, -0.1, 0], up: [0, 1, 0],
    doors: { cupola: [4.3, -1.07, 0], middle: [4.3, 0.72, 0] }, way: { cupola: [[2.8, 0.1, 0], [4.05, -0.3, 0], [4.3, -1.1, 0]], middle: [] },
  },
  middle: {
    part: 'Tranquility', at: [3.35, 0.15, 0.1], ahead: [1, -0.42, 0], up: [0, 1, 0],
    doors: { cupola: [4.3, -1.3, 0], hatch: [0.6, -0.1, 0] }, way: { cupola: [[4.05, -0.25, 0], [4.3, -1.1, 0]], hatch: [] },
  },
  cupola: {
    part: 'Cupola', at: [4.3, -1.86, 0], ahead: [0, -1, 0], up: [0, 0, 1],
    doors: { middle: [4.3, -1.05, 0], glass: [4.7, -2.62, 0.69] }, way: { middle: [[4.3, -1.1, 0], [4.0, -0.2, 0]], glass: [] }, back: 'middle',
  },
  // Down among the windows, looking ahead to the horizon
  glass: {
    part: 'Cupola', at: [4.14, -2.44, -0.28], ahead: [0.5, -0.3, 0.866], up: [0, 1, 0],
    doors: { cupola: [4.05, -1.7, -0.5] }, way: { cupola: [] }, back: 'cupola',
  },
}

/** What a marker that leads somewhere says */
export const DOOR_WORDS: Record<PlaceId, string> = { hatch: 'Towards Unity', middle: 'Up to Tranquility', cupola: 'Into the Cupola', glass: 'See the horizon' }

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
  { id: 'window', name: 'The round window', note: '80 cm across, the largest window ever flown in space.', at: [4.3, -3.02, 0.44], from: ['cupola'] },
  { id: 'shutters', name: 'Side windows', note: 'Outside, each has a shutter that shuts out heat and tiny flying debris. The crew opens it to look out.', at: [3.62, -2.72, 0], from: ['cupola'] },
  { id: 'arm', name: 'Robot arm controls', note: 'One of the two desks from which Canadarm2 is driven, here with a view of what it is doing.', at: [5.08, -1.98, -0.3], from: ['cupola'] },
  { id: 'camera', name: 'Camera', note: 'Taking pictures of the Earth is a favourite way to spend free time.', at: [3.88, -2.16, -0.36], from: ['cupola'] },
  { id: 'toilet', name: 'Toilet', note: 'With no gravity to help, a stream of air pulls everything down. The urine goes on to become drinking water.', at: [1.2, -0.45, -1.55], from: ['hatch'] },
  { id: 'water', name: 'Water recovery', note: 'Urine is boiled in a spinning drum: without gravity, steam and water don’t part by themselves.', at: [1.13, 0.1, 1.05], from: ['hatch'] },
  { id: 'oxygen', name: 'Oxygen maker', note: 'Splits water into oxygen to breathe and hydrogen, which goes overboard.', at: [2.05, 0.15, -1.05], from: ['hatch', 'middle'] },
  { id: 'treadmill', name: 'Treadmill', note: 'Bungee cords hold the runner down. It is called COLBERT: the comedian’s fans voted to name this whole module after him, and NASA gave him the treadmill.', at: [2.2, -0.35, 0.95], from: ['hatch', 'middle'] },
  { id: 'lifter', name: 'Weight machine', note: 'Weights weigh nothing here, so the bar pulls against two cylinders of vacuum, with up to 272 kg.', at: [5.3, -0.25, 0], from: ['hatch', 'middle'] },
  { id: 'duct', name: 'Air duct', note: 'Warm air doesn’t rise here. Without fans, the breath of someone asleep would gather round their head.', at: [3.4, 0.66, -0.66], from: ['hatch', 'middle'] },
  { id: 'rails', name: 'Blue rails', note: 'Crews pull themselves along by hand, and hook a foot under a rail to stay put.', at: [2.7, 0.35, 1.0], from: ['middle'] },
  { id: 'leonardo', name: 'Hatch to Leonardo', note: 'The store room lies behind it.', at: [4.3, 0, 1.45], from: ['middle'] },
  { id: 'beam', name: 'Hatch to BEAM', note: 'A room of folded fabric, blown up like a tent once it was in place.', at: [4.3, 0, -1.45], from: ['middle'] },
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
