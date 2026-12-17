/**
 * God mode "Population density" layer: a picture of where people actually live, drawn by
 * `npm run density` into public/density/ (base + tiles) from Kontur Population 2023 (CC BY 4.0), with the
 * great crowded belts named on top, as an old atlas would.
 */

/** Class floors in people per km². Keep in step with BREAKS in scripts/fetch-density.mjs. */
export const DENSITY_BREAKS = [5, 25, 50, 100, 250, 500, 1000];
/** Keep in step with COLOURS in scripts/fetch-density.mjs. */
export const DENSITY_COLOURS = ['#ead6a4', '#dcb878', '#cd9455', '#b86b3a', '#984326', '#6e2219', '#3d0c0e'];
/** Land under the layer: one plain parchment, so only the ink of people shows. */
export const DENSITY_LAND = '#f4ecda';

export const DENSITY_SOURCE = {
  name: 'Kontur Population 2023',
  url: 'https://data.humdata.org/dataset/kontur-population-dataset',
};

type LonLat = [lon: number, lat: number];

export interface Megaregion {
  name: string;
  /** The belt's course through its main cities: its name runs from the first point to the last, and
   *  the highlight follows every point (one point = a round patch, a horizontal name) */
  line: LonLat[];
  /** Width of the highlight band in km */
  km: number;
  /** A hand-drawn outline instead of a band, for a belt too uneven for one width */
  area?: LonLat[];
  /** Where to centre the name when the middle of the line would sit badly (e.g. a closed triangle) */
  labelAt?: LonLat;
  /** Lowest zoom at which the name shows, so the world view keeps only the famous ones */
  minZoom: number;
  note: string;
}

