import type { Geography, Source } from '../../types';
import { shared } from './shared';

const FACTBOOK: Source = {
  name: 'CIA World Factbook (final edition, Jan 2026): Romania',
  url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/ro.json',
};
const WIKI_GEO: Source = {
  name: 'Wikipedia: Geography of Romania',
  url: 'https://en.wikipedia.org/wiki/Geography_of_Romania',
};
const WIKI_CLIMATE: Source = {
  name: 'Wikipedia: Climate of Romania (Bucharest Băneasa, 1991–2020 normals)',
  url: 'https://en.wikipedia.org/wiki/Climate_of_Romania',
};
const WIKI_BUCHAREST: Source = {
  name: 'Wikipedia: Bucharest (climate data, Băneasa, 1991–2020)',
  url: 'https://en.wikipedia.org/wiki/Bucharest',
};
const WIKI_EEZ: Source = {
  name: 'Marine Regions / Wikipedia: Exclusive economic zone (Romania)',
  url: 'https://en.wikipedia.org/wiki/Exclusive_economic_zone',
};
const WIKI_QUAKE: Source = {
  name: 'Wikipedia: 1977 Vrancea earthquake',
  url: 'https://en.wikipedia.org/wiki/1977_Vrancea_earthquake',
};
const EUROSTAT_PROTECTED: Source = {
  name: 'Eurostat, protected areas (env_bio4), 2024',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/env_bio4/default/table',
};
const WIKI_FORESTS: Source = {
  name: 'Wikipedia: Geography of Romania (forests, flora)',
  url: 'https://en.wikipedia.org/wiki/Geography_of_Romania',
};

