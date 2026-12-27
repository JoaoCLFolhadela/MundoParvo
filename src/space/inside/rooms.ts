// The rooms of the station: where each is, how it is turned, and which others can be seen from it.
// `origin`, `ahead` and `up` are those of `place()` in scripts/iss-inside/rooms/, on NASA's model of the station:
// metres, x to port, y away from the Earth, z the way the station flies.

export type Spot = [number, number, number]
export type RoomId =
  | 'unity' | 'destiny' | 'harmony' | 'columbus' | 'kibo' | 'quest' | 'tranquility' | 'leonardo' | 'beam'
  | 'zarya' | 'zvezda' | 'poisk' | 'nauka' | 'prichal' | 'rassvet'

interface Room {
  /** Its name in iss.ts */
  part: string
  origin: Spot
  ahead: Spot
  up: Spot
  /** The box its walls stand in, on NASA's model: two corners */
  box: [Spot, Spot]
}

const UP: Spot = [0, 1, 0]
const FORE: Spot = [0, 0, 1]
const DOWN: Spot = [0, -1, 0]

export const ROOMS: Record<RoomId, Room> = {
  tranquility: { part: 'Tranquility', origin: [2.34, 1.86, -4.45], ahead: [1, 0, 0], up: UP, box: [[-0.46, 0.31, -6.4], [9.54, 3.36, -2.5]] },
  unity: { part: 'Unity', origin: [0, 1.86, -8], ahead: FORE, up: UP, box: [[-1.55, 0.31, -10.2], [1.55, 3.41, -2.4]] },
  destiny: { part: 'Destiny', origin: [0, 1.86, -2.45], ahead: FORE, up: UP, box: [[-1.55, 0.31, -2.6], [1.55, 3.41, 6.8]] },
  harmony: { part: 'Harmony', origin: [0, 1.86, 6.6], ahead: FORE, up: UP, box: [[-1.55, 0.31, 6.4], [1.55, 3.41, 13.4]] },
  columbus: { part: 'Columbus', origin: [-2.15, 1.86, 10.95], ahead: [-1, 0, 0], up: UP, box: [[-9, 0.31, 9.4], [-1.5, 3.41, 12.5]] },
  kibo: { part: 'Kibo', origin: [2.15, 1.86, 10.95], ahead: [1, 0, 0], up: UP, box: [[1.5, 0.31, 9.4], [13.62, 3.41, 12.5]] },
  quest: { part: 'Quest', origin: [-2.1, 1.86, -4.45], ahead: [-1, 0, 0], up: UP, box: [[-8, 0.31, -6], [-1.5, 3.41, -2.9]] },
  leonardo: { part: 'Leonardo', origin: [6.64, 1.86, -2.35], ahead: FORE, up: UP, box: [[5.1, 0.31, -2.6], [8.2, 3.41, 4]] },
  beam: { part: 'BEAM', origin: [6.64, 1.86, -6.55], ahead: [0, 0, -1], up: UP, box: [[5.1, 0.31, -10], [8.2, 3.41, -6.3]] },
  zarya: { part: 'Zarya', origin: [0, 2.55, -22.9], ahead: FORE, up: UP, box: [[-1.45, 1.1, -23], [1.45, 4, -10]] },
  zvezda: { part: 'Zvezda', origin: [0, 2.57, -36], ahead: FORE, up: UP, box: [[-1.45, 1.1, -36.3], [1.45, 4, -22.8]] },
  poisk: { part: 'Poisk', origin: [0, 3.55, -23.69], ahead: UP, up: FORE, box: [[-0.8, 3.3, -24.5], [0.8, 7.6, -22.9]] },
  nauka: { part: 'Nauka', origin: [0, 1.55, -23.65], ahead: DOWN, up: FORE, box: [[-1.4, -11.6, -25.1], [1.4, 1.7, -22.2]] },
  prichal: { part: 'Prichal', origin: [0, -11.6, -23.7], ahead: DOWN, up: FORE, box: [[-1.2, -15, -24.9], [1.2, -11.4, -22.5]] },
  rassvet: { part: 'Rassvet', origin: [0, 1.5, -11.14], ahead: DOWN, up: FORE, box: [[-0.85, -4.4, -12], [0.85, 1.6, -10.3]] },
}

