import type { Geography, Source } from '../../types';
import { shared } from './shared';

const WIKI_HEAT_2026: Source = {
  name: 'Wikipedia: 2026 European heatwaves (citing BelTA)',
  url: 'https://en.wikipedia.org/wiki/2026_European_heatwaves',
};
const FACTBOOK: Source = {
  name: 'CIA World Factbook, Belarus (final edition, Jan 2026)',
  url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/bo.json',
};
const WIKI_MINSK: Source = {
  name: 'Wikipedia: Minsk (climate data, 1991–2020 normals)',
  url: 'https://en.wikipedia.org/wiki/Minsk',
};
const WIKI_GEO: Source = {
  name: 'Wikipedia: Geography of Belarus',
  url: 'https://en.wikipedia.org/wiki/Geography_of_Belarus',
};
const WB_PROTECTED: Source = {
  name: 'World Bank (ER.LND.PTLD.ZS), terrestrial protected areas',
  url: 'https://data.worldbank.org/indicator/ER.LND.PTLD.ZS?locations=BY',
};

export const geography: Geography = {
  sections: [
    {
      title: 'Territory',
      intro:
        'A landlocked lowland of Eastern Europe: flat or gently rolling, with forests, 11,000 lakes and the great Pripyat marshes in the south, shaped by glaciers.',
      stats: [
        { ...shared['Area'], note: 'Including 4,700 km² of inland water in the Factbook.' },
        { label: 'Neighbours', value: '5 countries', confidence: 'official', note: 'Russia, Ukraine, Poland, Lithuania and Latvia. Poland, Lithuania and Latvia are EU and NATO members, so the western border is also the EU’s eastern edge.', source: FACTBOOK },
        { label: 'Land border', value: '3,599 km', confidence: 'estimate', note: 'Russia 1,312 km; Ukraine 1,111 km; Lithuania 640 km; Poland 375 km; Latvia 161 km.', source: FACTBOOK },
        { label: 'Coastline', value: '0 km', confidence: 'official', note: 'Landlocked; the nearest seaports are in Lithuania, Latvia and Russia.', source: FACTBOOK },
        { label: 'Sea zone', value: 'None', confidence: 'official', note: 'No maritime claims: Belarus is landlocked.', source: FACTBOOK },
        { label: 'Highest point', value: '346 m', confidence: 'official', note: 'Dzyarzhynskaya Hara (Dzerzhinskaya) near Minsk, in the Belarusian Ridge.', source: FACTBOOK },
        { label: 'Lowest point', value: '90 m', confidence: 'official', note: 'Where the Neman (Nyoman) River leaves the country.', source: FACTBOOK },
        { label: 'Longest river', value: 'Dnieper, 2,287 km', confidence: 'estimate', note: 'Length of the whole river, which rises in Russia and ends in Ukraine; the Belarusian stretch is shorter. The Neman, Western Dvina and Pripyat also cross the country.', source: FACTBOOK },
      ],
    },
    {
      title: 'Climate',
      intro:
        'Between continental and maritime: cold, snowy winters and cool, moist summers. Weather stations disagree little across the flat country, so Minsk stands for the whole.',
      stats: [
        { label: 'Type', value: 'Humid continental', confidence: 'estimate', note: 'Cold winters, cool and moist summers; transitional between continental and maritime (Factbook).', source: FACTBOOK },
        { label: 'Mean temperature', value: '7.4 °C', year: '2020', confidence: 'computed', note: 'Minsk, mean of monthly highs and lows in 1991–2020 normals; the capital is a few tenths warmer than the countryside.', source: WIKI_MINSK },
        { label: 'Rainfall', value: '686 mm', year: '2020', confidence: 'estimate', note: 'Minsk, 1991–2020 normals. The country averages 550–700 mm a year; Navahrudak in the west is wettest at 769 mm.', source: WIKI_MINSK },
        { label: 'Record high', value: '40.4 °C', year: '2026', confidence: 'estimate', note: 'Pinsk, 29 June 2026, the first time Belarus passed 40 °C.', source: WIKI_HEAT_2026 },
        { label: 'Record low', value: '−39.1 °C', confidence: 'estimate', note: 'Minsk station record (January); a national record from another station was not verified and may be lower.', source: WIKI_MINSK },
        { label: 'Main hazard', value: 'Marshes & radiation', confidence: 'estimate', note: 'Large tracts of marshland flood; the southeast is still contaminated with fallout from the 1986 Chornobyl accident in neighbouring Ukraine.', source: FACTBOOK },
      ],
    },
    {
      title: 'Terrain',
      intro:
        'Generally flat with much marshland: ice-age moraine ridges and lake districts in the north, the Pripyat lowland in the south.',
      stats: [
        { label: 'Mean elevation', value: '160 m', confidence: 'estimate', source: FACTBOOK },
      ],
      items: [
        { name: 'Belarusian Ridge', detail: 'A band of moraine hills across the centre; Dzyarzhynskaya Hara, 346 m, is the highest point.' },
        { name: 'Pripyat Marshes (Polesia)', detail: 'A vast southern lowland of marsh, peat and wet forest, one of Europe’s largest wetlands.' },
        { name: 'Belarusian Lakeland', detail: 'Glacial lakes in the north around Braslaw and Narach, the country’s largest lake at about 80 km².' },
        { name: 'Neman lowland', detail: 'River plain in the west, running to Lithuania, with Hrodna on its banks.' },
        { name: 'Dnieper basin', detail: 'Eastern lowland drained by the Dnieper, Berezina and Sozh rivers towards the Black Sea.' },
        { name: 'Naliboki and Białowieża forests', detail: 'Ancient woodland tracts in the west, the latter shared with Poland.' },
      ],
    },
    {
      title: 'Land & resources',
      stats: [
        shared['Forest cover'],
        { label: 'Commonest tree', value: 'Scots pine', confidence: 'estimate', note: 'About half of forest area (50.2%), followed by birch and spruce; much of it is planted.', source: WIKI_GEO },
        { label: 'Agricultural land', value: '39.6%', year: '2023', confidence: 'estimate', note: 'Arable 27.4%, permanent pasture 11.7%, permanent crops 0.4%.', source: FACTBOOK },
        { label: 'Protected land', value: '9.2%', year: '2025', confidence: 'official', note: 'Terrestrial protected areas, including national parks (Białowieża, Braslaw Lakes, Narach, Pripyat) and the Polesie radioecological reserve.', source: WB_PROTECTED },
      ],
      items: [
        { name: 'Potash', detail: 'Soligorsk deposits make Belarus a leading world potash producer.' },
        { name: 'Peat', detail: 'Large deposits, used for fuel and fertiliser.' },
        { name: 'Timber', detail: 'Forests cover 44% of land and feed a wood and furniture industry.' },
        { name: 'Oil & gas', detail: 'Small quantities, mostly in the Pripyat basin; the Factbook lists 30,000 barrels a day of crude in 2023, far below demand.' },
        { name: 'Granite & limestone', detail: 'Quarried for building and for dolomitic limestone, marl, chalk, sand and clay.' },
        { name: 'Farmland', detail: 'Potatoes, sugar beet, grain, rapeseed and a big dairy herd.' },
      ],
    },
  ],
  landscapes: [
    { name: 'Białowieża Forest', detail: 'Europe’s last large primeval lowland forest, home to the European bison; shared with Poland.' },
    { name: 'Lake Narach', detail: 'The largest lake, about 80 km², at the heart of the Narach national park.' },
    { name: 'Braslaw Lakes', detail: 'A cluster of glacial lakes and pine hills in the far north.' },
    { name: 'Pripyat Marshes', detail: 'Wild wetland of the south, breeding ground for rare birds.' },
    { name: 'Berezinsky Reserve', detail: 'A biosphere reserve of bogs and forest with beaver, elk and lynx.' },
    { name: 'Dnieper valley', detail: 'The big river’s broad floodplain in the east.' },
  ],
  climateNormals: {
    city: 'Minsk',
    period: '1991–2020',
    source: WIKI_MINSK,
    highC: [-2, -0.8, 4.5, 12.8, 18.9, 22.4, 24.3, 23.6, 17.5, 10.3, 3.6, -0.6],
    lowC: [-6.3, -6, -2.6, 2.9, 8.3, 12.2, 14.4, 13.4, 8.7, 3.8, -0.5, -4.5],
    rainMm: [47, 40, 41, 43, 66, 79, 97, 71, 51, 55, 49, 47],
  },
};
