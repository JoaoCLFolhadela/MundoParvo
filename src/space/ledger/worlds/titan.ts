import type { WorldLedger } from '../types'
import globe from '../photos/titan/globe.webp'

const WIKI = 'https://en.wikipedia.org/wiki/'

const titan: WorldLedger = {
  id: 'titan',
  name: 'Titan',
  line: 'Orange haze over rain, rivers and seas',
  updated: 'December 2026',
  hero: { src: globe, alt: 'Titan wrapped in orange haze' },
  tiles: [
    ['Size', '5,150 km'],
    ['Gravity', '0.14 g'],
    ['One lap', '15.9 days'],
    ['Temperature', '−179 °C'],
    ['From Saturn', '1.2 million km'],
    ['Found', '1655'],
  ],
  gravity: 0.14,
  facts: [
    'Titan is wider than the planet Mercury, but less than half as heavy.',
    'No other moon has a thick atmosphere.',
    'No spacecraft has landed farther from Earth than the one on Titan.',
    'Without the haze, Saturn would look more than ten times as wide as our Moon does from Earth.',
    'Sunlight should have used up all the methane in the air long ago, so something must be topping it up.',
    'Titan can be seen with a small telescope or strong binoculars, but never with the eye alone.',
    'Radio pictures from orbit saw through the haze and found surprisingly few impact craters.',
    'The liquid in Titan’s seas is mostly what we burn as natural gas.',
  ],
  about: [
    ['Circles', 'Saturn, always showing it the same face'],
    ['Air pressure', 'About 1.5 times Earth’s'],
    ['Daylight on the ground', 'About a thousandth of Earth’s'],
  ],
  // General physiology of breathing without oxygen
  unprotected:
    'You would not burst or boil, as the air presses hard enough. But there is no oxygen in it, so you would pass out within a minute or so, and the terrible cold would freeze you.',
  lifeIntro:
    'No life has been found on Titan. Its ground is far too cold for life as we know it, but it is rich in the chemistry that may come before life.',
  tabs: {
    geography: [
      {
        type: 'items',
        title: 'Record places',
        items: [
          { name: 'Kraken Mare', value: 'The largest sea', text: 'A sea of liquid methane and ethane near the north pole.' },
          { name: 'Ligeia Mare', value: 'About 200 m deep', text: 'The second largest sea, mostly methane, with some nitrogen and ethane.' },
          { name: 'Xanadu', value: 'As big as Australia', text: 'A bright region of hills, cut by valleys.' },
          { name: 'Sand seas', value: 'Dunes about 100 m high', text: 'Dark dunes around the equator, some over 100 km long. Their sand is made mostly of carbon-rich grains that probably fell from the sky.' },
          { name: 'Doom Mons', value: 'A possible ice volcano', text: 'A mountain beside a deep hollow and old flows. Whether Titan has volcanoes that erupt watery slush is still argued.' },
        ],
      },
      {
        type: 'inside',
        title: 'Inside Titan',
        // Models: a rocky centre about 3,400 km across in a moon of 2,575 km radius. How the ice above it is split is disputed
        layers: [
          { name: 'Ice and water', km: 875, colour: '#b9c4c9', text: 'A crust of frozen water, hard as rock. Below it was long thought to lie a hidden ocean, but a 2025 study of Cassini’s data points to thick slush with pockets of water.' },
          { name: 'Rocky core', km: 1700, colour: '#7d5f4a', text: 'A heart of rock.' },
        ],
      },
      {
        type: 'rows',
        title: 'The air near the ground',
        rows: [
          { label: 'Nitrogen', value: '95%' },
          { label: 'Methane', value: '4.9%', note: 'It forms clouds and falls as rain, much as water does on Earth.' },
          { label: 'Hydrogen', value: '0.1%' },
        ],
      },
    ],
    life: [
      {
        type: 'items',
        title: 'Clues',
        items: [
          { name: 'Building blocks', value: 'Made in the haze', text: 'Sunlight breaks up the gases high above and they join into complex carbon material. In laboratory copies of this air, parts of DNA and proteins have formed.' },
          { name: 'Water below', value: 'Under the ice', text: 'Liquid water deep down, whether an ocean or only pockets, might suit microbes.' },
          { name: 'Life in methane?', value: 'Only an idea', text: 'Some scientists wonder if a very different kind of life could use the lakes as we use water. None has ever been detected.' },
        ],
      },
    ],
    satellites: [
      {
        type: 'items',
        title: 'Visitors',
        items: [
          { name: 'Pioneer 11', value: '1979', text: 'The first to send pictures. Its readings showed Titan was very cold.' },
          { name: 'Voyager 1', value: '1980', text: 'It passed close and measured the air, but could not see the ground.' },
          { name: 'Voyager 2', value: '1981', text: 'It studied Titan from much farther off.' },
          { name: 'Cassini', value: '2004 to 2017', text: 'It orbited Saturn, flew past Titan more than 100 times and mapped its ground by radar.' },
        ],
      },
      {
        type: 'items',
        title: 'Still there',
        items: [
          { name: 'Huygens', value: 'Silent since 2005', text: 'It rests near a bright region called Adiri, among pebbles of water ice.' },
        ],
      },
      {
        type: 'items',
        title: 'Being built',
        items: [
          { name: 'Dragonfly', value: 'Launch in July 2028', text: 'A nuclear-powered drone with eight rotors. It is to land in dunes and fly up to 8 km at a time to new places.' },
        ],
      },
    ],
    exploration: [
      {
        type: 'timeline',
        title: 'The road to Titan',
        events: [
          { year: 1979, name: 'Pioneer 11', who: 'United States', outcome: 'worked', text: 'The first craft to reach the Saturn system.' },
          { year: 1980, name: 'Voyager 1', who: 'United States', outcome: 'worked', text: 'Its path was chosen for a close look at Titan.' },
          { year: 2004, name: 'Cassini', who: 'United States, Europe and Italy', outcome: 'worked', text: 'It arrived and began peering through the haze.' },
          { year: 2005, name: 'Huygens', who: 'Europe', outcome: 'worked', text: 'It parachuted down and sent data for about 90 minutes from the ground. A radio channel was never switched on, so half the pictures were lost.' },
          { year: 2007, name: 'Lakes confirmed', who: 'Cassini team', outcome: 'worked', text: 'The first proof of standing liquid on the surface.' },
          { year: 2034, name: 'Dragonfly', who: 'United States', outcome: 'coming', text: 'Due to arrive and become the first aircraft on Titan, with about three years of science planned.' },
        ],
      },
    ],
    stories: [
      {
        type: 'items',
        title: 'Finding and naming',
        items: [
          { name: 'Christiaan Huygens', value: '25 March 1655', text: 'The Dutch astronomer found it with a telescope he built with his brother, and simply called it Saturn’s moon.' },
          { name: 'The Titans', value: '1847', text: 'John Herschel named it after the family of gods who came before the Olympians in Greek myth.' },
          { name: 'First hint of air', value: '1900s', text: 'The Catalan astronomer Josep Comas i Solà noticed that the edges of its disc looked darker than the middle.' },
        ],
      },
      {
        type: 'items',
        title: 'The landing',
        items: [
          { name: 'A soft bump', value: '14 January 2005', text: 'Huygens hit about as hard as a ball dropped from 1 m, slid a little and wobbled to rest. A scientist likened the ground to a crème brûlée: a crust over something soft.' },
        ],
      },
      {
        type: 'items',
        title: 'In books',
        items: [
          { name: 'Novels', text: 'The Puppet Masters by Robert A. Heinlein (1951), The Sirens of Titan by Kurt Vonnegut (1959), The Game-Players of Titan by Philip K. Dick (1963), Imperial Earth by Arthur C. Clarke (1975) and Titan by Stephen Baxter (1997).' },
        ],
      },
    ],
  },
  sources: [
    { label: 'Wikipedia: Titan', url: `${WIKI}Titan_(moon)`, for: 'Figures, air, seas, land, inside, life, names and discovery' },
    { label: 'NASA JPL: Titan may not have a global ocean', url: 'https://www.jpl.nasa.gov/news/nasa-study-suggests-saturns-moon-titan-may-not-have-global-ocean/', for: 'The 2025 study of the inside' },
    { label: 'Wikipedia: Huygens', url: `${WIKI}Huygens_(spacecraft)`, for: 'The landing' },
    { label: 'Wikipedia: Cassini–Huygens', url: `${WIKI}Cassini%E2%80%93Huygens`, for: 'Cassini’s passes of Titan' },
    { label: 'Wikipedia: Dragonfly', url: `${WIKI}Dragonfly_(Titan_space_probe)`, for: 'The planned drone' },
    { label: 'Wikipedia: Saturn in fiction', url: `${WIKI}Saturn_in_fiction`, for: 'Books' },
  ],
}

export default titan