export const geography: Geography = {
  sections: [
    {
      title: 'Territory',
      intro:
        'A country shaped like a ring: the Carpathian arc in the middle, the Transylvanian Basin inside it, plains and hills outside, and the Danube running along the south to a delta on the Black Sea.',
      stats: [
        { ...shared['Area'], note: 'World Bank figure; the Factbook gives 238,391 km² (229,891 km² of land). The 12th-largest country in Europe by area.' },
        {
          label: 'Neighbours',
          value: '5 countries',
          confidence: 'official',
          note: 'Moldova (683 km), Bulgaria (605 km), Ukraine (601 km), Serbia (531 km) and Hungary (424 km). Hungary and Bulgaria are in the EU; Moldova, Ukraine and Serbia are candidates.',
          source: FACTBOOK,
        },
        {
          label: 'Land border',
          value: '2,844 km',
          confidence: 'estimate',
          note: 'Factbook total for the five neighbours. Much of the borders with Serbia and Bulgaria follows the Danube, and the one with Moldova the Prut.',
          source: FACTBOOK,
        },
        {
          label: 'Coastline',
          value: '225 km',
          confidence: 'estimate',
          note: 'Black Sea coast in the south-east, from the Danube Delta south to Vama Veche on the Bulgarian border, with the port of Constanța.',
          source: FACTBOOK,
        },
        {
          label: 'Sea zone',
          value: '29,547 km²',
          confidence: 'estimate',
          note: 'Marine Regions’ economic zone in the Black Sea, with a 12-mile territorial sea. The 2009 International Court of Justice ruling settled the border with Ukraine around Snake Island, and the shelf holds the Neptun Deep gas field.',
          source: WIKI_EEZ,
        },
        {
          label: 'Highest point',
          value: '2,544 m',
          confidence: 'estimate',
          note: 'Moldoveanu Peak in the Făgăraș Mountains of the southern Carpathians.',
          source: FACTBOOK,
        },
        {
          label: 'Lowest point',
          value: '0 m',
          confidence: 'estimate',
          note: 'The Black Sea shore.',
          source: FACTBOOK,
        },
        {
          label: 'Longest river',
          value: 'Danube, 2,850 km',
          confidence: 'estimate',
          note: 'Total length from Germany to the Black Sea; about 1,075 km flows along or through Romania, more than through any other country. The longest river that stays inside Romania is the Olt (615 km); the Siret and Mureș are longer but cross the border.',
          source: WIKI_GEO,
        },
      ],
    },
    {
      title: 'Climate',
      intro:
        'Temperate-continental: hot summers, cold snowy winters and spring and summer thunderstorms. The mountains are cooler and wetter, the Black Sea coast and Danube plain hotter and drier.',
      stats: [
        {
          label: 'Type',
          value: 'Continental, Mountain',
          confidence: 'estimate',
          note: 'Humid continental over most of the country, with oceanic influence in the west and a drier, steppe-like edge in the south-east and Dobruja; alpine on the high Carpathians.',
          source: WIKI_CLIMATE,
        },
        {
          label: 'Mean temperature',
          value: '11.0 °C',
          year: '1991–2020',
          confidence: 'estimate',
          note: 'Daily mean at Bucharest Băneasa, the reference station. Cooler in the mountains and Transylvania, warmer on the southern plain.',
          source: WIKI_BUCHAREST,
        },
        {
          label: 'Rainfall',
          value: '648 mm',
          year: '1991–2020',
          confidence: 'estimate',
          note: 'Yearly average at Bucharest, peaking in early summer. The Carpathians get over 1,000 mm, Dobruja under 400 mm.',
          source: WIKI_BUCHAREST,
        },
        {
          label: 'Record high',
          value: '44.5 °C',
          year: '1951',
          confidence: 'official',
          note: 'Ion Sion (Brăila County), 10 August 1951.',
          source: WIKI_CLIMATE,
        },
        {
          label: 'Record low',
          value: '−38.5 °C',
          year: '1942',
          confidence: 'official',
          note: 'Bod (Brașov County), 25 January 1942.',
          source: WIKI_CLIMATE,
        },
        {
          label: 'Main hazard',
          value: 'Earthquakes',
          year: '1977',
          confidence: 'official',
          note: 'The Vrancea zone under the south-east Carpathians produces deep quakes. The one of 4 March 1977 (magnitude 7.4) killed about 1,570 people, most of them in Bucharest. Floods are the commonest disaster, as along the Tisza and Siret, and droughts and heat waves are growing risks in the south.',
          source: WIKI_QUAKE,
        },
      ],
    },
    {
      title: 'Terrain',
      intro:
        'Land is split roughly in thirds: mountains, hills and plateaus, and plains.',
      stats: [
        {
          label: 'Mean elevation',
          value: '414 m',
          confidence: 'estimate',
          source: FACTBOOK,
        },
      ],
      items: [
        { name: 'Carpathian arc', detail: 'The Eastern, Southern (Transylvanian Alps) and Western Carpathians form a ring across the centre; high peaks, glacial lakes and spruce forest.' },
        { name: 'Transylvanian Basin', detail: 'A rolling plateau of hills and salt domes ringed by the Carpathians, with medieval towns and farmland.' },
        { name: 'Subcarpathians', detail: 'Hills of orchards, vineyards and oilfields at the outer foot of the mountains, where Romanian oil was first drilled.' },
        { name: 'Moldavian Plateau', detail: 'Hilly steppe in the north-east, cut by the Prut and Siret valleys; farmland and old monasteries.' },
        { name: 'Wallachian Plain', detail: 'The flat, fertile southern plain along the Danube, home to Bucharest and most of the wheat and maize.' },
        { name: 'Dobruja & Danube Delta', detail: 'Worn hills and steppe between the Danube and the Black Sea, and the delta, Europe’s best-preserved, still growing into the sea.' },
      ],
    },
    {
      title: 'Land & resources',
      stats: [
        { ...shared['Forest cover'] },
        {
          label: 'Commonest tree',
          value: 'Beech',
          year: '2020',
          confidence: 'estimate',
          note: 'European beech covers roughly a third of the forest, followed by Norway spruce, oaks and other broadleaves. Not checked against the national forest inventory, hence the estimate.',
          source: WIKI_FORESTS,
        },
        {
          label: 'Agricultural land',
          value: '55.3%',
          year: '2023',
          confidence: 'estimate',
          note: 'Arable land 36.5%, permanent pasture 17.0%, permanent crops 1.8%.',
          source: FACTBOOK,
        },
        {
          label: 'Protected land',
          value: '23.5%',
          year: '2024',
          confidence: 'official',
          note: '55,925 km² of land under Natura 2000 or national protection, counted once; 21.5% of the sea is protected too (2023).',
          source: EUROSTAT_PROTECTED,
        },
      ],
      items: [
        { name: 'Oil & gas', detail: 'Reserves are declining, but the Ploiești fields have been drilled since the 1850s, and the Black Sea Neptun Deep gas field is due to start production in 2027.' },
        { name: 'Salt', detail: 'Mined for centuries at Praid, Turda and Slănic Prahova; the old mines are now tourist attractions.' },
        { name: 'Coal & lignite', detail: 'Jiu Valley hard coal and Oltenia lignite fuel the remaining coal plants; mines are closing under the EU phase-out.' },
        { name: 'Timber', detail: 'Carpathian spruce and beech supply sawmills and furniture factories, with illegal logging a long-running problem.' },
        { name: 'Farmland', detail: 'Black-soil plains of the south and east grow wheat, maize, sunflowers and rapeseed; Romania is a leading EU producer of maize and sunflowers.' },
        { name: 'Metals & hydropower', detail: 'Gold, copper and silver in the Apuseni Mountains (Roșia Montană), iron ore and large Carpathian and Iron Gates hydropower dams.' },
      ],
    },
  ],
  landscapes: [
    { name: 'Danube Delta', detail: 'Europe’s largest wetland: reed beds, channels and lakes with pelicans and 300 bird species, a UNESCO site since 1991.' },
    { name: 'Făgăraș Mountains', detail: 'The highest range, with Moldoveanu and Negoiu, glacial lakes and the Transfăgărășan road.' },
    { name: 'Transylvanian plateau', detail: 'Hay meadows, hill villages and fortified Saxon churches, still farmed by hand in many places.' },
    { name: 'Maramureș', detail: 'A northern valley of wooden churches, haystacks and carved gates.' },
    { name: 'Black Sea coast', detail: 'Sandy beaches from Mamaia to Vama Veche, lagoons and the old port of Constanța.' },
    { name: 'Bucegi & Piatra Craiului', detail: 'Limestone ridges and alpine meadows near Brașov, with Bran Castle at their foot.' },
    { name: 'Apuseni Mountains', detail: 'Karst plateau in the west with caves such as Scărișoara, one of the world’s largest ice caves.' },
    { name: 'Iron Gates', detail: 'The Danube gorge on the Serbian border, 130 km long, with the rock relief of Decebalus.' },
  ],
  climateNormals: {
    city: 'Bucharest (Băneasa)',
    period: '1991–2020',
    source: WIKI_BUCHAREST,
    highC: [3.0, 6.3, 12.3, 18.5, 24.1, 28.1, 30.4, 30.6, 25.0, 18.0, 10.5, 4.2],
    lowC: [-5.0, -3.5, 0.3, 4.9, 9.7, 13.9, 15.6, 15.2, 10.7, 5.7, 1.4, -3.3],
    rainMm: [40.1, 33.0, 42.4, 50.2, 70.4, 82.7, 68.6, 48.9, 60.5, 60.7, 43.6, 47.0],
  },
};
