import type { WorldLedger } from '../types'
import globe from '../photos/callisto/globe.webp'

const WIKI = 'https://en.wikipedia.org/wiki/'

const callisto: WorldLedger = {
  id: 'callisto',
  name: 'Callisto',
  line: 'An old, battered moon of rock and ice',
  updated: 'December 2026',
  hero: { src: globe, alt: 'Callisto seen from space' },
  tiles: [
    ['Size', '4,820 km'],
    ['Gravity', '0.13 g'],
    ['One lap', '16.7 days'],
    // Mean surface temperature, 134 K
    ['Temperature', 'About −139 °C'],
    ['From Jupiter', '1.88 million km'],
    ['Found', '1610'],
  ],
  gravity: 0.126,
  facts: [
    'Callisto is almost as wide as the planet Mercury, but has only about a third of its mass.',
    'It always shows Jupiter the same face, so from that side Jupiter hangs in one place in the sky.',
    'A good pair of binoculars is enough to see Callisto from Earth.',
    'Its craters are generally shallower than those on our Moon.',
    'It has no large mountains and no volcanoes.',
    'Unlike its three big sister moons, it does not circle in step with the others, so Jupiter’s pull hardly warms it.',
    'In about 1.5 billion years it is expected to fall into step with them.',
    'Its bright specks are thought to be thin frost, sitting on crater rims and ridges.',
  ],
  about: [
    ['Goes round', 'Jupiter, outermost of its four big moons'],
    ['Made of', 'About half rock, half ice'],
    ['Air', 'Next to none'],
  ],
  // General physiology of near-vacuum exposure
  unprotected:
    'About 15 seconds before you passed out, because there is almost no air at all. Without rescue within a minute or two you would die, long before the cold or the radiation mattered.',
  lifeIntro: 'No life has been found. A sea may be hidden deep under the ice, but it is not the most hopeful one around Jupiter.',
  tabs: {
    geography: [
      {
        type: 'items',
        title: 'Record places',
        items: [
          { name: 'Valhalla', value: 'Rings out to 1,800 km', text: 'The largest scar, left by a huge impact: a bright centre with ring upon ring around it.' },
          { name: 'Asgard', value: 'About 1,600 km across', text: 'The second great set of rings.' },
          { name: 'Gomul Catena', value: 'A crater chain', text: 'Craters lined up in a row, probably made by a body that Jupiter’s pull had torn apart.' },
          { name: 'The old plains', value: 'About 4.5 billion years', text: 'Most of the ground is this ancient, so crowded that a new crater tends to wipe out an old one.' },
        ],
      },
      {
        type: 'inside',
        title: 'Inside Callisto',
        // Modelled from Galileo's magnetic and gravity data. The ocean is not confirmed (at least 10 km thick, perhaps far
        // more) and the core is at most 600 km in radius. Thicknesses add up to the radius, 2,410 km
        layers: [
          { name: 'Icy shell', km: 100, colour: '#8d8478', text: 'Cold, stiff ice mixed with darker material.' },
          { name: 'Possible ocean', km: 100, colour: '#4f7f9c', text: 'Salty water may lie here. How deep it goes is not known.' },
          { name: 'Rock and ice', km: 1610, colour: '#6f665c', text: 'Never fully sorted: there is more rock the deeper you go.' },
          { name: 'Possible rocky core', km: 600, colour: '#a0684a', text: 'If there is one, it is no bigger than this.' },
        ],
      },
      {
        type: 'rows',
        title: 'The thin air',
        rows: [
          { label: 'Pressure', value: 'Trillionths of Earth’s', note: 'The gas is so sparse that it would drain away within years if the moon did not keep supplying it.' },
          { label: 'Oxygen', value: 'Probably the main gas', note: 'Where so much of it comes from is still a puzzle.' },
          { label: 'Carbon dioxide', value: 'Present', note: 'Likely released by frozen stores in the ground when the Sun warms them.' },
          { label: 'Hydrogen', value: 'A faint halo' },
        ],
      },
    ],
    life: [
      {
        type: 'items',
        title: 'For and against',
        items: [
          { name: 'Hidden water', value: 'Likely, not proven', text: 'The way Callisto disturbs Jupiter’s magnetic field points to a layer that carries electricity, such as salty water.' },
          { name: 'Carbon compounds', value: 'On the surface', text: 'Raw ingredients of life seem to be there, though they can form without it.' },
          { name: 'Little energy', text: 'The ocean would get only the weak warmth of radioactive rock, and probably does not touch a rocky floor. Europa is the better bet.' },
        ],
      },
    ],
    satellites: [
      {
        type: 'items',
        title: 'On the way',
        items: [
          { name: 'Europa Clipper', value: 'From 2030', text: 'An American craft due to make nine close passes of Callisto.' },
          { name: 'Juice', value: '2031 to 2034', text: 'A European craft due to make 21 close passes before it settles round Ganymede.' },
        ],
      },
      {
        type: 'items',
        title: 'Planned',
        items: [
          { name: 'Tianwen-4', value: 'Orbiter and lander', text: 'China’s craft, meant to circle Callisto and try the first landing on it. The lander was confirmed in November 2026.' },
        ],
      },
    ],
    exploration: [
      {
        type: 'timeline',
        title: 'Visits to Callisto',
        events: [
          { year: 1973, name: 'Pioneer 10 and 11', who: 'United States', outcome: 'partly', text: 'The first craft past Jupiter, in 1973 and 1974. They added little about this moon.' },
          { year: 1979, name: 'Voyager 1 and 2', who: 'United States', outcome: 'worked', text: 'They pictured more than half of the surface and showed how cratered it is.' },
          { year: 1995, name: 'Galileo', who: 'United States', outcome: 'worked', text: 'It orbited Jupiter until 2003 and passed Callisto eight times, once only 138 km up.' },
          { year: 2000, name: 'Cassini', who: 'United States and Europe', outcome: 'worked', text: 'On its way to Saturn it studied the surface in infrared light.' },
          { year: 2007, name: 'New Horizons', who: 'United States', outcome: 'worked', text: 'It took new pictures while heading for Pluto.' },
          { year: 2030, name: 'Europa Clipper', who: 'United States', outcome: 'coming', text: 'Launched in 2024.' },
          { year: 2031, name: 'Juice', who: 'Europe', outcome: 'coming', text: 'Launched in 2023.' },
          { year: 2035, name: 'Tianwen-4', who: 'China', outcome: 'coming', text: 'Planned to set off around 2029. It would reach orbit round Callisto a few years after arriving at Jupiter.' },
        ],
      },
    ],
    stories: [
      {
        type: 'items',
        title: 'Names and myths',
        items: [
          { name: 'The nymph', text: 'A follower of the huntress Artemis, loved by Zeus. She was turned into a bear and later set among the stars as the Great Bear.' },
          { name: 'Who named it', text: 'Simon Marius, who saw it in 1610 as Galileo did, used a name suggested by Johannes Kepler.' },
          { name: 'Jupiter IV', text: 'For a long time astronomers mostly used this number instead. The name came back into common use in the mid-1900s.' },
          { name: 'In paint', text: '“Diana and Callisto” became a favourite subject of painters from the Renaissance on.' },
        ],
      },
      {
        type: 'items',
        title: 'A home for people?',
        items: [
          { name: 'A base', value: '2003', text: 'A NASA study picked Callisto for a possible crewed outpost: the ground is steady and it lies outside Jupiter’s worst radiation.' },
          { name: 'Daily dose', value: '0.1 millisieverts', text: 'The radiation at the surface, low enough to set it apart from the other big moons of Jupiter.' },
        ],
      },
    ],
  },
  sources: [
    { label: 'Wikipedia: Callisto', url: `${WIKI}Callisto_(moon)`, for: 'Figures, surface, inside, air, radiation, name and visits' },
    { label: 'Wikipedia: Callisto (mythology)', url: `${WIKI}Callisto_(mythology)`, for: 'The myth and the paintings' },
    { label: 'Wikipedia: exploration of Jupiter', url: `${WIKI}Exploration_of_Jupiter`, for: 'Past missions' },
    { label: 'Wikipedia: Jupiter Icy Moons Explorer', url: `${WIKI}Jupiter_Icy_Moons_Explorer`, for: 'Juice' },
    { label: 'Wikipedia: Tianwen-4', url: `${WIKI}Tianwen-4`, for: 'China’s planned mission' },
  ],
}

export default callisto
