import type { Geography, Source, Stat } from '../../types';
import { shared } from './shared';

const FACTBOOK: Source = {
  name: 'CIA World Factbook (final edition), San Marino',
  url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/sm.json',
};
const WIKI: Source = { name: 'Wikipedia, San Marino', url: 'https://en.wikipedia.org/wiki/San_Marino' };
const WEATHER: Source = { name: 'Arpae Emilia-Romagna, 2006–2023, via Wikipedia', url: 'https://en.wikipedia.org/wiki/San_Marino#Climate' };

const none = (label: string, note: string): Stat => ({ label, value: 'No comparable figure', confidence: 'official', note });

export const geography: Geography = {
  sections: [
    {
      title: 'Territory',
      intro: 'A small, hilly republic wholly surrounded by Italy, crowned by the three peaks of Monte Titano and only a short drive from the Adriatic.',
      stats: [
        shared['Area'],
        { label: 'Neighbours', value: '1 country', confidence: 'official', note: 'Italy on every side: the regions of Emilia-Romagna and Marche.', source: FACTBOOK },
        { label: 'Land border', value: '37 km', confidence: 'estimate', note: 'Some sources give 39 km.', source: FACTBOOK },
        { label: 'Coastline', value: '0 km', confidence: 'official', note: 'Landlocked.', source: FACTBOOK },
        { label: 'Sea zone', value: 'None', confidence: 'official', note: 'No coast, so no maritime claim.', source: FACTBOOK },
        { label: 'Highest point', value: '739 m', confidence: 'official', note: 'Monte Titano.', source: FACTBOOK },
        { label: 'Lowest point', value: '55 m', confidence: 'official', note: 'The Ausa stream.', source: FACTBOOK },
        none('Longest river', 'Only short streams: the Ausa, the Marano and the San Marino. No reliable length inside the country was found.'),
      ],
    },
    {
      title: 'Climate',
      intro: 'Warm summers and cool winters, with rain in every season and frequent snow higher up the mountain.',
      stats: [
        { label: 'Type', value: 'Subtropical', confidence: 'estimate', note: 'Humid subtropical (Cfa) with an inland touch.', source: WIKI },
        { label: 'Mean temperature', value: '12.9 °C', year: '2006–2023', confidence: 'computed', note: 'Average of the twelve monthly means.', source: WEATHER },
        { label: 'Rainfall', value: '750 mm', year: '2006–2023', confidence: 'official', note: 'November is the wettest month, July the driest.', source: WEATHER },
        { label: 'Record high', value: '36.1 °C', year: '2006–2023', confidence: 'estimate', note: 'August, within the years of this series only.', source: WEATHER },
        { label: 'Record low', value: '−10.2 °C', year: '2006–2023', confidence: 'estimate', note: 'February, within the years of this series only.', source: WEATHER },
        { label: 'Main hazard', value: 'Earthquakes', confidence: 'official', note: 'Occasional tremors, as across the Apennines.', source: FACTBOOK },
      ],
    },
    {
      title: 'Terrain',
      intro: 'Rugged Apennine foothills around one limestone mountain, falling to stream valleys.',
      stats: [none('Mean elevation', 'No published figure was found.')],
      items: [
        { name: 'Monte Titano', detail: 'The limestone mountain at the centre, 739 m, with three summits each carrying a tower.' },
        { name: 'City of San Marino', detail: 'The walled old capital strung along the mountain ridge.' },
        { name: 'Borgo Maggiore', detail: 'The old market town below the cliffs, linked to the capital by cable car.' },
        { name: 'Serravalle', detail: 'The lower, busiest part of the country towards Rimini.' },
        { name: 'Ausa valley', detail: 'The northern stream valley, the lowest ground.' },
        { name: 'Southern hills', detail: 'Farmland and vineyards around Fiorentino, Montegiardino and Faetano.' },
      ],
    },
    {
      title: 'Land & resources',
      stats: [
        shared['Forest cover'],
        none('Commonest tree', 'No forest inventory naming the commonest species was found.'),
        shared['Agricultural land'],
        none('Protected land', 'No comparable share of protected areas was found.'),
      ],
      items: [
        { name: 'Building stone', detail: 'The only natural resource listed: quarrying and stone carving built the old town.' },
        { name: 'Vineyards', detail: 'Sangiovese, Biancale, Ribolla and Moscato grapes grow on the slopes.' },
        { name: 'Wheat and maize', detail: 'Arable fields cover about a third of the land.' },
        { name: 'Olives', detail: 'Pressed for the country’s own olive oil.' },
        { name: 'Cattle and pigs', detail: 'Raised for beef, pork and hides.' },
        { name: 'Cheese', detail: 'Cheesemaking is one of the main farm industries.' },
      ],
    },
  ],
  landscapes: [
    { name: 'Monte Titano', detail: 'Cliffs and three tower-topped summits seen from far across the plain.' },
    { name: 'Old town ridge', detail: 'Walls, gates and stepped lanes on the crest of the mountain.' },
    { name: 'Witches’ Passage', detail: 'The clifftop walk between the first and second towers.' },
    { name: 'Borgo Maggiore', detail: 'Arcaded market square under the rock face.' },
    { name: 'Vineyard hills', detail: 'Rolling slopes of vines and olives in the south and east.' },
    { name: 'Ausa valley', detail: 'The low, built-up valley running north towards the sea.' },
  ],
  climateNormals: {
    city: 'San Marino',
    period: '2006–2023',
    source: WEATHER,
    highC: [6.4, 7.0, 10.2, 15.0, 19.6, 25.0, 27.4, 26.1, 20.6, 15.6, 10.8, 7.4],
    lowC: [2.1, 2.5, 4.8, 8.5, 12.4, 17.3, 19.7, 19.2, 14.9, 10.9, 6.7, 3.2],
    rainMm: [50.2, 63.9, 64.5, 59.4, 70.3, 54.3, 40.4, 40.7, 75.3, 70.2, 99.0, 61.4],
  },
};
