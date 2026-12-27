// Where one can float inside the station, how the places hang together, and what there is to ask about.
// Spots are given in each room's own frame, as in scripts/iss-inside/rooms/: metres along the room from its way in,
// to the left, and up.
import { spot, way, type RoomId, type Spot } from './rooms'

export type PlaceId =
  | 'hatch' | 'middle' | 'cupola' | 'glass'
  | 'unity' | 'destiny' | 'window' | 'harmony' | 'cabin' | 'columbus' | 'kibo' | 'airlock' | 'quest' | 'crewlock' | 'leonardo' | 'beam'
  | 'zarya' | 'zvezda' | 'post' | 'floor' | 'bunk' | 'poisk' | 'rassvet' | 'nauka' | 'pane' | 'prichal'

interface Place {
  room: RoomId
  /** The part of the station it is in, by its name in iss.ts */
  part: string
  at: Spot
  /** What is straight ahead on starting here, and what is up. In weightlessness that is anyone's choice */
  ahead: Spot
  up: Spot
  /** Always looks that way on arriving; elsewhere one keeps looking the way one came */
  fixed?: boolean
  /** What the button that leads here says, when it is not the room's name */
  words?: string
  /** What is below the windows is told here */
  view?: boolean
  /** Where zooming out leads for someone who started here. Nowhere: out of the station */
  back?: PlaceId
}

type Three = [number, number, number]
const place = (room: RoomId, part: string, at: Three, ahead: Three, more: { up?: Three } & Omit<Partial<Place>, 'up'> = {}): Place => ({
  ...more, room, part, at: spot(room, ...at), ahead: way(room, ...ahead), up: way(room, ...(more.up ?? [0, 0, 1])),
})

export const PLACES: Record<PlaceId, Place> = {
  hatch: place('tranquility', 'Tranquility', [0.95, 0, 0.12], [1, 0, -0.1]),
  middle: place('tranquility', 'Tranquility', [3.35, -0.1, 0.15], [1, 0, -0.42], { fixed: true, words: 'Further in' }),
  cupola: place('tranquility', 'Cupola', [4.3, 0, -1.86], [0, 0, -1], { up: [0, -1, 0], fixed: true, view: true, back: 'middle', words: 'Into the Cupola' }),
  // Down among the windows, looking ahead to the horizon
  glass: place('tranquility', 'Cupola', [4.14, 0.28, -2.44], [0.5, -0.866, -0.3], { fixed: true, view: true, back: 'cupola', words: 'See the horizon' }),
  unity: place('unity', 'Unity', [3.4, 0, 0.12], [-1, 0, -0.12]),
  destiny: place('destiny', 'Destiny', [4.0, 0, 0.12], [1, 0, -0.06]),
  window: place('destiny', 'Destiny', [5.045, 0, -1.0], [0, 0, -1], { up: [1, 0, 0], fixed: true, view: true, back: 'destiny', words: 'Window' }),
  harmony: place('harmony', 'Harmony', [3.5, 0, 0.1], [-1, 0, 0]),
  cabin: place('harmony', 'Harmony', [1.42, 1.02, 0.18], [0, 1, -0.05], { fixed: true, back: 'harmony', words: 'Into a bedroom' }),
  columbus: place('columbus', 'Columbus', [2.0, 0, 0.12], [1, 0, -0.04]),
  kibo: place('kibo', 'Kibo', [4.6, 0, 0.12], [1, 0, -0.03]),
  airlock: place('kibo', 'Kibo', [9.15, 0, 0.2], [1, 0, -0.02], { fixed: true, view: true, back: 'kibo', words: 'To the airlock' }),
  quest: place('quest', 'Quest', [0.68, 0, 0.16], [1, 0, 0]),
  crewlock: place('quest', 'Quest', [4.05, 0, 0.05], [1, 0, -0.05], { back: 'quest', words: 'Crew lock' }),
  leonardo: place('leonardo', 'Leonardo', [1.6, 0, 0.1], [1, 0, 0]),
  beam: place('beam', 'BEAM', [1.3, 0, 0], [1, 0, 0]),
  zarya: place('zarya', 'Zarya', [8.4, 0, 0.12], [-1, 0, 0]),
  zvezda: place('zvezda', 'Zvezda', [5.0, 0, 0.15], [-1, 0, -0.05], { words: 'Living area' }),
  post: place('zvezda', 'Zvezda', [9.2, 0, 0.15], [1, 0, -0.2], { words: 'Command post' }),
  bunk: place('zvezda', 'Zvezda', [2.7, 1.2, 0.6], [0, 1, -0.45], { fixed: true, view: true, back: 'zvezda', words: 'Into a cabin' }),
  // On one's stomach over the big window in the floor
  floor: place('zvezda', 'Zvezda', [7.68, 0.1, -0.62], [0, 0, -1], { up: [1, 0, 0], fixed: true, view: true, back: 'post', words: 'Window' }),
  poisk: place('poisk', 'Poisk', [1.55, 0, 0], [1, 0, 0]),
  rassvet: place('rassvet', 'Rassvet', [1.5, 0, 0], [1, 0, 0]),
  nauka: place('nauka', 'Nauka', [5.5, 0, 0.1], [1, 0, 0]),
  pane: place('nauka', 'Nauka', [8.87, 0.56, 0.1], [0.55, 1, 0], { fixed: true, view: true, back: 'nauka', words: 'Window' }),
  prichal: place('prichal', 'Prichal', [1.5, 0, 0], [1, 0, 0]),
}

