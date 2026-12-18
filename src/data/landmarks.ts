/**
 * God mode landmark layers: places a god would point at from orbit. Spaceports, great military bases,
 * the big telescopes and the huge experiments of physics. Each is a pin with a short story.
 * Positions and dates from each place's Wikipedia article (checked Dec 2026).
 */

import type { LayerCategoryId } from './mapModes';

export type LandmarkKind = 'spaceport' | 'base' | 'telescope' | 'experiment';

export interface LandmarkLayer {
  kind: LandmarkKind;
  label: string;
  /** Singular, for the card */
  one: string;
  /** The layer tab whose pins switch it on */
  category: LayerCategoryId;
}

export const LANDMARK_LAYERS: LandmarkLayer[] = [
  { kind: 'spaceport', label: 'Spaceports', one: 'Spaceport', category: 'science' },
  { kind: 'base', label: 'Military bases', one: 'Military base', category: 'military' },
  { kind: 'telescope', label: 'Telescopes', one: 'Observatory', category: 'science' },
  { kind: 'experiment', label: 'Great experiments', one: 'Experiment', category: 'science' },
];

export interface Landmark {
  kind: LandmarkKind;
  name: string;
  /** [longitude, latitude] */
  at: [number, number];
  /** Where it is, as people say it */
  where: string;
  /** Year it opened or first worked; a later year with "planned" for one still being built */
  since: string;
  /** 1 = famous, shown from the world view; 2 = shown once there is room */
  tier: 1 | 2;
  note: string;
  /** English Wikipedia article title */
  wiki: string;
}

