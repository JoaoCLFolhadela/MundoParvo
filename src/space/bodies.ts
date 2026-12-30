import type { Card } from './levels';
import callisto from './maps/callisto.webp';
import enceladus from './maps/enceladus.webp';
import europa from './maps/europa.webp';
import ganymede from './maps/ganymede.webp';
import io from './maps/io.webp';
import jupiter from './maps/jupiter.webp';
import jupiterSmall from './maps/far/jupiter.webp';
import mars from './maps/mars.webp';
import marsSmall from './maps/far/mars.webp';
import mercury from './maps/mercury.webp';
import mercurySmall from './maps/far/mercury.webp';
import moon from './maps/moon.webp';
import neptune from './maps/neptune.webp';
import neptuneSmall from './maps/far/neptune.webp';
import phobos from './maps/phobos.webp';
import saturn from './maps/saturn.webp';
import saturnSmall from './maps/far/saturn.webp';
import sun from './maps/sun.webp';
import sunSmall from './maps/far/sun.webp';
import titan from './maps/titan.webp';
import triton from './maps/triton.webp';
import uranus from './maps/uranus.webp';
import uranusSmall from './maps/far/uranus.webp';
import venus from './maps/venus.webp';
import venusSmall from './maps/far/venus.webp';

/*
 * What there is to see around each planet: how it looks up close, its big moons, the spacecraft sent there and where
 * landers and rovers stand. Tilts of the axes and landing places are the real ones. Moons keep their real order,
 * but distances are squeezed and small moons are drawn bigger, or they could not be seen. Where a moon or
 * spacecraft is along its path is not live, except for our own Moon.
 *
 * Maps: planets from Solar System Scope (CC BY 4.0, based on NASA data), moons from NASA and USGS (public domain),
 * recoloured towards what an eye would see: Mars and Neptune were too strong, Venus and Titan show their clouds and
 * haze instead of the ground, and parts no spacecraft has mapped (Triton's north above all) are filled in plainly.
 * Figures: NASA fact sheets and mission pages, checked December 2026.
 */
type Facts = [string, string][];

export interface Look {
  /** The surface, or undefined for a plain ball of its colour */
  map?: string;
  /** A tiny copy of it, for seeing the planet from across the Solar System */
  small?: string;
  colour: string;
  /** Haze at its edge, red green blue from 0 to 1 */
  air?: [number, number, number];
  rings?: 'saturn' | 'uranus';
  /** All cloud, so it darkens softly towards the edge and has no hard shadow line */
  cloudy?: boolean;
  /** Gives its own light: no night side */
  glows?: boolean;
}

export interface Moon extends Card, Look {
  /** Drawn size as a share of its planet's; the real one where that can be seen */
  size: number;
  /** Distance from the planet's middle, in drawn planet radii */
  far: number;
  /** Where on its path, in radians, and the real days per lap (less than 0: against the planet's spin) */
  start: number;
  days: number;
  sites?: Site[];
}
/** A spacecraft at or on its way to the planet */
export interface Probe extends Card { far: number; start: number }
/** A place on the ground, in degrees */
export interface Site extends Card { lat: number; lon: number }

export interface World extends Look {
  /** Drawn radius among its moons, 1 = the edge of the picture */
  r: number;
  /** Lean of its axis in degrees, and hours per spin (less than 0: backwards) */
  lean: number;
  hours: number;
  /** The longitude it first shows us */
  face: number;
  /** Shown under its name */
  line: string;
  moons: Moon[];
  probes: Probe[];
  sites: Site[];
}

const card = (id: string, name: string, about: string, facts: Facts, full = name): Card => ({ id, name, full, about, facts });

