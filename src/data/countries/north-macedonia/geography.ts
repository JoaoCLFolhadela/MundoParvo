import type { Geography, Source } from '../../types';
import { shared } from './shared';

const FACTBOOK: Source = {
  name: 'CIA World Factbook (final edition, Jan 2026): North Macedonia',
  url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/mk.json',
};
const WIKI_GEO: Source = {
  name: 'Wikipedia: Geography of North Macedonia',
  url: 'https://en.wikipedia.org/wiki/Geography_of_North_Macedonia',
};
const WIKI_SKOPJE: Source = {
  name: 'Wikipedia: Skopje (climate table, Skopje station normals)',
  url: 'https://en.wikipedia.org/wiki/Skopje',
};
const EEA_PROTECTED: Source = {
  name: 'European Environment Agency: North Macedonia, terrestrial protected areas',
  url: 'https://www.eea.europa.eu/en/europe-environment-2025/countries/north-macedonia/terrestrial-protected-areas/',
};
const WIKI_QUAKE: Source = {
  name: 'Wikipedia: 1963 Skopje earthquake',
  url: 'https://en.wikipedia.org/wiki/1963_Skopje_earthquake',
};

export const geography: Geography = {
  sections: [
    {
      title: 'Territory',
      intro:
        'A landlocked, mountainous country in the middle of the Balkans, split by the Vardar valley, with three large lakes shared with neighbours and the Šar and Korab ranges on the western border.',
      stats: [
        { ...shared['Area'], note: 'World Bank figure; the Factbook gives 25,713 km² (25,433 km² of land and 280 km² of water).' },
        {
          label: 'Neighbours',
          value: '5 countries',
          confidence: 'official',
          note: 'Greece (234 km) to the south, Albania (181 km) to the west, Bulgaria (162 km) to the east, Kosovo (160 km) and Serbia (101 km) to the north. Greece, Bulgaria and Albania are in NATO or the EU.',
          source: FACTBOOK,
        },
        {
          label: 'Land border',
          value: '838 km',
          confidence: 'official',
          note: 'Factbook total for the five neighbours.',
          source: FACTBOOK,
        },
        {
          label: 'Coastline',
          value: '0 km',
          confidence: 'official',
          note: 'Landlocked. The nearest sea is the Aegean, reached through Greece; Lakes Ohrid, Prespa and Dojran are shared with neighbours.',
          source: FACTBOOK,
        },
        {
          label: 'Sea zone',
          value: 'None',
          confidence: 'official',
          note: 'No sea zone: the country is landlocked and has no maritime claims.',
          source: FACTBOOK,
        },
        {
          label: 'Highest point',
          value: '2,764 m',
          confidence: 'official',
          note: 'Golem Korab (Maja e Korabit) on the Albanian border in the Korab range, which is also Albania\'s highest point. The highest summit wholly in the country is Titov Vrv in the Šar Mountains (2,747 m).',
          source: FACTBOOK,
        },
        {
          label: 'Lowest point',
          value: '50 m',
          confidence: 'official',
          note: 'The Vardar river where it leaves the country at Gevgelija, on the Greek border.',
          source: FACTBOOK,
        },
        {
          label: 'Longest river',
          value: 'Vardar, 388 km',
          confidence: 'estimate',
          note: 'Flows from near Gostivar through Skopje to Greece and the Aegean; 388 km in all, 301 km of them in the country. Skopje lies on the Vardar. The Treska and Crna reka are tributaries.',
          source: WIKI_GEO,
        },
      ],
    },
    {
      title: 'Climate',
      intro:
        'Mediterranean in the south and east, continental in the north and west: hot dry summers, cold snowy winters, and sharp contrasts between valley floor and mountain.',
      stats: [
        {
          label: 'Type',
          value: 'Continental, Mediterranean, Mountain',
          confidence: 'estimate',
          note: 'The southern and eastern plains lie under a Mediterranean influence, the north and west are nearer continental, and the mountains have an alpine climate. The Vardar valley is warm in winter because of the Vardarec wind.',
          source: WIKI_GEO,
        },
        {
          label: 'Mean temperature',
          value: '12.6 °C',
          confidence: 'estimate',
          note: 'Average of the monthly means at Skopje, the reference city. The national average is 11.5 °C and the plains reach 15 °C.',
          source: WIKI_SKOPJE,
        },
        {
          label: 'Rainfall',
          value: '483 mm',
          confidence: 'estimate',
          note: 'Yearly total at Skopje: dry for a European capital. The western mountains get far more, and the Vardar valley is the driest part.',
          source: WIKI_SKOPJE,
        },
        {
          label: 'Record high',
          value: '45.7 °C',
          confidence: 'estimate',
          note: 'National maximum quoted in country profiles; the year and station were not found. Skopje\'s own record is 43.7 °C.',
          source: WIKI_GEO,
        },
        {
          label: 'Record low',
          value: '−31.5 °C',
          confidence: 'estimate',
          note: 'National minimum quoted in country profiles; the year and station were not found. Skopje\'s record is −25.6 °C.',
          source: WIKI_GEO,
        },
        {
          label: 'Main hazard',
          value: 'Earthquakes',
          year: '1963',
          confidence: 'official',
          note: 'The Factbook lists high seismic risk. The 1963 Skopje earthquake killed over 1,000 people and destroyed about 80% of the city. Wildfires and summer heat are growing risks.',
          source: WIKI_QUAKE,
        },
      ],
    },
    {
      title: 'Terrain',
      intro:
        'A country of mountains and basins: the Vardar valley runs through the middle, flanked by high ranges and three large lakes.',
      stats: [
        {
          label: 'Mean elevation',
          value: '741 m',
          confidence: 'official',
          source: FACTBOOK,
        },
      ],
      items: [
        { name: 'Vardar valley', detail: 'The north-south corridor from Skopje past Veles to Gevgelija, the route of the main road, railway and the lowest land.' },
        { name: 'Šar Mountains', detail: 'Alpine ridge on the Kosovo border above Tetovo, with the ski resort of Popova Šapka and glacial lakes.' },
        { name: 'Korab and Jablanica', detail: 'The highest and wildest range on the Albanian border, with Golem Korab at 2,764 m.' },
        { name: 'Pelagonia basin', detail: 'A broad farm plain around Bitola and Prilep in the south-west, the country\'s breadbasket.' },
        { name: 'Lake Ohrid and Prespa', detail: 'Two ancient lakes shared with Albania and Greece, among the oldest and deepest in Europe; Ohrid is up to 288 m deep.' },
        { name: 'Pelister and Baba', detail: 'Mountain massif near Bitola with the Pelister National Park and its rare five-needle pine.' },
      ],
    },
    {
      title: 'Land & resources',
      stats: [
        { ...shared['Forest cover'] },
        {
          label: 'Commonest tree',
          value: 'Oak',
          confidence: 'estimate',
          note: 'Oak woods dominate the lower slopes, with beech higher up, and Macedonian pine on Pelister. No national tree count was checked, hence the estimate.',
          source: WIKI_GEO,
        },
        {
          label: 'Agricultural land',
          value: '49.6%',
          year: '2023',
          confidence: 'official',
          note: 'Arable land 16.5%, permanent pasture 31.5%, permanent crops 1.6%. Vines in Tikveš and tobacco in the south are traditional crops.',
          source: FACTBOOK,
        },
        {
          label: 'Protected land',
          value: '13.8%',
          year: '2022',
          confidence: 'official',
          note: '352,135 ha in 68 designated areas, including the national parks of Mavrovo, Pelister and Galičica (EEA; the page gives coverage 2012–2022).',
          source: EEA_PROTECTED,
        },
      ],
      items: [
        { name: 'Lignite', detail: 'Brown coal from Bitola and Oslomej feeds the main power plants.' },
        { name: 'Copper, lead and zinc', detail: 'Mines at Bučim, Toranica and Sasa supply smelters and exports; a copper mine at Bučim near Radoviš is the largest.' },
        { name: 'Iron and chrome', detail: 'Low-grade iron ore and chromite from Kavadarci and Radoviš.' },
        { name: 'Farmland', detail: 'Half the country is farmland, mostly pasture, with wheat, tobacco, vines, peppers and fruit.' },
        { name: 'Timber', detail: 'Oak and beech forests cover 41% of the land and supply timber and firewood.' },
        { name: 'Water', detail: 'The Vardar, Treska and Crna reka power hydropower and irrigate the plains.' },
      ],
    },
  ],
  landscapes: [
    { name: 'Lake Ohrid', detail: 'A 348 km² lake shared with Albania, one of Europe\'s oldest, with the old town of Ohrid on its shore.' },
    { name: 'Mavrovo National Park', detail: 'The largest national park, with an alpine lake, ski slopes and the Dlaboka beech forest.' },
    { name: 'Matka Canyon', detail: 'A deep gorge of the Treska river with caves, a reservoir and monasteries, close to Skopje.' },
    { name: 'Šar Mountains', detail: 'Alpine range and ski region above Tetovo, with glacial lakes.' },
    { name: 'Pelister National Park', detail: 'Oldest national park, with the rare Macedonian pine and the "stone rivers" of Pelister.' },
    { name: 'Lake Prespa', detail: 'A high lake shared by three countries, with pelican colonies on Golem Grad island.' },
    { name: 'Tikveš wine region', detail: 'The sunny Vardar basin around Kavadarci, the country\'s main vineyards.' },
    { name: 'Kratovo and Kuklica', detail: 'A town of stone towers in an extinct volcano, near the stone figures of the Kuklica natural landmark.' },
  ],
  climateNormals: {
    city: 'Skopje',
    period: 'Skopje station (Wikipedia climate table)',
    source: WIKI_SKOPJE,
    highC: [4.8, 9.0, 14.5, 19.4, 24.4, 29.2, 32.0, 32.3, 26.7, 20.1, 12.5, 5.9],
    lowC: [-3.3, -1.6, 1.9, 5.7, 10.3, 14.3, 16.3, 16.2, 12.2, 7.6, 2.8, -1.4],
    rainMm: [30, 29, 38, 40, 43, 54, 38, 36, 34, 49, 45, 48],
  },
};
