import type { WorldLedger } from '../types'
import globe from '../photos/venus/globe.webp'

const WIKI = 'https://en.wikipedia.org/wiki/'

const venus: WorldLedger = {
  id: 'venus',
  name: 'Venus',
  line: 'Earth’s near twin, turned into an oven',
  updated: 'December 2026',
  hero: { src: globe, alt: 'Venus wrapped in its clouds' },
  facts: [
    'If you could see the Sun through the clouds, you would watch it rise in the west.',
    'The winds at the cloud tops race all the way round the planet in about four days.',
    'Nearly every feature on Venus is named after a woman from history or myth.',
    'More than 85,000 volcanoes have been mapped on Venus.',
    'Venus can be bright enough to see in broad daylight, if you know where to look.',
    'In 1610 Galileo saw that Venus has phases like the Moon, a strong sign that it goes round the Sun.',
    'Traced from Earth over eight years, the path of Venus draws a five-petalled flower.',
    'Venus has no craters smaller than about 3 km: its thick air stops small space rocks from making them.',
    'The highest mountains have a bright coating, perhaps a kind of metal “snow”.',
    'Its acid rain never reaches the ground: the heat dries it up on the way down.',
  ],
  about: [
    ['Distance from the Sun', '108 million km'],
    ['Closest to Earth', '41 million km on average'],
    // Worked out from the distance above at the speed of light
    ['Signal from Earth', 'Just over 2 minutes at the closest, one way'],
    ['Air pressure', 'About 93 times Earth’s at the ground'],
  ],
  // General physiology of extreme heat and pressure; no one has measured it
  unprotected:
    'Only seconds. The ground is hot enough to melt lead, the air cannot be breathed, and it presses on you as hard as the sea does about 900 m down.',
  lifeIntro:
    'No life has been found on Venus. The ground is far too hot, so the search looks up into the clouds.',
  tabs: {
    geography: [
      {
        type: 'items',
        title: 'Record places',
        items: [
          { name: 'Maxwell Montes', value: '11 km high', text: 'A mountain range holding the highest point on Venus, and so its coolest spot.' },
          { name: 'Maat Mons', value: '8 km high', text: 'The tallest single volcano. Radar pictures taken eight months apart show one of its vents changing shape.' },
          { name: 'Baltis Vallis', value: 'About 6,800 km long', text: 'A winding channel, probably cut by lava, and the longest known in the Solar System.' },
          { name: 'Ishtar Terra', value: 'As big as Australia', text: 'The northern of two great highlands, home of Maxwell Montes.' },
          { name: 'Aphrodite Terra', value: 'As big as South America', text: 'The larger highland, just south of the equator and criss-crossed by cracks.' },
        ],
      },
      {
        type: 'inside',
        title: 'Inside Venus',
        // Little measured: average crust, core radius from the wobble of the axis, mantle is the rest
        layers: [
          { name: 'Crust', km: 40, colour: '#b98a4a', text: 'A rocky shell, not broken into moving plates like Earth’s.' },
          { name: 'Mantle', km: 2512, colour: '#8a4a2b', text: 'Hot rock that feeds the volcanoes.' },
          { name: 'Core', km: 3500, colour: '#e8a33d', text: 'Probably metal and at least partly liquid. It makes no magnetic field.' },
        ],
      },
      {
        type: 'rows',
        title: 'What the air is made of',
        rows: [
          { label: 'Carbon dioxide', value: '96.5%' },
          { label: 'Nitrogen', value: '3.5%' },
          { label: 'Sulphur dioxide', value: '0.015%' },
          { label: 'Argon', value: '0.007%' },
          { label: 'Water vapour', value: '0.002%' },
        ],
      },
      {
        type: 'rows',
        title: 'Cloud and sky',
        rows: [
          { label: 'Clouds', value: '45 to 70 km up', note: 'They are mostly droplets of sulphuric acid, and cover the whole planet.' },
          { label: 'Sky from the ground', value: 'Orange-yellow' },
          { label: 'Daylight on the ground', value: 'Like an overcast day' },
          { label: 'Wind on the ground', value: 'A few km/h', note: 'The air is so thick that even this gentle wind can push dust and small stones along.' },
        ],
      },
    ],
    life: [
      {
        type: 'items',
        title: 'Clues',
        items: [
          { name: 'Lost water', value: 'Disputed', text: 'Some studies say Venus once had oceans, and was mild for a long time. Others find it was always dry.' },
          { name: 'Mild clouds', value: 'About 50 km up', text: 'Here the warmth and pressure are much like those at Earth’s surface, though the droplets are fierce acid.' },
          { name: 'Dark patches', value: 'Unexplained', text: 'Something in the clouds soaks up ultraviolet light. Chemicals are the likely answer, but microbes have been suggested.' },
          { name: 'Phosphine', value: '2020', text: 'A gas that living things make on Earth was reported in the clouds. Later studies questioned it, and the argument goes on.' },
        ],
      },
    ],
    satellites: [
      {
        type: 'items',
        title: 'False moons',
        items: [
          { name: 'Zoozve', value: 'About 236 m wide', text: 'An asteroid that seems to circle Venus but really orbits the Sun. It should drift into a new path in about 500 years.' },
          { name: 'Neith', value: '17th century', text: 'A moon reported by the astronomer Giovanni Cassini and others. Most sightings turned out to be stars.' },
        ],
      },
      {
        type: 'items',
        title: 'Working now or on the way',
        items: [
          { name: 'None for now', text: 'No craft is working at Venus or flying there to stay. The next ones are still being built.' },
        ],
      },
      {
        type: 'items',
        title: 'Silent, but left in orbit',
        items: [
          { name: 'Venera 9 and 10', value: '1975', text: 'Soviet orbiters that passed on the words of their landers. The first was the first craft ever to orbit Venus.' },
          { name: 'Venera 15 and 16', value: 'Until 1984', text: 'A Soviet pair that mapped the north by radar.' },
          { name: 'Akatsuki', value: 'Silent since 2024', text: 'Japan’s weather watcher. It missed orbit in 2010, got there five years later, and was given up in 2025.' },
        ],
      },
    ],
    exploration: [
      {
        type: 'timeline',
        title: 'The road to Venus',
        events: [
          { year: 1961, name: 'Venera 1', who: 'Soviet Union', outcome: 'failed', text: 'The first craft to fly past another planet, but it had already gone silent.' },
          { year: 1962, name: 'Mariner 1', who: 'United States', outcome: 'failed', text: 'Destroyed just after launch when its guidance failed.' },
          { year: 1962, name: 'Mariner 2', who: 'United States', outcome: 'worked', text: 'The first successful visit to any planet.' },
          { year: 1966, name: 'Venera 3', who: 'Soviet Union', outcome: 'partly', text: 'The first craft to hit another planet, though it sent nothing back from there.' },
          { year: 1967, name: 'Venera 4', who: 'Soviet Union', outcome: 'worked', text: 'It measured the air from inside while coming down.' },
          { year: 1967, name: 'Mariner 5', who: 'United States', outcome: 'worked', text: 'A flyby that studied the air and magnetism.' },
          { year: 1969, name: 'Venera 5 and 6', who: 'Soviet Union', outcome: 'worked', text: 'Two more probes into the air, crushed before reaching the ground.' },
          { year: 1970, name: 'Venera 7', who: 'Soviet Union', outcome: 'partly', text: 'The first soft landing on another planet. It rolled over and sent only a weak signal.' },
          { year: 1972, name: 'Venera 8', who: 'Soviet Union', outcome: 'worked', text: 'It found there was enough light on the ground to take pictures.' },
          { year: 1974, name: 'Mariner 10', who: 'United States', outcome: 'worked', text: 'It photographed the clouds while swinging on to Mercury.' },
          { year: 1975, name: 'Venera 9 and 10', who: 'Soviet Union', outcome: 'worked', text: 'The first pictures from the surface of another planet.' },
          { year: 1978, name: 'Pioneer Venus', who: 'United States', outcome: 'worked', text: 'An orbiter that lasted until 1992, and four probes dropped into the air.' },
          { year: 1978, name: 'Venera 11 and 12', who: 'Soviet Union', outcome: 'partly', text: 'Both landed, but cameras and other instruments failed.' },
          { year: 1982, name: 'Venera 13 and 14', who: 'Soviet Union', outcome: 'worked', text: 'Colour pictures, tests of the soil and the first sounds recorded on another planet.' },
          { year: 1983, name: 'Venera 15 and 16', who: 'Soviet Union', outcome: 'worked', text: 'Radar maps from orbit.' },
          { year: 1985, name: 'Vega 1 and 2', who: 'Soviet Union', outcome: 'worked', text: 'Landers and the first balloons on another planet, on the way to Halley’s Comet.' },
          { year: 1990, name: 'Magellan', who: 'United States', outcome: 'worked', text: 'It mapped 98% of the surface by radar.' },
          { year: 2006, name: 'Venus Express', who: 'Europe', outcome: 'worked', text: 'It studied the air for more than eight years.' },
          { year: 2015, name: 'Akatsuki', who: 'Japan', outcome: 'worked', text: 'Reached orbit at the second try and watched the weather.' },
          { year: 2027, name: 'Venus Life Finder', who: 'Rocket Lab and MIT', outcome: 'coming', text: 'A small private probe into the clouds, waiting for its rocket. The date may slip.' },
          { year: 2028, name: 'Venus Orbiter Mission', who: 'India', outcome: 'coming', text: 'India’s first Venus orbiter.' },
          { year: 2030, name: 'DAVINCI', who: 'United States', outcome: 'coming', text: 'A probe to taste the air and photograph the ground on the way down.' },
          { year: 2032, name: 'EnVision', who: 'Europe', outcome: 'coming', text: 'An orbiter to study the planet from its core to its clouds.' },
          { year: 2032, name: 'VERITAS', who: 'United States', outcome: 'coming', text: 'A radar mapping orbiter.' },
        ],
      },
    ],
    stories: [
      {
        type: 'items',
        title: 'Names and myths',
        items: [
          { name: 'Morning and evening star', text: 'It shows before sunrise or after sunset. The Sumerians knew both were one object, while early Greeks named them apart: Phosphorus and Hesperus.' },
          { name: 'Goddesses of love', text: 'Babylonians linked it to Ishtar and Greeks to Aphrodite. The Roman name, Venus, is the one English uses.' },
          { name: 'The Maya’s Great Star', text: 'Their astronomers timed its comings and goings to within hours of modern figures.' },
          { name: 'Friday', text: 'The day belongs to Venus: in English it is named after Frigg, a Germanic goddess matched with her.' },
          { name: 'The symbol', value: '♀', text: 'A circle with a small cross below, also used to mean female.' },
          { name: 'A star on a flag', value: '1817', text: 'The star on Chile’s flag stands for Venus, as the Mapuche people saw it.' },
        ],
      },
      {
        type: 'items',
        title: 'Across the face of the Sun',
        items: [
          { name: 'First watched', value: '1639', text: 'Jeremiah Horrocks and William Crabtree saw the small black dot pass over the Sun.' },
          { name: 'Air discovered', value: '1761', text: 'Mikhail Lomonosov saw the first sign that Venus has an atmosphere.' },
          { name: 'Cook’s voyage', value: '1769', text: 'James Cook sailed to Tahiti to time it, helping to measure the distance to the Sun.' },
          { name: 'The next one', value: 'December 2117', text: 'The last was in 2012.' },
        ],
      },
      {
        type: 'items',
        title: 'The jungle that never was',
        items: [
          { name: 'A swamp world', value: '1918', text: 'Hidden under cloud, Venus was imagined as wet. The scientist Svante Arrhenius described swamps full of life.' },
          { name: 'Books', text: 'Pirates of Venus by Edgar Rice Burroughs (1932), Perelandra by C. S. Lewis (1943) and “The Long Rain” by Ray Bradbury (1950).' },
          { name: 'The dream ends', value: '1960s', text: 'Radio measurements and space probes showed a baking desert instead.' },
        ],
      },
    ],
  },
  sources: [
    { label: 'Wikipedia: Venus', url: `${WIKI}Venus`, for: 'Distances, surface, inside, clouds, life clues, names, myths and transits' },
    { label: 'Wikipedia: Atmosphere of Venus', url: `${WIKI}Atmosphere_of_Venus`, for: 'What the air is made of' },
    { label: 'Wikipedia: missions to Venus', url: `${WIKI}List_of_missions_to_Venus`, for: 'Mission years, outcomes and plans' },
    { label: 'Wikipedia: exploring Venus', url: `${WIKI}Observations_and_explorations_of_Venus`, for: 'What the missions found' },
    { label: 'Wikipedia: Maxwell Montes', url: `${WIKI}Maxwell_Montes`, for: 'The highest point' },
    { label: 'Wikipedia: Maat Mons', url: `${WIKI}Maat_Mons`, for: 'The tallest volcano' },
    { label: 'Wikipedia: Baltis Vallis', url: `${WIKI}Baltis_Vallis`, for: 'The long channel' },
    { label: 'Wikipedia: Zoozve', url: `${WIKI}524522_Zoozve`, for: 'The companion asteroid' },
    { label: 'Wikipedia: Akatsuki', url: `${WIKI}Akatsuki_(spacecraft)`, for: 'The loss of Akatsuki' },
    { label: 'Wikipedia: Venera 9', url: `${WIKI}Venera_9`, for: 'The first orbiter' },
    { label: 'Wikipedia: Venera 13', url: `${WIKI}Venera_13`, for: 'Sounds and pictures from the ground' },
    { label: 'Wikipedia: Venus Life Finder', url: `${WIKI}Venus_Life_Finder`, for: 'The private probe' },
    { label: 'Wikipedia: EnVision', url: `${WIKI}EnVision`, for: 'The European orbiter' },
    { label: 'Wikipedia: Venus in fiction', url: `${WIKI}Venus_in_fiction`, for: 'Swamp worlds and books' },
  ],
}

export default venus
