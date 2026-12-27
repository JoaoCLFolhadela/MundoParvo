// The lap of the Earth flown past the Cupola's windows: the station's real height, tilt and pace, set off so that
// Portugal comes up first. The same figures cut the strips of ground in scripts/iss-inside/track.py.
import * as THREE from 'three'

const RAD = Math.PI / 180
export const TILT = 51.64 * RAD
/** One lap in seconds */
export const LAP = 92.9 * 60
/** How much of a turn the Earth makes meanwhile */
export const DRIFT = 92.9 / 1436.07
/** Height over the Earth's radius */
export const HEIGHT = 420 / 6371
const LISBON = [38.7 * RAD, -9.2 * RAD]

const first = Math.asin(Math.sin(LISBON[0]) / Math.sin(TILT))
const ahead = Math.atan2(Math.cos(TILT) * Math.sin(first), Math.cos(first))
/** The meridian under the start of the lap */
export const LON0 = LISBON[1] - ahead + DRIFT * first
/** Where the visit starts, as an angle along the lap: the coast is a minute and a half away */
export const START = first - (95 / LAP) * 2 * Math.PI

/** Towards the Sun: a bright morning over Lisbon, so that night waits on the other side of the world */
export const SUN = (() => {
  const lon = ahead + 28 * RAD
  const up = 12 * RAD
  return new THREE.Vector3(Math.cos(up) * Math.cos(lon), Math.cos(up) * Math.sin(lon), Math.sin(up))
})()

/** The station's own axes (left, up, ahead) at an angle along the lap, in the frame SUN is given in */
export function axes(phase: number, into: THREE.Matrix3) {
  const [c, s, ct, st] = [Math.cos(phase), Math.sin(phase), Math.cos(TILT), Math.sin(TILT)]
  return into.set(
    0, c, -s,
    -st, s * ct, c * ct,
    ct, s * st, c * st,
  )
}

/** What is straight below, by degrees along the lap from the equator. Gaps are small seas and islands */
const BELOW: [number, number, string][] = [
  [0, 53.5, 'Atlantic Ocean'], [53.5, 55.5, 'Portugal'], [55.5, 60.5, 'Spain'], [60.5, 67, 'France'], [67, 71, 'The Alps'], [71, 76.5, 'Austria and Czechia'],
  [76.5, 80.5, 'Poland'], [80.5, 87, 'Ukraine'], [87, 97, 'Russia'], [97, 120.5, 'Kazakhstan'], [120.5, 150, 'China'], [150, 153, 'Vietnam'],
  [156.5, 169.5, 'South China Sea'], [179, 187, 'Indonesia'], [194.5, 224.5, 'Australia'], [224.5, 242.5, 'Tasman Sea'],
  [242.5, 244.5, 'New Zealand'], [244.5, 345, 'Pacific Ocean'], [345, 350.5, 'Peru'], [350.5, 360, 'The Amazon'],
]

export function below(phase: number) {
  const at = ((phase / RAD) % 360 + 360) % 360
  return BELOW.find(([from, to]) => at >= from && at < to)?.[2]
}