/** NASA's model has its origin elsewhere: ours is on Tranquility's axis, at the hatch to Unity */
export const STATION: Spot = [-2.34, -1.86, 4.45]

/** A direction given as the room's scripts give it: along the room, to its left, up */
export function way(room: RoomId, along: number, left: number, up: number): Spot {
  const { ahead: a, up: u } = ROOMS[room]
  const l = [u[1] * a[2] - u[2] * a[1], u[2] * a[0] - u[0] * a[2], u[0] * a[1] - u[1] * a[0]]
  return [0, 1, 2].map((k) => a[k] * along + l[k] * left + u[k] * up) as Spot
}

/** A spot given the same way, in the frame everything is drawn in */
export function spot(room: RoomId, along: number, left: number, up: number): Spot {
  const w = way(room, along, left, up)
  return w.map((v, k) => v + ROOMS[room].origin[k] + STATION[k]) as Spot
}

/** Where two rooms meet: the middle of the hatch, given in the first one, and which way through it leads */
export const HATCHES: [RoomId, RoomId, Spot, Spot][] = [
  ['tranquility', 'unity', [-0.24, 0, 0], [-1, 0, 0]],
  ['tranquility', 'leonardo', [4.3, -2.1, 0], [0, -1, 0]],
  ['tranquility', 'beam', [4.3, 2.1, 0], [0, 1, 0]],
  ['unity', 'quest', [3.55, -2.1, 0], [0, -1, 0]],
  ['unity', 'destiny', [5.55, 0, 0], [1, 0, 0]],
  ['unity', 'zarya', [-2.12, 0, 0.69], [-1, 0, 0]],
  ['destiny', 'harmony', [9.05, 0, 0], [1, 0, 0]],
  ['harmony', 'columbus', [4.35, -2.15, 0], [0, -1, 0]],
  ['harmony', 'kibo', [4.35, 2.15, 0], [0, 1, 0]],
  ['zvezda', 'zarya', [13.1, 0, 0], [1, 0, 0]],
  ['zvezda', 'poisk', [12.31, 0, 0.98], [0, 0, 1]],
  ['zvezda', 'nauka', [12.35, 0, -1.02], [0, 0, -1]],
  ['zarya', 'rassvet', [11.76, 0, -1.05], [0, 0, -1]],
  ['nauka', 'prichal', [13.15, 0, 0], [1, 0, 0]],
]

/** The windows: the middle of the glass, in the room's own frame, and how far round it NASA's hull is cut open */
export const WINDOWS: Partial<Record<RoomId, [Spot, number][]>> = {
  tranquility: [[[4.3, 0, -2.35], 1.42]],
  destiny: [[[5.045, 0, -2.15], 0.6]],
  kibo: [[[10.6, -0.62, 0.6], 0.6], [[10.6, 0.62, 0.6], 0.6]],
  zvezda: [[[2.7, 2.1, 0.22], 0.8], [[7.28, 0.1, -1.3], 0.7]],
  nauka: [[[7.21, 1.2, 0.1], 0.9]],
  poisk: [[[1.95, -1.05, 0], 0.6], [[1.95, 1.05, 0], 0.6]],
}

/** Rooms one can look straight through, end to end */
const LINES: RoomId[][] = [
  ['harmony', 'destiny', 'unity', 'zarya', 'zvezda'], ['quest', 'unity', 'tranquility'], ['columbus', 'harmony', 'kibo'],
  ['leonardo', 'tranquility', 'beam'], ['poisk', 'zvezda', 'nauka', 'prichal'], ['rassvet', 'zarya'],
]

/** The rooms worth drawing for someone in `room`: those next door, and unless `few` will do, those in line with it */
export function seenFrom(room: RoomId, few = false): Set<RoomId> {
  const out = new Set<RoomId>([room])
  if (!few) for (const line of LINES) if (line.includes(room)) line.forEach((r) => out.add(r))
  for (const [a, b] of HATCHES) {
    if (a === room) out.add(b)
    if (b === room) out.add(a)
  }
  return out
}
