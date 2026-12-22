import type { Geography, Source } from '../../types';
import { shared } from './shared';

const FACTBOOK: Source = {
  name: 'CIA World Factbook (final edition, Jan 2026): Spain',
  url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/sp.json',
};
const WIKI_GEO: Source = {
  name: 'Wikipedia: Geography of Spain',
  url: 'https://en.wikipedia.org/wiki/Geography_of_Spain',
};
const WIKI_EEZ: Source = {
  name: 'Wikipedia: List of exclusive economic zones',
  url: 'https://en.wikipedia.org/wiki/List_of_exclusive_economic_zones',
};
const WIKI_CLIMATE: Source = {
  name: 'Wikipedia: Madrid (Buen Retiro station, 1991–2020 normals from AEMET)',
  url: 'https://en.wikipedia.org/wiki/Madrid',
};
const WIKI_CLIMATE_ES: Source = {
  name: 'Wikipedia: Climate of Spain',
  url: 'https://en.wikipedia.org/wiki/Climate_of_Spain',
};
const WIKI_EXTREMES: Source = {
  name: 'Wikipedia: List of extreme temperatures in Spain',
  url: 'https://en.wikipedia.org/wiki/List_of_extreme_temperatures_in_Spain',
};
const EUROSTAT_PROTECTED: Source = {
  name: 'Eurostat, protected areas (env_bio4), 2024',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/env_bio4/default/table',
};
const WIKI_VALENCIA: Source = {
  name: 'Wikipedia: 2024 Spanish floods',
  url: 'https://en.wikipedia.org/wiki/2024_Spanish_floods',
};

