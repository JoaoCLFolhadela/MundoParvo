import type { WorldLedger } from '../types'
import globe from '../photos/saturn/globe.webp'

const WIKI = 'https://en.wikipedia.org/wiki/'

const saturn: WorldLedger = {
  id: 'saturn',
  name: 'Saturn',
  line: 'A pale giant of gas inside bright rings of ice',
  updated: 'December 2026',
  hero: { src: globe, alt: 'Saturn and its rings seen from space' },
  facts: [
    'Saturn is less dense than water. It is the only planet of which that is true.',
    'It gives off two and a half times as much energy as it gets from the Sun.',
    'It spins so fast that it bulges: it is over a tenth wider at the equator than from pole to pole.',
    'Lightning on Saturn is about 1,000 times as powerful as lightning on Earth.',
    // Modelled, not measured
    'Deep inside, it may rain diamonds.',
    'Winds near the equator have been measured at 1,800 km an hour.',
    'About every 15 years the rings turn edge-on to Earth and all but vanish from view.',
    'Saturn is the farthest planet that is easy to see without a telescope.',
    'In 2026 astronomers reported a ten-sided wave of cloud around the south pole, seen by the Hubble telescope.',
    'Grains of ice from the rings are always raining down into the planet.',
  ],
  about: [
    ['Distance from the Sun', '1.43 billion km'],
    // Worked out from the closest and farthest distances of Saturn and Earth from the Sun
    ['Distance from Earth', '1.2 to 1.6 billion km'],
    // The distances above at the speed of light
    ['Signal from Earth', '68 to 91 minutes, one way'],
    ['Ground', 'None: there is no solid surface'],
  ],
  // General physiology: no oxygen, then rising pressure and heat with depth
  unprotected:
    'There is nothing to stand on and no oxygen to breathe, so high up you would pass out within seconds in the bitter cold. Your body would then fall for a long way, to be crushed and cooked deep inside.',
  lifeIntro:
    'No life is known on Saturn, and with no ground and no lasting place to settle, it is not expected. The search around here is on its moons, above all Enceladus and Titan.',
  tabs: {
    geography: [
      {
        type: 'items',
        title: 'The rings',
        items: [
          { name: 'What they are', value: 'Mostly water ice', text: 'Countless pieces, from specks of dust to lumps as big as a house, each on its own path round the planet. In most places they are only tens of metres thick or less.' },
          { name: 'B ring', value: 'The brightest', text: 'The widest, heaviest part of the main rings, so packed in places that hardly any light gets through.' },
          { name: 'A and C rings', value: 'Either side of B', text: 'A is the outer of the main rings, C the faint inner one.' },
          { name: 'Cassini Division', value: '4,800 km wide', text: 'The dark-looking gap between the A and B rings. It is not quite empty.' },
          { name: 'F ring', value: 'Found in 1979', text: 'A thin, restless strand just outside the main rings. A small moon, Prometheus, pulls kinks into it.' },
          { name: 'E ring', value: 'Very wide and faint', text: 'A haze of tiny ice grains, fed by the jets of the moon Enceladus.' },
          { name: 'Age', value: 'Not settled', text: 'Cassini’s measurements suggest under 100 million years, much younger than the planet. Some scientists argue they are as old as Saturn.' },
        ],
      },
      {
        type: 'items',
        title: 'Record places',
        items: [
          { name: 'The hexagon', value: 'North pole', text: 'A six-sided jet stream. Each side is longer than the Earth is wide.' },
          { name: 'South pole storm', value: 'As big as Earth', text: 'A whirlwind with a clear eye, locked over the pole.' },
          { name: 'Great White Spots', value: 'About every 30 years', text: 'Huge white storms that can be seen from Earth. The latest broke out in 2010 and spread right round the planet.' },
        ],
      },
      {
        type: 'inside',
        title: 'Inside Saturn',
        // Models, not measurements: the core reaches 60% of the mean radius (58,232 km) and the outer gas about 1,000 km
        layers: [
          { name: 'Gas', km: 1000, colour: '#e6d3a3', text: 'The clouds we see float near the top. There is no surface: the gas just grows thicker.' },
          { name: 'Liquid hydrogen', km: 22300, colour: '#c9a46a', text: 'Hydrogen and helium squeezed into liquid. Deeper down the hydrogen behaves like a metal, which is thought to make the magnetic field.' },
          { name: 'Fuzzy core', km: 34900, colour: '#8f6b45', text: 'Rock and ice mixed into the hydrogen, thickening towards the middle with no sharp edge. It reaches 11,700 °C.' },
        ],
      },
      {
        type: 'rows',
        title: 'What the air is made of',
        rows: [
          { label: 'Hydrogen', value: '96%' },
          { label: 'Helium', value: '3%' },
          { label: 'Methane, ammonia and others', value: 'Traces' },
        ],
      },
      {
        type: 'rows',
        title: 'Clouds, from the top down',
        rows: [
          { label: 'Ammonia ice', value: 'Highest', note: 'These crystals give the planet its pale yellow colour.' },
          { label: 'Ammonium hydrosulfide', value: 'Middle' },
          { label: 'Water', value: 'Lowest', note: 'Ice higher up, and droplets lower down where it is warmer.' },
        ],
      },
    ],
    life: [
      {
        type: 'items',
        title: 'Where to look instead',
        items: [
          { name: 'Enceladus', value: 'A hidden ocean', text: 'Its jets throw salty water into space, and Cassini found most of what some microbes live on.' },
          { name: 'Titan', value: 'Rich chemistry', text: 'Thick air and lakes of liquid gas make it a place to study the steps that come before life.' },
        ],
      },
    ],
    satellites: [
      {
        type: 'items',
        title: 'Natural moons',
        items: [
          { name: 'Titan', text: 'The largest, wrapped in orange haze.' },
          { name: 'Rhea', text: 'The second largest, icy and covered in craters.' },
          { name: 'Iapetus', text: 'One side pitch black, the other almost as bright as snow.' },
          { name: 'Dione', text: 'Old craters, crossed by long cracks.' },
          { name: 'Tethys', text: 'Almost all water ice, split by a vast canyon.' },
          { name: 'Enceladus', text: 'Small, bright and spraying water into space.' },
          { name: 'Mimas', text: 'One giant crater, and an ocean under the ice.' },
          { name: 'Ring moons', text: 'Small moons that travel by or inside the rings, clearing gaps and holding edges in place.' },
        ],
      },
      {
        type: 'items',
        title: 'Silent, but still there',
        items: [
          { name: 'Huygens', value: 'On Titan since 2005', text: 'Europe’s lander. It sent data for about 90 minutes after touching down.' },
        ],
      },
    ],
    exploration: [
      {
        type: 'timeline',
        title: 'The road to Saturn',
        events: [
          { year: 1979, name: 'Pioneer 11', who: 'United States', outcome: 'worked', text: 'The first visit, about 21,000 km above the clouds. It showed the way was safe for those behind.' },
          { year: 1980, name: 'Voyager 1', who: 'United States', outcome: 'worked', text: 'Sharp pictures of the rings and a close pass by Titan, which then flung it up out of the planets’ path.' },
          { year: 1981, name: 'Voyager 2', who: 'United States', outcome: 'worked', text: 'Its camera platform jammed for a while and some pictures were lost. It went on to Uranus.' },
          { year: 2004, name: 'Cassini', who: 'United States, Europe and Italy', outcome: 'worked', text: 'Launched in 1997, it became the first craft to orbit Saturn.' },
          { year: 2005, name: 'Huygens', who: 'Europe', outcome: 'worked', text: 'Carried by Cassini, it made the first landing on a moon in the outer Solar System.' },
          { year: 2017, name: 'Cassini’s last dive', who: 'United States, Europe and Italy', outcome: 'worked', text: 'After 22 loops between the planet and its rings, it was sent in to burn up, so it could never crash on a moon that might hold life.' },
          { year: 2034, name: 'Dragonfly', who: 'United States', outcome: 'coming', text: 'A flying lander with eight rotors, to hop around Titan. It is due to set off in July 2028.' },
        ],
      },
    ],
    stories: [
      {
        type: 'items',
        title: 'Names and myths',
        items: [
          { name: 'The god of sowing', text: 'The Romans named it for Saturn, god of farming and wealth and father of Jupiter, and matched him with the Greek Cronus.' },
          { name: 'Saturday and Saturnalia', text: 'Saturday is Saturn’s day. Each December the Romans held his festival, with feasting, presents and masters and slaves swapping roles.' },
          { name: 'Other skies', text: 'In China and Japan it is the “earth star”. In Hindu astrology it is Shani, who judges people by their deeds.' },
          { name: 'The symbol', value: '♄', text: 'It began as a short way of writing Cronus in Greek. A cross was added in the 16th century.' },
        ],
      },
      {
        type: 'items',
        title: 'The puzzle of the rings',
        items: [
          { name: 'Galileo’s “ears”', value: '1610', text: 'His small telescope showed what looked like two companions. In 1612 they vanished, and he asked if Saturn had swallowed his children.' },
          { name: 'A ring', value: '1655', text: 'Christiaan Huygens worked out that a thin, flat ring circles the planet without touching it.' },
          { name: 'Not one solid piece', value: '1859', text: 'James Clerk Maxwell showed that a solid ring would break up, so it must be made of many small bodies.' },
        ],
      },
      {
        type: 'items',
        title: 'On page and screen',
        items: [
          { name: 'Books', text: 'Voltaire’s Micromégas (1752), Kurt Vonnegut’s The Sirens of Titan (1959) and Ben Bova’s Saturn (2003).' },
          { name: 'Films', text: 'Silent Running (1972) keeps Earth’s last forests in space near Saturn.' },
        ],
      },
    ],
  },
  sources: [
    { label: 'Wikipedia: Saturn', url: `${WIKI}Saturn`, for: 'Distances, inside, air, clouds, storms, names and facts' },
    { label: 'Wikipedia: Rings of Saturn', url: `${WIKI}Rings_of_Saturn`, for: 'The rings, their age and their discovery' },
    { label: 'Wikipedia: Saturn’s hexagon', url: `${WIKI}Saturn%27s_hexagon`, for: 'The hexagon' },
    { label: 'Wikipedia: Great White Spot', url: `${WIKI}Great_White_Spot`, for: 'The great storms' },
    { label: 'Wikipedia: Moons of Saturn', url: `${WIKI}Moons_of_Saturn`, for: 'The moons' },
    { label: 'Wikipedia: Exploration of Saturn', url: `${WIKI}Exploration_of_Saturn`, for: 'Missions' },
    { label: 'Wikipedia: Pioneer 11', url: `${WIKI}Pioneer_11`, for: 'The first flyby' },
    { label: 'Wikipedia: Cassini–Huygens', url: `${WIKI}Cassini%E2%80%93Huygens`, for: 'Cassini and its last dive' },
    { label: 'Wikipedia: Huygens', url: `${WIKI}Huygens_(spacecraft)`, for: 'The Titan landing' },
    { label: 'Wikipedia: Dragonfly', url: `${WIKI}Dragonfly_(Titan_space_probe)`, for: 'The Titan rotorcraft' },
    { label: 'Wikipedia: Saturn (mythology)', url: `${WIKI}Saturn_(mythology)`, for: 'The god and his festival' },
    { label: 'Wikipedia: Saturn in fiction', url: `${WIKI}Saturn_in_fiction`, for: 'Books and films' },
  ],
}

export default saturn
