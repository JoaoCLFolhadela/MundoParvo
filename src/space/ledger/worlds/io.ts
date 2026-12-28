import type { WorldLedger } from '../types'
import globe from '../photos/io/globe.webp'

const WIKI = 'https://en.wikipedia.org/wiki/'

const io: WorldLedger = {
  id: 'io',
  name: 'Io',
  line: 'A yellow moon of Jupiter, forever erupting',
  updated: 'December 2026',
  hero: { src: globe, alt: 'Io seen from space' },
  facts: [
    'The ground on Io may rise and fall by as much as 100 m on each trip round Jupiter.',
    'No impact crater has been found on Io: its volcanoes keep burying the surface.',
    'About a tonne of gas is stripped from Io every second and swept off around Jupiter.',
    'Io works like a giant generator, driving an electric current of some 3 million amperes.',
    'Its link with Jupiter lights a glowing spot in the giant planet’s aurora.',
    'Nearly all of Io’s mountains were pushed up by squeezing of the crust, not built by volcanoes.',
    'Like our Moon, Io always keeps the same face towards its planet.',
    'When Io passes into Jupiter’s shadow, much of its thin air freezes onto the ground.',
  ],
  tiles: [
    ['Size', '3,640 km'],
    ['Gravity', '0.18 g'],
    ['One lap', '1.8 days'],
    ['Temperature', '−163 °C'],
    ['From Jupiter', '421,700 km'],
    ['Found', '1610'],
  ],
  gravity: 0.18,
  about: [
    ['Circles', 'Jupiter, closest of its four big moons'],
    ['Active volcanoes', 'Over 400'],
    ['Signal from Earth', '33 to 54 minutes, one way'],
    ['Air', 'Under a millionth as thick as Earth’s'],
  ],
  // General physiology of near-vacuum exposure; dose from Wikipedia (about 36 Sv a day at Io, 5 Sv over a few days is deadly)
  unprotected:
    'About 15 seconds before you passed out, because there is next to no air. Even in a sealed suit with too little shielding, the radiation would give you a deadly dose within hours.',
  lifeIntro: 'No life has been found, and Io is one of the least likely places to hold any.',
  tabs: {
    geography: [
      {
        type: 'items',
        title: 'Record places',
        items: [
          { name: 'Loki Patera', value: '202 km across', text: 'The largest volcanic hollow on Io, holding a lake of lava whose crust sinks and renews itself.' },
          { name: 'South Boösaule Montes', value: 'About 17.5 km high', text: 'The tallest mountain on Io, about twice the height of Everest.' },
          { name: 'Pele', value: 'Red ring', text: 'A volcano with a lava lake. Its plumes have painted a ring of sulphur more than 1,000 km wide.' },
          { name: 'The 2024 outburst', value: 'December 2024', text: 'Near the south pole, a huge area flared up at once, likely the strongest eruption ever recorded on Io.' },
        ],
      },
      {
        type: 'inside',
        title: 'Inside Io',
        // Models only. Crust: between 12 and 40 km. Core: 350 to 900 km, depending on how much sulphur it holds. Radius 1,821 km
        layers: [
          { name: 'Crust', km: 30, colour: '#cbb45c', text: 'A stiff shell of dark volcanic rock and sulphur.' },
          { name: 'Mantle', km: 1191, colour: '#9a4a2c', text: 'Hot rock, partly melted. An ocean of magma was once suspected, but Juno’s findings point to a mostly solid mantle.' },
          { name: 'Core', km: 600, colour: '#e8a33d', text: 'Iron, or iron mixed with sulphur. Its size is not well known.' },
        ],
      },
      {
        type: 'rows',
        title: 'What the air is made of',
        rows: [
          { label: 'Sulphur dioxide', value: 'Most of it', note: 'It comes from the volcanoes and from frost on the ground turning to gas in sunlight.' },
          { label: 'Other gases', value: 'Traces', note: 'Sulphur monoxide, sulphur, oxygen and table salt.' },
        ],
      },
      {
        type: 'items',
        title: 'Fire and frost',
        items: [
          { name: 'Why so hot', text: 'Europa and Ganymede keep Io’s path slightly oval, so Jupiter’s pull squeezes it by turns. The rubbing heats the inside.' },
          { name: 'Lava', value: 'Over 1,000 °C', text: 'Molten rock like basalt, in flows that can run for hundreds of kilometres.' },
          { name: 'Plumes', text: 'Umbrellas of gas and dust shoot hundreds of kilometres up.' },
          { name: 'Colours', text: 'Sulphur and its frost tint the plains yellow, white and red.' },
        ],
      },
    ],
    life: [
      {
        type: 'items',
        title: 'What stands against it',
        items: [
          { name: 'No water', text: 'Io has less water than any other known body in the Solar System.' },
          { name: 'Radiation', text: 'It orbits inside one of the fiercest radiation belts around Jupiter.' },
          { name: 'Restless ground', text: 'Fresh lava and falling sulphur keep covering the surface.' },
        ],
      },
    ],
    satellites: [
      {
        type: 'items',
        title: 'Working now or on the way',
        items: [
          { name: 'Juno', value: 'At Jupiter', text: 'Still working in December 2026. It has made the closest looks at Io in over twenty years.' },
          { name: 'Europa Clipper', value: '2030, on the way', text: 'Bound for Europa. It will not fly by Io, but may watch its volcanoes from afar.' },
          { name: 'Juice', value: '2031, on the way', text: 'Europe’s craft for the icy moons, due to keep an eye on Io’s eruptions from a distance.' },
        ],
      },
      {
        type: 'items',
        title: 'Been and gone',
        items: [
          { name: 'Galileo', value: 'Ended 2003', text: 'Flew close to Io several times, then was steered into Jupiter.' },
          { name: 'No lander', text: 'Nothing has ever orbited Io or touched down on it.' },
        ],
      },
    ],
    exploration: [
      {
        type: 'timeline',
        title: 'Visits to Io',
        events: [
          { year: 1973, name: 'Pioneer 10', who: 'United States', outcome: 'partly', text: 'The first to pass by. Its planned close-up pictures were lost to radiation.' },
          { year: 1974, name: 'Pioneer 11', who: 'United States', outcome: 'worked', text: 'It took the one good picture of Io from the pair.' },
          { year: 1979, name: 'Voyager 1', who: 'United States', outcome: 'worked', text: 'Linda Morabito spotted a plume in its pictures: the first active volcano seen beyond Earth.' },
          { year: 1979, name: 'Voyager 2', who: 'United States', outcome: 'worked', text: 'Four months later, it found the surface already changed.' },
          { year: 1995, name: 'Galileo', who: 'United States', outcome: 'worked', text: 'It revealed a large iron core and very hot lava, despite a faulty antenna and radiation troubles.' },
          { year: 2000, name: 'Cassini', who: 'United States and Europe', outcome: 'worked', text: 'On its way to Saturn, it watched Io from far off.' },
          { year: 2007, name: 'New Horizons', who: 'United States', outcome: 'worked', text: 'Passing on the way to Pluto, it filmed a great plume at Tvashtar.' },
          { year: 2023, name: 'Juno’s close passes', who: 'United States', outcome: 'worked', text: 'In December 2023 and February 2024 it flew about 1,500 km above the ground.' },
        ],
      },
    ],
    stories: [
      {
        type: 'items',
        title: 'Names and myths',
        items: [
          { name: 'The priestess', text: 'In Greek myth Io served the goddess Hera and was loved by Zeus. She was turned into a cow.' },
          { name: 'Who named it', value: '1614', text: 'Simon Marius used the name, following an idea of Johannes Kepler. It became common only in the 20th century.' },
          { name: 'Names on the ground', text: 'Places are named for gods of fire, thunder and the Sun, for the myth of Io, and for Dante’s Inferno.' },
        ],
      },
      {
        type: 'items',
        title: 'Seen from Earth',
        items: [
          { name: 'One dot, then two', value: '1610', text: 'On his first night Galileo saw Io and Europa as a single point of light. The next night he told them apart.' },
          { name: 'The speed of light', value: '1670s', text: 'Io’s eclipses came late when Earth was far away, showing that light takes time to travel.' },
          { name: 'A warning in time', value: '1979', text: 'Just before Voyager 1 arrived, three scientists predicted that tides would make Io melt inside.' },
        ],
      },
      {
        type: 'items',
        title: 'On page and screen',
        items: [
          { name: 'Stories', text: '“The Mad Moon” by Stanley G. Weinbaum (1935) and “The Very Pulse of the Machine” by Michael Swanwick (1998).' },
          { name: 'Films', text: 'Outland (1981), a western set in a mine on Io, and Io (2019).' },
        ],
      },
    ],
  },
  sources: [
    { label: 'Wikipedia: Io', url: `${WIKI}Io_(moon)`, for: 'Figures, inside, air, surface, mountains, missions and names' },
    { label: 'Wikipedia: Volcanism on Io', url: `${WIKI}Volcanism_on_Io`, for: 'Eruptions, lava and plumes' },
    { label: 'Wikipedia: Loki Patera', url: `${WIKI}Loki_Patera`, for: 'The lava lake' },
    { label: 'Wikipedia: exploration of Io', url: `${WIKI}Exploration_of_Io`, for: 'Missions' },
    { label: 'Wikipedia: exploration of Jupiter', url: `${WIKI}Exploration_of_Jupiter`, for: 'Radiation' },
    { label: 'Wikipedia: Juno', url: `${WIKI}Juno_(spacecraft)`, for: 'Juno’s state today' },
    { label: 'Wikipedia: Io (mythology)', url: `${WIKI}Io_(mythology)`, for: 'The myth' },
    { label: 'Wikipedia: Jupiter’s moons in fiction', url: `${WIKI}Jupiter%27s_moons_in_fiction`, for: 'Books and films' },
  ],
}

export default io
