import type { WorldLedger } from '../types'
import globe from '../photos/triton/globe.webp'

const WIKI = 'https://en.wikipedia.org/wiki/'

const triton: WorldLedger = {
  id: 'triton',
  name: 'Triton',
  line: 'Neptune’s big frozen moon, going backwards',
  updated: 'December 2026',
  hero: { src: globe, alt: 'Triton seen from space' },
  facts: [
    'Triton is the only large moon in the Solar System that circles against the spin of its planet.',
    'It holds more than 99.5% of the weight of everything known to orbit Neptune, rings and moons together.',
    'It is a little bigger than Pluto and made of much the same stuff.',
    'Its bright ice throws back most of the little sunlight that reaches it, which helps to keep it so cold.',
    'Like our Moon, Triton always shows the same face to its planet.',
    'Part of its surface is dimpled like the skin of a cantaloupe melon, a kind of ground known nowhere else.',
    'Neptune’s tides are slowly drawing Triton inwards. One day, billions of years from now, it may be torn into rings.',
    'When it was caught, Triton probably wrecked Neptune’s first moons. Webb findings from 2026 suggest the small inner moons are made from the pieces.',
  ],
  tiles: [
    ['Size', '2,707 km'],
    ['Gravity', '0.08 g'],
    ['One lap', '5.9 days'],
    ['Temperature', '−235 °C'],
    ['Distance from Neptune', '355,000 km'],
    ['Found', '1846'],
  ],
  gravity: 0.08,
  about: [
    ['Distance from the Sun', '4.5 billion km'],
    ['Signal from Earth', 'About 4 hours, one way'],
    ['Made of', 'Rock, metal and water ice'],
    // Worked out from 1.4 pascals (1989) against Earth's 101,325
    ['Air', 'About 70,000 times thinner than Earth’s'],
  ],
  // General physiology of near-vacuum exposure
  unprotected:
    'About 15 seconds before you passed out: there is hardly any air and no oxygen in it. The frozen ground would draw the heat out of anything that touched it.',
  lifeIntro:
    'No life has been found on Triton. The hope lies in water hidden under its ice, far from any sunlight.',
  tabs: {
    geography: [
      {
        type: 'items',
        title: 'Strange ground',
        items: [
          { name: 'South polar cap', value: 'Frozen nitrogen', text: 'A bright sheet of nitrogen and methane ice, marked with dark streaks.' },
          { name: 'The plumes', value: 'Up to 8 km high', text: 'Voyager 2 caught eruptions in the act. Sunlight warming gas under the ice may drive them, or heat from within.' },
          { name: 'Cantaloupe terrain', value: 'Pits 30 to 40 km wide', text: 'Rounded hollows packed side by side, perhaps pushed up by blobs of lighter ice rising from below.' },
          { name: 'Leviathan Patera', value: 'About 100 km across', text: 'A great crater-like vent that seems to have flooded the plains around it with icy lava.' },
          { name: 'A young face', value: 'Few craters', text: 'Most of the surface is probably less than 100 million years old, and it rises and falls by no more than about 1 km.' },
        ],
      },
      {
        type: 'inside',
        title: 'Inside Triton',
        // A 2026 model (arXiv 2608.29784, reference case), not measured
        layers: [
          { name: 'Ice shell', km: 114, colour: '#d8ccc4', text: 'A hard crust, mostly water ice, with frozen gases on top.' },
          { name: 'Ocean', km: 125, colour: '#3f7fa8', text: 'Probably liquid water, warmed by the rock below and by tides.' },
          { name: 'Rocky heart', km: 1114, colour: '#8a6f5a', text: 'Rock and metal. Some of it decays and gives off heat.' },
        ],
      },
      {
        type: 'rows',
        title: 'What the air is made of',
        rows: [
          { label: 'Nitrogen', value: 'Over 95%', note: 'It rises from the ice on the ground.' },
          { label: 'Carbon monoxide', value: 'A trace' },
          { label: 'Methane', value: 'A trace', note: 'Sunlight turns some of it into a thin haze.' },
          { label: 'Clouds', value: 'Nitrogen ice', note: 'They float a few kilometres above the ground.' },
        ],
      },
    ],
    life: [
      {
        type: 'items',
        title: 'Clues',
        items: [
          { name: 'Water', value: 'Under the ice', text: 'The likely ocean has not been confirmed. A craft passing close could test for it with magnetic readings.' },
          { name: 'Dark stuff', value: 'On the ground', text: 'The black material is thought to hold carbon compounds, raw ingredients of life. Ingredients are not life.' },
          { name: 'Energy', value: 'Heat from within', text: 'Tides and the rock below may keep things warm and stirring, which life would need.' },
        ],
      },
    ],
    satellites: [
      {
        type: 'items',
        title: 'Spacecraft that have visited',
        items: [
          { name: 'Voyager 2', value: '1989', text: 'The only visitor. It flew past and left, and nothing is on the way or in orbit.' },
        ],
      },
    ],
    exploration: [
      {
        type: 'timeline',
        title: 'Looking at Triton',
        events: [
          { year: 1989, name: 'Voyager 2', who: 'United States', outcome: 'worked', text: 'On 25 August it passed about 40,000 km away. It saw only around 40% of the surface, and the north was in darkness.' },
          { year: 1997, name: 'A star goes behind', who: 'Telescopes near Earth', outcome: 'worked', text: 'Watching starlight fade at Triton’s edge showed that its air had grown thicker since the flyby.' },
        ],
      },
      {
        type: 'items',
        title: 'Ideas not yet approved',
        items: [
          { name: 'Trident', value: 'Passed over in 2021', text: 'An American flyby that would have dipped within 500 km. NASA chose two missions to Venus instead.' },
          { name: 'Neptune Odyssey', value: 'A study', text: 'An American orbiter for Neptune, with Triton as a main target.' },
          { name: 'Triton Hopper', value: 'A concept', text: 'A lander that would use nitrogen ice as fuel to hop from place to place.' },
        ],
      },
    ],
    stories: [
      {
        type: 'items',
        title: 'Finding and naming',
        items: [
          { name: 'The brewer’s telescope', value: '10 October', text: 'William Lassell, an English brewer, spotted it with a telescope he built himself, 17 days after Neptune was found.' },
          { name: 'A late name', value: '1880', text: 'Camille Flammarion suggested Triton. For decades many just called it the satellite of Neptune.' },
          { name: 'The sea god’s son', text: 'In Greek myth Triton, son of Poseidon, is half man and half fish. Later tales give him a conch shell to blow, to raise or calm the waves.' },
        ],
      },
      {
        type: 'items',
        title: 'On the page',
        items: [
          { name: 'Early tales', value: '1930s', text: 'Short stories sent people there to live or to hunt for minerals.' },
          { name: 'Triton', value: '1976', text: 'Samuel R. Delany’s novel imagines future societies living on the moon.' },
          { name: 'Neptune Crossing', value: '1994', text: 'In Jeffrey Carver’s novel, an alien on Triton helps to head off a collision with Earth.' },
        ],
      },
    ],
  },
  sources: [
    { label: 'Wikipedia: Triton', url: `${WIKI}Triton_(moon)`, for: 'Figures, surface, air, ocean, capture, discovery and mission ideas' },
    { label: 'Wikipedia: geology of Triton', url: `${WIKI}Geology_of_Triton`, for: 'The plumes and dark streaks' },
    { label: 'Wikipedia: atmosphere of Triton', url: `${WIKI}Atmosphere_of_Triton`, for: 'The air and clouds' },
    { label: 'arXiv: Triton’s space environment and inside', url: 'https://arxiv.org/pdf/2608.29784', for: 'The model of the inside' },
    { label: 'Caltech: Neptune’s inner moons', url: 'https://www.caltech.edu/about/news/neptunes-inner-moons-may-be-shattered-remains-of-ancient-icy-worlds', for: 'The 2026 Webb findings' },
    { label: 'Wikipedia: Voyager 2', url: `${WIKI}Voyager_2`, for: 'The flyby' },
    { label: 'Wikipedia: Trident', url: `${WIKI}Trident_(spacecraft)`, for: 'The Trident idea' },
    { label: 'Wikipedia: Triton (mythology)', url: `${WIKI}Triton_(mythology)`, for: 'The sea god' },
    { label: 'Wikipedia: Neptune in fiction', url: `${WIKI}Neptune_in_fiction`, for: 'Books' },
  ],
}

export default triton
