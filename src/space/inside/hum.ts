// The sound of the station: fans, day and night. Made here out of filtered noise, no recording
import type { RoomId } from './rooms'

const KEY = 'mundoparvo.iss.hum'
const RUSSIAN: RoomId[] = ['zarya', 'zvezda', 'poisk', 'rassvet', 'nauka', 'prichal']

export const humWanted = () => {
  try { return localStorage.getItem(KEY) !== 'off' } catch { return true }
}

export function stationHum() {
  let audio: AudioContext | null = null
  let volume: GainNode, dull: BiquadFilterNode
  let on = humWanted()
  let room: RoomId | undefined

  const start = () => {
    if (audio || typeof AudioContext === 'undefined') return
    audio = new AudioContext()
    // Four seconds of soft noise, its end folded into its beginning so that no seam is heard
    const rate = audio.sampleRate
    const long = rate * 4, fold = rate / 2
    const raw = new Float32Array(long + fold)
    let low = 0
    for (let k = 0; k < raw.length; k++) raw[k] = (low = 0.985 * low + 0.03 * (Math.random() * 2 - 1)) * 3
    const loop = audio.createBuffer(1, long, rate)
    const data = loop.getChannelData(0)
    for (let k = 0; k < long; k++) data[k] = k < fold ? raw[k] * Math.sqrt(k / fold) + raw[long + k] * Math.sqrt(1 - k / fold) : raw[k]
    const air = new AudioBufferSourceNode(audio, { buffer: loop, loop: true })
    dull = new BiquadFilterNode(audio, { type: 'lowpass', frequency: 620, Q: 0.4 })
    volume = new GainNode(audio, { gain: 0 })
    // The motors behind it: two low notes that beat slowly against each other
    const motors = new GainNode(audio, { gain: 0.018 })
    for (const pitch of [117, 118.1, 235]) {
      const note = new OscillatorNode(audio, { type: 'sine', frequency: pitch })
      note.connect(motors)
      note.start()
    }
    air.connect(dull).connect(volume)
    motors.connect(volume).connect(audio.destination)
    air.start()
  }
  const settle = () => {
    if (on && !document.hidden) start()
    if (!audio) return
    const loud = !on || document.hidden ? 0 : room === 'beam' ? 0.09 : room && RUSSIAN.includes(room) ? 0.24 : 0.16
    volume.gain.setTargetAtTime(loud, audio.currentTime, loud ? 0.9 : 0.12)
    dull.frequency.setTargetAtTime(room && RUSSIAN.includes(room) ? 480 : 620, audio.currentTime, 0.9)
    if (loud) void audio.resume().catch(() => {})
  }
  // A browser that wants a press first gets one soon enough
  const wake = () => { if (on && audio?.state === 'suspended') void audio.resume().catch(() => {}) }
  document.addEventListener('visibilitychange', settle)
  window.addEventListener('pointerup', wake)
  settle()
  return {
    turn(to: boolean) {
      on = to
      try { localStorage.setItem(KEY, to ? 'on' : 'off') } catch { /* remembered for this visit only */ }
      settle()
    },
    enter(to: RoomId) {
      if (to === room) return
      room = to
      settle()
    },
    dispose() {
      document.removeEventListener('visibilitychange', settle)
      window.removeEventListener('pointerup', wake)
      const last = audio
      if (!last) return
      volume.gain.setTargetAtTime(0, last.currentTime, 0.1)
      setTimeout(() => void last.close().catch(() => {}), 500)
    },
  }
}
