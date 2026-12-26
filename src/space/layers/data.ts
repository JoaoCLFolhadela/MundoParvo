/*
 * The layers around the Earth: what each one is, and the figures on its card.
 * Satellite counts: CelesTrak's active catalogue as summed up on azmth.space, 22 Dec 2026 (counts only; no positions are used).
 * Agency missions, orbits of the other fleets and incident details: operators' own pages and Wikipedia, Dec 2026.
 * The later run-ins in orbit also from news reports (Breaking Defense, Defense News, Axios, Space.com, PBS).
 * Debris: ESA Space Environment Report 2026. Positions are not live: each dot flies an orbit of the right height and tilt.
 */

export interface Info {
  title: string;
  about: string;
  facts: [string, string][];
}

/** [share of the fleet, height in km, tilt in degrees] */
export type Shell = [number, number, number];

export interface Fleet extends Info {
  id: string;
  name: string;
  colour: string;
  count: number;
  shells: Shell[];
}

const TOTAL = 16957;
const fleet = (id: string, name: string, colour: string, count: number, shells: Shell[], title: string, about: string, facts: [string, string][]): Fleet =>
  ({ id, name, colour, count, shells, title, about, facts: [['Working satellites', count.toLocaleString('en-US')], ...facts] });

/** Each agency's best-known working missions, one dot each: not its whole fleet, which has no reliable count */
type Mission = [name: string, km: number, tilt: number];
const agency = (id: string, name: string, colour: string, title: string, about: string, list: Mission[]): Fleet =>
  ({ id, name, colour, title, about, count: list.length, shells: list.map(([, km, tilt]) => [1 / list.length, km, tilt]), facts: list.map(([mission, km]) => [mission, `${km.toLocaleString('en-US')} km up`]) });
const AGENCIES: Fleet[] = [
  agency('nasa', 'NASA', '#ff5d4d', 'NASA, United States', 'Some of its best-known satellites.',
    [['Terra', 705, 98.2], ['Aqua', 705, 98.2], ['Landsat 8', 705, 98.2], ['Landsat 9', 705, 98.2], ['Swift', 400, 20.6], ['Fermi', 535, 25.6], ['ICESat-2', 496, 92], ['SWOT', 891, 77.6], ['PACE', 677, 98]]),
  agency('esa', 'ESA', '#4dffb0', 'European Space Agency', 'Its own satellites and the Sentinels of Europe’s Copernicus programme.',
    [['Sentinel-1', 693, 98.2], ['Sentinel-2', 786, 98.6], ['Sentinel-3', 814, 98.6], ['Sentinel-5P', 824, 98.7], ['Sentinel-6', 1336, 66], ['Swarm', 460, 87.4], ['CryoSat', 720, 92], ['SMOS', 765, 98.4], ['Biomass', 666, 98], ['EarthCARE', 393, 97]]),
  agency('jaxa', 'JAXA', '#ffffff', 'JAXA, Japan', 'Some of Japan’s Earth and sky watchers.',
    [['ALOS-2', 628, 97.9], ['ALOS-4', 628, 97.9], ['GCOM-W', 699, 98.2], ['GCOM-C', 798, 98.1], ['GOSAT-2', 613, 97.8], ['XRISM', 550, 31]]),
  agency('dlr', 'DLR', '#d6ff4d', 'DLR, Germany', 'Radar twins and a colour camera run by the German Aerospace Center.',
    [['TerraSAR-X', 514, 97.4], ['TanDEM-X', 514, 97.4], ['EnMAP', 653, 98]]),
];

