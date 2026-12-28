import { STEP_IDS } from '../data/spaceFinds';

/** What took us off the ground, in order, met on the way up from the map to the Earth */
export interface Step {
  id: string;
  year: string;
  name: string;
  who: string;
  about: string;
  fact: [string, string];
  /** How far up the climb it is met (the flight's t, between the map at 0 and the Earth at 1) */
  at: number;
}

const WORDS: Record<string, Omit<Step, 'id' | 'at'>> = {
  gravity: {
    year: '1687', name: 'How orbits work', who: 'Isaac Newton, England', fact: ['Speed to orbit', '7.9 km a second'],
    about: 'Throw something fast enough and the ground curves away as it falls. That is an orbit, and it shows what speed a spacecraft needs.',
  },
  equation: {
    year: '1903', name: 'The rocket equation', who: 'Konstantin Tsiolkovsky, Russia', fact: ['Saturn V at lift-off', '85% fuel'],
    about: 'It links a rocket’s final speed to its exhaust and the fuel it burns, showing what a machine needs to reach space.',
  },
  liquid: {
    year: '1926', name: 'Liquid-fuel rockets', who: 'Robert Goddard, United States', fact: ['First flight', '2.5 seconds, 12.5 m'],
    about: 'Liquid fuels give more push for their weight than gunpowder, and the flow can be controlled. The great rockets grew from this.',
  },
  stages: {
    year: '1957', name: 'Rocket stages', who: 'Sergei Korolev’s team, Soviet Union', fact: ['Sputnik’s lap', '96 minutes'],
    about: 'Empty parts drop away, leaving less weight to push. This let a rocket put the first satellite, Sputnik 1, into orbit.',
  },
  shield: {
    year: '1961', name: 'Heat shields', who: 'Vostok 1, Soviet Union', fact: ['Gagarin’s flight', '108 minutes'],
    about: 'A coating that chars and wears away carries off the fierce heat of the fall through the air, so a crew can come home from orbit.',
  },
  reuse: {
    year: '2015', name: 'Reusable boosters', who: 'SpaceX, United States', fact: ['First landing', '21 December'],
    about: 'Flying the biggest part of a rocket again, instead of losing it, made trips to orbit cheaper and far more frequent.',
  },
};

/** Spread over the climb, from where the clouds clear to just short of the Earth */
export const STEPS: Step[] = STEP_IDS.map((id, i) => ({ id, ...WORDS[id], at: 0.6 + i * 0.065 }));
