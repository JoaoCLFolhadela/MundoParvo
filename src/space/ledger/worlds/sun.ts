import type { WorldLedger } from '../types'
import globe from '../photos/sun/globe.webp'

const WIKI = 'https://en.wikipedia.org/wiki/'

/** Yearly mean sunspot number, 1996 to 2025 (SILSO, version 2) */
const SPOTS = [
  11.6, 28.9, 88.3, 136.3, 173.9, 170.4, 163.6, 99.3, 65.3, 45.8,
  24.7, 12.6, 4.2, 4.8, 24.9, 80.8, 84.5, 94.0, 113.3, 69.8,
  39.8, 21.7, 7.0, 3.6, 8.8, 29.6, 83.2, 125.5, 154.7, 123.2,
]
const at = (year: number) => (year - 1996) / (SPOTS.length - 1)

const sun: WorldLedger = {
  id: 'sun',
  name: 'Sun',
  line: 'The star we all go round',
  updated: 'December 2026',
  // The Commons file page was found by search, not compared with our copy
  hero: { src: globe, alt: 'The Sun in ultraviolet light, coloured orange' },
  facts: [
    'The Sun holds 99.86% of all the mass in the Solar System.',
    'About 1.3 million Earths would fit inside it.',
    'Every second, about 4 million tonnes of the Sun turn into pure energy.',
    'Light made in the middle takes between 10,000 and 170,000 years to work its way out.',
    'Ghostly particles called neutrinos make that same trip out in about 2 seconds.',
    'No other object in nature that we know is closer to a perfect ball.',
    'At its surface you would weigh about 28 times what you weigh on Earth.',
    'The Sun is about 400 times wider than the Moon and about 400 times farther away, so in the sky they look the same size.',
    'The middle of the Sun spins about once a week, far faster than the surface.',
    'The planets tug the Sun around, so it wobbles as they go.',
  ],
  tiles: [
    ['Size', '109 Earths across'],
    ['Weight', '330,000 Earths'],
    // 5,777 K
    ['Surface', '5,500 °C'],
    ['Core', '15.7 million °C'],
    ['Light reaches us', '8 min 20 s'],
    ['Age', '4.6 billion years'],
  ],
  about: [
    ['Distance from Earth', '149.6 million km'],
    ['Kind of star', 'Yellow dwarf (G2V)'],
    // The text and the infobox of the source differ a little; these are the text's
    ['One spin', '26 days at the equator, 34 at the poles'],
    ['One lap of the galaxy', '225 to 250 million years'],
  ],
  lifeIntro: 'Nothing could live on the Sun, but it has a life of its own: born in a cloud, it will one day fade away.',
  tabs: {
    geography: [
      {
        type: 'inside',
        title: 'Inside',
        // Worked out from the shares of a 695,500 km radius; the photosphere is only given as "tens to hundreds of km"
        layers: [
          { name: 'Photosphere', km: 400, colour: '#ffd27a', text: 'The thin skin we see as the surface. The Sun has no solid ground.' },
          { name: 'Convective zone', km: 208300, colour: '#f59a2c', text: 'Hot gas rises, cools and sinks again, like soup in a pot.' },
          { name: 'Radiative zone', km: 312900, colour: '#e8641c', text: 'So crowded that energy creeps outwards as light, bouncing from particle to particle.' },
          { name: 'Core', km: 173900, colour: '#fff1b8', text: 'The furnace. About 600 million tonnes of hydrogen fuse into helium every second.' },
        ],
      },
      {
        type: 'rows',
        title: 'What it is made of',
        // Shares of the surface by weight
        rows: [
          { label: 'Hydrogen', value: '74.9%' },
          { label: 'Helium', value: '23.8%', note: 'These shares are for the surface. The core has turned much of its hydrogen into helium.' },
          { label: 'Oxygen', value: '1%' },
          { label: 'Carbon', value: '0.3%' },
          { label: 'Neon and iron', value: '0.2% each' },
        ],
      },
      {
        type: 'items',
        title: 'On its face',
        items: [
          { name: 'Sunspots', value: 'Cooler, darker patches', text: 'Places where a strong magnetic field holds back the heat. The largest are tens of thousands of km wide.' },
          { name: 'Flares', value: 'Sudden flashes', text: 'Stored magnetic energy lets go within minutes, shining in everything from radio waves to gamma rays.' },
          { name: 'Prominences', value: 'Loops of fire', text: 'Huge arches of glowing gas that can hang there for weeks or months.' },
          { name: 'Corona', value: 'The outer air', text: 'A faint crown seen in a total eclipse. Strangely, it is over a million degrees, far hotter than the surface below.' },
          { name: 'Solar wind', value: '250 to 750 km a second', text: 'A stream of particles blowing past all the planets. Near the poles of Earth it helps light the auroras.' },
        ],
      },
      {
        type: 'curve',
        title: 'Sunspots, year by year',
        unit: 'spots',
        note: 'Spots come and go in a cycle of about 11 years.',
        ticks: [1996, 2001, 2008, 2014, 2019, 2025].map((year) => ({ x: at(year), label: String(year) })),
        lines: [{ name: 'Sunspot number', points: SPOTS.map((n, i): [number, number] => [at(1996 + i), n]) }],
      },
    ],
    life: [
      {
        type: 'items',
        title: 'From birth to end',
        items: [
          { name: 'Born in a cloud', value: 'The beginning', text: 'Part of a giant cloud of gas and dust fell in on itself, perhaps pushed by a star exploding nearby.' },
          { name: 'Steady middle age', value: 'Now, about halfway', text: 'It fuses hydrogen in its core and slowly brightens, by about 1% every 100 million years.' },
          { name: 'Too hot for oceans', value: 'In 1 billion years or more', text: 'The brighter Sun will leave Earth unable to keep its liquid water.' },
          { name: 'Red giant', value: 'In about 5 billion years', text: 'With the hydrogen in its core used up, it will swell to about 256 times its width today and swallow Mercury and Venus, and maybe Earth.' },
          { name: 'Shedding its coat', value: 'After the giant', text: 'It will puff off about half its mass as a glowing cloud. It is too small to explode as a supernova.' },
          { name: 'White dwarf', value: 'The long goodbye', text: 'A hot, dense leftover core will remain, cooling and fading for trillions of years.' },
        ],
      },
    ],
    satellites: [
      {
        type: 'items',
        title: 'Watching the Sun now',
        items: [
          { name: 'SOHO', value: 'Europe and USA', text: 'The old hand, keeping an eye on the Sun from a spot between it and us.' },
          { name: 'Hinode', value: 'Japan', text: 'Studies the Sun’s magnetic field in fine detail, with American and British partners.' },
          { name: 'STEREO-A', value: 'USA', text: 'One of a pair sent to see the Sun from two sides at once.' },
          { name: 'SDO', value: 'USA', text: 'Films the whole face of the Sun in many colours of light.' },
          { name: 'Parker Solar Probe', value: 'USA', text: 'Dives through the corona behind a heat shield.' },
          { name: 'Solar Orbiter', value: 'Europe and USA', text: 'Takes close pictures and is tilting its path to see towards the poles.' },
          { name: 'Aditya-L1', value: 'India', text: 'India’s first solar observatory, parked between Earth and the Sun.' },
        ],
      },
      {
        type: 'items',
        title: 'Fallen silent',
        items: [
          { name: 'Pioneer 6 to 9', value: 'Last heard in 2000', text: 'Four small American probes that circled the Sun, reporting on the solar wind.' },
          { name: 'Skylab', value: 'Fell in 1979', text: 'America’s first space station. Its crews worked a solar telescope.' },
          { name: 'Helios 1 and 2', value: 'Silent since 1986', text: 'German and American craft that went closer than Mercury does.' },
          { name: 'Solar Maximum Mission', value: 'Fell in 1989', text: 'Built to study the Sun at its stormiest.' },
          { name: 'Yohkoh', value: 'Lost in 2001', text: 'A Japanese X-ray telescope that lost its bearings during an eclipse.' },
          { name: 'Ulysses', value: 'Switched off in 2009', text: 'European and American. It flew over the Sun’s south and north poles.' },
          { name: 'STEREO-B', value: 'Lost in 2014', text: 'The twin of STEREO-A.' },
        ],
      },
    ],
    exploration: [
      {
        type: 'timeline',
        title: 'Getting to know the Sun',
        events: [
          { year: 1610, name: 'Spots through a telescope', who: 'Thomas Harriot', outcome: 'worked', text: 'The first known look at sunspots with the new instrument.' },
          { year: 1769, name: 'How far is it?', who: 'Watchers of Venus', outcome: 'worked', text: 'Timing Venus as it crossed the Sun gave the distance to within 1%.' },
          { year: 1859, name: 'The Carrington storm', who: 'Richard Carrington and Richard Hodgson', outcome: 'worked', text: 'They saw the first solar flare on record. A huge magnetic storm followed, with auroras around the world and sparks in telegraph offices.' },
          { year: 1868, name: 'A new element', who: 'Janssen, Lockyer and others', outcome: 'worked', text: 'A strange line in sunlight during an eclipse revealed helium, named after the Greek Helios. It was found on Earth only about 25 years later.' },
          { year: 1920, name: 'Why it shines', who: 'Arthur Eddington', outcome: 'worked', text: 'He proposed that atoms fusing together power the Sun. Hans Bethe worked out the reactions in the 1930s.' },
          { year: 1995, name: 'A constant watch', who: 'SOHO', outcome: 'worked', text: 'It set off to stare at the Sun without night or clouds in the way.' },
          { year: 2004, name: 'A sample of the wind', who: 'Genesis', outcome: 'partly', text: 'Its capsule of solar wind crashed in Utah when the parachute did not open. Scientists still rescued their results.' },
          { year: 2024, name: 'Closest ever', who: 'Parker Solar Probe', outcome: 'worked', text: 'It passed 6.16 million km above the surface at 191 km a second, the fastest thing people have built.' },
        ],
      },
    ],
    stories: [
      {
        type: 'items',
        title: 'Sun gods',
        items: [
          { name: 'Ra', value: 'Egypt', text: 'The falcon-headed god who crossed the sky in a boat.' },
          { name: 'Utu', value: 'Mesopotamia', text: 'Also called Shamash, the god of justice, who sees everything.' },
          { name: 'Helios', value: 'Greece', text: 'He drove a chariot pulled by fiery horses.' },
          { name: 'Surya', value: 'India', text: 'His chariot has seven horses, for the colours of light and the days of the week.' },
          { name: 'Sol Invictus', value: 'Rome', text: 'The “unconquered Sun”, with a birthday just after the shortest days of winter.' },
          { name: 'Amaterasu', value: 'Japan', text: 'The great goddess of Shinto, held to be the ancestor of the emperors.' },
          { name: 'Inti', value: 'Inca', text: 'Shown as a golden disc with rays and a human face.' },
        ],
      },
      {
        type: 'items',
        title: 'Other stories',
        items: [
          { name: 'Counting spots in China', value: 'Han dynasty', text: 'People in China recorded dark spots on the Sun for centuries, long before telescopes.' },
          { name: 'Who goes round whom?', value: 'An old argument', text: 'Aristarchus of Samos put the Sun in the middle in the 3rd century BC. It took Copernicus, about 1,800 years later, to work it out in detail.' },
          { name: 'Galileo’s spots', value: 'On the Sun itself', text: 'He argued that the spots were on the Sun’s surface, not things passing in front of it.' },
          { name: 'The quiet years', value: '1645 to 1715', text: 'Sunspots almost vanished, during a cold spell known as the Little Ice Age.' },
        ],
      },
    ],
  },
  sources: [
    { label: 'Wikipedia: Sun', url: `${WIKI}Sun`, for: 'Figures, inside, make-up, life story, history and gods' },
    { label: 'SILSO, Royal Observatory of Belgium', url: 'https://www.sidc.be/SILSO/datafiles', for: 'Sunspots year by year' },
    { label: 'Wikipedia: Sunspot', url: `${WIKI}Sunspot`, for: 'The first telescope sightings' },
    { label: 'Wikipedia: Solar flare', url: `${WIKI}Solar_flare`, for: 'Flares' },
    { label: 'Wikipedia: Solar prominence', url: `${WIKI}Solar_prominence`, for: 'Prominences' },
    { label: 'Wikipedia: Solar wind', url: `${WIKI}Solar_wind`, for: 'The solar wind' },
    { label: 'Wikipedia: Solar eclipse', url: `${WIKI}Solar_eclipse`, for: 'Why the Sun and Moon look alike' },
    { label: 'Wikipedia: Maunder Minimum', url: `${WIKI}Maunder_Minimum`, for: 'The quiet years' },
    { label: 'Wikipedia: Carrington Event', url: `${WIKI}Carrington_Event`, for: 'The 1859 storm' },
    { label: 'Wikipedia: Helium', url: `${WIKI}Helium`, for: 'The finding of helium' },
    { label: 'Wikipedia: Heliocentrism', url: `${WIKI}Heliocentrism`, for: 'The Sun in the middle' },
    { label: 'Wikipedia: SOHO', url: `${WIKI}Solar_and_Heliospheric_Observatory`, for: 'That craft' },
    { label: 'Wikipedia: Hinode', url: `${WIKI}Hinode_(satellite)`, for: 'That craft' },
    { label: 'Wikipedia: STEREO', url: `${WIKI}STEREO`, for: 'The twin craft' },
    { label: 'Wikipedia: Solar Dynamics Observatory', url: `${WIKI}Solar_Dynamics_Observatory`, for: 'That craft' },
    { label: 'Wikipedia: Parker Solar Probe', url: `${WIKI}Parker_Solar_Probe`, for: 'That probe and its closest pass' },
    { label: 'Wikipedia: Solar Orbiter', url: `${WIKI}Solar_Orbiter`, for: 'That craft' },
    { label: 'Wikipedia: Aditya-L1', url: `${WIKI}Aditya-L1`, for: 'That craft' },
    { label: 'Wikipedia: Pioneer 6, 7, 8 and 9', url: `${WIKI}Pioneer_6,_7,_8,_and_9`, for: 'Those probes' },
    { label: 'Wikipedia: Skylab', url: `${WIKI}Skylab`, for: 'The space station' },
    { label: 'Wikipedia: Helios probes', url: `${WIKI}Helios_(spacecraft)`, for: 'Those probes' },
    { label: 'Wikipedia: Solar Maximum Mission', url: `${WIKI}Solar_Maximum_Mission`, for: 'That craft' },
    { label: 'Wikipedia: Yohkoh', url: `${WIKI}Yohkoh`, for: 'That craft' },
    { label: 'Wikipedia: Ulysses', url: `${WIKI}Ulysses_(spacecraft)`, for: 'That craft' },
    { label: 'Wikipedia: Genesis', url: `${WIKI}Genesis_(spacecraft)`, for: 'The solar wind sample' },
    { label: 'Wikipedia: Ra', url: `${WIKI}Ra`, for: 'Ra' },
    { label: 'Wikipedia: Helios', url: `${WIKI}Helios`, for: 'Helios' },
    { label: 'Wikipedia: Surya', url: `${WIKI}Surya`, for: 'Surya' },
    { label: 'Wikipedia: Sol Invictus', url: `${WIKI}Sol_Invictus`, for: 'Sol Invictus' },
    { label: 'Wikipedia: Amaterasu', url: `${WIKI}Amaterasu`, for: 'Amaterasu' },
    { label: 'Wikipedia: Inti', url: `${WIKI}Inti`, for: 'Inti' },
    { label: 'NASA/SDO, public domain, via Wikimedia Commons', url: 'https://commons.wikimedia.org/wiki/File:The_Sun_by_the_Atmospheric_Imaging_Assembly_of_NASA%27s_Solar_Dynamics_Observatory_-_20100819.jpg', for: 'The photograph of the Sun' },
  ],
}

export default sun
