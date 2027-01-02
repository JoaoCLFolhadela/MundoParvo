import { shared } from './shared';
import type { Geography, Source } from '../../types';

const FACTBOOK: Source = {
  name: 'CIA World Factbook (final edition, Jan 2026): Kosovo',
  url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/kv.json',
};
const WIKI_GEO: Source = { name: 'Wikipedia: Geography of Kosovo', url: 'https://en.wikipedia.org/wiki/Geography_of_Kosovo' };
const WIKI_PRISTINA: Source = {
  name: 'Wikipedia: Pristina (climate 1991–2020; extremes since 1940)',
  url: 'https://en.wikipedia.org/wiki/Pristina',
};

export const geography: Geography = {
  sections: [
    {
      title: 'Territory',
      intro: 'A landlocked basin ringed by mountains, divided into the Kosovo plain in the east and the Dukagjin plain in the west.',
      stats: [
        shared['Area'],
        { label: 'Neighbours', value: '4 countries', confidence: 'official', note: 'Serbia (366 km), North Macedonia (160 km), Albania (112 km) and Montenegro (76 km). Serbia regards the line with it as an internal boundary.', source: FACTBOOK },
        { label: 'Land border', value: '714 km', confidence: 'official', source: FACTBOOK },
        { label: 'Coastline', value: '0 km', confidence: 'official', note: 'Landlocked. The Albanian coast is the nearest sea.', source: FACTBOOK },
        { label: 'Sea zone', value: 'None', confidence: 'official', note: 'Landlocked.', source: FACTBOOK },
        { label: 'Highest point', value: '2,656 m', confidence: 'official', note: 'Gjeravica (Đeravica) in the Accursed Mountains. Velika Rudoka on the North Macedonian border is given as slightly higher by some sources.', source: FACTBOOK },
        { label: 'Lowest point', value: '297 m', confidence: 'official', note: 'The White Drin where it leaves for Albania.', source: FACTBOOK },
        { label: 'Longest river', value: 'White Drin, 122 km', confidence: 'estimate', note: 'Length within Kosovo. It drains the west to the Adriatic.', source: WIKI_GEO },
      ],
    },
    {
      title: 'Climate',
      intro: 'Cold, snowy winters and warm, dry summers, with milder Mediterranean air reaching the west.',
      stats: [
        { label: 'Type', value: 'Continental, Mountain', confidence: 'estimate', note: 'Continental in the lowlands, alpine in the border ranges.', source: FACTBOOK },
        shared['Mean temperature'],
        { label: 'Rainfall', value: 'No comparable figure', confidence: 'unavailable', note: 'No national average was found. Pristina gets 633 mm a year.' },
        { label: 'Record high', value: '41.2 °C', confidence: 'estimate', note: 'Pristina; no national record was found.', source: WIKI_PRISTINA },
        { label: 'Record low', value: '−29.7 °C', confidence: 'estimate', note: 'Pristina; no national record was found.', source: WIKI_PRISTINA },
        { label: 'Main hazard', value: 'Floods', confidence: 'estimate', note: 'River floods, winter snow and summer droughts; earthquakes are also a risk.', source: WIKI_GEO },
      ],
    },
    {
      title: 'Terrain',
      intro: 'Two flat basins at about 400 to 700 m, walled in by ranges of 2,000 m and more.',
      stats: [{ label: 'Mean elevation', value: '450 m', confidence: 'official', source: FACTBOOK }],
      items: [
        { name: 'Kosovo plain', detail: 'The eastern basin, with Pristina and the lignite mines.' },
        { name: 'Dukagjin plain', detail: 'The warmer western basin of vineyards and orchards around Peja, Gjakova and Prizren.' },
        { name: 'Accursed Mountains', detail: 'Jagged limestone peaks on the Albanian and Montenegrin borders.' },
        { name: 'Sharr Mountains', detail: 'A high range in the south along North Macedonia.' },
        { name: 'Kopaonik', detail: 'Mountains in the north, old mining country rich in lead and zinc.' },
        { name: 'Rugova Gorge', detail: 'A deep canyon cut by the Peja Bistrica west of Peja.' },
      ],
    },
    {
      title: 'Land & resources',
      stats: [
        shared['Forest cover'],
        { label: 'Commonest tree', value: 'Beech', confidence: 'estimate', note: 'Beech and oak dominate; no national tree ranking was checked.', source: WIKI_GEO },
        { ...shared['Agricultural land'], note: 'Arable land, crops and pasture.' },
        { label: 'Protected land', value: 'No comparable figure', confidence: 'unavailable', note: 'Two national parks, Sharr Mountains and Accursed Mountains, and many smaller reserves.' },
      ],
      items: [
        { name: 'Lignite', detail: 'Some of Europe’s largest reserves; it fuels nearly all the power.' },
        { name: 'Lead and zinc', detail: 'Mined at Trepča since antiquity and again from the 1930s.' },
        { name: 'Nickel', detail: 'Ores once fed the Feronikeli smelter at Drenas.' },
        { name: 'Chromium and bauxite', detail: 'Further mineral deposits.' },
        { name: 'Magnesium and kaolin', detail: 'Used for refractories and ceramics.' },
        { name: 'Farmland', detail: 'Wheat, maize, potatoes, peppers, berries and grapes.' },
      ],
    },
  ],
  landscapes: [
    { name: 'Rugova Gorge', detail: 'Sheer cliffs and waterfalls above the river west of Peja.' },
    { name: 'Gjeravica', detail: 'The great summit of the Accursed Mountains, with glacial lakes below.' },
    { name: 'Sharr Mountains', detail: 'National park with high pastures, lakes and the Brezovica ski slopes.' },
    { name: 'Mirusha Waterfalls', detail: 'A chain of small falls and pools in a limestone canyon.' },
    { name: 'Gadime Marble Cave', detail: 'A cave in marble, known for its crystal formations.' },
    { name: 'White Drin Waterfall', detail: 'The river bursts from a cliff near Radac, north of Peja.' },
    { name: 'Rahovec vineyards', detail: 'The heart of Kosovo’s wine country.' },
  ],
  climateNormals: {
    city: 'Pristina',
    period: '1991–2020',
    source: WIKI_PRISTINA,
    highC: [3.8, 6.4, 11.7, 17.2, 22.1, 26.2, 28.8, 29.1, 23.9, 17.8, 10.6, 4.8],
    lowC: [-3.8, -2.4, 1.2, 5.2, 9.6, 13.2, 14.9, 14.7, 10.8, 6.5, 2.1, -2.1],
    rainMm: [42, 41, 45, 56, 76, 69, 46, 40, 51, 55, 60, 54],
  },
};
