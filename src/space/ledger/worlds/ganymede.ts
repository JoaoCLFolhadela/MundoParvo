import type { WorldLedger } from '../types'
import globe from '../photos/ganymede/globe.webp'

const WIKI = 'https://en.wikipedia.org/wiki/'

const ganymede: WorldLedger = {
  id: 'ganymede',
  name: 'Ganymede',
  line: 'The biggest moon there is, made of rock and ice',
  updated: 'December 2026',
  hero: { src: globe, alt: 'Ganymede seen from space' },
  facts: [
    'Ganymede is wider than the planet Mercury, yet has less than half its mass.',
    'It is more than twice as heavy as our Moon.',
    'Its hidden ocean may hold more water than all the oceans of Earth.',
    'Each time Ganymede goes round once, Europa goes round twice and Io four times.',
    'A Chinese astronomer, Gan De, may have spotted it without a telescope in 365 BC.',
    'Its thin air glows with auroras, brightest about halfway from the equator to each pole.',
    'In the middle of some craters near the poles, the Sun never rises high enough to shine in.',
    'No other icy moon has so many known craters with bright rays splashed around them.',
  ],
  tiles: [
    ['Size', '5,270 km'],
    ['Gravity', '0.15 g'],
    ['One lap', '7.2 days'],
    ['Temperature', '−163 °C'],
    ['Distance from Jupiter', '1.07 million km'],
    ['Found', '1610'],
  ],
  gravity: 0.146,
  about: [
    ['Distance from the Sun', '778 million km'],
    ['Signal from Earth', '33 to 54 minutes, one way'],
    ['Air', 'Very thin, mostly oxygen'],
    ['Face to Jupiter', 'Always the same side'],
  ],
  // General physiology of near-vacuum exposure; radiation dose from Wikipedia
  unprotected:
    'About 15 seconds before you passed out, because there is next to no air. Radiation is a slower danger: the dose on the ground would make a person badly ill, or kill them, within two months.',
  lifeIntro:
    'No life has been found. The interest lies in a salty ocean buried deep under the ice, out of reach of any craft so far.',
  tabs: {
    geography: [
      {
        type: 'items',
        title: 'The face of it',
        items: [
          { name: 'Dark land', value: 'About a third', text: 'Very old, rugged and crowded with craters. Galileo Regio is one of these dark plains.' },
          { name: 'Bright grooved land', value: 'About two thirds', text: 'Younger ice, lined with long ridges and grooves, probably made as the crust cracked and stretched.' },
          { name: 'Frosty poles', text: 'A very thin frost reaches from each pole about halfway to the equator, giving those parts a whiter, bluer look.' },
          { name: 'Ghost craters', text: 'The ice slowly flows, so some old craters have sagged almost flat and left only pale patches.' },
          { name: 'Crater chains', text: 'Rows of craters, probably left by comets that Jupiter’s pull had torn into pieces.' },
        ],
      },
      {
        type: 'inside',
        title: 'Inside Ganymede',
        // Rounded from the ocean floor at about 800 km down and a core of up to 500 km in radius; both are modelled
        layers: [
          { name: 'Ice and water', km: 800, colour: '#b9cdd6', text: 'An icy crust over salty water, perhaps stacked in several layers with other kinds of ice between.' },
          { name: 'Rocky mantle', km: 1332, colour: '#8a6f5a', text: 'A thick shell of rock around the core.' },
          { name: 'Iron core', km: 500, colour: '#e8a33d', text: 'Liquid metal whose churning is thought to make the moon’s own magnetic field.' },
        ],
      },
      {
        type: 'rows',
        title: 'Air and magnetism',
        rows: [
          { label: 'Main gas', value: 'Oxygen', note: 'Radiation splits the surface ice. The lighter hydrogen escapes faster, leaving oxygen behind.' },
          { label: 'Also there', value: 'Hydrogen and water vapour', note: 'The water vapour was reported in 2021.' },
          { label: 'Magnetic field', value: 'Its own', note: 'The only moon known to make one. It forms a small bubble inside Jupiter’s far larger one.' },
        ],
      },
    ],
    life: [
      {
        type: 'items',
        title: 'Clues',
        items: [
          { name: 'The buried ocean', value: '2015', text: 'The Galileo craft found the first signs of it. The Hubble telescope later backed them up by watching the auroras.' },
          { name: 'Salts on the ground', text: 'The Juno probe detected salts and other compounds that may have come up from the water below long ago.' },
          { name: 'Water on rock', text: 'Where water touches rock, chemistry that life could use may happen. It is not settled whether the ocean reaches the rock here.' },
          { name: 'The oxygen', value: 'Not a sign', text: 'Unlike much of Earth’s, it is not made by living things.' },
        ],
      },
    ],
    satellites: [
      {
        type: 'items',
        title: 'On the way',
        items: [
          { name: 'Europa Clipper', value: 'From 2030', text: 'An American craft bound for Europa, with four close passes of Ganymede planned.' },
          { name: 'Juice', value: 'In orbit in 2034', text: 'A European craft meant to circle Ganymede, mapping its ice, probing for the ocean and studying its magnetic field. At the end it is to come down on the surface.' },
        ],
      },
      {
        type: 'items',
        title: 'Working nearby',
        items: [
          { name: 'Juno', value: 'Since 2016', text: 'An American orbiter of Jupiter that has visited this moon along the way. Its mission now runs to 2028.' },
        ],
      },
    ],
    exploration: [
      {
        type: 'timeline',
        title: 'Visits to Ganymede',
        events: [
          { year: 1973, name: 'Pioneer 10', who: 'United States', outcome: 'worked', text: 'The first craft to pass, from far off.' },
          { year: 1974, name: 'Pioneer 11', who: 'United States', outcome: 'worked', text: 'A second distant pass.' },
          { year: 1979, name: 'Voyager 1', who: 'United States', outcome: 'worked', text: 'The first clear look at the grooves. The Voyagers also showed it is bigger than Saturn’s Titan.' },
          { year: 1979, name: 'Voyager 2', who: 'United States', outcome: 'worked', text: 'It pictured the side that faces away from Jupiter.' },
          { year: 1996, name: 'Galileo', who: 'United States', outcome: 'worked', text: 'Six close passes up to 2000, one just 264 km up. It discovered the magnetic field.' },
          { year: 2000, name: 'Cassini', who: 'United States and Europe', outcome: 'worked', text: 'A very distant view on the way to Saturn.' },
          { year: 2007, name: 'New Horizons', who: 'United States', outcome: 'worked', text: 'It mapped heights and materials while heading for Pluto.' },
          { year: 2021, name: 'Juno', who: 'United States', outcome: 'worked', text: 'A pass about 1,000 km up, the closest since Galileo.' },
          { year: 2030, name: 'Europa Clipper', who: 'United States', outcome: 'coming', text: 'Launched in 2024.' },
          { year: 2034, name: 'Juice', who: 'Europe', outcome: 'coming', text: 'Launched in 2023. It would be the first craft to orbit a moon other than ours.' },
        ],
      },
    ],
    stories: [
      {
        type: 'items',
        title: 'Names and myths',
        items: [
          { name: 'The cup-bearer', text: 'In Greek myth, Ganymede was a handsome Trojan youth whom Zeus carried off, in some tellings as an eagle, to pour drinks for the gods.' },
          { name: 'Among the stars', text: 'Some versions say Zeus set him in the sky as Aquarius, the water carrier.' },
          { name: 'Naming the moon', text: 'Simon Marius, who also saw it in 1610, gave it this name after a suggestion by Johannes Kepler. It came into common use only in the mid-1900s.' },
          { name: 'Medicean stars', text: 'Galileo’s own name for the four big moons, honouring the Medici family.' },
        ],
      },
      {
        type: 'items',
        title: 'On the page',
        items: [
          { name: 'Books', text: 'A Honeymoon in Space by George Griffith (1901), with domed cities; Farmer in the Sky by Robert A. Heinlein (1950), where the moon is made fit for farming; Three Worlds to Conquer by Poul Anderson (1964); and Jupiter Project by Gregory Benford (1975).' },
        ],
      },
    ],
  },
  sources: [
    { label: 'Wikipedia: Ganymede', url: `${WIKI}Ganymede_(moon)`, for: 'Figures, surface, inside, air, ocean, visits and name' },
    { label: 'Wikipedia: Jupiter Icy Moons Explorer', url: `${WIKI}Jupiter_Icy_Moons_Explorer`, for: 'Juice' },
    { label: 'Wikipedia: Juno', url: `${WIKI}Juno_(spacecraft)`, for: 'The Juno mission' },
    { label: 'Wikipedia: Ganymede (mythology)', url: `${WIKI}Ganymede_(mythology)`, for: 'The myth' },
    { label: 'Wikipedia: Jupiter’s moons in fiction', url: `${WIKI}Jupiter%27s_moons_in_fiction`, for: 'Books' },
  ],
}

export default ganymede
