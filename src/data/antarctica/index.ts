/**
 * Antarctica is no nation, so it is not a folder in countries/: it has no capital, ranks or map values,
 * and its own ledger (components/AntarcticaPanel.tsx). Figures from English Wikipedia (read Dec 2026).
 * Visitors, station head-counts and ice figures are estimates in the sources.
 */
import flag from './flag.svg';
import type { Confidence, Source } from '../types';
import emperor from './emperor.jpg';
import station from './station.jpg';
import ice from './ice.jpg';
import history from './history.jpg';

/** True South (Evan Townsend, 2018; CC0, Wikimedia Commons): no flag is official, this is the newest in wide use */
export const ANTARCTICA_FLAG = flag;
export const ANTARCTICA_ID = '010';

const wiki = (page: string): Source => ({ name: `Wikipedia: ${page}`, url: `https://en.wikipedia.org/wiki/${encodeURIComponent(page.replace(/ /g, '_'))}` });

export const SOURCES = {
  continent: wiki('Antarctica'),
  iceSheet: wiki('Antarctic ice sheet'),
  treaty: wiki('Antarctic Treaty System'),
  claims: wiki('Territorial claims in Antarctica'),
  stations: wiki('Research stations in Antarctica'),
  tourism: wiki('Tourism in Antarctica'),
  wildlife: wiki('Wildlife of Antarctica'),
  penguin: wiki('Emperor penguin'),
  history: wiki('History of Antarctica'),
  iceMemory: wiki('Ice Memory'),
};

export const REVIEWED = '2026-12-23';

export interface Row {
  label: string;
  value: string;
  confidence: Confidence;
  source: Source;
  note?: string;
}

const est = (label: string, value: string, source: Source, note?: string): Row => ({ label, value, source, note, confidence: 'estimate' });
const law = (label: string, value: string, source: Source, note?: string): Row => ({ label, value, source, note, confidence: 'official' });

export interface Photo {
  image: string;
  caption: string;
  credit: string;
  page: string;
}

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

export const PHOTOS = {
  ice: { image: ice, caption: 'A flat-topped iceberg in the Antarctic Sound', credit: 'Andrew Shiva, CC BY-SA 4.0', page: commons('Antarctic_Sound-2016-Iceberg_02.jpg') },
  station: { image: station, caption: 'Britain’s Halley VI station stands on legs, on skis, to stay above the snow', credit: 'Hugh Broughton Architects, CC BY-SA 4.0', page: commons('Halley_VI_Antarctic_Research_Station_-_Science_modules.jpg') },
  emperor: { image: emperor, caption: 'Emperor penguins on Snow Hill Island', credit: 'Denis and Chris Luyten-De Hauwere, public domain', page: commons('2007_Snow-Hill-Island_Luyten-De-Hauwere-Emperor-Penguin-02.jpg') },
  history: { image: history, caption: 'Amundsen’s party at the South Pole, December 1911', credit: 'Olav Bjaaland, public domain', page: commons('Aan_de_Zuidpool_-_p1913-160.jpg') },
} satisfies Record<string, Photo>;

export const INTRO = 'A continent with no nation, no capital and no native people, set aside by treaty for peace and science.';

/** The overview's short facts */
export const OVERVIEW: [string, string][] = [
  ['Area', '14.2 million km², 40% bigger than Europe'],
  ['People', 'Visiting scientists and crews only'],
  ['Rules', 'The Antarctic Treaty of 1959'],
  ['Highest point', 'Vinson Massif, 4,892 m'],
];

export interface Claim {
  who: string;
  name: string;
  color: string;
  /** Longitudes, west edge then east edge going eastward; east of Greenwich is positive */
  sectors: [number, number][];
  /** Which ring of the chart's rim its arc runs on, so overlapping claims stay apart */
  ring: number;
  span: string;
}

