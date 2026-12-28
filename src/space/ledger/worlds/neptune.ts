import type { WorldLedger } from '../types'
import globe from '../photos/neptune/globe.webp'

const WIKI = 'https://en.wikipedia.org/wiki/'

const neptune: WorldLedger = {
  id: 'neptune',
  name: 'Neptune',
  line: 'A pale blue giant of wind and ice',
  updated: 'December 2026',
  hero: { src: globe, alt: 'Neptune seen from space' },
  facts: [
    'Galileo drew Neptune in December 1612 and again a month later, taking it for a star.',
    'You cannot see Neptune with the naked eye. Strong binoculars or a telescope are needed.',
    'Neptune gives off about 2.6 times as much energy as it gets from the Sun, and nobody knows for sure why.',
    'Neptune leans much as Earth does, so it has seasons. Each one lasts about 40 years.',
    'In July 2011, Neptune finished its first trip round the Sun since it was discovered.',
    'Its magnetic field is tipped 47 degrees from the axis it spins on, and does not even start at the centre.',
    'Deep inside, the pressure may split methane apart and send diamonds falling like hail.',
    'The rich deep blue of the famous 1989 pictures was boosted. To the eye, Neptune is only a little bluer than Uranus.',
    'Voyager 2 picked up the radio crackle of about 60 lightning flashes on Neptune.',
    'Neptune’s pull shapes the Kuiper belt, the wide ring of small icy worlds beyond it.',
  ],
  about: [
    ['Distance from the Sun', '4.5 billion km'],
    // Worked out from the two orbits
    ['Distance from Earth', '4.3 to 4.7 billion km'],
    ['Signal from Earth', 'About 4 hours, one way'],
    ['Weight', '17 Earths'],
  ],
  // General physiology of breathing gas with no oxygen
  unprotected:
    'There is nothing to stand on, and no oxygen: a few breaths high in the clouds would knock you out. You would sink, frozen at first, then crushed and cooked in the depths.',
  lifeIntro:
    'No life has been found at Neptune, and the planet itself is a very unlikely home. The more hopeful place is its big moon Triton.',
  tabs: {
    geography: [
      {
        type: 'items',
        title: 'Weather records',
        items: [
          { name: 'The fastest winds', value: 'Up to 2,100 km/h', text: 'Most of them blow against the way the planet spins.' },
          { name: 'Great Dark Spot', value: '1989', text: 'A storm about as big as Earth, seen by Voyager 2. By 1994 it had vanished.' },
          { name: 'Scooter', value: '1989', text: 'A bright patch of cloud that raced round faster than the Great Dark Spot.' },
          { name: 'New dark spots', value: '2018', text: 'Fresh ones keep forming. A large one was studied in the north, with a smaller companion.' },
        ],
      },
      {
        type: 'inside',
        title: 'Inside Neptune',
        // Model values, not measured: the gas is taken as 15% of the radius and the core as 20%
        layers: [
          { name: 'Gas', km: 3700, colour: '#9fd0e6', text: 'Hydrogen and helium with some methane, growing thicker and hotter going down. There is no solid surface.' },
          { name: 'Icy mantle', km: 16100, colour: '#4f8fb8', text: 'A hot, dense fluid of water, ammonia and methane. Scientists call it ice, though it is nothing like the ice in a freezer.' },
          { name: 'Core', km: 4964, colour: '#8a6f5a', text: 'Probably rock, iron and nickel, a little heavier than the whole Earth.' },
        ],
      },
      {
        type: 'rows',
        title: 'What the air is made of',
        rows: [
          { label: 'Hydrogen', value: '80%' },
          { label: 'Helium', value: '19%' },
          { label: 'Methane', value: '1.5%', note: 'It soaks up red light, which helps to give the planet its blue tint.' },
        ],
      },
      {
        type: 'rows',
        title: 'The rings',
        rows: [
          { label: 'Galle', value: '42,000 km out', note: 'Broad and faint. Ring distances are counted from the centre of the planet.' },
          { label: 'Le Verrier', value: '53,000 km out', note: 'A narrow ring.' },
          { label: 'Lassell', value: 'A faint sheet', note: 'It stretches outwards from the Le Verrier ring to the thin Arago ring.' },
          { label: 'Adams', value: '63,000 km out', note: 'The outermost. It has five bright arcs, among them Liberty, Equality and Fraternity, which the small moon Galatea seems to help hold together.' },
        ],
      },
    ],
    life: [
      {
        type: 'items',
        title: 'Where to look',
        items: [
          { name: 'No ground', value: 'The planet', text: 'Living things would have to float in violent winds, or survive in a fluid under enormous pressure.' },
          { name: 'A hidden ocean', value: 'Triton', text: 'Liquid water probably lies under its icy crust, kept from freezing by heat from the rock below and by tides.' },
          { name: 'Dark stuff', value: 'Triton', text: 'Its eruptions throw out black material thought to contain carbon compounds, raw ingredients of life. Ingredients are not life.' },
        ],
      },
    ],
    satellites: [
      {
        type: 'items',
        title: 'Natural moons',
        items: [
          { name: 'Triton', value: '2,707 km wide', text: 'Probably a small world from the Kuiper belt that Neptune caught. Voyager 2 saw plumes there rising up to 8 km.' },
          { name: 'Proteus', value: 'About 400 km wide', text: 'A dark, lumpy, battered moon, found by Voyager 2 in 1989.' },
          { name: 'Nereid', value: 'About 340 km wide', text: 'Found in 1949. Its stretched path takes it seven times farther from Neptune at one end than at the other.' },
          { name: 'Larissa', value: 'About 200 km wide', text: 'First noticed in 1981, when it briefly hid a star.' },
          { name: 'Hippocamp', value: 'About 35 km wide', text: 'Spotted in 2013 in old Hubble pictures. It may be a chip knocked off Proteus.' },
          { name: 'The rest', text: 'Small inner moons move among the rings, and far-off ones loop round at great distances. The latest two were announced in 2024.' },
        ],
      },
    ],
    exploration: [
      {
        type: 'timeline',
        title: 'Looking at Neptune',
        events: [
          { year: 1989, name: 'Voyager 2', who: 'United States', outcome: 'worked', text: 'The only visit. Launched in 1977, it passed about 4,950 km over the north pole on 25 August, then flew by Triton five hours later.' },
          { year: 1994, name: 'Hubble looks again', who: 'United States and Europe', outcome: 'worked', text: 'The space telescope found the Great Dark Spot gone and a new one in the north.' },
          { year: 2022, name: 'Webb sees the rings', who: 'United States, Europe and Canada', outcome: 'worked', text: 'The James Webb Space Telescope took a sharp infrared picture of the rings and moons.' },
          { year: 2023, name: 'Webb finds auroras', who: 'United States, Europe and Canada', outcome: 'worked', text: 'Its readings gave the first infrared sight of Neptune’s polar lights, which here glow nearer the middle latitudes.' },
        ],
      },
      {
        type: 'items',
        title: 'Ideas not yet approved',
        items: [
          { name: 'Trident', value: 'Passed over in 2021', text: 'An American flyby of Triton. NASA chose two missions to Venus instead.' },
          { name: 'Neptune Odyssey', value: 'A study', text: 'An American orbiter with a probe to drop into the clouds.' },
          { name: 'Shensuo', value: 'Proposed', text: 'China has studied sending probes out of the Solar System, and one might pass Neptune on the way.' },
        ],
      },
    ],
    stories: [
      {
        type: 'items',
        title: 'Found with a pen',
        items: [
          { name: 'A planet out of place', value: '1821', text: 'Alexis Bouvard’s tables showed Uranus straying from its path, perhaps pulled by something unseen.' },
          { name: 'Two calculators', value: '1845–1846', text: 'Urbain Le Verrier in France and John Couch Adams in England each worked out where to look.' },
          { name: 'One night in Berlin', value: '23 September 1846', text: 'Johann Galle and his student Heinrich d’Arrest found it in under an hour, less than 1 degree from Le Verrier’s spot.' },
          { name: 'The naming quarrel', text: 'Janus and Oceanus were suggested, and Le Verrier at one point wanted it named after himself. Neptune won.' },
        ],
      },
      {
        type: 'items',
        title: 'God of the sea',
        items: [
          { name: 'Neptune', text: 'The Romans’ god of water, matched with the Greek Poseidon. His summer festival, the Neptunalia, was held on 23 July.' },
          { name: 'The symbol', value: '♆', text: 'His trident.' },
          { name: 'Sea king star', text: 'That is what the planet’s name means in Chinese, Japanese, Korean and Vietnamese. In Māori it is Tangaroa, god of the sea.' },
        ],
      },
      {
        type: 'items',
        title: 'On page and screen',
        items: [
          { name: 'Books', text: 'Last and First Men by Olaf Stapledon (1930), where people move to Neptune, and Triton by Samuel R. Delany (1976).' },
          { name: 'Film', text: 'In Event Horizon (1997), a lost starship turns up circling Neptune.' },
        ],
      },
    ],
  },
  sources: [
    { label: 'Wikipedia: Neptune', url: `${WIKI}Neptune`, for: 'Distances, weather, inside, air, rings, discovery, names and telescopes' },
    { label: 'Wikipedia: Uranus', url: `${WIKI}Uranus`, for: 'The model of the inside shared by the two planets' },
    { label: 'Wikipedia: Great Dark Spot', url: `${WIKI}Great_Dark_Spot`, for: 'The 1989 storm' },
    { label: 'Wikipedia: rings of Neptune', url: `${WIKI}Rings_of_Neptune`, for: 'The rings' },
    { label: 'Wikipedia: moons of Neptune', url: `${WIKI}Moons_of_Neptune`, for: 'The moons' },
    { label: 'Wikipedia: Triton', url: `${WIKI}Triton_(moon)`, for: 'Triton, its plumes and ocean' },
    { label: 'Wikipedia: Proteus', url: `${WIKI}Proteus_(moon)`, for: 'Proteus' },
    { label: 'Wikipedia: Nereid', url: `${WIKI}Nereid_(moon)`, for: 'Nereid' },
    { label: 'Wikipedia: Hippocamp', url: `${WIKI}Hippocamp_(moon)`, for: 'Hippocamp' },
    { label: 'Wikipedia: Voyager 2', url: `${WIKI}Voyager_2`, for: 'The flyby' },
    { label: 'Wikipedia: discovery of Neptune', url: `${WIKI}Discovery_of_Neptune`, for: 'The night in Berlin' },
    { label: 'Wikipedia: Trident', url: `${WIKI}Trident_(spacecraft)`, for: 'The Trident idea' },
    { label: 'Wikipedia: Neptune Odyssey', url: `${WIKI}Neptune_Odyssey`, for: 'The orbiter study' },
    { label: 'Wikipedia: Shensuo', url: `${WIKI}Shensuo`, for: 'The Chinese probes' },
    { label: 'Wikipedia: Neptune (mythology)', url: `${WIKI}Neptune_(mythology)`, for: 'The god and his festival' },
    { label: 'Wikipedia: Neptune in fiction', url: `${WIKI}Neptune_in_fiction`, for: 'Books and film' },
  ],
}

export default neptune
