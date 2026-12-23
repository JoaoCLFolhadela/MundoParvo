import type { WorldLedger } from '../types'
import globe from '../photos/mars/globe.webp'

const WIKI = 'https://en.wikipedia.org/wiki/'

const mars: WorldLedger = {
  id: 'mars',
  name: 'Mars',
  line: 'A cold, dusty desert with rusty ground',
  updated: 'December 2026',
  hero: { src: globe, alt: 'Mars seen from space' },
  facts: [
    'Melting the ice at the south pole alone would cover the whole planet in water about 11 m deep.',
    'Under a plain called Utopia Planitia lies as much ice as there is water in Lake Superior.',
    'The whole surface of Mars is only a little over a quarter of Earth’s.',
    'Mars leans by about 25 degrees as it goes round the Sun, so it has seasons.',
    'The biggest volcano on Mars last erupted about 25 million years ago.',
    'By 2019, a listening device on the ground had already felt more than 450 marsquakes.',
    'Away from the poles, the temperature can swing by about 100 degrees between day and night.',
    'A wind of about 20 metres a second is needed to lift the dust off the ground.',
    'On the surface you would take in about 0.64 millisieverts of space radiation every day.',
    'In 2003 a spacecraft at Mars took the first picture of Earth as a round world seen from another planet.',
  ],
  about: [
    ['Distance from the Sun', '228 million km'],
    ['Distance from Earth', '54 to 401 million km'],
    // Worked out from the distances above at the speed of light
    ['Signal from Earth', '3 to 22 minutes, one way'],
    ['Air', 'Thin, mostly carbon dioxide'],
    ['Air pressure', 'Less than 1% of Earth’s'],
    ['Named after', 'The Roman god of war'],
  ],
  // General physiology of near-vacuum exposure
  unprotected:
    'About 15 seconds before you passed out: the air is so thin that your lungs could not take in oxygen, and the water on your tongue and eyes would start to boil. Without rescue within a minute or two you would die, and the bitter cold would be the least of your worries.',
  lifeIntro:
    'No life has been found on Mars. It did once have flowing water, so the search is mostly for traces of ancient microbes.',
  tabs: {
    geography: [
      {
        type: 'items',
        title: 'Record places',
        items: [
          { name: 'Olympus Mons', value: '600 km across', text: 'A gigantic, gently sloping volcano, the tallest mountain on Mars.', photo: { alt: 'Olympus Mons from above' } },
          { name: 'Valles Marineris', value: 'Over 4,000 km long', text: 'A system of canyons about 200 km wide, called the largest canyon in the Solar System.', photo: { alt: 'The great canyon across the face of Mars' } },
          { name: 'Hellas Planitia', value: 'About 2,300 km across', text: 'A huge bowl left by a giant impact around 4 billion years ago. Its floor lies about 7 km below the average ground level.', photo: { alt: 'The Hellas impact basin' } },
          { name: 'Korolev Crater', value: '2,200 km³ of ice', text: 'A crater holding a great store of frozen water.' },
          { name: 'Ma’adim Vallis', value: 'About 700 km long', text: 'A broad channel carved by water long ago.' },
        ],
      },
      {
        type: 'bars',
        title: 'Tallest mountain',
        unit: 'km',
        bars: [
          { label: 'Olympus Mons, Mars', value: 21.3, here: true },
          { label: 'Everest, Earth', value: 8.8 },
        ],
      },
      {
        type: 'inside',
        title: 'Inside Mars',
        // Middle values of the measured ranges
        layers: [
          { name: 'Crust', km: 49, colour: '#b5603a', text: 'The rocky outer shell, thinner in some places and much thicker in others.' },
          { name: 'Mantle', km: 1514, colour: '#8a3f2b', text: 'Hot rock, stiff in its upper part.' },
          { name: 'Molten layer', km: 165, colour: '#d9772e', text: 'Melted rock wrapped around the core.' },
          { name: 'Liquid core', km: 1049, colour: '#e8a33d', text: 'Mostly iron and nickel, mixed with lighter elements such as sulphur.' },
          { name: 'Solid inner core', km: 613, colour: '#f2cf6b', text: 'A solid heart, reported in 2025 from the shaking of marsquakes.' },
        ],
      },
      {
        type: 'rows',
        title: 'What the air is made of',
        rows: [
          { label: 'Carbon dioxide', value: '95%' },
          { label: 'Argon', value: '1.9%' },
          { label: 'Nitrogen', value: '2.6%' },
          { label: 'Oxygen', value: '0.15%' },
          { label: 'Water vapour', value: '0.02%' },
        ],
      },
      {
        type: 'curve',
        title: 'A day at Gale Crater',
        unit: '°C',
        note: 'A typical day where the Curiosity rover works, from its first months there.',
        ticks: [
          { x: 0, label: 'Midnight' },
          { x: 0.25, label: '06:00' },
          { x: 0.5, label: 'Noon' },
          { x: 0.75, label: '18:00' },
          { x: 1, label: 'Midnight' },
        ],
        // A smooth typical curve drawn between the measured daily high (about 0) and low (about -70)
        lines: [
          {
            name: 'Temperature',
            points: [[0, -56], [0.083, -63], [0.167, -68], [0.25, -70], [0.333, -48], [0.417, -22], [0.5, -6], [0.583, 0], [0.667, -7], [0.75, -25], [0.833, -40], [0.917, -49], [1, -56]],
          },
        ],
      },
      {
        type: 'rows',
        title: 'Dust and sky',
        rows: [
          { label: 'Planet-wide dust storms', value: 'About 1 Martian year in 3', note: 'They are most common when Mars is closest to the Sun, and can last for months.' },
          { label: 'A famous giant storm', value: '2018', note: 'That storm covered the entire planet.' },
          { label: 'Sunsets', value: 'Blue', note: 'Fine dust makes a blue glow around the setting Sun, while the rest of the sky stays yellow to orange.' },
        ],
      },
    ],
    life: [
      {
        type: 'items',
        title: 'Clues',
        items: [
          { name: 'Water', value: 'Ice today, rivers once', text: 'Old channels and minerals formed with water show it once flowed. Now it is mostly frozen, and cannot stay liquid on the surface for long.' },
          { name: 'Viking tests', value: '1976', text: 'Two landers tested the soil for living things. Some results looked positive but were later disputed, so the question stayed open.' },
          { name: 'Methane', value: 'Seen repeatedly', text: 'On Earth much of this gas comes from living things, but rocks and water can make it too. Nobody agrees where it comes from on Mars.' },
          { name: 'Organic matter', value: 'Carbon in the rocks', text: 'Carbon-based material, a raw ingredient of life, can also form without it. Harsh sunlight and salts in the soil mean it probably lasts best when buried.' },
          { name: 'Cheyava Falls', value: '2025', text: 'A rock with “leopard spots” and minerals that microbes on Earth can help make. It was announced as a possible sign of ancient life, though other causes cannot be ruled out.', photo: { alt: 'The spotted Cheyava Falls rock' } },
        ],
      },
    ],
    satellites: [
      {
        type: 'items',
        title: 'Natural moons',
        items: [
          { name: 'Phobos', value: 'About 22 km wide', text: 'Found in 1877. It skims about 6,000 km above the ground and goes round in under 8 hours. Its biggest crater, Stickney, is 9 km across.', photo: { alt: 'The moon Phobos and its large crater' } },
          { name: 'Deimos', value: 'About 13 km wide', text: 'Also found in 1877. The smaller, outer moon takes about 30 hours to go round.', photo: { alt: 'The small moon Deimos' } },
        ],
      },
      {
        type: 'items',
        title: 'Working now or on the way',
        items: [
          { name: 'Mars Express', value: '2003', text: 'Europe’s first Mars orbiter, still studying the planet and able to pass on messages.' },
          { name: 'Mars Reconnaissance Orbiter', value: '2006', text: 'An American orbiter with a sharp camera. It also relays radio from the rovers.' },
          { name: 'Trace Gas Orbiter', value: '2016', text: 'A European and Russian craft that sniffs the air for rare gases and carries much of the data sent home.' },
          { name: 'Hope', value: '2021', text: 'The United Arab Emirates’ orbiter, watching the weather and auroras. Its mission runs to 2028.' },
          { name: 'ESCAPADE', value: '2027, on the way', text: 'Two small American probes, Blue and Gold, taking a long way round.' },
          { name: 'MMX', value: '2027, on the way', text: 'A Japanese craft heading for the moons, to bring a piece of Phobos home.' },
        ],
      },
      {
        type: 'items',
        title: 'Silent, but still up there',
        items: [
          { name: 'Mars Global Surveyor', value: 'Silent since 2006', text: 'It mapped the planet for years and is expected to fall around 2050.' },
          { name: 'MAVEN', value: 'Lost in 2025', text: 'It studied how Mars loses its air. It should stay in orbit for 50 to 100 years.' },
          { name: 'Mars Odyssey', value: 'Ended in 2026', text: 'Retired with too little fuel left to keep it pointed, after circling Mars more than 100,000 times.' },
        ],
      },
    ],
    exploration: [
      {
        type: 'timeline',
        title: 'The road to Mars',
        events: [
          { year: 1960, name: 'First two attempts', who: 'Soviet Union', outcome: 'failed', text: 'Both were lost at launch.' },
          { year: 1962, name: 'Mars 1', who: 'Soviet Union', outcome: 'failed', text: 'Contact was lost on the way.' },
          { year: 1964, name: 'Mariner 3', who: 'United States', outcome: 'failed', text: 'The cover around it did not come off properly.' },
          { year: 1965, name: 'Mariner 4', who: 'United States', outcome: 'worked', text: 'The first close pictures showed craters and a barren land.', photo: { alt: 'One of the first close pictures of Mars' } },
          { year: 1971, name: 'Mariner 9', who: 'United States', outcome: 'worked', text: 'The first craft to orbit Mars.' },
          { year: 1971, name: 'Mars 2', who: 'Soviet Union', outcome: 'partly', text: 'The orbiter worked, but the lander crashed.' },
          { year: 1971, name: 'Mars 3', who: 'Soviet Union', outcome: 'partly', text: 'It landed, then went quiet after about 14 seconds of signal.' },
          { year: 1976, name: 'Viking 1', who: 'United States', outcome: 'worked', text: 'An orbiter and a lander that worked on the ground for about six years.', photo: { alt: 'The view from the Viking 1 lander' } },
          { year: 1976, name: 'Viking 2', who: 'United States', outcome: 'worked', text: 'A second orbiter and lander pair.' },
          { year: 1988, name: 'Phobos 1', who: 'Soviet Union', outcome: 'failed', text: 'Lost on the way.' },
          { year: 1989, name: 'Phobos 2', who: 'Soviet Union', outcome: 'partly', text: 'It reached orbit but never released its lander.' },
          { year: 1992, name: 'Mars Observer', who: 'United States', outcome: 'failed', text: 'Lost as it approached the planet.' },
          { year: 1996, name: 'Mars 96', who: 'Russia', outcome: 'failed', text: 'It never got away towards Mars.' },
          { year: 1997, name: 'Pathfinder and Sojourner', who: 'United States', outcome: 'worked', text: 'The first rover to drive on Mars.' },
          { year: 1997, name: 'Mars Global Surveyor', who: 'United States', outcome: 'worked', text: 'A long mapping mission from orbit.' },
          { year: 1999, name: 'Mars Climate Orbiter', who: 'United States', outcome: 'failed', text: 'A mix-up between units of measurement sent it to burn up.' },
          { year: 1999, name: 'Mars Polar Lander', who: 'United States', outcome: 'failed', text: 'Lost on arrival, along with two small probes.' },
          { year: 2001, name: 'Mars Odyssey', who: 'United States', outcome: 'worked', text: 'It served for a quarter of a century.' },
          { year: 2003, name: 'Mars Express', who: 'Europe', outcome: 'worked', text: 'Europe reaches Mars orbit.' },
          { year: 2003, name: 'Beagle 2', who: 'United Kingdom and Europe', outcome: 'failed', text: 'Silent after landing. It was spotted in 2015, in one piece but not fully unfolded.' },
          { year: 2004, name: 'Spirit', who: 'United States', outcome: 'worked', text: 'It explored until it stuck in sand, falling silent in 2010.' },
          { year: 2004, name: 'Opportunity', who: 'United States', outcome: 'worked', text: 'Spirit’s twin, landed on the other side of the planet.' },
          { year: 2006, name: 'Mars Reconnaissance Orbiter', who: 'United States', outcome: 'worked', text: 'The sharpest eye yet sent to Mars orbit.' },
          { year: 2008, name: 'Phoenix', who: 'United States', outcome: 'worked', text: 'A lander that worked for a few months in the far north.' },
          { year: 2011, name: 'Fobos-Grunt and Yinghuo-1', who: 'Russia and China', outcome: 'failed', text: 'They never left Earth orbit.' },
          { year: 2012, name: 'Curiosity', who: 'United States', outcome: 'worked', text: 'A car-sized laboratory on wheels, still at work.', photo: { alt: 'Curiosity’s self-portrait' } },
          { year: 2014, name: 'Mangalyaan', who: 'India', outcome: 'worked', text: 'India’s first Mars orbiter, which worked until 2022.' },
          { year: 2014, name: 'MAVEN', who: 'United States', outcome: 'worked', text: 'An orbiter sent to study the upper air.' },
          { year: 2016, name: 'Trace Gas Orbiter', who: 'Europe and Russia', outcome: 'worked', text: 'It reached orbit to study rare gases.' },
          { year: 2016, name: 'Schiaparelli', who: 'Europe', outcome: 'failed', text: 'The test lander let go of its parachute too early and crashed.' },
          { year: 2018, name: 'InSight', who: 'United States', outcome: 'worked', text: 'It listened to the inside of the planet until 2022.' },
          { year: 2021, name: 'Hope', who: 'United Arab Emirates', outcome: 'worked', text: 'The first Arab mission to reach another planet’s orbit.' },
          { year: 2021, name: 'Tianwen-1 and Zhurong', who: 'China', outcome: 'worked', text: 'China orbited and landed a rover in its first Mars mission.' },
          { year: 2021, name: 'Perseverance and Ingenuity', who: 'United States', outcome: 'worked', text: 'A rover collecting rock samples, and the first helicopter to fly there.' },
          { year: 2027, name: 'ESCAPADE', who: 'United States', outcome: 'coming', text: 'Launched in 2025.' },
          { year: 2027, name: 'MMX', who: 'Japan', outcome: 'coming', text: 'Launched in October 2026. It carries a small German and French rover for Phobos.' },
          { year: 2028, name: 'Rosalind Franklin', who: 'Europe', outcome: 'coming', text: 'A European rover planned to set off in 2028.' },
          { year: 2028, name: 'Tianwen-3', who: 'China', outcome: 'coming', text: 'Planned to leave late in the year and bring rock back to Earth by 2031.' },
        ],
      },
      {
        type: 'items',
        title: 'What we left on the ground',
        items: [
          { name: 'Mars 3 lander', value: '1971', text: 'The first craft to touch down and send anything.' },
          { name: 'Viking 1 and 2', value: '1976', text: 'Two still landers, far apart.' },
          { name: 'Sojourner', value: '1997', text: 'A small rover, resting near its lander.', photo: { alt: 'Sojourner beside a rock' } },
          { name: 'Beagle 2', value: '2003', text: 'A small British lander with some of its panels still closed.' },
          { name: 'Spirit and Opportunity', value: '2004', text: 'Twin solar-powered rovers, both now silent.' },
          { name: 'Phoenix', value: 'Far north, 2008', text: 'A lander with a digging arm.' },
          { name: 'Curiosity', value: 'Gale Crater, 2012', text: 'Still driving and drilling.' },
          { name: 'InSight', value: '2018', text: 'A quiet lander with its instruments set on the ground.' },
          { name: 'Zhurong', value: 'Utopia Planitia, 2021', text: 'It went to sleep in 2022 and did not wake, probably because of dust on its solar panels.' },
          { name: 'Perseverance', value: 'Jezero Crater, 2021', text: 'Still working, with its collected samples waiting for a ride home.', photo: { alt: 'Perseverance in Jezero Crater' } },
          { name: 'Ingenuity', value: 'Jezero Crater, 2021', text: 'The little helicopter, grounded for good since 2024.', photo: { alt: 'The Ingenuity helicopter on the ground' } },
        ],
      },
    ],
    stories: [
      {
        type: 'items',
        title: 'Names and myths',
        items: [
          { name: 'Gods of the red star', text: 'The Babylonians linked it to Nergal and the Greeks to Ares. The Romans’ name for it is the one we use.' },
          { name: 'March and Tuesday', text: 'March is named for Mars and once opened the Roman year. Tuesday is his day in French and Spanish, while English honours the Norse god Tyr.' },
          { name: 'The symbol', value: '♂', text: 'A circle with an arrow-like spear, also used to mean male. It is at least 900 years old.' },
        ],
      },
      {
        type: 'items',
        title: 'The canals',
        items: [
          { name: 'Schiaparelli’s lines', value: '1877', text: 'An Italian astronomer described “canali”, meaning channels. In English it became “canals”.' },
          { name: 'Lowell’s dying world', value: 'From 1894', text: 'Percival Lowell argued that a dying people had dug them to water their land.' },
          { name: 'The lines vanish', value: '1909', text: 'With a bigger telescope, Eugène Antoniadi saw none. They came to be understood as tricks of the eye.' },
        ],
      },
      {
        type: 'items',
        title: 'On air, page and screen',
        items: [
          { name: 'The 1938 broadcast', value: '30 October', text: 'Orson Welles’s live radio play of The War of the Worlds had Martians landing in New Jersey. Some listeners took it for news, though the famous mass panic is doubted.' },
          { name: 'Books', text: 'The War of the Worlds by H. G. Wells, A Princess of Mars by Edgar Rice Burroughs (1912), The Martian Chronicles by Ray Bradbury (1950), Red Mars by Kim Stanley Robinson (1992) and The Martian by Andy Weir (2011).' },
          { name: 'Films', text: 'Total Recall (1990), Mars Attacks! (1996), Mission to Mars (2000) and The Martian (2015).' },
        ],
      },
    ],
  },
  sources: [
    { label: 'NASA: Mars fact sheet', url: 'https://nssdc.gsfc.nasa.gov/planetary/factsheet/marsfact.html', for: 'What the air is made of' },
    { label: 'Wikipedia: Mars Global Surveyor', url: `${WIKI}Mars_Global_Surveyor`, for: 'When it is expected to fall' },
    { label: 'Wikipedia: Mars', url: `${WIKI}Mars`, for: 'Distances, air, water, inside, moons, names and life clues' },
    { label: 'Wikipedia: Climate of Mars', url: `${WIKI}Climate_of_Mars`, for: 'Temperatures and dust storms' },
    { label: 'NASA: temperatures at Gale Crater', url: 'https://science.nasa.gov/resource/steady-temperatures-at-mars-gale-crater', for: 'The daily temperature curve' },
    { label: 'NASA JPL: sunset seen by Curiosity', url: 'https://www.jpl.nasa.gov/news/nasas-curiosity-rover-views-serene-sundown-on-mars/', for: 'Blue sunsets' },
    { label: 'NASA: Earth and Moon from Mars', url: 'https://science.nasa.gov/photojournal/earth-and-moon-as-viewed-from-mars/', for: 'The picture of Earth from Mars' },
    { label: 'Wikipedia: Olympus Mons', url: `${WIKI}Olympus_Mons`, for: 'The tallest mountain' },
    { label: 'Wikipedia: Valles Marineris', url: `${WIKI}Valles_Marineris`, for: 'The great canyon' },
    { label: 'Wikipedia: Hellas Planitia', url: `${WIKI}Hellas_Planitia`, for: 'The Hellas basin' },
    { label: 'NASA JPL: possible biosignature', url: 'https://www.jpl.nasa.gov/news/nasa-says-mars-rover-discovered-potential-biosignature-last-year/', for: 'The Cheyava Falls rock' },
    { label: 'Wikipedia: Phobos', url: `${WIKI}Phobos_(moon)`, for: 'Phobos' },
    { label: 'Wikipedia: Deimos', url: `${WIKI}Deimos_(moon)`, for: 'Deimos' },
    { label: 'Wikipedia: Mars Reconnaissance Orbiter', url: `${WIKI}Mars_Reconnaissance_Orbiter`, for: 'That orbiter' },
    { label: 'Wikipedia: Mars Express', url: `${WIKI}Mars_Express`, for: 'Mars Express and Beagle 2' },
    { label: 'Wikipedia: Trace Gas Orbiter', url: `${WIKI}ExoMars_Trace_Gas_Orbiter`, for: 'That orbiter' },
    { label: 'NASA: Mars relay network', url: 'https://science.nasa.gov/mars/mars-relay-network-update/', for: 'Orbiters relaying messages' },
    { label: 'The National: Hope extended', url: 'https://www.thenationalnews.com/news/uae/2026/02/17/uae-extends-hope-probes-mars-mission-to-2028', for: 'The Hope orbiter' },
    { label: 'New Space Economy: end of Mars Odyssey', url: 'https://newspaceeconomy.ca/2026/12/16/nasa-mars-odyssey-end-mission-december-2026/', for: 'The end of Mars Odyssey' },
    { label: 'PBS: MAVEN declared dead', url: 'https://www.pbs.org/newshour/science/nasa-declares-its-mars-maven-spacecraft-dead-after-6-months-of-silence', for: 'The loss of MAVEN' },
    { label: 'Wikipedia: Mars orbiters', url: `${WIKI}List_of_Mars_orbiters`, for: 'Silent orbiters' },
    { label: 'Space.com: ESCAPADE', url: 'https://www.space.com/astronomy/mars/next-stop-not-mars-whats-ahead-for-nasas-newly-launched-escapade-red-planet-probes', for: 'The ESCAPADE probes' },
    { label: 'ESA: MMX lifts off', url: 'https://www.esa.int/ESA_Multimedia/Images/2026/10/MMX_lifts_off_to_Mars_s_moon_Phobos', for: 'The MMX launch' },
    { label: 'DLR: MMX and Idefix', url: 'https://www.dlr.de/en/latest/news/2026/off-to-the-moons-of-mars-mmx-mission-and-idefix-rover-ready-for-launch', for: 'The MMX rover and arrival' },
    { label: 'Wikipedia: Exploration of Mars', url: `${WIKI}Exploration_of_Mars`, for: 'Missions and landers' },
    { label: 'Wikipedia: Mars (mythology)', url: `${WIKI}Mars_(mythology)`, for: 'Myths and calendar' },
    { label: 'Wikipedia: Martian canal', url: `${WIKI}Martian_canal`, for: 'The canals' },
    { label: 'Wikipedia: The War of the Worlds broadcast', url: `${WIKI}The_War_of_the_Worlds_(1938_radio_drama)`, for: 'The 1938 broadcast' },
    { label: 'Wikipedia: Mars in popular culture', url: `${WIKI}Mars_in_popular_culture`, for: 'Books and films' },
  ],
}

export default mars
