import type { WorldLedger } from '../types'
import globe from '../photos/moon/globe.webp'

const WIKI = 'https://en.wikipedia.org/wiki/'

const moon: WorldLedger = {
  id: 'moon',
  name: 'Moon',
  line: 'Our grey neighbour, which pulls the tides',
  updated: 'December 2026',
  hero: { src: globe, alt: 'The full Moon seen from space' },
  facts: [
    'The Moon is moving away from us by 38 mm a year, about as fast as fingernails grow.',
    'Thanks to a slight wobble, we can see about 59% of the surface from Earth, a little at a time.',
    'The whole surface covers about 38 million km², comparable to the whole of the Americas.',
    'A moonquake can go on for up to an hour.',
    'The Moon reflects only about as much light as asphalt, yet it is the brightest thing in the night sky.',
    'It looks about as wide as the Sun in our sky, which is why it can cover it in a total eclipse.',
    'It pulls the sea into tides, with a high tide about every 12 hours and 25 minutes.',
    'A crater near the north pole was measured at −247 °C, colder than the surface of Pluto.',
    'Apollo astronauts said Moon dust smelled like spent gunpowder.',
    'The Moon has shrunk by about 90 m in the past billion years, cracking into cliffs as it cools.',
  ],
  gravity: 0.165,
  tiles: [
    ['Size', '3,475 km'],
    ['Gravity', '0.17 g'],
    ['Day', '29.5 days'],
    ['One lap', '27 days'],
    ['Temperature', '−171 to 120 °C'],
    ['Distance', '384,000 km'],
  ],
  about: [
    ['Nearest and farthest', '356,400 to 406,700 km'],
    ['Signal from Earth', '1.3 seconds, one way'],
    ['Age', 'About 4.35 billion years'],
    ['Air', 'Next to none'],
  ],
  // General physiology of near-vacuum exposure
  unprotected:
    'About 15 seconds before you passed out: there is no air to breathe, and the water on your tongue and eyes would start to boil. Without rescue within a minute or two you would die.',
  lifeIntro:
    'No life has been found on the Moon. What draws people now is the ice near its poles, which future crews could use.',
  tabs: {
    geography: [
      {
        type: 'items',
        title: 'Record places',
        items: [
          { name: 'South Pole–Aitken basin', value: 'About 2,240 km across', text: 'The biggest crater on the Moon, on the far side. It holds the lowest ground.' },
          { name: 'The highest point', value: 'About 10.6 km up', text: 'On the far side, just north-east of the great basin.' },
          { name: 'The dark seas', value: '31% of the near side', text: 'The “maria” are old lava plains, once taken for water. They cover only 2% of the far side.' },
          { name: 'Shackleton crater', value: 'At the south pole', text: 'Parts of it never see the Sun, and may hold ice.' },
        ],
      },
      {
        type: 'inside',
        title: 'Inside the Moon',
        // Rounded from the radii of each boundary; the inner core may be larger
        layers: [
          { name: 'Crust', km: 50, colour: '#a9a6a1', text: 'Pale rock, thinner on the side facing us.' },
          { name: 'Mantle', km: 1187, colour: '#6f6a66', text: 'Dense rock rich in iron and magnesium.' },
          { name: 'Partly melted layer', km: 150, colour: '#c06a35', text: 'A soft zone wrapped around the core.' },
          { name: 'Liquid core', km: 190, colour: '#e8a33d', text: 'Mostly molten iron.' },
          { name: 'Solid inner core', km: 160, colour: '#f2cf6b', text: 'A small iron heart.' },
        ],
      },
      {
        type: 'rows',
        title: 'What the thin air holds',
        rows: [
          { label: 'All of it together', value: 'Under 10 tonnes' },
          { label: 'From the solar wind', value: 'Helium and neon' },
          { label: 'Leaking from the rocks', value: 'Argon and radon' },
          { label: 'Knocked off the ground', value: 'Sodium and potassium' },
        ],
      },
    ],
    life: [
      {
        type: 'items',
        title: 'What a stay would face',
        items: [
          { name: 'Water ice', value: 'Found near the poles', text: 'An American probe crashed into a dark crater in 2009 and found water in the debris. Far smaller traces turn up even in sunlit ground.' },
          { name: 'Radiation', value: '1.4 millisieverts a day', text: 'Measured in the lunar daytime: about 200 times the dose on Earth’s surface.' },
          { name: 'Dust', text: 'Fine, sharp and clinging. It gets into suits, tools and homes, and can harm health.' },
          { name: 'Caves', value: 'About 17 °C', text: 'Pits in the ground may lead to lava tubes, where the warmth stays steady and rock gives shelter.' },
          { name: 'The first sprout', value: '2019', text: 'A seed carried on China’s Chang’e 4 lander sprouted on the far side.' },
        ],
      },
    ],
    satellites: [
      {
        type: 'items',
        title: 'Working around the Moon',
        items: [
          { name: 'Lunar Reconnaissance Orbiter', value: '2009', text: 'America’s mapmaker, sharp enough to see the Apollo landing sites.' },
          { name: 'ARTEMIS P1 and P2', value: '2011', text: 'Two American craft studying how the solar wind meets the Moon.' },
          { name: 'Chandrayaan-2', value: '2019', text: 'India’s orbiter. Its lander was lost, but it carries on.' },
          { name: 'Danuri', value: '2022', text: 'South Korea’s first Moon orbiter.' },
          { name: 'CAPSTONE', value: '2022', text: 'A tiny American craft testing an unusual, stretched orbit.' },
          { name: 'Queqiao-2', value: '2024', text: 'A Chinese relay that passes messages from the far side.' },
        ],
      },
      {
        type: 'items',
        title: 'On the ground',
        items: [
          { name: 'Chang’e 4 and Yutu-2', value: 'Listed as working', text: 'China’s lander and rover on the far side, there since 2019.' },
          { name: 'Laser mirrors', value: 'Still used', text: 'Apollo crews left reflectors that observatories still bounce light off to measure the distance.' },
          { name: 'Lunokhod 1 and 2', value: 'Silent', text: 'Two Soviet rovers, parked since the early 1970s.' },
          { name: 'Apollo leftovers', value: 'Six landing sites', text: 'The lower halves of the landers, three cars, flags and golf balls.' },
          { name: 'Chandrayaan-3', value: 'Silent since 2023', text: 'India’s lander and rover did not wake after their first lunar night.' },
        ],
      },
    ],
    exploration: [
      {
        type: 'timeline',
        title: 'The road to the Moon',
        events: [
          { year: 1959, name: 'Luna 1', who: 'Soviet Union', outcome: 'partly', text: 'The first craft to fly past the Moon.' },
          { year: 1959, name: 'Luna 2', who: 'Soviet Union', outcome: 'worked', text: 'The first object made by people to hit it.' },
          { year: 1959, name: 'Luna 3', who: 'Soviet Union', outcome: 'worked', text: 'The first pictures of the far side.' },
          { year: 1964, name: 'Ranger 7', who: 'United States', outcome: 'worked', text: 'It sent close pictures until it crashed, as planned.' },
          { year: 1966, name: 'Luna 9', who: 'Soviet Union', outcome: 'worked', text: 'The first soft landing.' },
          { year: 1966, name: 'Luna 10', who: 'Soviet Union', outcome: 'worked', text: 'The first craft to orbit the Moon.' },
          { year: 1966, name: 'Surveyor 1', who: 'United States', outcome: 'worked', text: 'America’s first soft landing.' },
          { year: 1968, name: 'Zond 5', who: 'Soviet Union', outcome: 'worked', text: 'Tortoises flew round the Moon and came home.' },
          { year: 1968, name: 'Apollo 8', who: 'United States', outcome: 'worked', text: 'The first people to orbit it, at Christmas.' },
          { year: 1969, name: 'Apollo 11', who: 'United States', outcome: 'worked', text: 'Neil Armstrong and Buzz Aldrin walked on it.' },
          { year: 1969, name: 'Apollo 12', who: 'United States', outcome: 'worked', text: 'The crew walked over to an old Surveyor lander and took parts home.' },
          { year: 1970, name: 'Apollo 13', who: 'United States', outcome: 'partly', text: 'A fault stopped the landing, but the crew got home safely.' },
          { year: 1970, name: 'Luna 16', who: 'Soviet Union', outcome: 'worked', text: 'A robot brought soil back.' },
          { year: 1970, name: 'Lunokhod 1', who: 'Soviet Union', outcome: 'worked', text: 'The first rover on another world.' },
          { year: 1971, name: 'Apollo 15', who: 'United States', outcome: 'worked', text: 'The first time astronauts drove a car there.' },
          { year: 1972, name: 'Apollo 17', who: 'United States', outcome: 'worked', text: 'Gene Cernan and Harrison Schmitt were the last to walk there.' },
          { year: 1976, name: 'Luna 24', who: 'Soviet Union', outcome: 'worked', text: 'The last Soviet sample brought home.' },
          { year: 1990, name: 'Hiten', who: 'Japan', outcome: 'worked', text: 'The first Japanese Moon probe.' },
          { year: 1998, name: 'Lunar Prospector', who: 'United States', outcome: 'worked', text: 'It found signs of ice at the poles.' },
          { year: 2008, name: 'Chandrayaan-1', who: 'India', outcome: 'worked', text: 'India’s first, which found water.' },
          { year: 2013, name: 'Chang’e 3', who: 'China', outcome: 'worked', text: 'China’s first landing, with a rover.' },
          { year: 2019, name: 'Chang’e 4', who: 'China', outcome: 'worked', text: 'The first landing on the far side.' },
          { year: 2019, name: 'Beresheet', who: 'Israel', outcome: 'failed', text: 'A privately built lander that crashed.' },
          { year: 2020, name: 'Chang’e 5', who: 'China', outcome: 'worked', text: 'The first new samples in over 40 years.' },
          { year: 2022, name: 'Artemis I', who: 'United States', outcome: 'worked', text: 'An empty Orion capsule tested the way round.' },
          { year: 2023, name: 'Luna 25', who: 'Russia', outcome: 'failed', text: 'It crashed after a faulty engine burn.' },
          { year: 2023, name: 'Chandrayaan-3', who: 'India', outcome: 'worked', text: 'The first landing near the south pole.' },
          { year: 2024, name: 'SLIM', who: 'Japan', outcome: 'worked', text: 'Japan’s first landing.' },
          { year: 2024, name: 'IM-1', who: 'United States', outcome: 'worked', text: 'The company Intuitive Machines landed, though tilted.' },
          { year: 2024, name: 'Chang’e 6', who: 'China', outcome: 'worked', text: 'The first rock brought back from the far side.' },
          { year: 2025, name: 'Blue Ghost', who: 'United States', outcome: 'worked', text: 'The first fully successful private landing.' },
          { year: 2026, name: 'Artemis II', who: 'United States', outcome: 'worked', text: 'Four astronauts flew round it and reached 406,771 km from Earth, farther than anyone before.' },
          { year: 2027, name: 'Chang’e 7', who: 'China', outcome: 'coming', text: 'Delayed from 2026. It is to search the south pole for ice.' },
          { year: 2028, name: 'Artemis IV', who: 'United States', outcome: 'coming', text: 'Planned to put people back on the surface.' },
        ],
      },
    ],
    stories: [
      {
        type: 'items',
        title: 'Names and myths',
        items: [
          { name: 'Goddesses of the Moon', text: 'Selene to the Greeks, Luna to the Romans, Chang’e in China. Luna gave English the word “lunatic”.' },
          { name: 'The rabbit', text: 'In East Asia people see a rabbit in the dark patches, pounding with a mortar. In China it is Chang’e’s companion.' },
          { name: 'Months', text: 'The word “month” comes from “moon”. The Islamic calendar still follows it alone.' },
        ],
      },
      {
        type: 'items',
        title: 'The great hoax',
        items: [
          { name: 'Bat-people on the Moon', value: '1835', text: 'The Sun, a New York newspaper, ran six articles about bison, unicorns and winged people up there, credited to the astronomer John Herschel. All of it was made up.' },
        ],
      },
      {
        type: 'items',
        title: 'On page and screen',
        items: [
          { name: 'Books', text: 'True History by Lucian (2nd century), Somnium by Johannes Kepler (1634), From the Earth to the Moon by Jules Verne (1865), The First Men in the Moon by H. G. Wells (1901) and The Moon Is a Harsh Mistress by Robert Heinlein (1966).' },
          { name: 'A Trip to the Moon', value: '1902', text: 'Georges Méliès’s short film, described as the first of science fiction.' },
        ],
      },
    ],
  },
  sources: [
    { label: 'Wikipedia: Moon', url: `${WIKI}Moon`, for: 'Figures, places, inside, air, radiation, dust, caves and culture' },
    { label: 'Wikipedia: missions to the Moon', url: `${WIKI}List_of_missions_to_the_Moon`, for: 'Mission years and outcomes' },
    { label: 'Wikipedia: Moon landing', url: `${WIKI}Moon_landing`, for: 'Landings, rovers and what was left' },
    { label: 'Wikipedia: current and future lunar missions', url: `${WIKI}List_of_current_and_future_lunar_missions`, for: 'Craft working now and missions planned' },
    { label: 'Wikipedia: 2026 in spaceflight', url: `${WIKI}2026_in_spaceflight`, for: 'Delays in 2026' },
    { label: 'Wikipedia: Artemis II', url: `${WIKI}Artemis_II`, for: 'The 2026 crewed flight' },
    { label: 'Wikipedia: Chang’e 7', url: `${WIKI}Chang%27e_7`, for: 'That mission and its delay' },
    { label: 'Wikipedia: Queqiao-2', url: `${WIKI}Queqiao-2_relay_satellite`, for: 'The far-side relay' },
    { label: 'Wikipedia: Chandrayaan-3', url: `${WIKI}Chandrayaan-3`, for: 'The silent lander' },
    { label: 'Wikipedia: objects on the Moon', url: `${WIKI}List_of_artificial_objects_on_the_Moon`, for: 'Things left behind' },
    { label: 'Wikipedia: lunar water', url: `${WIKI}Lunar_water`, for: 'Water and ice' },
    { label: 'Wikipedia: Moon rabbit', url: `${WIKI}Moon_rabbit`, for: 'The rabbit' },
    { label: 'Wikipedia: Great Moon Hoax', url: `${WIKI}Great_Moon_Hoax`, for: 'The 1835 hoax' },
    { label: 'Wikipedia: Moon in science fiction', url: `${WIKI}Moon_in_science_fiction`, for: 'Books and film' },
  ],
}

export default moon
