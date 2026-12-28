import type { WorldLedger } from '../types'
import globe from '../photos/enceladus/globe.webp'

const WIKI = 'https://en.wikipedia.org/wiki/'

const enceladus: WorldLedger = {
  id: 'enceladus',
  name: 'Enceladus',
  line: 'A bright ball of ice with an ocean inside',
  updated: 'December 2026',
  hero: { src: globe, alt: 'Saturn’s moon Enceladus seen from space' },
  tiles: [
    ['Size', '504 km'],
    ['Gravity', '0.012 g'],
    ['One lap', '1.4 days'],
    ['Temperature', '−198 °C at noon'],
    ['From Saturn', '238,000 km'],
    ['Found', '1789'],
  ],
  gravity: 0.0116,
  facts: [
    'Every second, about 200 kg of vapour and ice sprays out from around the south pole.',
    'More than 100 separate geysers have been counted.',
    'Some of the spray falls back as snow, which in places is now about 700 metres deep.',
    'It is so white that it throws back most of the sunlight that reaches it, which helps keep it bitterly cold.',
    'The spray is about four times brighter when Enceladus is farthest from Saturn, as the cracks are pulled open.',
    'The warmth coming out of the south pole is far more than scientists can easily explain.',
    'Its pull on Saturn’s magnetic field can be felt more than 500,000 km away.',
    'Places on Enceladus are named after people and places in The Thousand and One Nights.',
  ],
  about: [
    ['Goes round', 'Saturn, inside its faint E ring'],
    ['Facing Saturn', 'Always the same side'],
    ['In step with', 'Dione: two laps for each of Dione’s one'],
    ['Air', 'Only a trace'],
  ],
  // General physiology of near-vacuum exposure
  unprotected:
    'About 15 seconds before you passed out, because there is almost no air at all. Without rescue within a minute or two you would die.',
  lifeIntro:
    'No life has been found on Enceladus. It is one of the most promising places to look, because its ocean sprays samples of itself into space.',
  tabs: {
    geography: [
      {
        type: 'items',
        title: 'Places',
        items: [
          { name: 'Tiger stripes', value: 'Four long cracks', text: 'Near the south pole, each about 130 km long and 500 m deep. The jets come out of them. Their official names are Alexandria, Cairo, Baghdad and Damascus.' },
          { name: 'Old north', value: 'Full of craters', text: 'The north keeps the marks of many impacts, while the south has hardly any: its ground is far younger.' },
          { name: 'Great rifts', value: 'Up to 200 km long', text: 'Canyons 5 to 10 km wide and about 1 km deep.' },
          { name: 'Sarandib Planitia', value: 'A smooth plain', text: 'Young ground covered in low ridges and cracks.' },
        ],
      },
      {
        type: 'inside',
        title: 'Inside Enceladus',
        // Shell and ocean from the 2016 libration study (21-26 and 26-31 km); the core is what is left of the 252 km radius
        layers: [
          { name: 'Ice shell', km: 23, colour: '#dce8ee', text: 'Frozen water, much thinner under the south pole.' },
          { name: 'Ocean', km: 29, colour: '#4f8fb8', text: 'Salty liquid water wrapped all the way round.' },
          { name: 'Rocky core', km: 200, colour: '#8a6f5a', text: 'Loose, porous rock that water seeps through.' },
        ],
      },
      {
        type: 'rows',
        title: 'What the thin gas is made of',
        rows: [
          { label: 'Water vapour', value: '91%' },
          { label: 'Nitrogen', value: '4%' },
          { label: 'Carbon dioxide', value: '3.2%' },
          { label: 'Methane', value: '1.7%' },
        ],
      },
    ],
    life: [
      {
        type: 'items',
        title: 'Clues',
        items: [
          { name: 'A salty ocean', value: 'Liquid water', text: 'Salt in the sprayed ice shows that the water has been in touch with rock.' },
          { name: 'Hydrogen', value: 'Food for microbes', text: 'Probably made where hot water meets rock. Some microbes on Earth live by joining it with carbon dioxide.' },
          { name: 'Phosphates', value: '2023', text: 'With these, all six main chemical ingredients of life had been found.' },
          { name: 'Hydrogen cyanide', value: '2023', text: 'A starting point for building amino acids.' },
          { name: 'Organic molecules', value: '2025', text: 'A new look at old Cassini data found more kinds in freshly sprayed ice, so they seem to come from the ocean. They can form without life.' },
        ],
      },
    ],
    satellites: [
      {
        type: 'items',
        title: 'Spacecraft that visited',
        items: [
          { name: 'Voyager 1', value: '1980', text: 'Passed about 202,000 km away and saw a very bright surface.' },
          { name: 'Voyager 2', value: '1981', text: 'Came closer and showed that parts of the ground are young.' },
          { name: 'Cassini', value: '2005 to 2015', text: 'Made 23 planned flybys and flew through the spray. It was steered into Saturn in 2017, so it could never crash here carrying germs from Earth.' },
        ],
      },
      {
        type: 'items',
        title: 'Being planned',
        items: [
          { name: 'L4', value: 'Not yet approved', text: 'A European orbiter and lander. No spacecraft is on its way to Enceladus today.' },
        ],
      },
    ],
    exploration: [
      {
        type: 'timeline',
        title: 'The road to Enceladus',
        events: [
          { year: 1980, name: 'Voyager 1', who: 'United States', outcome: 'worked', text: 'The first pictures from a passing spacecraft.' },
          { year: 1981, name: 'Voyager 2', who: 'United States', outcome: 'worked', text: 'A sharper view revealed smooth plains and cracks.' },
          { year: 2005, name: 'Cassini finds the jets', who: 'United States, Europe and Italy', outcome: 'worked', text: 'Close passes showed water spraying from the south pole.' },
          { year: 2008, name: 'Into the spray', who: 'United States, Europe and Italy', outcome: 'worked', text: 'Cassini skimmed about 50 km above the ground and sampled the plume.' },
          { year: 2015, name: 'Deepest dive', who: 'United States, Europe and Italy', outcome: 'worked', text: 'A pass through the plume at 49 km picked up the hydrogen.' },
          // Proposed, not approved: launch about 2042, arrival in the 2050s
          { year: 2042, name: 'L4', who: 'Europe', outcome: 'coming', text: 'The planned launch, if approved. It would land in the 2050s.' },
        ],
      },
    ],
    stories: [
      {
        type: 'items',
        title: 'Names and myths',
        items: [
          { name: 'William Herschel', value: '1789', text: 'He spotted it with his giant new telescope in Slough, England.' },
          { name: 'A buried giant', text: 'In Greek myth Enceladus was a giant who fought the gods. Roman poets put him under Mount Etna, where his breath made the eruptions and his turning shook Sicily.' },
          { name: 'John Herschel', value: '1847', text: 'William’s son proposed the name, along with those of other moons of Saturn.' },
        ],
      },
      {
        type: 'items',
        title: 'In fiction',
        items: [
          { name: 'Buck Rogers', value: '1930s', text: 'The radio hero raced to save it from villains.' },
          { name: 'The Water Walls of Enceladus', value: '2016', text: 'A short story by Mercurio D. Rivera, written after the hidden ocean was found.' },
        ],
      },
    ],
  },
  sources: [
    { label: 'Wikipedia: Enceladus', url: `${WIKI}Enceladus`, for: 'Figures, surface, air, ocean, life clues, visits and names' },
    { label: 'Wikipedia: Tiger stripes', url: `${WIKI}Tiger_stripes_(Enceladus)`, for: 'The four cracks' },
    { label: 'Thomas and others 2016: libration', url: 'https://arxiv.org/pdf/1509.07555', for: 'Ice shell and ocean thickness' },
    { label: 'ScienceDaily: fresh organics', url: 'https://www.sciencedaily.com/releases/2025/10/251001092210.htm', for: 'The 2025 finding' },
    { label: 'Czech Academy of Sciences', url: 'https://www.avcr.cz/en/media/press-releases/Small-but-Mighty-The-Enceladus-Moon-Is-Flexing-with-Saturns-Magnetic-Field/', for: 'Reach in Saturn’s magnetic field' },
    { label: 'NASA: the moon with the plume', url: 'https://science.nasa.gov/missions/cassini/the-moon-with-the-plume/', for: 'Cassini’s flybys' },
    { label: 'ESA: end of Cassini', url: 'https://www.esa.int/Science_Exploration/Space_Science/Cassini-Huygens/Cassini_concludes_pioneering_mission_at_Saturn', for: 'The final plunge' },
    { label: 'Astronomy: ESA’s L4', url: 'https://www.astronomy.com/science/target-enceladus/', for: 'The planned European mission' },
    { label: 'ESA: L4 workshop', url: 'https://www.cosmos.esa.int/web/l4/l4-community-workshop-dec-2026', for: 'When L4 would land' },
    { label: 'Wikipedia: Enceladus (giant)', url: `${WIKI}Enceladus_(giant)`, for: 'The myth' },
    { label: 'Wikipedia: Saturn’s moons in fiction', url: `${WIKI}Saturn%27s_moons_in_fiction`, for: 'The 2016 story' },
    { label: 'Wikipedia (older copy): Saturn’s moons in fiction', url: 'https://ipfs.ssi.eecc.de/ipns/en.wikipedia-on-ipfs.org/wiki/Saturn%27s_moons_in_fiction', for: 'Buck Rogers' },
  ],
}

export default enceladus