export const WORLDS: Record<string, World> = {
  // Not a planet, but gone to in the same way. It spins once in 25.4 days at its middle
  sun: {
    map: sun, small: sunSmall, colour: '#f0a020', glows: true, r: 0.3, lean: 7.25, hours: 609, face: 0, line: 'Our star, up close', moons: [], sites: [],
    probes: [
      { ...card('parker', 'Parker Solar Probe', 'Flies closer to the Sun than anything before it, through its outer air.', [['From', 'United States'], ['Launched', '2018']]), far: 1.55, start: 1.2 },
      { ...card('solarorbiter', 'Solar Orbiter', 'Takes the closest pictures of the Sun, and looks at its poles.', [['From', 'Europe and United States'], ['Launched', '2020']]), far: 2.3, start: 3.9 },
      { ...card('soho', 'SOHO', 'Has watched the Sun without a break from a spot between it and us, and found thousands of comets on the way.', [['From', 'Europe and United States'], ['Launched', '1995']]), far: 3.1, start: 5.6 },
    ],
  },
  mercury: {
    map: mercury, small: mercurySmall, colour: '#a39a8d', r: 0.25, lean: 0, hours: 1407.6, face: 0, line: 'No air, no moons, many craters', moons: [], sites: [],
    probes: [
      { ...card('bepi', 'BepiColombo', 'Two orbiters that travelled together for eight years.', [['From', 'Europe and Japan'], ['Launched', '2018'], ['Reached Mercury', 'November 2026']]), far: 1.9, start: 5.5 },
      { ...card('messenger', 'MESSENGER', 'The first to map all of Mercury. It ended by crashing there, as planned.', [['From', 'United States'], ['In orbit', '2011 to 2015']]), far: 2.7, start: 2.5 },
    ],
  },
  venus: {
    map: venus, small: venusSmall, colour: '#e6d9ae', air: [1, 0.93, 0.75], cloudy: true, r: 0.25, lean: 2.6, hours: -5832.5, face: -30, line: 'Clouds that never open', moons: [],
    probes: [{ ...card('akatsuki', 'Akatsuki', 'Watched the clouds and winds of Venus. Contact was lost in 2024.', [['From', 'Japan'], ['In orbit from', '2015']]), far: 2.3, start: 5.6 }],
    sites: [
      { ...card('venera7', 'Venera 7', 'The first to send data from the surface of another planet.', [['From', 'Soviet Union'], ['Landed', '1970']]), lat: -5, lon: -9 },
      { ...card('venera13', 'Venera 13', 'Sent colour photos of the ground before the heat stopped it.', [['From', 'Soviet Union'], ['Landed', '1982'], ['Lasted', '127 minutes']]), lat: -7.5, lon: -57 },
    ],
  },
  earth: {
    colour: '#55a8e6', r: 0.21, lean: 0, hours: 23.9, face: 0, line: '30 Earths would fit in between', sites: [],
    // Kept on the far side of us from the Sun (see cosmos.ts), and drawn far closer than it is
    probes: [{ ...card('webb', 'Webb', 'The biggest telescope ever sent into space, four times farther off than the Moon.', [['Launched', '2021'], ['Distance', '1.5 million km']], 'James Webb Space Telescope'), far: 4.5, start: 0 }],
    moons: [{
      ...card('moon', 'Moon', 'The only other world people have walked on. It always turns the same side to us.', [['Across', '3,475 km'], ['Distance', '384,000 km'], ['One lap', '27 days'], ['First people', '1969, Apollo 11']], 'The Moon'),
      map: moon, colour: '#b9b6b2', size: 0.273, far: 3.7, start: 0, days: 27.3,
      sites: [
        { ...card('apollo11', 'Apollo 11', 'The first people on the Moon, Neil Armstrong and Buzz Aldrin.', [['From', 'United States'], ['Landed', '20 July 1969'], ['Stayed', '21 hours']]), lat: 0.67, lon: 23.5 },
        { ...card('apollo17', 'Apollo 17', 'The last time people walked on the Moon.', [['From', 'United States'], ['Landed', 'December 1972'], ['Stayed', '3 days']]), lat: 20.2, lon: 30.8 },
        { ...card('luna9', 'Luna 9', 'The first soft landing, and the first photos from the ground.', [['From', 'Soviet Union'], ['Landed', '1966']]), lat: 7.1, lon: -64.4 },
        { ...card('chandrayaan3', 'Chandrayaan-3', 'The first landing near the south pole.', [['From', 'India'], ['Landed', '2023']]), lat: -69.4, lon: 32.3 },
        { ...card('change4', 'Chang’e 4', 'The first landing on the far side, with a rover.', [['From', 'China'], ['Landed', '2019']]), lat: -45.4, lon: 177.6 },
      ],
    }],
  },
  mars: {
    map: mars, small: marsSmall, colour: '#c1744f', air: [0.95, 0.72, 0.55], r: 0.24, lean: 25.2, hours: 24.6, face: 95, line: 'Home to our rovers',
    moons: [
      { ...card('phobos', 'Phobos', 'A lumpy little moon that goes round three times a day.', [['Across', '22 km'], ['One lap', '7.7 hours'], ['Found', '1877']]), map: phobos, colour: '#8f7f72', size: 0.1, far: 1.75, start: 5.75, days: 0.32 },
      { ...card('deimos', 'Deimos', 'So small that you could jump off it.', [['Across', '12 km'], ['One lap', '30 hours'], ['Found', '1877']]), colour: '#a39384', size: 0.08, far: 3, start: 3.5, days: 1.26 },
    ],
    probes: [
      { ...card('mro', 'Reconnaissance Orbiter', 'Takes the sharpest photos of the surface.', [['From', 'United States'], ['In orbit from', '2006']], 'Mars Reconnaissance Orbiter'), far: 2.35, start: 1.75 },
      { ...card('maven', 'MAVEN', 'Studied how Mars lost its air. Contact was lost in December 2025.', [['From', 'United States'], ['In orbit from', '2014']]), far: 2.6, start: 4.7 },
    ],
    sites: [
      { ...card('perseverance', 'Perseverance', 'Looks for signs of ancient life in an old river delta. It brought the first helicopter to another planet.', [['From', 'United States'], ['Landed', '2021'], ['Where', 'Jezero crater']]), lat: 18.4, lon: 77.5 },
      { ...card('curiosity', 'Curiosity', 'A rover the size of a small car, climbing a mountain inside a crater.', [['From', 'United States'], ['Landed', '2012'], ['Where', 'Gale crater']]), lat: -4.6, lon: 137.4 },
      { ...card('zhurong', 'Zhurong', 'China’s first rover on Mars. It went to sleep in 2022 and never woke up.', [['From', 'China'], ['Landed', '2021']]), lat: 25.1, lon: 109.9 },
      { ...card('opportunity', 'Opportunity', 'Planned for 90 days, it drove on until 2018.', [['From', 'United States'], ['Landed', '2004']]), lat: -1.9, lon: -5.5 },
      { ...card('viking1', 'Viking 1', 'Sent the first photo from the ground of Mars.', [['From', 'United States'], ['Landed', '1976']]), lat: 22.5, lon: -48 },
    ],
  },
  jupiter: {
    map: jupiter, small: jupiterSmall, colour: '#cbb59b', cloudy: true, r: 0.27, lean: 3.1, hours: 9.9, face: -45, line: 'Its four big moons, found by Galileo', sites: [],
    moons: [
      { ...card('io', 'Io', 'The most volcanoes anywhere.', [['Across', '3,640 km'], ['One lap', '1.8 days'], ['Found', '1610']]), map: io, colour: '#cbb45c', size: 0.13, far: 1.55, start: 3.75, days: 1.77 },
      { ...card('europa', 'Europa', 'An ocean lies under its ice.', [['Across', '3,120 km'], ['One lap', '3.6 days'], ['Found', '1610']]), map: europa, colour: '#cfc7b4', size: 0.115, far: 2.05, start: 5.55, days: 3.55 },
      { ...card('ganymede', 'Ganymede', 'The biggest moon there is, larger than Mercury.', [['Across', '5,270 km'], ['One lap', '7.2 days'], ['Found', '1610']]), map: ganymede, colour: '#a39b8f', size: 0.19, far: 2.65, start: 0.6, days: 7.15 },
      { ...card('callisto', 'Callisto', 'One of the most cratered places we know.', [['Across', '4,820 km'], ['One lap', '16.7 days'], ['Found', '1610']]), map: callisto, colour: '#6f665c', size: 0.175, far: 3.3, start: 2.7, days: 16.7 },
    ],
    probes: [
      { ...card('juno', 'Juno', 'Dives over the poles to look beneath the clouds.', [['From', 'United States'], ['In orbit from', '2016']]), far: 1.8, start: 1.75 },
      { ...card('clipper', 'Europa Clipper', 'Still on its way, to find out if Europa could hold life.', [['From', 'United States'], ['Launched', '2024'], ['Arrives', '2030']]), far: 3.6, start: 4.45 },
      { ...card('juice', 'Juice', 'Still on its way, to become the first to orbit Ganymede.', [['From', 'Europe'], ['Launched', '2023'], ['Arrives', '2031']]), far: 3.6, start: 5.3 },
    ],
  },
  saturn: {
    map: saturn, small: saturnSmall, colour: '#dcc79c', cloudy: true, rings: 'saturn', r: 0.2, lean: 26.7, hours: 10.7, face: 0, line: 'Rings of ice, with two moons to watch', sites: [],
    moons: [
      { ...card('enceladus', 'Enceladus', 'Jets of water shoot into space through cracks in its ice.', [['Across', '504 km'], ['One lap', '1.4 days'], ['Found', '1789']]), map: enceladus, colour: '#d5dde2', size: 0.09, far: 2.9, start: 3.65, days: 1.37 },
      { ...card('titan', 'Titan', 'Thick orange haze hides lakes of liquid gas.', [['Across', '5,150 km'], ['One lap', '15.9 days'], ['Found', '1655'], ['Visited by', 'Huygens, 2005']]), map: titan, colour: '#dba045', air: [0.95, 0.7, 0.35], cloudy: true, size: 0.23, far: 4, start: 0.75, days: 15.95 },
    ],
    probes: [{ ...card('cassini', 'Cassini', 'Thirteen years among the rings and moons, then it dived into Saturn on purpose.', [['From', 'United States and Europe'], ['In orbit', '2004 to 2017']]), far: 3.5, start: 5.3 }],
  },
  uranus: {
    map: uranus, small: uranusSmall, colour: '#a9dcdf', air: [0.75, 0.95, 0.97], cloudy: true, rings: 'uranus', r: 0.23, lean: 97.8, hours: -17.2, face: 0, line: 'Lying on its side, moons and all', sites: [],
    moons: [
      { ...card('miranda', 'Miranda', 'Its cliffs are among the tallest known.', [['Across', '472 km'], ['One lap', '1.4 days'], ['Found', '1948']]), colour: '#b9bec2', size: 0.09, far: 2.4, start: 3.8, days: 1.41 },
      { ...card('titania', 'Titania', 'The largest moon of Uranus.', [['Across', '1,577 km'], ['One lap', '8.7 days'], ['Found', '1787']]), colour: '#a89c92', size: 0.12, far: 3.5, start: 0.7, days: 8.71 },
    ],
    probes: [{ ...card('voyager2u', 'Voyager 2', 'Flew past in 1986. Nothing else has been here.', [['From', 'United States'], ['Flew past', '1986']]), far: 3, start: 5.2 }],
  },
  neptune: {
    map: neptune, small: neptuneSmall, colour: '#86bfdf', air: [0.6, 0.85, 1], cloudy: true, r: 0.23, lean: 28.3, hours: 16.1, face: 0, line: 'The fastest winds of any planet', sites: [],
    moons: [{ ...card('triton', 'Triton', 'It goes round backwards, and is so cold that its ground is frozen nitrogen.', [['Across', '2,707 km'], ['One lap', '5.9 days'], ['Found', '1846']]), map: triton, colour: '#cdbdb2', size: 0.15, far: 2.8, start: 0.7, days: -5.88 }],
    probes: [{ ...card('voyager2n', 'Voyager 2', 'Flew past in 1989. Nothing else has been here.', [['From', 'United States'], ['Flew past', '1989']]), far: 3.5, start: 5.2 }],
  },
};

/** What we are zooming towards: a planet, and one of its moons if it goes that far */
export interface Focus { planet: string; moon: string | null }
export const EARTH: Focus = { planet: 'earth', moon: null };
export const isEarth = (f: Focus) => f.planet === 'earth' && !f.moon;
export const moonOf = (f: Focus) => WORLDS[f.planet].moons.find((m) => m.id === f.moon);