const NAMED: Fleet[] = [
  fleet('starlink', 'Starlink', '#7db4ff', 11138, [[0.45, 463, 53], [0.4, 485, 43], [0.1, 472, 70], [0.05, 462, 97.3]],
    'Starlink', 'SpaceX’s internet from orbit. It flies low, so it takes thousands to keep one always overhead.', [['Share of all', '2 in 3'], ['Height', 'About 480 km']]),
  fleet('oneweb', 'OneWeb', '#c9a2ff', 683, [[1, 1200, 87.9]], 'OneWeb', 'Europe’s internet constellation, run by Eutelsat.', [['Height', '1,200 km']]),
  fleet('leo', 'Amazon Leo', '#ffb45e', 427, [[0.5, 630, 51.9], [0.3, 610, 42], [0.2, 590, 33]], 'Amazon Leo', 'Amazon’s internet constellation, still being launched.', [['Height', '590 to 630 km']]),
  fleet('china', 'China’s internet', '#ff7a7a', 542, [[0.5, 1070, 89], [0.3, 1100, 86.5], [0.2, 1150, 50]], 'Qianfan and Guowang', 'China’s two internet constellations, both still being launched.', [['Height', 'About 1,100 km']]),
  fleet('nav', 'Navigation', '#ffe27a', 119, [[0.27, 20180, 55], [0.19, 19130, 64.8], [0.23, 23222, 56], [0.21, 21528, 55], [0.1, 35786, 0]],
    'Navigation satellites', 'What your phone listens to for its position: GPS (United States), Galileo (Europe), GLONASS (Russia) and BeiDou (China).', [['Height', '19,000 km and up']]),
  fleet('geo', 'Fixed over one spot', '#ff9ed8', 553, [[1, 35786, 0]], 'The geostationary ring', 'So high that one lap takes a day, so each hangs over the same spot: television, weather and relay satellites.', [['Height', '35,786 km']]),
  fleet('iceye', 'ICEYE', '#4de4ff', 34, [[0.7, 570, 97.7], [0.3, 530, 45]], 'ICEYE', 'Finnish radar satellites that see the ground through cloud and darkness.', [['Launched since 2018', '76']]),
  fleet('planet', 'Planet', '#8cff6b', 138, [[1, 500, 97.5]], 'Planet', 'Small American cameras that photograph nearly all the land on Earth, day after day.', []),
  ...AGENCIES,
];

const others = TOTAL - NAMED.reduce((sum, f) => sum + f.count, 0);
export const FLEETS: Fleet[] = [
  ...NAMED,
  fleet('rest', 'Everyone else', '#8f9bb3', others, [[0.6, 550, 97.6], [0.25, 700, 98], [0.15, 1000, 55]],
    'Everyone else', 'Companies, armies, universities and countries with a few satellites each.', []),
];
export const SATELLITES: Info = {
  title: 'Working satellites', about: 'One dot for each. Pick an operator in the list to see only theirs. Heights are stretched and positions are not live.',
  facts: [['Working now', 'About 17,000'], ['Starlink’s share', '2 in 3']],
};

/** Pieces of 10 cm and more, one dot each. Thickest between 750 and 1,000 km up */
export const JUNK_COUNT = 68450;
export const JUNK: Info = {
  title: 'Space junk', about: 'Dead satellites, spent rockets and the splinters of crashes and explosions. Even a small piece can destroy a satellite. One dot for each piece of 10 cm or more.',
  facts: [['10 cm and bigger', '68,000'], ['1 to 10 cm', '1.5 million'], ['1 mm to 1 cm', '230 million']],
};
export const BELTS: Info = {
  title: 'Radiation belts', about: 'Two rings of fast particles trapped by the Earth’s magnetism, named after James Van Allen. Astronauts bound for the Moon have to cross them quickly.',
  facts: [['Inner belt', '1,000 to 12,000 km up'], ['Outer belt', '13,000 to 60,000 km up'], ['Inner holds', 'Mostly protons'], ['Outer holds', 'Mostly electrons']],
};
export const SHIELD: Info = {
  title: 'Magnetic shield', about: 'The Earth is a magnet. Its field turns aside the wind of particles from the Sun, which squashes it on the day side and draws it out into a long tail on the night side.',
  facts: [['Edge towards the Sun', 'About 64,000 km'], ['Tail', 'Millions of km'], ['Magnetic pole', 'Northern Canada'], ['It moves', 'About 35 km a year']],
};
export const AURORA: Info = {
  title: 'Auroras', about: 'Particles guided down by the magnetic field make the air glow in two rings around the magnetic poles: the northern and southern lights.',
  facts: [['Height', 'From 100 km up'], ['Green', 'Oxygen'], ['Red', 'Oxygen, higher up'], ['Blue and purple', 'Nitrogen']],
};

export interface Incident extends Info {
  /** [longitude, latitude] */
  at: [number, number];
  /** Height, for what happened in orbit */
  km?: number;
}
const incident = (title: string, lon: number, lat: number, when: string, where: string, about: string, dead?: string): Incident =>
  ({ title, at: [lon, lat], about, facts: [['When', when], ['Where', where], ...(dead ? [['Lives lost', dead] as [string, string]] : [])] });
