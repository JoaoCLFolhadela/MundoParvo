/**
 * God mode "Population density" layer: a picture of where people actually live, drawn by
 * `npm run density` into public/density.png from Kontur Population 2023 (CC BY 4.0), with the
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
  /** Where the belt starts and ends; the label runs between them (one point = a horizontal label) */
  span: [LonLat, LonLat] | [LonLat];
  /** Lowest zoom at which the name shows, so the world view keeps only the famous ones */
  minZoom: number;
  note: string;
}

export const MEGAREGIONS: Megaregion[] = [
  {
    name: 'Blue Banana',
    span: [[-2.2, 53.5], [9.2, 45.5]],
    minZoom: 1,
    note: 'Europe’s spine of cities, from Manchester and London through the Low Countries and the Rhine to Milan. French geographers named it in 1989.',
  },
  {
    name: 'Taiheiyō Belt',
    span: [[139.7, 35.7], [130.4, 33.6]],
    minZoom: 1,
    note: 'Japan’s Pacific Belt: Tokyo, Nagoya, Osaka and on to Fukuoka along the coast and the Inland Sea. Most of Japan lives on this narrow strip.',
  },
  {
    name: 'BosWash',
    span: [[-71.1, 42.4], [-77.0, 38.9]],
    minZoom: 1,
    note: 'The Northeast Megalopolis, Boston to Washington by way of New York and Philadelphia. Jean Gottmann gave “megalopolis” its modern meaning here in 1961.',
  },
  {
    name: 'Indo-Gangetic Plain',
    span: [[74.3, 31.5], [88.4, 24.5]],
    minZoom: 1,
    note: 'The flat, fertile plain of the Indus, Ganges and Brahmaputra, from Punjab to Bengal: some of the most crowded farmland on Earth.',
  },
  {
    name: 'North China Plain',
    span: [[117.0, 38.3], [114.6, 35.0]],
    minZoom: 1.6,
    note: 'Beijing, Tianjin and the lowlands of the Yellow River, the old heartland of Chinese civilisation.',
  },
  {
    name: 'Yangtze Delta',
    span: [[120.8, 31.0]],
    minZoom: 2.4,
    note: 'Shanghai, Suzhou, Hangzhou and Nanjing: China’s richest cluster of cities.',
  },
  {
    name: 'Pearl River Delta',
    span: [[113.4, 22.7]],
    minZoom: 2.4,
    note: 'Guangzhou, Shenzhen, Hong Kong and Macau grown into one another, the workshop of the world.',
  },
  {
    name: 'Sichuan Basin',
    span: [[105.0, 30.2]],
    minZoom: 2.4,
    note: 'Chengdu and Chongqing in a bowl of mountains, one of China’s great rice granaries.',
  },
  {
    name: 'Java',
    span: [[106.8, -6.4], [112.7, -7.4]],
    minZoom: 1.6,
    note: 'The most populous island in the world. More than half of all Indonesians live here.',
  },
  {
    name: 'Nile Valley',
    span: [[31.2, 30.6], [32.9, 24.1]],
    minZoom: 1.6,
    note: 'Egypt’s people crowd a green ribbon along the river and its delta. The desert either side is almost empty.',
  },
  {
    name: 'Abidjan–Lagos Corridor',
    span: [[-4.0, 5.3], [3.4, 6.5]],
    minZoom: 1.6,
    note: 'The Gulf of Guinea coast through Accra, Lomé and Cotonou, one of the fastest-growing chains of cities anywhere.',
  },
  {
    name: 'Great Lakes Highlands',
    span: [[30.0, -2.0]],
    minZoom: 2.4,
    note: 'Rwanda, Burundi and the hills around Lake Victoria: cool, fertile uplands with some of Africa’s densest farmland.',
  },
  {
    name: 'Rio–São Paulo',
    span: [[-46.6, -23.5], [-43.2, -22.9]],
    minZoom: 1.6,
    note: 'South America’s largest urban region, its two great cities joined by the Via Dutra.',
  },
  {
    name: 'Great Lakes Megalopolis',
    span: [[-87.6, 41.9], [-79.4, 43.7]],
    minZoom: 2.4,
    note: 'Chicago, Detroit, Cleveland and Pittsburgh, with Toronto across the water: North America’s old industrial heartland.',
  },
];