export const CLAIMS: Claim[] = [
  { who: 'United Kingdom', name: 'British Antarctic Territory', color: '#a3352c', sectors: [[-80, -20]], ring: 0, span: '80°W to 20°W' },
  { who: 'New Zealand', name: 'Ross Dependency', color: '#3d6b4a', sectors: [[160, 210]], ring: 0, span: '160°E to 150°W' },
  { who: 'France', name: 'Adélie Land', color: '#2f4f86', sectors: [[136, 142]], ring: 0, span: '136°E to 142°E' },
  { who: 'Australia', name: 'Australian Antarctic Territory', color: '#c58a1f', sectors: [[44.63, 136], [142, 160]], ring: 0, span: '45°E to 160°E, around the French slice' },
  { who: 'Norway', name: 'Queen Maud Land', color: '#7a4a86', sectors: [[-20, 44.63]], ring: 0, span: '20°W to 45°E, and Peter I Island' },
  { who: 'Chile', name: 'Chilean Antarctic Territory', color: '#2e7d86', sectors: [[-90, -53]], ring: 1, span: '90°W to 53°W' },
  { who: 'Argentina', name: 'Argentine Antarctica', color: '#4a7fb5', sectors: [[-74, -25]], ring: 2, span: '74°W to 25°W' },
];

/** The slice nobody claims: Marie Byrd Land */
export const UNCLAIMED: [number, number] = [-150, -90];

export const TREATY: Row[] = [
  law('Signed', '1 December 1959, by 12 countries', SOURCES.treaty),
  law('In force since', '23 June 1961', SOURCES.treaty),
  law('Countries joined', '58', SOURCES.treaty),
  law('With a vote', '29', SOURCES.treaty, 'The consultative parties: the 12 first signatories and those that have since done substantial research there.'),
  law('Banned', 'Armies, nuclear tests, nuclear waste, new claims', SOURCES.treaty),
  law('Mining', 'Banned since 1998', SOURCES.treaty, 'The Madrid Protocol, signed in 1991, bans all mineral resource work except scientific research. From 2048 a voting country may ask for a review.'),
];

export const CLAIMS_NOTE = 'The treaty freezes these claims: none is given up, none is widely recognised. The United States and Russia claim nothing but reserve the right to.';

export interface Station {
  name: string;
  who: string;
  /** [longitude, latitude] */
  at: [number, number];
  since: number;
  summerOnly?: boolean;
}

export const STATIONS: Station[] = [
  { name: 'Amundsen–Scott', who: 'United States', at: [0, -90], since: 1957 },
  { name: 'McMurdo', who: 'United States', at: [166.67, -77.85], since: 1956 },
  { name: 'Vostok', who: 'Russia', at: [106.84, -78.46], since: 1957 },
  { name: 'Concordia', who: 'France and Italy', at: [123.33, -75.1], since: 2005 },
  { name: 'Halley VI', who: 'United Kingdom', at: [-25.51, -75.57], since: 2013 },
  { name: 'Rothera', who: 'United Kingdom', at: [-68.13, -67.57], since: 1975 },
  { name: 'Orcadas', who: 'Argentina', at: [-44.74, -60.74], since: 1904 },
  { name: 'Esperanza', who: 'Argentina', at: [-57, -63.4], since: 1953 },
  { name: 'Mawson', who: 'Australia', at: [62.87, -67.6], since: 1954 },
  { name: 'Dumont d’Urville', who: 'France', at: [140, -66.66], since: 1956 },
  { name: 'Showa', who: 'Japan', at: [39.58, -69], since: 1957 },
  { name: 'Neumayer III', who: 'Germany', at: [-8.28, -70.67], since: 2009 },
  { name: 'Troll', who: 'Norway', at: [2.54, -72.01], since: 1990 },
  { name: 'SANAE IV', who: 'South Africa', at: [-2.83, -71.67], since: 1997 },
  { name: 'Kunlun', who: 'China', at: [77.12, -80.42], since: 2009, summerOnly: true },
];