/** In orbit. Where no report says above which place it happened, the spot is only for show and the card names none */
const aloft = (title: string, km: number, lon: number, lat: number, when: string, where: string, about: string): Incident =>
  ({ ...incident(title, lon, lat, when, where, about), km });

export const INCIDENTS: Incident[] = [
  incident('Nedelin disaster', 66, 47.2, '1960', 'Baikonur', 'A Soviet missile caught fire on its pad with people all around it. It was kept secret for decades.', '54 to 150'),
  incident('Apollo 1', -78.6, 30.4, '1967', 'Cape Kennedy', 'Fire swept the cabin during a test on the ground.', '3'),
  incident('Soyuz 1', 59.56, 51.36, '1967', 'Orenburg, Russia', 'The parachute failed on the way home.', '1'),
  incident('Soyuz 11', 67, 47.3, '1971', 'Kazakhstan', 'The cabin lost its air before landing. The only people to have died in space itself.', '3'),
  incident('Kosmos 954', -105, 63, '1978', 'Northern Canada', 'A Soviet satellite with a nuclear reactor fell and scattered radioactive pieces over the snow.'),
  incident('Skylab falls', 124, -31.5, '1979', 'Western Australia', 'America’s first space station came down, partly over land. Nobody was hurt.'),
  incident('Plesetsk explosion', 44, 64.2, '1980', 'Plesetsk, Russia', 'A rocket exploded while being fuelled.', '48'),
  incident('Challenger', -77.6, 26.8, '1986', 'Off Florida', 'The shuttle broke apart just over a minute after lift-off.', '7'),
  incident('Salyut 7 falls', -60.72, -32.82, '1991', 'Argentina', 'A dead Soviet station rained pieces on a town.'),
  incident('Intelsat 708', 104.6, 26.8, '1996', 'Xichang, China', 'The rocket veered into a village seconds after launch. The true death toll is disputed.', 'At least 6'),
  incident('Mir comes home', 177.4, -17.8, '2001', 'Over Fiji', 'The old station was steered down into the Pacific, seen burning from Fiji.'),
  incident('Columbia', -94.5, 31.5, '2003', 'Over Texas', 'The shuttle broke up on re-entry through a damaged wing.', '7'),
  incident('Alcântara explosion', -42.2, -3.6, '2003', 'Brazil', 'A rocket ignited on its tower days before launch.', '21'),
  aloft('China shoots a satellite', 860, 100, 36, '2007', '860 km above China', 'A missile test destroyed an old weather satellite, leaving more than 3,000 tracked pieces.'),
  aloft('America shoots a satellite', 247, -165, 22, '2008', '247 km above the Pacific', 'A missile destroyed a failed American spy satellite, to stop its toxic fuel coming down, the US said. Russia called it a weapons test.'),
  aloft('First satellite crash', 789, 97, 74, '2009', '789 km above Siberia', 'A working Iridium satellite and a dead Russian one collided, leaving over 2,000 tracked pieces.'),
  aloft('Eavesdropper on a French link', 35786, 38, 0, '2017', '36,000 km up', 'A Russian satellite sidled up to a French and Italian military one. France called it spying.'),
  aloft('India shoots a satellite', 283, 87.5, 19, '2019', '283 km up', 'India destroyed one of its own satellites with a missile, to show that it could. The last tracked piece fell in 2022.'),
  aloft('Russia shadows a spy satellite', 650, -55, 35, '2020', 'Low orbit', 'A Russian satellite let out a smaller one, and they moved in close to an American spy satellite. The US called it unusual and disturbing.'),
  aloft('China dodges Starlink', 390, 65, 40, '2021', 'At China’s space station', 'China told the United Nations that its station twice had to move out of the way of Starlink satellites.'),
  aloft('Russia shoots a satellite', 480, 45, 66, '2021', 'About 480 km above Russia', 'A missile test made some 1,500 tracked pieces. The space station crew took shelter.'),
  aloft('Cracked window', 390, 150, 35, '2025', 'At China’s space station', 'A crew ship’s window cracked, probably hit by space junk. The three astronauts went home on another ship.'),
  aloft('Russia tails an ICEYE satellite', 555, -20, 58, '2026', 'About 555 km up', 'A Russian military satellite came within about 500 m of a radar satellite of ICEYE’s American arm, sent up by SpaceX, and followed it for days. The US said it was acting like a weapon.'),
];