export const MEGAREGIONS: Megaregion[] = [
  {
    name: 'Blue Banana',
    // Only places the name, across the middle of the outline below
    line: [[0.2, 53.0], [10.2, 47.0]],
    // Outline after Wikipedia's map and description: North West England and the Midlands, London,
    // Lille, the Randstad and the Flemish Diamond, the Ruhr and Rhineland, Alsace-Moselle, southern
    // Germany to Munich, Basel and Zürich, Vorarlberg and Tyrol, then Milan, Turin and Genoa
    area: [
      [-3.4, 54.1], [-1.3, 54.2], [0.4, 53.2], [2.6, 52.9], [4.6, 53.3], [6.9, 52.6], [8.8, 51.8], [10.4, 50.7],
      [11.6, 49.6], [12.6, 48.3], [12.2, 47.1], [11.0, 46.2], [10.0, 45.2], [9.2, 44.2], [7.9, 44.1],
      [7.2, 44.9], [6.8, 46.2], [6.6, 47.3], [6.3, 48.4], [5.6, 49.3], [4.4, 49.9], [2.8, 50.2], [1.2, 50.7],
      [-0.6, 51.0], [-2.6, 51.3], [-3.5, 52.3],
    ],
    km: 420,
    minZoom: 1,
    note: 'Europe’s spine of cities, about 100 million people from Liverpool to Milan: the Midlands, London, the Low Countries, the Rhine, southern Germany and Switzerland. Roger Brunet described it in 1989.',
  },
  {
    name: 'Golden Banana',
    line: [[-0.4, 39.5], [0.0, 40.0], [1.25, 41.1], [2.2, 41.4], [2.8, 42.0], [2.9, 42.7], [3.9, 43.6], [5.4, 43.3], [7.3, 43.7], [8.9, 44.4]],
    km: 70,
    minZoom: 1.6,
    note: 'The Blue Banana’s sunny cousin: the Mediterranean coast from Valencia and Barcelona through Montpellier, Marseille and Nice to Genoa.',
  },
  {
    name: 'Taiheiyō Belt',
    line: [[139.7, 35.7], [136.9, 35.2], [135.5, 34.7], [132.5, 34.4], [130.4, 33.6]],
    km: 80,
    minZoom: 1,
    note: 'Japan’s Pacific Belt: Tokyo, Nagoya, Osaka and on to Fukuoka along the coast and the Inland Sea. Most of Japan lives on this narrow strip.',
  },
  {
    name: 'Seoul Capital Area',
    line: [[126.9, 37.5]],
    labelAt: [128.3, 37.0],
    km: 110,
    minZoom: 2.4,
    note: 'Seoul, Incheon and the towns of Gyeonggi around them: about half of all South Koreans live here.',
  },
  {
    name: 'BosWash',
    line: [[-71.1, 42.4], [-71.4, 41.8], [-74.0, 40.7], [-75.2, 40.0], [-76.6, 39.3], [-77.0, 38.9]],
    km: 90,
    minZoom: 1,
    note: 'The Northeast Megalopolis, Boston to Washington by way of New York and Philadelphia. Jean Gottmann gave “megalopolis” its modern meaning here in 1961.',
  },
  {
    name: 'Great Lakes Megalopolis',
    line: [[-87.6, 41.9], [-83.0, 42.3], [-81.7, 41.5], [-80.0, 40.4]],
    km: 110,
    minZoom: 2.4,
    note: 'Chicago, Detroit, Cleveland and Pittsburgh, with Toronto’s Golden Horseshoe across the water: North America’s old industrial heartland.',
  },
  {
    name: 'Southern California',
    line: [[-118.6, 34.2], [-117.4, 34.0], [-117.2, 32.7]],
    km: 80,
    minZoom: 2.4,
    note: 'Los Angeles, the Inland Empire and San Diego, sprawling on across the border into Tijuana.',
  },
  {
    name: 'Texas Triangle',
    line: [[-96.8, 32.8], [-95.4, 29.8], [-98.5, 29.4], [-97.7, 30.3], [-96.8, 32.8]],
    km: 50,
    labelAt: [-96.9, 31.0],
    minZoom: 2.4,
    note: 'Dallas–Fort Worth, Houston, San Antonio and Austin: a triangle of fast-growing cities with open country inside it.',
  },
  {
    name: 'Central Mexico',
    line: [[-100.4, 20.6], [-99.7, 19.3], [-99.1, 19.4], [-98.2, 19.0]],
    km: 110,
    minZoom: 1.6,
    note: 'Mexico City and the ring of cities around it on the high plateau: Toluca, Puebla, Cuernavaca, Pachuca and on to Querétaro.',
  },
  {
    name: 'Indo-Gangetic Plain',
    line: [[74.3, 31.5], [77.2, 28.6], [80.9, 26.8], [85.1, 25.6], [88.4, 23.4], [90.4, 23.8]],
    km: 320,
    minZoom: 1,
    note: 'The flat, fertile plain of the Indus, Ganges and Brahmaputra, from Punjab to Bengal: some of the most crowded farmland on Earth.',
  },
  {
    name: 'Kerala Coast',
    line: [[76.9, 8.5], [76.3, 10.0], [75.8, 11.3], [74.9, 12.9]],
    km: 70,
    minZoom: 2.4,
    note: 'A coastal strip where towns and villages run into one another, with hardly an empty field between them.',
  },
  {
    name: 'North China Plain',
    line: [[116.4, 39.9], [117.2, 39.1], [117.0, 36.7], [113.6, 34.7]],
    km: 280,
    labelAt: [115.0, 36.4],
    minZoom: 1.6,
    note: 'Beijing, Tianjin and the lowlands of the Yellow River, the old heartland of Chinese civilisation.',
  },
  {
    name: 'Yangtze Delta',
    line: [[118.8, 32.1], [120.6, 31.3], [121.5, 31.2], [120.2, 30.3]],
    km: 110,
    labelAt: [120.8, 31.0],
    minZoom: 2.4,
    note: 'Shanghai, Suzhou, Hangzhou and Nanjing: China’s richest cluster of cities.',
  },
  {
    name: 'Pearl River Delta',
    line: [[113.3, 23.1], [114.1, 22.6], [113.5, 22.2]],
    km: 70,
    labelAt: [113.6, 22.7],
    minZoom: 2.4,
    note: 'Guangzhou, Shenzhen, Hong Kong and Macau grown into one another, the workshop of the world.',
  },
  {
    name: 'Sichuan Basin',
    line: [[104.1, 30.7], [106.5, 29.6]],
    km: 180,
    minZoom: 2.4,
    note: 'Chengdu and Chongqing in a bowl of mountains, one of China’s great rice granaries.',
  },
  {
    name: 'Red River Delta',
    line: [[105.8, 21.0], [106.7, 20.8]],
    km: 80,
    labelAt: [106.2, 20.5],
    minZoom: 3.4,
    note: 'Hanoi, Haiphong and their rice fields: one of the most crowded farming deltas in the world.',
  },
  {
    name: 'Java',
    line: [[106.8, -6.3], [107.6, -6.9], [110.4, -7.0], [112.7, -7.4]],
    km: 130,
    minZoom: 1.6,
    note: 'The most populous island in the world. More than half of all Indonesians live here.',
  },
  {
    name: 'Nile Valley',
    line: [[32.9, 24.1], [32.6, 25.7], [31.2, 27.2], [31.2, 30.0], [31.0, 31.0]],
    km: 70,
    minZoom: 1.6,
    note: 'Egypt’s people crowd a green ribbon along the river and its delta. The desert either side is almost empty.',
  },
  {
    name: 'Ethiopian Highlands',
    line: [[37.4, 11.6], [38.7, 9.0], [38.5, 7.0]],
    km: 230,
    minZoom: 2.4,
    note: 'Cool, rainy uplands that hold most of Ethiopia’s people, while the hot lowlands around them stay thin.',
  },
  {
    name: 'Great Lakes Highlands',
    line: [[29.4, -3.4], [30.1, -1.9], [32.6, 0.3]],
    km: 200,
    minZoom: 2.4,
    note: 'Rwanda, Burundi and the hills around Lake Victoria: cool, fertile uplands with some of Africa’s densest farmland.',
  },
  {
    name: 'Abidjan–Lagos Corridor',
    line: [[-4.0, 5.3], [-0.2, 5.6], [1.2, 6.1], [2.4, 6.4], [3.4, 6.5]],
    km: 80,
    minZoom: 1.6,
    note: 'The Gulf of Guinea coast through Accra, Lomé and Cotonou, one of the fastest-growing chains of cities anywhere.',
  },
  {
    name: 'Rio–São Paulo',
    line: [[-46.6, -23.5], [-45.0, -22.9], [-43.2, -22.9]],
    km: 100,
    minZoom: 1.6,
    note: 'South America’s largest urban region, its two great cities joined by the Via Dutra.',
  },
];