export const LANDMARKS: Landmark[] = [
  // ── Spaceports ──
  { kind: 'spaceport', name: 'Cape Canaveral & Kennedy', at: [-80.6, 28.5], where: 'Florida, United States', since: '1950', tier: 1, wiki: 'Kennedy Space Center', note: 'Where Apollo left for the Moon. Today the busiest launch coast on Earth, shared by NASA, SpaceX and the Space Force.' },
  { kind: 'spaceport', name: 'Vandenberg', at: [-120.57, 34.74], where: 'California, United States', since: '1958', tier: 2, wiki: 'Vandenberg Space Force Base', note: 'Launches south over the Pacific into polar orbits, where spy and weather satellites circle.' },
  { kind: 'spaceport', name: 'Starbase', at: [-97.16, 25.99], where: 'Boca Chica, Texas, United States', since: '2019', tier: 2, wiki: 'SpaceX Starbase', note: 'SpaceX’s own town at the Mexican border, where the giant Starship is built and flown.' },
  { kind: 'spaceport', name: 'Wallops', at: [-75.46, 37.94], where: 'Virginia, United States', since: '1945', tier: 2, wiki: 'Wallops Flight Facility', note: 'One of the oldest launch sites in the world, now sending supply ships to the space station.' },
  { kind: 'spaceport', name: 'Baikonur', at: [63.31, 45.96], where: 'Kazakhstan, leased by Russia', since: '1957', tier: 1, wiki: 'Baikonur Cosmodrome', note: 'Sputnik and Gagarin flew from here. The first and largest spaceport, rented by Russia from Kazakhstan.' },
  { kind: 'spaceport', name: 'Plesetsk', at: [40.57, 62.93], where: 'Arkhangelsk, Russia', since: '1957', tier: 2, wiki: 'Plesetsk Cosmodrome', note: 'A northern military cosmodrome, once the most used launch site in the world.' },
  { kind: 'spaceport', name: 'Vostochny', at: [128.33, 51.88], where: 'Amur, Russia', since: '2016', tier: 2, wiki: 'Vostochny Cosmodrome', note: 'Russia’s new cosmodrome in the Far East, built so it need not rely on Baikonur.' },
  { kind: 'spaceport', name: 'Guiana Space Centre', at: [-52.77, 5.24], where: 'Kourou, French Guiana (France)', since: '1968', tier: 1, wiki: 'Guiana Space Centre', note: 'Europe’s spaceport, close to the equator, where the Earth’s spin gives rockets a free push. Ariane flies from here.' },
  { kind: 'spaceport', name: 'Jiuquan', at: [100.29, 40.96], where: 'Inner Mongolia, China', since: '1958', tier: 1, wiki: 'Jiuquan Satellite Launch Center', note: 'China’s first spaceport, in the Gobi desert. Every Chinese astronaut has launched from here.' },
  { kind: 'spaceport', name: 'Wenchang', at: [110.95, 19.61], where: 'Hainan, China', since: '2016', tier: 2, wiki: 'Wenchang Space Launch Site', note: 'China’s southern seaside spaceport for its heaviest rockets, space station modules and Moon missions.' },
  { kind: 'spaceport', name: 'Xichang', at: [102.03, 28.25], where: 'Sichuan, China', since: '1984', tier: 2, wiki: 'Xichang Satellite Launch Center', note: 'Mountain spaceport for satellites bound for high orbit, and the first Chinese Moon probes.' },
  { kind: 'spaceport', name: 'Taiyuan', at: [111.61, 38.85], where: 'Shanxi, China', since: '1968', tier: 2, wiki: 'Taiyuan Satellite Launch Center', note: 'Sends weather and Earth-watching satellites into polar orbits.' },
  { kind: 'spaceport', name: 'Satish Dhawan', at: [80.23, 13.72], where: 'Sriharikota, India', since: '1971', tier: 1, wiki: 'Satish Dhawan Space Centre', note: 'India’s spaceport on a barrier island. Chandrayaan went to the Moon and Mangalyaan to Mars from here.' },
  { kind: 'spaceport', name: 'Tanegashima', at: [130.97, 30.40], where: 'Kagoshima, Japan', since: '1969', tier: 1, wiki: 'Tanegashima Space Center', note: 'Often called the most beautiful spaceport in the world: Japan’s launch pads on a subtropical island.' },
  { kind: 'spaceport', name: 'Naro', at: [127.53, 34.43], where: 'Goheung, South Korea', since: '2009', tier: 2, wiki: 'Naro Space Center', note: 'South Korea’s spaceport, where its own Nuri rocket reached orbit in 2022.' },
  { kind: 'spaceport', name: 'Mahia', at: [177.86, -39.26], where: 'North Island, New Zealand', since: '2016', tier: 2, wiki: 'Rocket Lab Launch Complex 1', note: 'The first private orbital spaceport, on a sheep-farming peninsula, home of Rocket Lab’s Electron.' },
  { kind: 'spaceport', name: 'Alcântara', at: [-44.40, -2.37], where: 'Maranhão, Brazil', since: '1990', tier: 2, wiki: 'Alcântara Space Center', note: 'Almost on the equator, one of the best-placed launch sites in the world, still waiting for regular launches.' },
  { kind: 'spaceport', name: 'Andøya', at: [16.02, 69.29], where: 'Nordland, Norway', since: '1962', tier: 2, wiki: 'Andøya Space', note: 'A sounding-rocket range above the Arctic Circle that became mainland Europe’s first orbital spaceport, with its first successful orbital launch in 2026.' },
  { kind: 'spaceport', name: 'Semnan', at: [53.92, 35.23], where: 'Semnan, Iran', since: '2008', tier: 2, wiki: 'Imam Khomeini Space Launch Terminal', note: 'Iran’s desert spaceport, where its first home-made satellite was launched in 2009. Struck and destroyed in March 2026, during the Iran war.' },
  { kind: 'spaceport', name: 'Sohae', at: [124.71, 39.66], where: 'North Pyongan, North Korea', since: '2012', tier: 2, wiki: 'Sohae Satellite Launching Station', note: 'North Korea’s launch site on the Yellow Sea coast.' },

  // ── Military bases ──
  { kind: 'base', name: 'Norfolk Naval Station', at: [-76.31, 36.95], where: 'Virginia, United States', since: '1917', tier: 1, wiki: 'Naval Station Norfolk', note: 'The largest naval base in the world, home port of the US Atlantic fleet and its aircraft carriers.' },
  { kind: 'base', name: 'Pearl Harbor', at: [-157.95, 21.35], where: 'Hawaii, United States', since: '1908', tier: 1, wiki: 'Joint Base Pearl Harbor–Hickam', note: 'Attacked by Japan on 7 December 1941, which brought the United States into the Second World War. HQ of the US Pacific fleet.' },
  { kind: 'base', name: 'Fort Bragg', at: [-79.0, 35.14], where: 'North Carolina, United States', since: '1918', tier: 2, wiki: 'Fort Bragg', note: 'One of the most populous military bases in the world, home of the paratroopers and special forces.' },
  { kind: 'base', name: 'Cheyenne Mountain', at: [-104.85, 38.74], where: 'Colorado, United States', since: '1967', tier: 2, wiki: 'Cheyenne Mountain Complex', note: 'A command post dug into a mountain behind blast doors, built to survive a nuclear war and watch the skies.' },
  { kind: 'base', name: 'Area 51', at: [-115.81, 37.24], where: 'Nevada, United States', since: '1955', tier: 2, wiki: 'Area 51', note: 'A secret test airfield where the U-2 and stealth planes were flown, and the heart of a thousand UFO stories.' },
  { kind: 'base', name: 'Pituffik', at: [-68.70, 76.53], where: 'Greenland (Denmark)', since: '1951', tier: 2, wiki: 'Pituffik Space Base', note: 'Formerly Thule. The northernmost US base, with radar watching for missiles over the pole.' },
  { kind: 'base', name: 'Guantánamo Bay', at: [-75.10, 19.90], where: 'Cuba, leased by the United States', since: '1903', tier: 1, wiki: 'Guantanamo Bay Naval Base', note: 'The oldest US base abroad, held on a 1903 lease that Cuba rejects, and known for its prison camp.' },
  { kind: 'base', name: 'Lajes Field', at: [-27.09, 38.76], where: 'Terceira, Azores, Portugal', since: '1943', tier: 2, wiki: 'Lajes Field', note: 'A Portuguese air base in the mid-Atlantic, used by the US since the Second World War as a stepping stone across the ocean.' },
  { kind: 'base', name: 'Rota', at: [-6.35, 36.62], where: 'Cádiz, Spain', since: '1953', tier: 2, wiki: 'Naval Station Rota', note: 'A Spanish naval base shared with the US Navy, home of the destroyers of NATO’s missile shield.' },
  { kind: 'base', name: 'Gibraltar', at: [-5.35, 36.14], where: 'Gibraltar (United Kingdom)', since: '1704', tier: 2, wiki: 'Gibraltar', note: 'The Rock guarding the gate between the Atlantic and the Mediterranean, British since 1704.' },
  { kind: 'base', name: 'Faslane', at: [-4.82, 56.07], where: 'Scotland, United Kingdom', since: '1942', tier: 2, wiki: 'HMNB Clyde', note: 'Home of Britain’s nuclear-armed submarines.' },
  { kind: 'base', name: 'Île Longue', at: [-4.51, 48.30], where: 'Brittany, France', since: '1970', tier: 2, wiki: 'Île Longue', note: 'France’s nuclear submarine base, one of the most guarded places in Europe.' },
  { kind: 'base', name: 'Ramstein', at: [7.60, 49.44], where: 'Rhineland-Palatinate, Germany', since: '1953', tier: 1, wiki: 'Ramstein Air Base', note: 'HQ of the US Air Force in Europe and NATO’s air command, the hub for US flights to Europe, Africa and the Middle East.' },
  { kind: 'base', name: 'Aviano', at: [12.60, 46.03], where: 'Friuli, Italy', since: '1954', tier: 2, wiki: 'Aviano Air Base', note: 'An Italian air base at the foot of the Alps hosting US fighter wings.' },
  { kind: 'base', name: 'Camp Bondsteel', at: [21.25, 42.36], where: 'Kosovo', since: '1999', tier: 2, wiki: 'Camp Bondsteel', note: 'The main US base of the NATO peacekeeping force in Kosovo.' },
  { kind: 'base', name: 'Incirlik', at: [35.43, 37.00], where: 'Adana, Turkey', since: '1955', tier: 2, wiki: 'Incirlik Air Base', note: 'A Turkish air base used by NATO, close to the Syrian border.' },
  { kind: 'base', name: 'Akrotiri', at: [32.99, 34.59], where: 'Cyprus (UK Sovereign Base Area)', since: '1956', tier: 2, wiki: 'RAF Akrotiri', note: 'British soil on Cyprus, kept at independence in 1960 as a forward air base for the Middle East.' },
  { kind: 'base', name: 'Sevastopol', at: [33.53, 44.62], where: 'Crimea, occupied by Russia since 2014', since: '1783', tier: 1, wiki: 'Sevastopol Naval Base', note: 'Home of the Black Sea Fleet since Catherine the Great. Its lease was one reason Russia seized Crimea in 2014.' },
  { kind: 'base', name: 'Severomorsk', at: [33.42, 69.07], where: 'Murmansk, Russia', since: '1933', tier: 2, wiki: 'Severomorsk', note: 'HQ of Russia’s Northern Fleet, its strongest, with most of its nuclear submarines nearby.' },
  { kind: 'base', name: 'Al Udeid', at: [51.31, 25.12], where: 'Qatar', since: '1996', tier: 1, wiki: 'Al Udeid Air Base', note: 'The largest US base in the Middle East, which runs the air war over the whole region.' },
  { kind: 'base', name: 'Djibouti', at: [43.10, 11.57], where: 'Djibouti', since: '2002', tier: 1, wiki: 'Camp Lemonnier', note: 'A tiny country at the mouth of the Red Sea hosting the bases of the US, China (its first abroad, 2017), France, Japan and Italy side by side.' },
  { kind: 'base', name: 'Diego Garcia', at: [72.41, -7.31], where: 'Chagos Islands, Indian Ocean', since: '1971', tier: 1, wiki: 'Naval Support Facility Diego Garcia', note: 'An atoll in the middle of the Indian Ocean, its people removed in the 1970s for a US–UK base. In 2024 the UK agreed to hand the islands to Mauritius but keep the base.' },
  { kind: 'base', name: 'Yulin', at: [109.55, 18.22], where: 'Hainan, China', since: '1950s', tier: 2, wiki: 'Yulin Naval Base', note: 'China’s southern naval base, with tunnels for submarines cut into the hills, facing the South China Sea.' },
  { kind: 'base', name: 'Kadena', at: [127.77, 26.36], where: 'Okinawa, Japan', since: '1945', tier: 1, wiki: 'Kadena Air Base', note: 'The largest US air base in the Pacific, on an island where a fifth of the land is held by the US military.' },
  { kind: 'base', name: 'Yokosuka', at: [139.66, 35.29], where: 'Kanagawa, Japan', since: '1945', tier: 2, wiki: 'United States Fleet Activities Yokosuka', note: 'Home port of the US Seventh Fleet and the only US aircraft carrier based abroad.' },
  { kind: 'base', name: 'Camp Humphreys', at: [127.03, 36.96], where: 'Pyeongtaek, South Korea', since: '1919', tier: 2, wiki: 'Camp Humphreys', note: 'The largest US base abroad by area, a whole American town south of Seoul.' },
  { kind: 'base', name: 'Pine Gap', at: [133.74, -23.80], where: 'Northern Territory, Australia', since: '1970', tier: 2, wiki: 'Pine Gap', note: 'Golf-ball radomes in the outback: a joint US–Australian station that listens to satellites.' },
  { kind: 'base', name: 'Mount Pleasant', at: [-58.45, -51.82], where: 'Falkland Islands (United Kingdom)', since: '1985', tier: 2, wiki: 'RAF Mount Pleasant', note: 'Built after the 1982 war with Argentina to guard the islands.' },

  // Other powers
  { kind: 'base', name: 'Qingdao', at: [120.38, 36.07], where: 'Shandong, China', since: '1950', tier: 2, wiki: 'Northern Theater Command Navy', note: 'HQ of China’s northern fleet and home of its first aircraft carrier, the Liaoning, guarding the Yellow Sea and Beijing’s approaches.' },
  { kind: 'base', name: 'Zhanjiang', at: [110.40, 21.20], where: 'Guangdong, China', since: '1949', tier: 2, wiki: 'Southern Theater Command Navy', note: 'HQ of China’s southern fleet, the force that patrols the South China Sea.' },
  { kind: 'base', name: 'Fiery Cross Reef', at: [112.89, 9.55], where: 'Spratly Islands, South China Sea', since: '2015', tier: 1, wiki: 'Fiery Cross Reef', note: 'A reef China dredged into an island with a 3 km runway, one of seven such outposts. The Philippines, Vietnam and Taiwan claim it too.' },
  { kind: 'base', name: 'Ream', at: [103.62, 10.50], where: 'Sihanoukville, Cambodia', since: '2024', tier: 2, wiki: 'Ream Naval Base', note: 'A Cambodian base on the Gulf of Thailand, rebuilt with Chinese money and visited by Chinese warships.' },
  { kind: 'base', name: 'Kaliningrad', at: [19.91, 54.65], where: 'Baltiysk, Russia', since: '1945', tier: 1, wiki: 'Baltic Fleet', note: 'Russia’s Baltic Fleet in an exclave between Poland and Lithuania, armed with missiles that reach much of Europe.' },
  { kind: 'base', name: 'Vladivostok', at: [131.89, 43.11], where: 'Primorye, Russia', since: '1860', tier: 1, wiki: 'Pacific Fleet (Russia)', note: 'Its name means “ruler of the East”: HQ of Russia’s Pacific Fleet, facing Japan, Korea and China.' },
  { kind: 'base', name: 'Engels', at: [46.20, 51.48], where: 'Saratov, Russia', since: '1930', tier: 2, wiki: 'Engels-2 (air base)', note: 'Home of Russia’s strategic bombers, the Tu-160 “White Swans” and Tu-95s that carry nuclear cruise missiles.' },
  { kind: 'base', name: 'Gyumri', at: [43.85, 40.79], where: 'Shirak, Armenia', since: '1995', tier: 2, wiki: '102nd Military Base', note: 'Russia’s base in the South Caucasus, on Armenia’s border with Turkey.' },
  { kind: 'base', name: '201st Base', at: [68.78, 38.56], where: 'Dushanbe, Tajikistan', since: '2004', tier: 2, wiki: '201st Military Base', note: 'Russia’s largest base abroad, watching the border with Afghanistan.' },
  { kind: 'base', name: 'Toulon', at: [5.92, 43.12], where: 'Provence, France', since: '1599', tier: 2, wiki: 'Toulon arsenal', note: 'France’s main naval base on the Mediterranean, home of the aircraft carrier Charles de Gaulle.' },
  { kind: 'base', name: 'Camp de la Paix', at: [54.39, 24.52], where: 'Abu Dhabi, United Arab Emirates', since: '2009', tier: 2, wiki: 'Camp de la Paix', note: 'France’s permanent base in the Gulf, the first it had opened abroad in 50 years.' },
  { kind: 'base', name: 'Portsmouth', at: [-1.11, 50.80], where: 'Hampshire, United Kingdom', since: '1194', tier: 2, wiki: 'HMNB Portsmouth', note: 'The Royal Navy’s oldest home port, home of its two aircraft carriers and of Nelson’s Victory.' },
  { kind: 'base', name: 'Bahrain', at: [50.61, 26.21], where: 'Manama, Bahrain', since: '1971', tier: 2, wiki: 'Naval Support Activity Bahrain', note: 'HQ of the US Fifth Fleet, on the site of Britain’s old HMS Jufair. Badly damaged in the 2026 Iran war.' },
  { kind: 'base', name: 'Port Blair', at: [92.73, 11.67], where: 'Andaman and Nicobar Islands, India', since: '2001', tier: 1, wiki: 'Andaman and Nicobar Command', note: 'India’s only command of all three services, at the mouth of the Strait of Malacca, through which much of China’s oil passes.' },
  { kind: 'base', name: 'Karwar', at: [74.14, 14.78], where: 'Karnataka, India', since: '2005', tier: 2, wiki: 'INS Kadamba', note: 'India’s new giant naval base on the Arabian Sea, built to become the largest east of the Suez Canal.' },
  { kind: 'base', name: 'TURKSOM', at: [45.30, 2.03], where: 'Mogadishu, Somalia', since: '2017', tier: 2, wiki: 'Camp TURKSOM', note: 'Turkey’s largest base abroad, where it trains Somalia’s army.' },

  // ── Telescopes ──
  { kind: 'telescope', name: 'ALMA', at: [-67.75, -23.02], where: 'Atacama, Chile', since: '2013', tier: 1, wiki: 'Atacama Large Millimeter Array', note: '66 dishes on a plateau 5,000 m high, working as one giant eye. It took part in the first picture of a black hole.' },
  { kind: 'telescope', name: 'Very Large Telescope', at: [-70.40, -24.63], where: 'Paranal, Chile', since: '1998', tier: 1, wiki: 'Very Large Telescope', note: 'Europe’s four 8-metre telescopes on a desert mountain, among the most productive ever built.' },
  { kind: 'telescope', name: 'Extremely Large Telescope', at: [-70.19, -24.59], where: 'Cerro Armazones, Chile', since: '2029 planned', tier: 2, wiki: 'Extremely Large Telescope', note: 'A 39-metre mirror under construction, to be the biggest eye on the sky. It should see planets around other stars.' },
  { kind: 'telescope', name: 'Vera C. Rubin Observatory', at: [-70.74, -30.24], where: 'Cerro Pachón, Chile', since: '2025', tier: 2, wiki: 'Vera C. Rubin Observatory', note: 'Holds the largest camera ever built and will film the whole southern sky every few nights for ten years.' },
  { kind: 'telescope', name: 'Giant Magellan Telescope', at: [-70.68, -29.05], where: 'Las Campanas, Chile', since: '2030s planned', tier: 2, wiki: 'Giant Magellan Telescope', note: 'Seven giant mirrors in a flower, under construction.' },
  { kind: 'telescope', name: 'Mauna Kea', at: [-155.47, 19.82], where: 'Hawaii, United States', since: '1967', tier: 1, wiki: 'Maunakea Observatories', note: 'A dozen telescopes on a sacred volcano 4,200 m above the Pacific, including the Keck twins.' },
  { kind: 'telescope', name: 'Palomar', at: [-116.86, 33.36], where: 'California, United States', since: '1948', tier: 2, wiki: 'Palomar Observatory', note: 'Its 5-metre Hale telescope was the largest in the world for nearly 30 years.' },
  { kind: 'telescope', name: 'Very Large Array', at: [-107.62, 34.08], where: 'New Mexico, United States', since: '1980', tier: 2, wiki: 'Very Large Array', note: '27 radio dishes on rails in the desert, famous from the film Contact.' },
  { kind: 'telescope', name: 'Green Bank', at: [-79.84, 38.43], where: 'West Virginia, United States', since: '2000', tier: 2, wiki: 'Green Bank Telescope', note: 'The largest steerable dish in the world, inside a zone where radio transmitters are restricted.' },
  { kind: 'telescope', name: 'Arecibo', at: [-66.75, 18.34], where: 'Puerto Rico (United States)', since: '1963', tier: 2, wiki: 'Arecibo Telescope', note: 'A 305-metre dish set in a sinkhole, which sent humanity’s message to the stars in 1974. It collapsed in 2020.' },
  { kind: 'telescope', name: 'Roque de los Muchachos', at: [-17.89, 28.76], where: 'La Palma, Canary Islands, Spain', since: '1985', tier: 1, wiki: 'Roque de los Muchachos Observatory', note: 'Above the clouds on a volcanic island, home of the Gran Telescopio Canarias, the largest single-mirror telescope.' },
  { kind: 'telescope', name: 'Effelsberg', at: [6.88, 50.52], where: 'North Rhine-Westphalia, Germany', since: '1972', tier: 2, wiki: 'Effelsberg 100-metre Radio Telescope', note: 'A 100-metre radio dish in an Eifel valley, the largest steerable one in the world for 29 years.' },
  { kind: 'telescope', name: 'Jodrell Bank', at: [-2.31, 53.24], where: 'Cheshire, United Kingdom', since: '1945', tier: 2, wiki: 'Jodrell Bank Observatory', note: 'Its Lovell dish tracked Sputnik in 1957. Headquarters of the Square Kilometre Array.' },
  { kind: 'telescope', name: 'FAST', at: [106.86, 25.65], where: 'Guizhou, China', since: '2016', tier: 1, wiki: 'Five-hundred-meter Aperture Spherical Telescope', note: 'The largest single radio dish on Earth, 500 m across, set in a natural karst bowl.' },
  { kind: 'telescope', name: 'MeerKAT & SKA-Mid', at: [21.44, -30.71], where: 'Karoo, South Africa', since: '2018', tier: 2, wiki: 'MeerKAT', note: '64 dishes in the semi-desert, growing into half of the Square Kilometre Array, the largest radio telescope ever planned.' },
  { kind: 'telescope', name: 'SKA-Low', at: [116.67, -26.70], where: 'Western Australia', since: '2028 planned', tier: 2, wiki: 'Murchison Radio-astronomy Observatory', note: 'The other half of the Square Kilometre Array: over 130,000 small antennas like metal Christmas trees in the outback.' },
  { kind: 'telescope', name: 'Siding Spring', at: [149.07, -31.27], where: 'New South Wales, Australia', since: '1964', tier: 2, wiki: 'Siding Spring Observatory', note: 'Australia’s main optical observatory, in the first dark-sky park in the country.' },

  // ── Great experiments ──
  { kind: 'experiment', name: 'CERN', at: [6.05, 46.23], where: 'Geneva, on the Swiss–French border', since: '1954', tier: 1, wiki: 'CERN', note: 'The Large Hadron Collider runs in a 27 km ring under two countries. The Higgs boson was found here in 2012, and the web was invented here.' },
  { kind: 'experiment', name: 'ITER', at: [5.76, 43.71], where: 'Provence, France', since: '2034 planned', tier: 1, wiki: 'ITER', note: 'Thirty-odd nations building the largest fusion reactor ever, to prove the Sun’s power can be tamed on Earth.' },
  { kind: 'experiment', name: 'Wendelstein 7-X', at: [13.42, 54.07], where: 'Greifswald, Germany', since: '2015', tier: 2, wiki: 'Wendelstein 7-X', note: 'The largest stellarator, a fusion machine with twisted magnets, which keeps setting records for long hot plasmas.' },
  { kind: 'experiment', name: 'European XFEL', at: [9.83, 53.59], where: 'Hamburg, Germany', since: '2017', tier: 2, wiki: 'European XFEL', note: 'A 3.4 km X-ray laser that films molecules as they move.' },
  { kind: 'experiment', name: 'FAIR', at: [8.68, 49.93], where: 'Darmstadt, Germany', since: '2028 planned', tier: 2, wiki: 'Facility for Antiproton and Ion Research', note: 'A new accelerator to recreate the matter inside exploding stars.' },
  { kind: 'experiment', name: 'ESRF', at: [5.69, 45.21], where: 'Grenoble, France', since: '1994', tier: 2, wiki: 'European Synchrotron Radiation Facility', note: 'The brightest X-ray source in the world, used to look inside fossils, proteins and old paintings.' },
  { kind: 'experiment', name: 'European Spallation Source', at: [13.25, 55.73], where: 'Lund, Sweden', since: '2027 planned', tier: 2, wiki: 'European Spallation Source', note: 'Will be the most powerful neutron source in the world, for studying materials atom by atom.' },
  { kind: 'experiment', name: 'Gran Sasso', at: [13.52, 42.42], where: 'Abruzzo, Italy', since: '1987', tier: 2, wiki: 'Laboratori Nazionali del Gran Sasso', note: 'The largest underground lab in the world, under 1,400 m of rock, hunting dark matter and neutrinos.' },
  { kind: 'experiment', name: 'Virgo', at: [10.50, 43.63], where: 'Pisa, Italy', since: '2003', tier: 2, wiki: 'Virgo interferometer', note: 'A 3 km laser detector that hears ripples in space-time from colliding black holes.' },
  { kind: 'experiment', name: 'SESAME', at: [35.83, 32.08], where: 'Allan, Jordan', since: '2017', tier: 2, wiki: 'Synchrotron-Light for Experimental Science and Applications in the Middle East', note: 'A light source run together by Middle Eastern rivals, including Israel, Iran and the Palestinian Authority.' },
  { kind: 'experiment', name: 'LIGO Hanford', at: [-119.41, 46.46], where: 'Washington, United States', since: '2002', tier: 2, wiki: 'LIGO', note: 'One of the twin LIGO detectors that first heard gravitational waves in 2015, a Nobel prize two years later.' },
  { kind: 'experiment', name: 'LIGO Livingston', at: [-90.77, 30.56], where: 'Louisiana, United States', since: '2002', tier: 1, wiki: 'LIGO', note: 'The other LIGO twin, 3,000 km away. Two black holes merging 1.3 billion years ago shook both in 2015.' },
  { kind: 'experiment', name: 'Fermilab', at: [-88.26, 41.83], where: 'Illinois, United States', since: '1967', tier: 1, wiki: 'Fermi National Accelerator Laboratory', note: 'Its Tevatron found the top quark. Now it fires neutrinos 1,300 km through the Earth to South Dakota.' },
  { kind: 'experiment', name: 'DUNE at SURF', at: [-103.75, 44.35], where: 'Lead, South Dakota, United States', since: '2031 planned', tier: 2, wiki: 'Deep Underground Neutrino Experiment', note: 'Giant tanks of liquid argon 1.5 km down in an old gold mine, waiting for Fermilab’s neutrinos.' },
  { kind: 'experiment', name: 'National Ignition Facility', at: [-121.70, 37.69], where: 'California, United States', since: '2009', tier: 2, wiki: 'National Ignition Facility', note: '192 lasers on one tiny pellet. In 2022 it got more energy out of fusion than the lasers put in, a first.' },
  { kind: 'experiment', name: 'SNOLAB', at: [-81.20, 46.47], where: 'Sudbury, Ontario, Canada', since: '2012', tier: 2, wiki: 'SNOLAB', note: 'A clean lab 2 km down in a working nickel mine. Its forerunner solved the riddle of the missing solar neutrinos.' },
  { kind: 'experiment', name: 'Pierre Auger Observatory', at: [-69.32, -35.21], where: 'Mendoza, Argentina', since: '2004', tier: 2, wiki: 'Pierre Auger Observatory', note: '1,600 water tanks across the pampas catching the most energetic particles from space.' },
  { kind: 'experiment', name: 'Kamioka', at: [137.31, 36.42], where: 'Gifu, Japan', since: '1996', tier: 1, wiki: 'Super-Kamiokande', note: 'A cathedral of 50,000 tonnes of pure water under a mountain, which showed that neutrinos have mass. KAGRA hears gravitational waves next door.' },
  { kind: 'experiment', name: 'EAST', at: [117.13, 31.82], where: 'Hefei, China', since: '2006', tier: 2, wiki: 'Experimental Advanced Superconducting Tokamak', note: 'China’s “artificial sun”, a fusion tokamak that held a hot plasma for over 17 minutes in 2025.' },
  { kind: 'experiment', name: 'JUNO', at: [112.52, 22.12], where: 'Jiangmen, Guangdong, China', since: '2025', tier: 2, wiki: 'Jiangmen Underground Neutrino Observatory', note: 'A 35-metre glass sphere of liquid underground, listening to neutrinos from two nuclear power plants.' },
  { kind: 'experiment', name: 'Jinping', at: [101.71, 28.15], where: 'Sichuan, China', since: '2010', tier: 2, wiki: 'China Jinping Underground Laboratory', note: 'The deepest lab in the world, 2,400 m under a mountain, hunting dark matter.' },
];
