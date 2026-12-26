import type { WorldLedger } from '../types'
import globe from '../photos/earth/globe.webp'
import earthrise from '../photos/earth/earthrise.webp'
import paleBlueDot from '../photos/earth/pale-blue-dot.webp'
import firstPhoto from '../photos/earth/first-photo.webp'

const WIKI = 'https://en.wikipedia.org/wiki/'

const earth: WorldLedger = {
  id: 'earth',
  name: 'Earth',
  line: 'A blue ocean world, and home',
  updated: 'December 2026',
  hero: { src: globe, alt: 'The whole Earth, seen from Apollo 17' },
  facts: [
    'The Earth is closest to the Sun in early January, in the middle of the northern winter.',
    'About 97% of all the water on Earth is salty.',
    'Standing on the equator, you are carried round at about 1,670 km an hour.',
    'The Earth bulges: it is about 43 km wider through the equator than from pole to pole.',
    'The summit farthest from the centre of the Earth is not Everest but Chimborazo, in Ecuador.',
    'The Moon’s pull raises tides in the solid ground too, by some tens of centimetres.',
    'The days are slowly getting longer, by about two thousandths of a second each century.',
    'Lightning flashes around the world about 44 times every second.',
    'Most of the seabed has still not been mapped in detail.',
  ],
  about: [
    ['Distance from the Sun', '150 million km'],
    ['Sunlight takes', '8 minutes 20 seconds to arrive'],
    ['Speed round the Sun', '30 km a second'],
    ['Age', 'About 4.5 billion years'],
    ['Covered by water', '71%'],
  ],
  // Said lightly: there is no suit to take off here
  unprotected:
    'Fine just as you are. Find dry land, dress for the weather and you can stay outside all your life: it is the one place known where no suit is needed.',
  lifeIntro:
    'The only world where life is known. It has been here for most of the planet’s history, from the deep sea floor to high in the air.',
  tabs: {
    geography: [
      {
        type: 'items',
        title: 'Record places',
        items: [
          { name: 'Mount Everest', value: '8,849 m high', text: 'The highest summit above sea level, on the border of Nepal and China.' },
          { name: 'Challenger Deep', value: 'About 10,900 m down', text: 'The deepest known spot in the sea, in the Mariana Trench of the western Pacific.' },
          { name: 'Pacific Ocean', value: 'The largest ocean', text: 'It is bigger than all the land on Earth put together.' },
          { name: 'Antarctic ice sheet', value: 'The largest ice', text: 'It holds most of the fresh water in the world.' },
          { name: 'Sahara', value: '9.2 million km²', text: 'The largest hot desert.' },
          { name: 'Dead Sea shore', value: 'Over 430 m below sea level', text: 'The lowest dry land in the open air, between Jordan, Israel and the West Bank.' },
        ],
      },
      {
        type: 'inside',
        title: 'Inside the Earth',
        // Rounded depths; the crust is from about 5 km thick under oceans to 70 km under mountains
        layers: [
          { name: 'Crust', km: 30, colour: '#8c6a45', text: 'The thin rocky skin, thinnest under the oceans and thickest under great mountains.' },
          { name: 'Mantle', km: 2860, colour: '#a5482c', text: 'Hot solid rock that creeps very slowly, carrying the plates of the surface with it.' },
          { name: 'Outer core', km: 2260, colour: '#e8922f', text: 'Liquid iron and nickel. Its churning makes the magnetic field.' },
          { name: 'Inner core', km: 1220, colour: '#f2d16b', text: 'A ball of solid metal, about as hot as the face of the Sun.' },
        ],
      },
      {
        type: 'rows',
        title: 'What the air is made of',
        // Dry air; water vapour varies with place and weather
        rows: [
          { label: 'Nitrogen', value: '78%' },
          { label: 'Oxygen', value: '21%' },
          { label: 'Argon', value: '0.9%' },
          { label: 'Carbon dioxide', value: '0.04%', note: 'Small, but it helps hold in warmth. It has risen by about half since factories began burning coal.' },
          { label: 'Water vapour', value: 'Up to 4%' },
        ],
      },
      {
        type: 'rows',
        title: 'Never still',
        rows: [
          { label: 'Continents drift', value: 'A few cm a year', note: 'About as fast as fingernails grow. Some 300 million years ago they were joined in one land, Pangaea.' },
          { label: 'Where quakes and volcanoes gather', value: 'Plate edges', note: 'The rim of the Pacific is the busiest, and is called the Ring of Fire.' },
        ],
      },
    ],
    life: [
      {
        type: 'items',
        title: 'Life so far',
        items: [
          { name: 'First traces', value: '3.5 billion years ago', text: 'Layered mounds and tiny fossils left by microbes. Some finds may be older still.' },
          { name: 'Oxygen arrives', value: '2.4 billion years ago', text: 'Microbes that live on sunlight slowly filled the air with the gas we breathe.' },
          { name: 'Onto the land', value: 'About 470 million years ago', text: 'Small plants led the way, and animals followed.' },
          { name: 'Great die-offs', value: 'Five big ones', text: 'The worst, about 252 million years ago, wiped out most kinds of life in the sea. The latest ended the large dinosaurs.' },
          { name: 'Kinds counted', value: 'About 2 million', text: 'Those that have been named. Many more are still unknown.' },
        ],
      },
    ],
    satellites: [
      {
        type: 'items',
        title: 'Natural moon',
        items: [
          { name: 'The Moon', value: '384,400 km away', text: 'About 3,475 km wide, it always shows us the same face and drifts about 3.8 cm farther off each year. Most likely it formed from the wreckage of a giant collision with the young Earth.', photo: { src: earthrise, alt: 'The Earth rising over the Moon' } },
        ],
      },
      {
        type: 'items',
        title: 'Some we have put up',
        items: [
          { name: 'International Space Station', value: 'Crewed since 2000', text: 'A laboratory run by the United States, Russia, Europe, Japan and Canada, with people aboard without a break.' },
          { name: 'Tiangong', value: 'Complete since 2022', text: 'China’s own space station.' },
          { name: 'Hubble', value: '1990', text: 'A telescope above the blur of the air, repaired and upgraded by visiting astronauts.' },
          { name: 'Landsat', value: 'Since 1972', text: 'A line of American satellites that has kept a picture record of the land for over half a century.' },
          { name: 'Vanguard 1', value: '1958', text: 'Long silent, it is the oldest human-made object still in orbit.' },
          { name: 'LAGEOS 1', value: '1976', text: 'A heavy ball covered in mirrors for lasers to bounce off. It should stay up for millions of years.' },
        ],
      },
    ],
    exploration: [
      {
        type: 'timeline',
        title: 'Seeing home from outside',
        events: [
          { year: 1946, name: 'First picture from space', who: 'United States', outcome: 'worked', text: 'A camera on a V-2 rocket built with captured German parts, fired from New Mexico. The film survived the crash.', photo: { src: firstPhoto, alt: 'The first picture of the Earth from space' } },
          { year: 1957, name: 'Sputnik 1', who: 'Soviet Union', outcome: 'worked', text: 'The first satellite, a beeping metal ball.' },
          { year: 1961, name: 'Vostok 1', who: 'Soviet Union', outcome: 'worked', text: 'Yuri Gagarin became the first person in space and went once round the Earth.' },
          { year: 1965, name: 'First spacewalk', who: 'Soviet Union', outcome: 'worked', text: 'Alexei Leonov floated outside his craft, and only just managed to get back in.' },
          { year: 1968, name: 'Earthrise', who: 'United States', outcome: 'worked', text: 'The crew of Apollo 8, the first to circle the Moon, photographed the Earth coming up over it.' },
          { year: 1969, name: 'Apollo 11', who: 'United States', outcome: 'worked', text: 'People stood on another world and looked back.' },
          { year: 1971, name: 'Salyut 1', who: 'Soviet Union', outcome: 'partly', text: 'The first space station. Its only resident crew died on the way home.' },
          { year: 1972, name: 'The Blue Marble', who: 'United States', outcome: 'worked', text: 'The crew of Apollo 17 took the famous picture of the whole lit globe.' },
          { year: 1990, name: 'Pale Blue Dot', who: 'United States', outcome: 'worked', text: 'Voyager 1 turned round, about 6 billion km away, and caught the Earth as a speck.', photo: { src: paleBlueDot, alt: 'The Earth as a tiny dot in a band of light' } },
          { year: 2015, name: 'DSCOVR', who: 'United States', outcome: 'worked', text: 'From 1.5 million km towards the Sun, its camera takes pictures of the sunlit side day after day.' },
          { year: 2026, name: 'Artemis II', who: 'United States and Canada', outcome: 'worked', text: 'Four people flew round the Moon and reached 406,771 km from home, farther than anyone before.' },
        ],
      },
    ],
    stories: [
      {
        type: 'items',
        title: 'Names and myths',
        items: [
          { name: 'Just the ground', text: '“Earth” comes from old Germanic words for soil and land.' },
          { name: 'Mother Earth', text: 'The Greeks called her Gaia and the Romans Terra. In the Andes she is Pachamama.' },
          { name: 'The symbol', value: '⊕', text: 'A circle with a cross inside, astronomers’ shorthand for the Earth.' },
        ],
      },
      {
        type: 'items',
        title: 'Finding our place',
        items: [
          { name: 'Measuring the globe', value: 'About 230 BC', text: 'Eratosthenes worked out the distance round the Earth from the shadows in two Egyptian towns.' },
          { name: 'Off the centre', value: '1543', text: 'Copernicus set out that the Earth goes round the Sun, not the other way about.' },
          { name: 'The overview effect', value: '1987', text: 'Frank White’s book named what many astronauts describe: seeing one small world with no borders drawn on it.' },
        ],
      },
    ],
  },
  sources: [
    { label: 'Wikipedia: Earth', url: `${WIKI}Earth`, for: 'Distance, speed, age, water, inside and Latin and Greek names' },
    { label: 'NASA: Earth fact sheet', url: 'https://nssdc.gsfc.nasa.gov/planetary/factsheet/earthfact.html', for: 'Orbit, shape and what the air is made of' },
    { label: 'NOAA Climate.gov: carbon dioxide', url: 'https://www.climate.gov/news-features/understanding-climate/climate-change-atmospheric-carbon-dioxide', for: 'The rise of carbon dioxide' },
    { label: 'Wikipedia: Extremes on Earth', url: `${WIKI}Extremes_on_Earth`, for: 'Record places' },
    { label: 'Wikipedia: History of life', url: `${WIKI}History_of_life`, for: 'First life, oxygen, the move to land and die-offs' },
    { label: 'Catalogue of Life: annual release', url: 'https://www.catalogueoflife.org/2025/07/09/annual-release', for: 'Named kinds of life' },
    { label: 'Wikipedia: Moon', url: `${WIKI}Moon`, for: 'The Moon' },
    { label: 'Wikipedia: International Space Station', url: `${WIKI}International_Space_Station`, for: 'The space station' },
    { label: 'Wikipedia: Tiangong space station', url: `${WIKI}Tiangong_space_station`, for: 'China’s station' },
    { label: 'Wikipedia: Hubble Space Telescope', url: `${WIKI}Hubble_Space_Telescope`, for: 'Hubble' },
    { label: 'Wikipedia: Landsat program', url: `${WIKI}Landsat_program`, for: 'Landsat' },
    { label: 'Wikipedia: Vanguard 1', url: `${WIKI}Vanguard_1`, for: 'The oldest object in orbit' },
    { label: 'Wikipedia: LAGEOS', url: `${WIKI}LAGEOS`, for: 'The mirror ball' },
    { label: 'Wikipedia: Timeline of first images of Earth from space', url: `${WIKI}Timeline_of_first_images_of_Earth_from_space`, for: 'Pictures of the Earth' },
    { label: 'Wikipedia: Pale Blue Dot', url: `${WIKI}Pale_Blue_Dot`, for: 'The picture from Voyager 1' },
    { label: 'Wikipedia: Deep Space Climate Observatory', url: `${WIKI}Deep_Space_Climate_Observatory`, for: 'DSCOVR' },
    { label: 'NASA: Artemis II crew return', url: 'https://www.nasa.gov/news-release/nasa-welcomes-record-setting-artemis-ii-moonfarers-back-to-earth/', for: 'Artemis II' },
    { label: 'Wikipedia: Earth symbol', url: `${WIKI}Earth_symbol`, for: 'The symbol' },
    { label: 'NOAA JetStream: the atmosphere', url: 'https://www.noaa.gov/jetstream/atmosphere', for: 'Water vapour' },
    { label: 'Etymonline: earth', url: 'https://www.etymonline.com/word/earth', for: 'The word' },
    { label: 'Wikipedia: Astronomical symbols', url: `${WIKI}Astronomical_symbols`, for: 'The symbol' },
    { label: 'Wikipedia: Challenger Deep', url: `${WIKI}Challenger_Deep`, for: 'The deepest sea' },
    { label: 'Wikipedia: Pacific Ocean', url: `${WIKI}Pacific_Ocean`, for: 'The largest ocean' },
    { label: 'Wikipedia: Antarctic ice sheet', url: `${WIKI}Antarctic_ice_sheet`, for: 'The largest ice' },
    { label: 'Wikipedia: Sahara', url: `${WIKI}Sahara`, for: 'The largest hot desert' },
    { label: 'Wikipedia: Ocean', url: `${WIKI}Ocean`, for: 'Salt water' },
    { label: 'Wikipedia: Earth tide', url: `${WIKI}Earth_tide`, for: 'Tides in the ground' },
    { label: 'Wikipedia: Lightning', url: `${WIKI}Lightning`, for: 'Lightning' },
    { label: 'NOAA: Seabed 2030', url: 'https://oceanservice.noaa.gov/news/jun22/seabed-2030.html', for: 'Mapping the seabed' },
    { label: 'Wikipedia: Plate tectonics', url: `${WIKI}Plate_tectonics`, for: 'Drifting continents' },
    { label: 'Wikipedia: Pangaea', url: `${WIKI}Pangaea`, for: 'Pangaea' },
    { label: 'Wikipedia: Ring of Fire', url: `${WIKI}Ring_of_Fire`, for: 'Quakes and volcanoes' },
    { label: 'Wikipedia: Mass extinction', url: `${WIKI}Mass_extinction`, for: 'Die-offs' },
    { label: 'Wikipedia: Sputnik 1', url: `${WIKI}Sputnik_1`, for: 'Sputnik' },
    { label: 'Wikipedia: Vostok 1', url: `${WIKI}Vostok_1`, for: 'Gagarin' },
    { label: 'Wikipedia: Alexey Leonov', url: `${WIKI}Alexey_Leonov`, for: 'The first spacewalk' },
    { label: 'Wikipedia: Apollo 8', url: `${WIKI}Apollo_8`, for: 'Earthrise' },
    { label: 'Wikipedia: Salyut 1', url: `${WIKI}Salyut_1`, for: 'The first space station' },
    { label: 'Wikipedia: V-2 No. 13', url: `${WIKI}V-2_No._13`, for: 'The first picture from space' },
    { label: 'Wikipedia: Eratosthenes', url: `${WIKI}Eratosthenes`, for: 'Measuring the globe' },
    { label: 'Wikipedia: Nicolaus Copernicus', url: `${WIKI}Nicolaus_Copernicus`, for: 'Copernicus' },
    { label: 'Wikipedia: Overview effect', url: `${WIKI}Overview_effect`, for: 'The overview effect' },
  ],
}

export default earth
