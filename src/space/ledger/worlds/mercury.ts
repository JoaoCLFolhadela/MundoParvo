import type { WorldLedger } from '../types'
import globe from '../photos/mercury/globe.webp'

const WIKI = 'https://en.wikipedia.org/wiki/'

const mercury: WorldLedger = {
  id: 'mercury',
  name: 'Mercury',
  line: 'A small, cratered world of iron and rock',
  updated: 'December 2026',
  hero: { src: globe, alt: 'Mercury seen from space' },
  facts: [
    'From some places on Mercury you could watch the Sun rise, turn back, set and then rise again.',
    'Averaged over time, Mercury is the closest planet to Earth, more often than Venus or Mars.',
    'Mercury spins three times for every two trips around the Sun.',
    'Its core fills more than half of the whole planet.',
    'New craters are named after artists, such as writers, painters and musicians.',
    'Its long cliffs are named after ships that sailed on voyages of science.',
    'Going into orbit around Mercury takes more rocket fuel than leaving the Solar System altogether.',
    'The Hubble telescope never looks at Mercury, which is too close to the Sun to be safe for it.',
    'The next time Mercury can be seen crossing the face of the Sun is 13 November 2032.',
    'A radar signal was first bounced off Mercury in 1962, by scientists in the Soviet Union.',
  ],
  about: [
    ['Distance from the Sun', '46 to 70 million km'],
    // The nearest is measured; the farthest is both planets at their farthest from the Sun, on opposite sides
    ['Distance from Earth', '82 to 222 million km'],
    // Worked out from the distances above at the speed of light
    ['Signal from Earth', '4½ to 12 minutes, one way'],
    ['Air', 'Next to none'],
  ],
  // General physiology of near-vacuum exposure
  unprotected:
    'About 15 seconds before you passed out, because there is no air to breathe. In full sunlight you would also be baked, and on the night side slowly frozen.',
  lifeIntro:
    'No life has been found on Mercury, and the surface is thought far too harsh for it. It does hold some of the raw ingredients, hidden in the dark near the poles.',
  tabs: {
    geography: [
      {
        type: 'items',
        title: 'Record places',
        items: [
          { name: 'Caloris Basin', value: '1,550 km across', text: 'The biggest known crater, left by a giant impact and later flooded with flat plains. Mountains about 2 km high ring it.' },
          { name: 'Weird Terrain', value: 'Opposite Caloris', text: 'Jumbled hills on the far side of the planet, perhaps broken up by shock waves from that impact meeting there.' },
          { name: 'Discovery Rupes', value: 'About 650 km long', text: 'A cliff about 2 km high, pushed up as the planet cooled and shrank.' },
          { name: 'Beethoven Basin', value: '625 km across', text: 'A large old crater named for the composer.' },
          { name: 'Apollodorus', value: '“The Spider”', text: 'A crater with troughs spreading out from it like legs.' },
        ],
      },
      {
        type: 'inside',
        title: 'Inside Mercury',
        // Core radius 2,020 km, crust and mantle 420 km together; crust from Mariner 10 and MESSENGER data
        layers: [
          { name: 'Crust', km: 35, colour: '#a39a8d', text: 'Rock with little iron and much sulphur.' },
          { name: 'Mantle', km: 385, colour: '#7d6a58', text: 'A thin layer of rock that was probably once an ocean of magma.' },
          { name: 'Core', km: 2020, colour: '#e8a33d', text: 'Mostly iron. Part of it is liquid, and it is thought to have a solid centre.' },
        ],
      },
      {
        type: 'rows',
        title: 'What the trace of air holds',
        rows: [
          { label: 'Hydrogen and helium', value: 'Mostly from the Sun', note: 'They are caught from the stream of particles the Sun blows out, and later escape again.' },
          { label: 'Sodium, potassium, calcium', value: 'From the rocks', note: 'Tiny meteorites hitting the ground are thought to knock most of them loose.' },
          { label: 'Water vapour', value: 'A little', note: 'It may come from comets, from polar ice and from the Sun’s particles meeting the rock.' },
        ],
      },
      {
        type: 'rows',
        title: 'Sun and field',
        rows: [
          { label: 'Sunlight', value: 'Up to 10 times Earth’s' },
          { label: 'Tilt', value: 'Almost none', note: 'So the floors of some deep craters near the poles never see the Sun.' },
          { label: 'Magnetic field', value: 'About 1% of Earth’s', note: 'Weak, but enough to push the stream of particles from the Sun around the planet.' },
          { label: 'Shrinking', value: '1 to 7 km', note: 'How much the radius has pulled in as the inside cooled, wrinkling the surface into cliffs.' },
        ],
      },
    ],
    life: [
      {
        type: 'items',
        title: 'Clues',
        items: [
          { name: 'Ice at the poles', value: 'Confirmed by MESSENGER', text: 'Water stays frozen in craters where sunlight never reaches. Radar first hinted at it in the early 1990s.' },
          { name: 'Organic matter', value: 'Reported in 2012', text: 'Carbon-based material, a raw ingredient of life but not life itself, seems to lie in the dark polar craters too.' },
          { name: 'Underground', value: 'Long ago, perhaps', text: 'Some places below the surface may once have been fit for simple microbes. Nothing shows that any lived there.' },
        ],
      },
    ],
    satellites: [
      {
        type: 'items',
        title: 'Working now',
        items: [
          { name: 'Mercury Planetary Orbiter', value: '2026', text: 'Europe’s half of BepiColombo, moving down into a low, round orbit to map the surface.' },
          { name: 'Mio', value: '2026', text: 'Japan’s half, on a longer orbit to study the magnetic field. The two parted in December, the first pair to circle Mercury at once.' },
        ],
      },
      {
        type: 'items',
        title: 'Silent, but still out there',
        items: [
          { name: 'MESSENGER', value: 'Crashed in 2015', text: 'Out of fuel, it hit the ground and probably left a crater about 16 m wide.' },
          { name: 'Mariner 10', value: 'Silent since 1975', text: 'Thought to be still going around the Sun, passing Mercury every few months.' },
        ],
      },
    ],
    exploration: [
      {
        type: 'timeline',
        title: 'The road to Mercury',
        events: [
          { year: 1974, name: 'Mariner 10', who: 'United States', outcome: 'worked', text: 'The first visit. It flew past three times up to 1975, found the magnetic field and pictured less than half the surface.' },
          { year: 2008, name: 'MESSENGER flies past', who: 'United States', outcome: 'worked', text: 'The first of three passes to slow down, showing much that had never been seen.' },
          { year: 2011, name: 'MESSENGER in orbit', who: 'United States', outcome: 'worked', text: 'The first craft to orbit Mercury. It mapped the whole planet.' },
          { year: 2015, name: 'MESSENGER’s end', who: 'United States', outcome: 'worked', text: 'A planned fall to the surface once the fuel ran out.' },
          { year: 2021, name: 'BepiColombo flies past', who: 'Europe and Japan', outcome: 'worked', text: 'The first of six passes, the last in January 2025.' },
          { year: 2026, name: 'BepiColombo arrives', who: 'Europe and Japan', outcome: 'worked', text: 'It reached orbit in November, a year later than first planned because its thrusters were weak. An engine burn stopped early, but it was still caught.' },
          { year: 2027, name: 'BepiColombo’s survey', who: 'Europe and Japan', outcome: 'coming', text: 'Regular science is due to begin in April 2027 and run for at least a year.' },
        ],
      },
    ],
    stories: [
      {
        type: 'items',
        title: 'Names and myths',
        items: [
          { name: 'The swift messenger', text: 'The Romans named the fastest planet after their messenger god. The Greeks called it Hermes, and the Babylonians Nabu.' },
          { name: 'Wednesday', text: 'It is Mercury’s day in French (mercredi) and other languages from Latin. The English name honours the god Woden.' },
          { name: 'Water star', text: 'Its name in Chinese, Japanese and Korean, after one of the five elements.' },
          { name: 'The symbol', value: '☿', text: 'A form of the messenger’s staff with two snakes. A cross was added in the 1500s.' },
        ],
      },
      {
        type: 'items',
        title: 'Puzzles it posed',
        items: [
          { name: 'The missing planet', value: '1859', text: 'Mercury’s orbit slowly swung in a way no one could explain. An unseen planet, named Vulcan, was suggested but never found.' },
          { name: 'Einstein’s answer', value: 'Early 1900s', text: 'His theory of gravity, general relativity, accounted for the extra swing.' },
          { name: 'One face to the Sun?', value: '1965', text: 'Astronomers long thought so, until radar showed that Mercury turns, and every side gets daylight.' },
        ],
      },
      {
        type: 'items',
        title: 'On the page',
        items: [
          { name: 'Runaround', value: '1942', text: 'Isaac Asimov’s story of a robot sent out into the fierce daylight side.' },
          { name: 'Moving cities', value: '1985 and 2008', text: 'Kim Stanley Robinson’s The Memory of Whiteness and Charles Stross’s Saturn’s Children picture cities that keep moving to stay near sunrise.' },
          { name: 'More books', text: 'Rendezvous with Rama by Arthur C. Clarke (1973), Sundiver by David Brin (1980) and Mercury by Ben Bova (2005).' },
        ],
      },
    ],
  },
  sources: [
    { label: 'Wikipedia: Mercury', url: `${WIKI}Mercury_(planet)`, for: 'Distances, air, ice, inside, places, names and BepiColombo’s arrival' },
    { label: 'Wikipedia: Exploration of Mercury', url: `${WIKI}Exploration_of_Mercury`, for: 'Missions and what comes next' },
    { label: 'Wikipedia: MESSENGER', url: `${WIKI}MESSENGER`, for: 'That orbiter and its findings' },
    { label: 'Wikipedia: Mariner 10', url: `${WIKI}Mariner_10`, for: 'The first visit' },
    { label: 'Wikipedia: Discovery Rupes', url: `${WIKI}Discovery_Rupes`, for: 'That cliff' },
    { label: 'Wikipedia: transit of Mercury', url: `${WIKI}Transit_of_Mercury`, for: 'The next crossing of the Sun' },
    { label: 'Wikipedia: Mercury in fiction', url: `${WIKI}Mercury_in_fiction`, for: 'Books' },
  ],
}

export default mercury