/** Two places and what to steer through between them. The first and last of these are also where the buttons hang */
type Link = { ends: [PlaceId, PlaceId]; via: Spot[]; marks?: [Spot, Spot]; /** Only the first end has a button */ once?: boolean }
const link = (a: PlaceId, b: PlaceId, room: RoomId, via: Three[], marks?: [Three, Three], once?: boolean): Link => ({
  ends: [a, b], once, via: via.map((v) => spot(room, ...v)), marks: marks && (marks.map((v) => spot(room, ...v)) as [Spot, Spot]),
})

export const LINKS: Link[] = [
  link('hatch', 'middle', 'tranquility', [], [[4.3, 0, 0.72], [0.6, 0, -0.1]]),
  link('middle', 'cupola', 'tranquility', [[4.05, 0, -0.25], [4.3, 0, -1.1]], [[4.3, 0, -1.3], [4.3, 0, -1.05]]),
  link('hatch', 'cupola', 'tranquility', [[2.8, 0, 0.1], [4.05, 0, -0.3], [4.3, 0, -1.1]], [[4.3, 0, -1.07], [4.3, 0, -1.05]], true),
  link('cupola', 'glass', 'tranquility', [], [[4.7, -0.69, -2.62], [4.05, 0.5, -1.7]]),
  link('unity', 'hatch', 'unity', [[3.5, 0.6, 0.02], [3.55, 1.2, 0], [3.55, 2.1, 0]]),
  link('unity', 'quest', 'unity', [[3.5, -0.6, 0.02], [3.55, -1.2, 0], [3.55, -2.1, 0]]),
  link('unity', 'destiny', 'unity', [[4.8, 0, 0.05], [5.55, 0, 0], [6.5, 0, 0.05]]),
  link('unity', 'zarya', 'unity', [[2.0, 0, 0.2], [0.4, 0, 0.02], [-0.3, 0, 0.1], [-1.2, -0.08, 0.42], [-2.0, -0.12, 0.65], [-3.2, 0, 0.76]]),
  link('destiny', 'window', 'destiny', [[4.7, 0, -0.1]], [[5.045, 0, -1.1], [5.045, 0, -1.0]]),
  link('destiny', 'harmony', 'destiny', [[7.8, 0, 0.06], [9.05, 0, 0], [10.2, 0, 0.05]]),
  link('harmony', 'cabin', 'harmony', [[1.9, -0.1, 0.1], [1.44, 0.4, 0.14]], [[1.42, 1.1, 0.1], [1.42, 0.7, 0.1]]),
  link('harmony', 'columbus', 'harmony', [[4.1, -0.15, 0.06], [4.33, -0.7, 0], [4.35, -1.2, 0], [4.35, -2.15, 0], [4.35, -3.0, 0.05]]),
  link('harmony', 'kibo', 'harmony', [[4.1, 0.15, 0.06], [4.33, 0.7, 0], [4.35, 1.2, 0], [4.35, 2.15, 0], [4.35, 3.2, 0.05]]),
  link('kibo', 'airlock', 'kibo', []),
  link('quest', 'crewlock', 'quest', [[1.8, 0, -0.36], [2.3, 0, -0.32], [2.9, 0, -0.06], [3.4, 0, 0]], [[3.0, 0, 0], [2.6, 0, 0]]),
  link('middle', 'leonardo', 'tranquility', [[4.05, -0.2, 0.1], [4.3, -0.8, 0], [4.3, -1.3, 0], [4.3, -2.1, 0]]),
  link('middle', 'beam', 'tranquility', [[4.05, 0.1, 0.1], [4.3, 0.8, 0], [4.3, 1.3, 0], [4.3, 2.1, 0]]),
  link('zarya', 'rassvet', 'zarya', [[11.0, -0.02, 0.05], [11.68, -0.1, -0.5], [11.72, -0.1, -1.05]]),
  link('zvezda', 'bunk', 'zvezda', [[3.1, 0.2, 0.18], [2.74, 0.75, 0.2]], [[2.7, 1.2, 0.1], [2.7, 0.7, 0.15]]),
  link('zvezda', 'post', 'zvezda', [[6.4, 0.15, 0.25], [8.3, 0.1, 0.4]], [[9.2, 0, 0.1], [5.0, 0, 0.1]]),
  link('post', 'floor', 'zvezda', [[8.6, 0.25, 0.2]], [[7.68, 0.1, -0.95], [8.9, 0, 0.1]]),
  link('post', 'zarya', 'zvezda', [[10.4, -0.05, 0.14], [11.2, -0.06, 0.12], [12.3, -0.06, 0.07], [13.1, -0.07, 0.07], [14.6, 0, 0.05]], [[10.5, 0, 0.1], [13.1, 0, 0]]),
  link('post', 'poisk', 'zvezda', [[10.4, -0.05, 0.14], [11.2, -0.06, 0.12], [12.0, -0.03, 0.16], [12.24, 0.08, 0.5], [12.24, 0.12, 0.98]], [[10.5, 0, 0.38], [12.31, 0, 0.98]]),
  link('post', 'nauka', 'zvezda', [[10.4, -0.05, 0.14], [11.2, -0.06, 0.12], [12.0, -0.08, 0], [12.33, 0.04, -0.5], [12.31, 0.11, -1.05], [12.32, 0.04, -2.6]], [[10.5, 0, -0.18], [12.35, 0, -1.02]]),
  link('nauka', 'pane', 'nauka', [], [[9.2, 0.92, 0.12], [6.2, -0.1, 0.1]]),
  link('nauka', 'prichal', 'nauka', [[11.6, 0.05, -0.03], [13.15, 0.09, -0.06]]),
]

