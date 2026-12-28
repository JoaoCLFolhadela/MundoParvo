import type { WorldLedger } from '../types'
import globe from '../photos/uranus/globe.webp'

const WIKI = 'https://en.wikipedia.org/wiki/'

const uranus: WorldLedger = {
  id: 'uranus',
  name: 'Uranus',
  line: 'A blue-green ice giant tipped on its side',
  updated: 'December 2026',
  hero: { src: globe, alt: 'Uranus seen from space' },
  facts: [
    'Each pole gets about 42 years of unbroken sunlight, then 42 years of darkness.',
    'In a very dark sky you can just see Uranus without a telescope.',
    'The astronomer John Flamsteed recorded it in 1690, thinking it was a star.',
    'The coldest air measured on any planet was found here, although Neptune is farther from the Sun.',
    'Uranus gives off hardly any more heat than it gets from the Sun, and nobody is sure why.',
    'Sunlight there is only about 1/400 as strong as on Earth.',
    'Voyager 2 picked up the radio crackle of lightning, from storms thought to be hidden deep in the clouds.',
    'The rings are so dark that they reflect only about 2% of the light that hits them.',
    'The metal uranium was named after the planet in 1789.',
    'Uranus may have been having an unusual day when Voyager 2 passed: a gust from the Sun seems to have squashed its magnetic shield.',
  ],
  about: [
    ['Distance from the Sun', '2.9 billion km'],
    // Worked out from the nearest and farthest distances of Uranus and Earth from the Sun
    ['Distance from Earth', '2.6 to 3.2 billion km'],
    // The distances above at the speed of light
    ['Signal from Earth', '2.4 to 2.9 hours, one way'],
    ['Rings', '13, narrow and dark'],
  ],
  // General physiology: breathing a gas with no oxygen, in extreme cold
  unprotected:
    'There is no ground to stand on, only deeper and deeper gas. Where the air presses as it does on Earth it holds no oxygen, so you would pass out in about 15 seconds and die within minutes, freezing as you fell.',
  lifeIntro:
    'No life has been found, and Uranus itself has no surface to live on. The more hopeful places are some of its moons, which may hide water.',
  tabs: {
    geography: [
      {
        type: 'items',
        title: 'A strange world',
        items: [
          { name: 'Sideways spin', value: 'Tipped about 98°', text: 'It rolls round the Sun on its side. A collision with a body at least as big as Earth, long ago, is the usual explanation, but it is not certain.' },
          { name: 'Blue-green colour', text: 'Methane gas in the air soaks up red light.' },
          { name: 'Winds', value: 'Up to 900 km/h', text: 'It looked almost blank in 1986. Telescopes have since seen bright clouds, storms and a dark spot.' },
          { name: 'Lopsided magnetism', value: 'Tilted 59°', text: 'The magnetic field is tipped far from the spin axis and does not even pass through the centre of the planet.' },
        ],
      },
      {
        type: 'inside',
        title: 'Inside Uranus',
        // Rounded from the standard model: core under 20% of the radius, outer gas about the last 20%
        layers: [
          { name: 'Gas', km: 5100, colour: '#a9dcdf', text: 'Mostly hydrogen and helium, slowly thickening into the liquid below.' },
          { name: 'Icy mantle', km: 15400, colour: '#4f93a8', text: 'Most of the planet: a hot, dense fluid of water, ammonia and methane. Diamonds may rain down through it.' },
          { name: 'Rocky core', km: 5000, colour: '#8a6a55', text: 'A small heart of rock and metal.' },
        ],
      },
      {
        type: 'rows',
        title: 'What the air is made of',
        rows: [
          { label: 'Hydrogen', value: '83%' },
          { label: 'Helium', value: '15%' },
          { label: 'Methane', value: '2.3%' },
        ],
      },
      {
        type: 'items',
        title: 'Rings',
        items: [
          { name: 'Found by accident', value: '1977', text: 'A star blinked several times before and after Uranus passed in front of it. Astronomers watching from an aircraft realised that rings were hiding it.' },
          { name: 'Epsilon ring', text: 'The brightest one, held in shape by two small moons, Cordelia and Ophelia.' },
          { name: 'Outer rings', value: 'Blue and red', text: 'Two faint rings far beyond the rest. The outermost shares its path with the little moon Mab.' },
        ],
      },
    ],
    life: [
      {
        type: 'items',
        title: 'Where to wonder',
        items: [
          { name: 'Titania and Oberon', value: 'Hidden oceans?', text: 'Each may hold liquid water between its rocky heart and its icy shell. No ocean has been confirmed.' },
          { name: 'Ariel', value: 'Possible ocean', text: 'Its grooves and valleys may have been shaped by water welling up from below.' },
          { name: 'Deep inside the planet', text: 'There is plenty of water, but mixed into a hot, crushed fluid.' },
        ],
      },
    ],
    satellites: [
      {
        type: 'items',
        title: 'The five large moons',
        items: [
          { name: 'Miranda', value: '472 km wide', text: 'A patchwork of old and young ground. Its cliff Verona Rupes may be the tallest in the Solar System.' },
          { name: 'Ariel', value: 'About 1,160 km wide', text: 'The brightest, with the youngest-looking surface. One of its canyons runs for over 620 km.' },
          { name: 'Umbriel', value: 'Found in 1851', text: 'The darkest, covered in old craters.' },
          { name: 'Titania', value: '1,577 km wide', text: 'The largest. The canyon Messina Chasma runs about 1,500 km, from the equator almost to the south pole.' },
          { name: 'Oberon', value: 'Found in 1787', text: 'The outermost of the five, dark and heavily cratered.' },
        ],
      },
      {
        type: 'items',
        title: 'The small moons',
        items: [
          { name: 'Inner moons', text: 'Small dark bodies close to the rings. Puck, the largest, is 162 km wide. Some are so crowded that they may collide within millions of years.' },
          { name: 'Outer moons', text: 'Far off on tilted paths, most going round backwards. Sycorax is the largest.' },
        ],
      },
    ],
    exploration: [
      {
        type: 'timeline',
        title: 'Getting to know Uranus',
        events: [
          { year: 1781, name: 'Discovery', who: 'William Herschel', outcome: 'worked', text: 'The first planet found with a telescope.' },
          { year: 1787, name: 'First two moons', who: 'William Herschel', outcome: 'worked', text: 'He spotted Titania and Oberon.' },
          { year: 1977, name: 'Rings', who: 'James Elliot, Edward Dunham and Jessica Mink', outcome: 'worked', text: 'The second ring system known, after Saturn’s.' },
          { year: 1986, name: 'Voyager 2', who: 'United States', outcome: 'worked', text: 'The only visit so far. It passed 81,500 km above the clouds, finding 10 moons and two rings.' },
          { year: 2005, name: 'Hubble’s finds', who: 'United States and Europe', outcome: 'worked', text: 'The space telescope revealed the two outer rings.' },
          { year: 2025, name: 'A tiny new moon', who: 'James Webb Space Telescope', outcome: 'worked', text: 'Too small and faint for Voyager 2 to have noticed.' },
          { year: 2026, name: 'Ice in the rings', who: 'James Webb Space Telescope', outcome: 'worked', text: 'Signs of water ice on the rings and four small moons hint that they came from an icy body.' },
        ],
      },
      {
        type: 'items',
        title: 'Ideas for a return',
        items: [
          { name: 'Uranus Orbiter and Probe', value: 'Not yet approved', text: 'An American craft to circle the planet and drop a probe into it. Scientists put it first among NASA’s large missions in 2022. It could not arrive before 2044.' },
          { name: 'Tianwen-4', value: 'Uncertain', text: 'China’s planned Jupiter mission, due to launch in 2029, may also send a small craft on past Uranus.' },
        ],
      },
    ],
    stories: [
      {
        type: 'items',
        title: 'A new planet',
        items: [
          { name: 'A comet in the garden', value: '13 March 1781', text: 'Herschel was using a home-made telescope at his house in Bath, England, and first reported the object as a comet. It doubled the size of the known Solar System.' },
          { name: 'George’s Star', text: 'Herschel wanted to name it after King George III. Astronomers abroad were not keen.' },
          { name: 'God of the sky', text: 'The name finally chosen is that of the Greek sky god, father of Saturn and grandfather of Jupiter. In Chinese and Japanese it is the “sky king star”.' },
          { name: 'The symbol', value: '♅', text: 'A globe topped by an H, for Herschel.' },
          { name: 'Moons from the stage', text: 'Its named moons take their names from characters in the plays of Shakespeare and a poem by Alexander Pope.' },
        ],
      },
    ],
  },
  sources: [
    { label: 'Wikipedia: Uranus', url: `${WIKI}Uranus`, for: 'Distances, air, inside, weather, magnetism, discovery and names' },
    { label: 'Wikipedia: Rings of Uranus', url: `${WIKI}Rings_of_Uranus`, for: 'The rings' },
    { label: 'Wikipedia: Moons of Uranus', url: `${WIKI}Moons_of_Uranus`, for: 'The moons and their names' },
    { label: 'Wikipedia: Miranda', url: `${WIKI}Miranda_(moon)`, for: 'Verona Rupes' },
    { label: 'Wikipedia: Ariel', url: `${WIKI}Ariel_(moon)`, for: 'Ariel’s size, canyons and possible ocean' },
    { label: 'Wikipedia: Titania', url: `${WIKI}Titania_(moon)`, for: 'Messina Chasma and the possible ocean' },
    { label: 'Wikipedia: Exploration of Uranus', url: `${WIKI}Exploration_of_Uranus`, for: 'Voyager 2 and proposed missions' },
    { label: 'Wikipedia: Uranus Orbiter and Probe', url: `${WIKI}Uranus_Orbiter_and_Probe`, for: 'The proposed orbiter' },
    { label: 'Wikipedia: Tianwen-4', url: `${WIKI}Tianwen-4`, for: 'China’s plan' },
    { label: 'Daily Galaxy: Webb and the rings', url: 'https://dailygalaxy.com/2026/12/webb-something-unexpected-around-uranus/', for: 'Water ice in the rings and small moons' },
  ],
}

export default uranus
