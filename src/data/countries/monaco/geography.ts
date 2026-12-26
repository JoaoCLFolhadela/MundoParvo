import type { Geography, Source } from '../../types';
import { shared } from './shared';

const IMSEE: Source = {
  name: 'IMSEE (Monaco Statistics), Monaco in Figures, 2026 edition',
  url: 'https://www.gouv.mc/content/download/d11f740cafa68bf557f55b4596295054/file/IMSEE_Magazine_Monaco%20en%20Chiffres%202026_160x240mm_0226-82690-DH_Interactif_Complet%20Light.pdf',
};
const WIKI: Source = { name: 'Wikipedia, Monaco (geography)', url: 'https://en.wikipedia.org/wiki/Monaco#Geography' };
const METEO: Source = { name: 'Météo-France normals 1981–2010, via Wikipedia, Monaco', url: 'https://en.wikipedia.org/wiki/Monaco#Climate' };
const FACTBOOK: Source = { name: 'CIA World Factbook, Monaco', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/mn.json' };

export const geography: Geography = {
  sections: [
    {
      title: 'Territory',
      intro: 'A strip of rock and reclaimed land between the Alps and the Mediterranean, built over almost from end to end and enclosed by France on every landward side.',
      stats: [
        { ...shared['Area'], note: 'The world series figure, which appears to take in sea water; the built land is far smaller.' },
        { label: 'Neighbours', value: '1 country', confidence: 'official', note: 'France. Italy is only a short drive east.', source: FACTBOOK },
        { label: 'Land border', value: '5.5 km', year: '2025', confidence: 'official', note: 'All with France. Streets cross it with no checks.', source: IMSEE },
        { label: 'Coastline', value: '4.9 km', year: '2025', confidence: 'official', note: 'Measured along the outer edge of the harbours and beaches.', source: IMSEE },
        { label: 'Sea zone', value: '287 km²', confidence: 'computed', note: 'A narrow corridor running out to sea between French waters.', source: { name: 'Marine Regions, maritime boundaries', url: 'https://www.marineregions.org/' } },
        { label: 'Highest point', value: '164.5 m', year: '2025', confidence: 'official', note: 'Highest natural ground, on the slope below Mont Agel by the French border.', source: IMSEE },
        { label: 'Lowest point', value: '0 m', confidence: 'official', note: 'The Mediterranean shore.', source: WIKI },
        { label: 'Longest river', value: 'Saint-Jean, 190 m', confidence: 'estimate', note: 'A brook, the longest flowing water in the country.', source: WIKI },
      ],
    },
    {
      title: 'Climate',
      intro: 'Mild, sunny and sheltered by the mountains: warm dry summers and soft winters, with most rain in autumn.',
      stats: [
        { label: 'Type', value: 'Mediterranean', confidence: 'official', note: 'Köppen Csa.', source: FACTBOOK },
        { label: 'Mean temperature', value: '16.4 °C', year: '1981–2010', confidence: 'official', note: 'January averages 10.2 °C and August 24.2 °C.', source: METEO },
        { label: 'Rainfall', value: '744 mm', year: '1981–2010', confidence: 'official', note: 'About 62 rain days a year; October is the wettest month.', source: METEO },
        { label: 'Record high', value: '34.5 °C', confidence: 'estimate', note: 'August, in records since 1966.', source: METEO },
        { label: 'Record low', value: '−5.2 °C', confidence: 'estimate', note: 'February, in records since 1966.', source: METEO },
        { label: 'Main hazard', value: 'Heavy autumn rain', confidence: 'estimate', note: 'Sudden downpours run off steep, paved slopes. The wider coast also has some earthquake risk.', source: METEO },
      ],
    },
    {
      title: 'Terrain',
      intro: 'Steep ground falling to the sea, a rocky headland, and new districts won from the water.',
      stats: [{ label: 'Mean elevation', value: 'No comparable figure', confidence: 'official', note: 'None is published.' }],
      items: [
        { name: 'The Rock', detail: 'A headland about 60 m high carrying the old town, the palace and the cathedral.' },
        { name: 'La Condamine', detail: 'The low ground around Port Hercule, between the Rock and Monte-Carlo.' },
        { name: 'Monte-Carlo', detail: 'The rise to the east with the casino and the grand hotels.' },
        { name: 'Fontvieille', detail: 'A district built mostly on land reclaimed from the sea from the 1970s.' },
        { name: 'Mareterra', detail: 'The newest sea extension, opened in December 2024.' },
        { name: 'Jardin Exotique slopes', detail: 'Limestone cliffs on the west side, with the Observatory Cave beneath.' },
      ],
    },
    {
      title: 'Land & resources',
      stats: [
        { ...shared['Forest cover'], note: 'There is no forest, only parks, gardens and street trees.' },
        { label: 'Commonest tree', value: 'No comparable figure', confidence: 'official', note: 'With no forest, no inventory names one.' },
        { label: 'Agricultural land', value: '0% of land', year: '2022', confidence: 'official', note: 'No commercial farming at all.', source: FACTBOOK },
        { ...shared['Protected land'], note: 'The sea has protected reserves too, off Larvotto and below the Rock.' },
      ],
      items: [
        { name: 'The sea', detail: 'Fishing is the only natural resource, and on a tiny scale.' },
        { name: 'Sunshine', detail: 'About 2,575 hours a year, the base of the tourist trade.' },
        { name: 'Harbours', detail: 'Port Hercule and the port of Fontvieille shelter yachts and cruise calls.' },
        { name: 'Gardens', detail: '14 public gardens green the principality.' },
        { name: 'Seawater heat', detail: 'Buildings have been warmed and cooled with heat pumps drawing on the sea since the 1960s.' },
        { name: 'Limestone', detail: 'The Jurassic rock that forms the Rock and the slopes.' },
      ],
    },
  ],
  landscapes: [
    { name: 'The Rock of Monaco', detail: 'Old lanes and ramparts on a cliff above the sea.' },
    { name: 'Port Hercule', detail: 'A deep natural harbour full of yachts, ringed by towers.' },
    { name: 'Larvotto', detail: 'The main beach, with a marine reserve offshore.' },
    { name: 'Saint-Martin Gardens', detail: 'Cliff-edge paths among pines on the Rock.' },
    { name: 'Exotic Garden', detail: 'Succulents clinging to a limestone cliff.' },
    { name: 'Japanese Garden', detail: 'Ponds and stone paths on the Larvotto seafront.' },
    { name: 'Princess Grace Rose Garden', detail: 'Thousands of roses in Fontvieille Park.' },
  ],
  climateNormals: {
    city: 'Monaco',
    period: '1981–2010',
    source: METEO,
    highC: [13.0, 13.0, 14.9, 16.7, 20.4, 23.7, 26.6, 26.9, 24.0, 20.6, 16.5, 13.9],
    lowC: [7.4, 7.4, 9.1, 10.9, 14.6, 18.0, 21.0, 21.4, 18.3, 15.2, 11.2, 8.5],
    rainMm: [67.7, 48.4, 41.2, 71.3, 49.0, 32.6, 13.7, 26.5, 72.5, 128.7, 103.2, 88.8],
  },
};
