import type { WorldLedger } from '../types'
import globe from '../photos/jupiter/globe.webp'

const WIKI = 'https://en.wikipedia.org/wiki/'

const jupiter: WorldLedger = {
  id: 'jupiter',
  name: 'Jupiter',
  line: 'A giant ball of gas wrapped in striped clouds',
  updated: 'December 2026',
  hero: { src: globe, alt: 'Jupiter seen from space' },
  facts: [
    'Jupiter gives off more heat than it gets from the Sun.',
    'As it slowly cools, Jupiter shrinks by about 1 mm a year.',
    'It spins so fast that it bulges: it is about 7% wider at the equator than from pole to pole.',
    'Lightning on Jupiter can be up to a thousand times as powerful as on Earth.',
    'At times its radio bursts are stronger than the Sun’s.',
    'The tail of its magnetic field reaches almost as far as the path of Saturn.',
    'More than ten thousand known asteroids share its path round the Sun, in one swarm ahead and another behind.',
    'Jupiter is hit by comets and asteroids about 200 times as often as Earth.',
    'Binoculars on a clear night are enough to see its four biggest moons.',
    'Jupiter is probably the oldest planet, formed about a million years after the Sun.',
  ],
  about: [
    ['Distance from the Sun', '778 million km'],
    // Worked out from the orbits of Jupiter and Earth, and the signal from that at the speed of light
    ['Distance from Earth', '590 to 970 million km'],
    ['Signal from Earth', '33 to 54 minutes, one way'],
    ['Ground', 'None to stand on'],
  ],
  // General physiology of breathing a gas with no oxygen; radiation from Wikipedia's figures for its inner moons
  unprotected:
    'About 15 seconds before you passed out, because there is no oxygen to breathe. With no ground to stop you, you would sink until the heat and pressure crushed you, and near the planet the radiation alone could kill within days.',
  lifeIntro:
    'No life has been found, and Jupiter is a poor place for it. The better hopes lie in the water thought to hide inside some of its moons.',
  tabs: {
    geography: [
      {
        type: 'items',
        title: 'Storms and stripes',
        items: [
          { name: 'Great Red Spot', value: 'Wider than Earth', text: 'A giant whirling storm, watched since 1831. Its winds pass 400 km/h and it reaches some 300 to 500 km deep, but it has been shrinking.' },
          { name: 'Oval BA', value: 'Since 2000', text: 'Three white storms merged into one, which then turned reddish. It is nicknamed the Little Red Spot.' },
          { name: 'Belts and zones', text: 'The dark stripes are called belts and the pale ones zones. Winds of 360 km/h are common in the streams that run along them.' },
          { name: 'Storms at the poles', text: 'The Juno probe found clusters of cyclones, with one in the middle of each pole and others packed around it.' },
        ],
      },
      {
        type: 'inside',
        title: 'Inside Jupiter',
        // Rounded from modelled shares of the radius; the boundaries are blurred
        layers: [
          { name: 'Hydrogen and helium', km: 14000, colour: '#cbb59b', text: 'Gas at the top, thickening bit by bit into a fluid, with no surface in between.' },
          { name: 'Metallic hydrogen', km: 28500, colour: '#8d8790', text: 'Squeezed so hard that hydrogen carries electricity like a metal. Helium falls through it as rain.' },
          { name: 'Fuzzy core', km: 28500, colour: '#a8794a', text: 'Heavier stuff mixed with hydrogen, with no sharp edge. Juno’s measurements revealed it.' },
        ],
      },
      {
        type: 'rows',
        title: 'What the air is made of',
        // By volume, upper atmosphere
        rows: [
          { label: 'Hydrogen', value: '90%' },
          { label: 'Helium', value: '10%' },
          { label: 'Methane, ammonia, water and others', value: 'Traces' },
        ],
      },
      {
        type: 'rows',
        title: 'Clouds, rings and magnetism',
        rows: [
          { label: 'Cloud tops', value: 'Ammonia ice', note: 'Deeper down there are thought to be clouds of water too.' },
          { label: 'Orange and brown', value: 'Sunlit chemicals', note: 'Matter rising from below changes colour in ultraviolet light. Exactly what it is remains uncertain.' },
          { label: 'Rings', value: 'Faint, made of dust', note: 'Found by Voyager 1 in 1979. Much of the dust is knocked off small inner moons by impacts.' },
          { label: 'Magnetic field', value: 'Strongest of any planet', note: 'It is thought to come from currents in the metallic hydrogen.' },
        ],
      },
    ],
    life: [
      {
        type: 'items',
        title: 'Clues',
        items: [
          { name: 'Raw ingredients', value: 'In the clouds', text: 'Lightning, water, methane, ammonia and hydrogen are all there. In a famous 1953 experiment, such a mix made building blocks of life.' },
          { name: 'Heat below', text: 'Strong currents carry those chemicals down to where the heat breaks them apart, a problem raised by Carl Sagan and Edwin Salpeter.' },
          { name: 'Hidden oceans', value: 'On the moons', text: 'The Galileo probe found signs of salty water under the ice of Europa, Ganymede and Callisto.' },
        ],
      },
    ],
    satellites: [
      {
        type: 'items',
        title: 'Natural moons',
        items: [
          { name: 'Io', text: 'Squeezed by Jupiter’s pull until it erupts.' },
          { name: 'Europa', text: 'A young, icy face over a likely ocean.' },
          { name: 'Ganymede', text: 'The only moon known to make its own magnetic field.' },
          { name: 'Callisto', text: 'The outermost of the big four, where radiation is far weaker.' },
          { name: 'All the rest', value: 'Under 250 km wide', text: 'Four orbit close in and feed the rings. Most of the others are far out, and are thought to be captured asteroids or their fragments.' },
        ],
      },
      {
        type: 'items',
        title: 'Working now or on the way',
        items: [
          { name: 'Juno', value: '2016', text: 'An American orbiter passing over the poles, powered by sunlight. Its mission now runs to 2028.' },
          { name: 'Europa Clipper', value: '2030, on the way', text: 'An American craft that will study Europa in dozens of close passes. It swung by Earth in December 2026.' },
          { name: 'Juice', value: '2031, on the way', text: 'A European craft bound for the icy moons. It swung by Earth in September 2026. For fear of radiation damage, its visits to Europa may be dropped.' },
        ],
      },
    ],
    exploration: [
      {
        type: 'timeline',
        title: 'The road to Jupiter',
        events: [
          { year: 1973, name: 'Pioneer 10', who: 'United States', outcome: 'worked', text: 'The first visit, with the first close pictures.' },
          { year: 1974, name: 'Pioneer 11', who: 'United States', outcome: 'worked', text: 'A closer pass, on the way to Saturn.' },
          { year: 1979, name: 'Voyager 1', who: 'United States', outcome: 'worked', text: 'It found the rings and volcanoes erupting on Io.' },
          { year: 1979, name: 'Voyager 2', who: 'United States', outcome: 'worked', text: 'It followed four months later, with a closer look at Europa’s cracked ice.' },
          { year: 1992, name: 'Ulysses', who: 'Europe and United States', outcome: 'worked', text: 'A Sun probe that used Jupiter’s pull to swing over the Sun’s poles.' },
          { year: 1995, name: 'Galileo', who: 'United States', outcome: 'worked', text: 'The first to orbit Jupiter, despite a main antenna that never opened. It was steered into the planet in 2003.' },
          { year: 1995, name: 'Galileo’s probe', who: 'United States', outcome: 'worked', text: 'It parachuted into the clouds and sent data for nearly an hour.' },
          { year: 2000, name: 'Cassini', who: 'United States and Europe', outcome: 'worked', text: 'It took detailed pictures while passing on its way to Saturn.' },
          { year: 2007, name: 'New Horizons', who: 'United States', outcome: 'worked', text: 'It picked up speed here for the trip to Pluto.' },
          { year: 2016, name: 'Juno', who: 'United States', outcome: 'worked', text: 'Trouble with engine valves kept it in longer loops than planned, but its work went on.' },
          { year: 2030, name: 'Europa Clipper', who: 'United States', outcome: 'coming', text: 'Launched in 2024.' },
          { year: 2031, name: 'Juice', who: 'Europe', outcome: 'coming', text: 'Launched in 2023. It is meant to end up circling Ganymede.' },
          { year: 2035, name: 'Tianwen-4', who: 'China', outcome: 'coming', text: 'Planned to set off around 2029, to orbit Callisto and try a landing there.' },
        ],
      },
    ],
    stories: [
      {
        type: 'items',
        title: 'Names and myths',
        items: [
          { name: 'King of the gods', text: 'Named for the chief god of the Romans, lord of sky and thunder, called Zeus by the Greeks. To the Babylonians it was Marduk, head of their gods.' },
          { name: 'The wood star', text: 'Its name in China, Japan, Korea and Vietnam, after one of the five elements.' },
          { name: 'Thursday', text: 'Jupiter’s day in French, Italian and Spanish. English gives it to Thor, the Germanic god of thunder.' },
          { name: 'Jovial', text: 'Astrologers thought people under Jupiter’s sway were merry, and the word stuck.' },
          { name: 'The symbol', value: '♃', text: 'It comes from the Greek letter zeta, short for Zeus.' },
        ],
      },
      {
        type: 'items',
        title: 'Seen from Earth',
        items: [
          { name: 'Four new moons', value: '1610', text: 'Galileo saw them circling Jupiter, a strong sign that not everything goes round the Earth.' },
          { name: 'The speed of light', value: '1670s', text: 'The moons’ eclipses ran late when Jupiter was far off. Ole Rømer saw that light takes time to travel.' },
          { name: 'The comet crash', value: '1994', text: 'Comet Shoemaker–Levy 9, torn into pieces, slammed into Jupiter. One hit left a dark mark almost as wide as Earth.' },
        ],
      },
      {
        type: 'items',
        title: 'On page and screen',
        items: [
          { name: 'Books', text: 'Micromégas by Voltaire (1752), A Meeting with Medusa (1971) and 2010: Odyssey Two (1982), both by Arthur C. Clarke.' },
          { name: 'Films', text: '2001: A Space Odyssey (1968), Outland (1981), set on Io, and 2010 (1984).' },
        ],
      },
    ],
  },
  sources: [
    { label: 'Wikipedia: Jupiter', url: `${WIKI}Jupiter`, for: 'Distances, inside, air, storms, rings, magnetism and names' },
    { label: 'Wikipedia: Atmosphere of Jupiter', url: `${WIKI}Atmosphere_of_Jupiter`, for: 'Clouds, gases and the question of life' },
    { label: 'Wikipedia: Great Red Spot', url: `${WIKI}Great_Red_Spot`, for: 'The great storm' },
    { label: 'Wikipedia: Rings of Jupiter', url: `${WIKI}Rings_of_Jupiter`, for: 'The rings' },
    { label: 'Wikipedia: moons of Jupiter', url: `${WIKI}Moons_of_Jupiter`, for: 'The moons' },
    { label: 'Wikipedia: exploration of Jupiter', url: `${WIKI}Exploration_of_Jupiter`, for: 'Missions and radiation' },
    { label: 'Wikipedia: Galileo', url: `${WIKI}Galileo_(spacecraft)`, for: 'The Galileo mission' },
    { label: 'Wikipedia: Juno', url: `${WIKI}Juno_(spacecraft)`, for: 'The Juno mission' },
    { label: 'Wikipedia: Europa Clipper', url: `${WIKI}Europa_Clipper`, for: 'Europa Clipper' },
    { label: 'Wikipedia: Jupiter Icy Moons Explorer', url: `${WIKI}Jupiter_Icy_Moons_Explorer`, for: 'Juice' },
    { label: 'Wikipedia: Tianwen-4', url: `${WIKI}Tianwen-4`, for: 'China’s planned mission' },
    { label: 'Wikipedia: Comet Shoemaker–Levy 9', url: `${WIKI}Comet_Shoemaker%E2%80%93Levy_9`, for: 'The comet crash' },
    { label: 'Wikipedia: Thursday', url: `${WIKI}Thursday`, for: 'The day’s name' },
    { label: 'Wikipedia: Jupiter in fiction', url: `${WIKI}Jupiter_in_fiction`, for: 'Books and films' },
  ],
}

export default jupiter