export const PEOPLE: Row[] = [
  est('In summer', 'About 5,000', SOURCES.continent),
  est('In winter', 'About 1,300', SOURCES.continent),
  est('Countries running stations', 'About 30', SOURCES.stations),
  est('Tourists a year', 'About 124,000', SOURCES.tourism, 'Cruise visitors in 2025, nearly all to the Antarctic Peninsula. In the mid-1990s there were about 8,000.'),
];

export const ICE: Row[] = [
  est('Land under ice', '98%', SOURCES.iceSheet),
  est('Average thickness', '1.9 km', SOURCES.continent),
  est('Thickest ice', '4.9 km', SOURCES.iceSheet),
  est('World’s fresh water', 'About 70%', SOURCES.continent, 'Estimates differ: the ice sheet article gives about 61%.'),
  est('If it all melted', 'Seas rise almost 60 m', SOURCES.continent),
];

export const CLIMATE: Row[] = [
  est('Record low', '−89.2 °C', SOURCES.continent, 'Vostok station, 21 July 1983: the lowest air temperature measured on Earth.'),
  est('Coast', 'Above 10 °C in summer, below −40 °C in winter', SOURCES.continent),
  est('Interior', 'About −30 °C in summer, below −80 °C in winter', SOURCES.continent),
  est('Snow and rain', 'About 150 mm a year', SOURCES.continent, 'As water. Under 50 mm in the interior, which makes it a desert.'),
];

export const LIFE: Row[] = [
  est('Penguin species', '8', SOURCES.wildlife, 'Counting the islands around the continent.'),
  est('Emperor penguins', 'About 595,000 adults', SOURCES.penguin, 'Counted in 2009, in 46 colonies. The only animal that breeds there in winter.'),
  est('Crabeater seals', 'About 15 million', SOURCES.wildlife),
  est('Krill', 'About 500 million tonnes', SOURCES.wildlife),
  est('Largest sea animal', 'Blue whale, up to 24 m', SOURCES.wildlife),
  est('Largest native land animal', 'A wingless midge, 2 to 6 mm', SOURCES.wildlife, 'Belgica antarctica, the only true insect on the mainland.'),
  est('Plants', 'Mosses and liverworts, about 125 species', SOURCES.wildlife),
];

export const TIMELINE: { year: string; event: string }[] = [
  { year: '1773', event: 'Cook crosses the Antarctic Circle but never sights the land' },
  { year: '1820', event: 'Bellingshausen’s Russian expedition makes the first recognised sighting' },
  { year: '1899', event: 'Borchgrevink’s party is the first to winter on the mainland' },
  { year: '1911', event: 'Amundsen’s Norwegians reach the South Pole on 14 December' },
  { year: '1912', event: 'Scott reaches the Pole five weeks later and dies with his party on the way back' },
  { year: '1915', event: 'Shackleton’s ship Endurance is crushed by the Weddell Sea ice; everyone aboard is later saved' },
  { year: '1929', event: 'Byrd flies over the South Pole' },
  { year: '1947', event: 'Jackie Ronne and Jennie Darlington become the first women to winter there' },
  { year: '1958', event: 'Hillary’s party is the next to reach the Pole overland' },
  { year: '1959', event: 'Twelve countries sign the Antarctic Treaty' },
  { year: '1978', event: 'Emilio Palma is the first child born on the continent' },
];

export const FACTS = [
  'Antarctica is the coldest, driest and windiest continent, and most of its interior is a desert.',
  'Under the ice beneath Russia’s Vostok station lies a lake, one of 675 known to hide under the ice sheet.',
  'Mount Erebus, the southernmost active volcano, erupts about ten times a day.',
  'The first baby born in Antarctica, Emilio Palma, arrived at Argentina’s Esperanza base in 1978.',
  'The largest animal that lives all year on the mainland is a wingless midge smaller than a pea.',
  'Since January 2026, a cave near Concordia station has stored ice cut from melting mountain glaciers, with no freezer needed.',
  'Russia has a church there: Holy Trinity, on King George Island, built of Siberian timber.',
  'No country owns Antarctica, although seven claim slices of it and three of those slices overlap.',
];