export const geography: Geography = {
  sections: [
    {
      title: 'Territory',
      intro:
        'Four-fifths of the Iberian Peninsula, a high, dry plateau ringed by mountains and coast, plus the Balearic and Canary Islands and two enclaves, Ceuta and Melilla, on the African shore.',
      stats: [
        { ...shared['Area'], note: 'World Bank figure; the Factbook gives 505,370 km² (498,980 km² of land), including the Balearic and Canary Islands, Ceuta and Melilla.' },
        {
          label: 'Neighbours',
          value: '4 countries',
          confidence: 'official',
          note: 'Portugal (1,224 km), France (646 km), Andorra (63 km) and Morocco, where Ceuta (8 km) and Melilla (10.5 km) have land borders. Gibraltar (British territory, 1.2 km) is not counted as a country. The Factbook lists them together.',
          source: FACTBOOK,
        },
        {
          label: 'Land border',
          value: '1,952.7 km',
          confidence: 'estimate',
          note: 'Factbook total, including the Gibraltar and Moroccan frontiers. The Spain–Portugal border is the longest continuous border in the EU.',
          source: FACTBOOK,
        },
        {
          label: 'Coastline',
          value: '4,964 km',
          confidence: 'estimate',
          note: 'Atlantic, Cantabrian and Mediterranean coasts plus the islands: from the Costa Brava and Costa del Sol to the cliffs of Galicia and the beaches of the Canaries.',
          source: FACTBOOK,
        },
        {
          label: 'Sea zone',
          value: '1.01 million km²',
          confidence: 'estimate',
          note: 'Exclusive economic zone, most of it around the Canary Islands and the Atlantic coast. Spain does not claim a 200-mile EEZ in the Mediterranean.',
          source: WIKI_EEZ,
        },
        {
          label: 'Highest point',
          value: '3,715 m',
          confidence: 'estimate',
          note: 'Teide, a volcano on Tenerife in the Canary Islands (the Factbook also prints 3,718 m). The highest peak on the mainland is Mulhacén, 3,478 m, in the Sierra Nevada.',
          source: FACTBOOK,
        },
        {
          label: 'Lowest point',
          value: '0 m',
          confidence: 'estimate',
          note: 'Sea level, the Atlantic and the Mediterranean.',
          source: FACTBOOK,
        },
        {
          label: 'Longest river',
          value: 'Tagus, 1,007 km',
          confidence: 'estimate',
          note: 'Total length; about 716 km are in Spain before it enters Portugal and reaches the sea at Lisbon. The Ebro, 930 km, is the longest river that stays entirely in Spain and empties into the Mediterranean.',
          source: WIKI_GEO,
        },
      ],
    },
    {
      title: 'Climate',
      intro:
        'Three climates in one country: oceanic and wet in the green north, Mediterranean along the east and south coasts, and a dry continental plateau with hot summers and cold winters. The south-east is semi-desert.',
      stats: [
        {
          label: 'Type',
          value: 'Mediterranean, Semi-arid, Oceanic',
          confidence: 'estimate',
          note: 'Hot- and cool-summer Mediterranean over most of the country; semi-arid in the south-east, oceanic in Galicia and the Cantabrian north, subtropical in the Canaries.',
          source: WIKI_CLIMATE_ES,
        },
        {
          label: 'Mean temperature',
          value: '15.4 °C',
          year: '1991–2020',
          confidence: 'estimate',
          note: 'Average of the monthly means at Madrid–Retiro, the reference station on the central plateau. The coast is milder and the north cooler. Summer 2026 was reported as Spain’s hottest since 1961.',
          source: WIKI_CLIMATE,
        },
        {
          label: 'Rainfall',
          value: '416 mm',
          year: '1991–2020',
          confidence: 'estimate',
          note: 'Yearly total at Madrid–Retiro, almost none in July and August. Galicia and the Basque coast get over 1,000 mm; Almería gets under 250 mm.',
          source: WIKI_CLIMATE,
        },
        {
          label: 'Record high',
          value: '47.6 °C',
          year: '2021',
          confidence: 'official',
          note: 'La Rambla (Córdoba), 14 August 2021, the highest reading accepted in the national list. Jerez de la Frontera hit 45.8 °C on 17 August 2025, and September and June records were broken again in 2026.',
          source: WIKI_EXTREMES,
        },
        {
          label: 'Record low',
          value: '−32.0 °C',
          year: '1956',
          confidence: 'official',
          note: 'Estany Gento (Lleida, Pyrenees), 2 February 1956, the official national record. A non-AEMET station at Vega de Liordes in the Picos de Europa logged −35.8 °C in January 2021.',
          source: WIKI_EXTREMES,
        },
        {
          label: 'Main hazard',
          value: 'Drought and heat',
          year: '2024',
          confidence: 'official',
          note: 'Periodic droughts, wildfires and heat waves, plus violent flash floods: in October 2024 a storm dropped a year of rain in hours around Valencia and killed over 220 people. The Canary Islands add volcanic risk (La Palma erupted in 2021).',
          source: WIKI_VALENCIA,
        },
      ],
    },
    {
      title: 'Terrain',
      intro:
        'Spain is often described as the second most mountainous country in Europe after Switzerland, built around the high Meseta plateau.',
      stats: [
        {
          label: 'Mean elevation',
          value: '660 m',
          confidence: 'estimate',
          source: FACTBOOK,
        },
      ],
      items: [
        { name: 'Meseta Central', detail: 'A vast high plateau of about 600–800 m, split by the Central System, with Madrid at its heart.' },
        { name: 'Pyrenees', detail: 'The mountain wall with France, over 3,000 m at Aneto (3,404 m), with Andorra tucked inside.' },
        { name: 'Cantabrian mountains', detail: 'Steep, green and wet range above the north coast, with the Picos de Europa.' },
        { name: 'Sierra Nevada & Betic ranges', detail: 'The southern chain, reaching Mulhacén (3,478 m), the highest mainland peak.' },
        { name: 'Ebro & Guadalquivir basins', detail: 'Two broad river valleys, in the north-east and south-west, that hold much of Spain’s irrigated farmland.' },
        { name: 'Islands', detail: 'The Balearics in the Mediterranean and the volcanic Canary Islands off Africa, with Teide as the highest point.' },
      ],
    },
    {
      title: 'Land & resources',
      stats: [
        { ...shared['Forest cover'] },
        {
          label: 'Commonest tree',
          value: 'Holm oak',
          confidence: 'estimate',
          note: 'Holm oak (encina) shapes the dehesa pastures of the south-west and much of the Meseta; Aleppo and Scots pines lead among conifers. The ranking is from general forestry references, not the national forest inventory itself, hence the estimate.',
          source: WIKI_GEO,
        },
        {
          label: 'Agricultural land',
          value: '49.6%',
          year: '2023',
          confidence: 'estimate',
          note: 'Arable land 23.0%, permanent pasture 19.8%, permanent crops 10.2%, among them olives, vines and citrus.',
          source: FACTBOOK,
        },
        {
          label: 'Protected land',
          value: '28.1%',
          year: '2024',
          confidence: 'official',
          note: '142,302 km² of land under Natura 2000 or national protection, counted once. Only part of the sea is protected (18.4% in 2023).',
          source: EUROSTAT_PROTECTED,
        },
      ],
      items: [
        { name: 'Olives', detail: 'About a third of the world’s olive oil comes from Andalusia’s groves, especially around Jaén.' },
        { name: 'Wine grapes', detail: 'Spain has more land under vines than any other country, from Rioja and Ribera del Duero to La Mancha.' },
        { name: 'Cork', detail: 'Cork oak forests in Extremadura and Andalusia supply a large share of the world’s cork.' },
        { name: 'Minerals', detail: 'Copper, zinc, lead, tungsten and the Almadén mercury mine, once the world’s biggest, plus potash, gypsum and kaolin.' },
        { name: 'Wind & sun', detail: 'Castilian plains and Andalusian plateaus feed Europe’s leading wind and solar build-out.' },
        { name: 'Fishing', detail: 'Galician ports such as Vigo are among Europe’s largest fishing ports.' },
      ],
    },
  ],
  landscapes: [
    { name: 'Picos de Europa', detail: 'Limestone peaks and gorges above the Cantabrian coast, with Covadonga’s lakes.' },
    { name: 'Teide and Las Cañadas', detail: 'A volcanic caldera on Tenerife under Spain’s highest peak.' },
    { name: 'Pyrenees', detail: 'Glacial cirques and lakes at Ordesa y Monte Perdido on the French border.' },
    { name: 'Doñana', detail: 'Guadalquivir marshes, dunes and wetlands, a refuge for the Iberian lynx and migratory birds.' },
    { name: 'Sierra Nevada', detail: 'Snow-capped peaks above Granada and the desert of Tabernas.' },
    { name: 'Rías Baixas', detail: 'Deep Atlantic inlets and green hills of Galicia.' },
    { name: 'Costa Brava', detail: 'Rocky coves and pine-fringed beaches on the Catalan coast.' },
    { name: 'La Mancha plains', detail: 'Flat, open farmland of vines and windmills, Don Quixote’s country.' },
  ],
  climateNormals: {
    city: 'Madrid (Retiro)',
    period: '1991–2020',
    source: WIKI_CLIMATE,
    highC: [10.0, 12.2, 16.2, 18.9, 23.2, 28.9, 32.8, 32.0, 26.5, 19.7, 13.5, 10.3],
    lowC: [3.0, 3.7, 6.3, 8.2, 11.9, 16.5, 19.5, 19.3, 15.5, 11.1, 6.4, 3.7],
    rainMm: [32.0, 34.0, 35.0, 46.0, 48.0, 20.0, 9.0, 10.0, 24.0, 64.0, 52.0, 42.0],
  },
};
