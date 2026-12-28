import type { WorldLedger } from '../types'
import globe from '../photos/europa/globe.webp'

const WIKI = 'https://en.wikipedia.org/wiki/'

const europa: WorldLedger = {
  id: 'europa',
  name: 'Europa',
  line: 'A shell of cracked ice over a hidden ocean',
  updated: 'December 2026',
  hero: { src: globe, alt: 'Europa seen from space' },
  tiles: [
    ['Size', '3,120 km'],
    ['Gravity', '0.13 g'],
    ['One lap', '3.6 days'],
    // About 110 K at the equator and 50 K at the poles
    ['Temperature', '−160 to −220 °C'],
    ['From Jupiter', '671,000 km'],
    ['Found', '1610'],
  ],
  gravity: 0.134,
  facts: [
    'Europa may hold two to three times as much water as all of Earth’s oceans.',
    'It is thought to be the smoothest solid object known in the Solar System.',
    'Its surface is young: mostly 20 to 180 million years old.',
    'It keeps the same face turned towards Jupiter.',
    'The ice reflects so much sunlight that Europa is one of the brightest of all moons.',
    'Jupiter’s pull flexes Europa as it goes round, and that warms the inside.',
    'The crater Pwyll is about 26 km wide, but the debris it threw out can be traced for hundreds of kilometres.',
    'Europa is a little smaller than our Moon.',
  ],
  about: [
    ['Air', 'Next to none'],
    ['Surface', 'Water ice'],
    ['Ocean', 'Likely, under the ice'],
  ],
  // Near-vacuum exposure; about 5.4 sieverts of radiation a day at the surface
  unprotected:
    'About 15 seconds before you passed out, because there is next to no air. The radiation is fierce too: a single day of it on the surface could kill you, even in a suit that let you breathe.',
  lifeIntro:
    'No life has been found. Still, Europa is one of the best places to look, because its ocean may have had water, warmth and useful chemicals for a very long time.',
  tabs: {
    geography: [
      {
        type: 'items',
        title: 'Marks on the ice',
        items: [
          { name: 'Dark lines', value: 'Some over 20 km wide', text: 'Long streaks and ridges crisscross the whole moon, where the ice has cracked and shifted.' },
          { name: 'Chaos terrain', text: 'Jumbles of broken ice blocks. Some think warmth or water from below melted through, but this is disputed.' },
          { name: 'Conamara Chaos', value: 'Peaks up to 250 m', text: 'A well-known patch of this jumble, where rafts of ice seem to have drifted and refrozen.' },
          { name: 'Pwyll', value: 'A young crater', text: 'Bright rays of fresh ice spread out around it.' },
        ],
      },
      {
        type: 'inside',
        title: 'Inside Europa',
        // Middle values of modelled ranges: ice 10 to 30 km, about 100 km of water in all, core radius 180 to 680 km
        layers: [
          { name: 'Ice shell', km: 20, colour: '#d8d2c2', text: 'A hard crust of frozen water. How thick it is remains argued over.' },
          { name: 'Ocean', km: 80, colour: '#3f7fa6', text: 'Salty water, given away by the way it disturbs Jupiter’s magnetism.' },
          { name: 'Rock', km: 1030, colour: '#8a6a52', text: 'A rocky mantle that may form the sea floor.' },
          { name: 'Core', km: 430, colour: '#c9a35a', text: 'Probably iron.' },
        ],
      },
      {
        type: 'rows',
        title: 'The thin air',
        rows: [
          { label: 'Mostly', value: 'Oxygen', note: 'Radiation breaks up the surface ice. The lighter hydrogen escapes and some oxygen stays.' },
          { label: 'Pressure', value: 'A millionth of a millionth of Earth’s' },
          { label: 'Water plumes', value: 'Not confirmed', note: 'The Hubble telescope saw hints of jets of water, but a 2026 study found no sign of water vapour bunched in any one spot.' },
        ],
      },
    ],
    life: [
      {
        type: 'items',
        title: 'Clues',
        items: [
          { name: 'Liquid water', value: 'Under the ice', text: 'The ocean is thought to touch rock, which could feed it with minerals.' },
          { name: 'Food for microbes', text: 'Oxygen made at the surface may work its way down through the ice and give living things a source of energy.' },
          { name: 'Sea vents', text: 'On Earth, hot vents on the dark sea floor support whole communities. Europa might have something similar, though a 2026 study suggests its sea floor is quiet today.' },
          { name: 'Salt', value: 'On the surface', text: 'Signs of table salt hint at what the water below may contain.' },
        ],
      },
    ],
    satellites: [
      {
        type: 'items',
        title: 'Spacecraft that came close',
        items: [
          { name: 'Galileo', value: '1990s', text: 'It flew past again and again, at times about 200 km above the ice.' },
          { name: 'Juno', value: '2022', text: 'One pass about 350 km up, with sharp new pictures.' },
        ],
      },
      {
        type: 'items',
        title: 'On the way',
        items: [
          { name: 'Europa Clipper', value: '2030, on the way', text: 'An American craft that will orbit Jupiter and dive past Europa 49 times, starting in 2031. It flew past Earth for speed in December 2026.' },
          { name: 'Juice', value: '2031, on the way', text: 'A European craft that planned two passes in 2032. They may be cancelled for fear of radiation damage, with a decision due in early 2027.' },
        ],
      },
    ],
    exploration: [
      {
        type: 'timeline',
        title: 'The road to Europa',
        events: [
          { year: 1973, name: 'Pioneer 10', who: 'United States', outcome: 'worked', text: 'The first close-up pictures, still too distant to show much.' },
          { year: 1979, name: 'Voyager 1 and 2', who: 'United States', outcome: 'worked', text: 'They revealed a bright, cracked face of ice.' },
          { year: 1995, name: 'Galileo', who: 'United States', outcome: 'worked', text: 'It found the best evidence for the ocean. In 2003 it was crashed into Jupiter so that it could never hit Europa and carry germs there.' },
          { year: 2007, name: 'New Horizons', who: 'United States', outcome: 'worked', text: 'It took pictures on its way to Pluto.' },
          { year: 2022, name: 'Juno', who: 'United States', outcome: 'worked', text: 'The first close pass in over twenty years.' },
          { year: 2030, name: 'Europa Clipper', who: 'United States', outcome: 'coming', text: 'Launched in 2024, to judge whether the moon could support life.' },
          { year: 2031, name: 'Juice', who: 'Europe', outcome: 'coming', text: 'Launched in 2023. Its main goal is Ganymede.' },
        ],
      },
    ],
    stories: [
      {
        type: 'items',
        title: 'Names and myths',
        items: [
          { name: 'Europa and the bull', text: 'A Phoenician princess whom Zeus, disguised as a white bull, carried across the sea to Crete. There she became the mother of King Minos.' },
          { name: 'Who named it', value: '1610s', text: 'Galileo found the moon. The name was put forward by a rival astronomer, Simon Marius.' },
          { name: 'A poem on board', text: 'Europa Clipper carries Ada Limón’s “In Praise of Mystery”, engraved in her handwriting, along with more than 2.6 million names.' },
        ],
      },
      {
        type: 'items',
        title: 'On page and screen',
        items: [
          { name: '2010: Odyssey Two', value: '1982', text: 'In Arthur C. Clarke’s novel, life swims under the ice and humans are warned: “Attempt no landing there.”' },
          { name: 'More tales', text: 'Redemption Cairn by Stanley G. Weinbaum (1936), Cold as Ice by Charles Sheffield (1992) and the film Europa Report (2013).' },
        ],
      },
    ],
  },
  sources: [
    { label: 'Wikipedia: Europa', url: `${WIKI}Europa_(moon)`, for: 'Figures, surface, ice, ocean, air, plumes and life clues' },
    { label: 'Wikipedia: exploration of Europa', url: `${WIKI}Exploration_of_Europa`, for: 'Missions' },
    { label: 'Wikipedia: Europa Clipper', url: `${WIKI}Europa_Clipper`, for: 'Europa Clipper, Galileo’s passes and the poem' },
    { label: 'NASA: Europa Clipper blog', url: 'https://science.nasa.gov/blogs/europa-clipper/2026/12/', for: 'The Earth flyby' },
    { label: 'Wikipedia: Jupiter Icy Moons Explorer', url: `${WIKI}Jupiter_Icy_Moons_Explorer`, for: 'Juice' },
    { label: 'Wikipedia: Galileo', url: `${WIKI}Galileo_(spacecraft)`, for: 'The end of Galileo' },
    { label: 'arXiv: inside Europa', url: 'https://arxiv.org/html/2403.01336v1', for: 'The size of the core' },
    { label: 'NASA JPL: Pwyll crater', url: 'https://www.jpl.nasa.gov/images/pia00586-pwyll-crater-on-europa/', for: 'The crater Pwyll' },
    { label: 'Wikipedia: Europa (consort of Zeus)', url: `${WIKI}Europa_(consort_of_Zeus)`, for: 'The myth' },
    { label: 'Wikipedia: Europa in fiction', url: `${WIKI}Europa_in_fiction`, for: 'Books and films' },
    { label: 'Wikipedia: 2010: Odyssey Two', url: `${WIKI}2010:_Odyssey_Two`, for: 'Clarke’s novel' },
  ],
}

export default europa