/** The links from a place: where each leads, through what, and where its button hangs */
export function doors(from: PlaceId): { to: PlaceId; via: Spot[]; mark: Spot }[] {
  return LINKS.filter((l) => l.ends[0] === from || (l.ends[1] === from && !l.once)).map(({ ends: [a, b], via, marks }) => {
    const there = a === from
    const path = there ? via : [...via].reverse()
    // Through a hatch the button hangs in it; within a room, where one ends up
    const hung = path.length > 2 ? path[Math.min(2, path.length - 1)] : PLACES[there ? b : a].at
    return { to: there ? b : a, via: path, mark: marks ? marks[there ? 0 : 1] : hung }
  })
}

/** The way to a place further off: the spots to pass, the last one being where it ends */
export function route(from: PlaceId, to: PlaceId): { path: Spot[]; places: PlaceId[] } {
  const came = new Map<PlaceId, { from: PlaceId; via: Spot[] } | null>([[from, null]])
  const queue: PlaceId[] = [from]
  while (queue.length && !came.has(to)) {
    const here = queue.shift()!
    for (const d of doors(here)) if (!came.has(d.to)) {
      came.set(d.to, { from: here, via: d.via })
      queue.push(d.to)
    }
  }
  const path: Spot[] = []
  const places: PlaceId[] = [to]
  for (let step = came.get(to), at = to; step; at = step.from, step = came.get(at)) {
    path.unshift(...step.via, PLACES[at].at)
    places.unshift(step.from)
  }
  return { path, places }
}

/** The place a room is entered at, by the name of the part */
export const ENTRANCE: Record<string, PlaceId> = {
  Tranquility: 'hatch', Cupola: 'cupola', Unity: 'unity', Destiny: 'destiny', Harmony: 'harmony', Columbus: 'columbus', Kibo: 'kibo', Quest: 'quest',
  Leonardo: 'leonardo', BEAM: 'beam', Zarya: 'zarya', Zvezda: 'zvezda', Poisk: 'poisk', Rassvet: 'rassvet', Nauka: 'nauka', Prichal: 'prichal',
}

export { POINTS, INSIDE_SOURCES, type Point } from './points'
