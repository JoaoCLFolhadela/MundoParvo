import { STEP_IDS } from '../data/spaceFinds';

/** What took people higher, in the order of history (not of height), passed on the way up from the map to the Earth */
export interface Step {
  id: string;
  year: string;
  name: string;
  who: string;
  about: string;
  fact: [string, string];
  /** The stretch of the climb it drifts past in (the flight's t, between the map at 0 and the Earth at 1) */
  from: number;
  to: number;
}

/** Where each sits in the box it can be pressed by: [width, height] as shares of its size, and its size beside the others */
export const SHAPES: Record<string, { box: [number, number]; size: number }> = {
  balloon: { box: [0.62, 1], size: 1 },
  sounding: { box: [0.6, 1], size: 0.95 },
  wright: { box: [1, 0.5], size: 1.1 },
  v2: { box: [0.34, 1], size: 1.1 },
  saturn: { box: [0.3, 1], size: 1.35 },
};

const WORDS: Record<string, Omit<Step, 'id' | 'from' | 'to'>> = {
  balloon: {
    year: '1783', name: 'First crewed balloon', who: 'The Montgolfiers, France', fact: ['Time aloft', '25 minutes'],
    about: 'Hot air lifted two men over Paris, the first time people flew free of any tether to the ground.',
  },
  sounding: {
    year: '1890s', name: 'Weather balloons', who: 'French scientists', fact: ['Height reached', 'Over 10 km'],
    about: 'With nobody aboard, they carried recording instruments aloft. Readings like these later revealed the stratosphere.',
  },
  wright: {
    year: '1903', name: 'The Wright Flyer', who: 'Wright brothers, United States', fact: ['First hop lasted', '12 seconds'],
    about: 'An engine and propellers drove a craft heavier than air, with a pilot steering it, over the sands of Kitty Hawk.',
  },
  v2: {
    year: '1944', name: 'V-2 rocket', who: 'Germany', fact: ['Height reached', '176 km'],
    about: 'A weapon of war, built with forced labour. A test shot straight up made it the first human-made object to reach space.',
  },
  saturn: {
    year: '1967', name: 'Saturn V', who: 'NASA, United States', fact: ['Height', '111 metres'],
    about: 'A giant rocket in three stages. It later sent the first people to walk on the Moon on their way.',
  },
};

/** One after another, from inside the clouds to just short of the Earth, the next coming as one leaves */
export const STEPS: Step[] = STEP_IDS.map((id, i) => ({ id, ...WORDS[id], from: 0.4 + i * 0.09, to: 0.55 + i * 0.09 }));
