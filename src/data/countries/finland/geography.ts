import type { Geography, Source } from '../../types';
import { shared } from './shared';

const FACTBOOK: Source = {
  name: 'CIA World Factbook (final edition, Jan 2026)',
  url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/fi.json',
};

const WIKI_GEOGRAPHY: Source = {
  name: 'Wikipedia: Geography of Finland (Finnish Meteorological Institute records)',
  url: 'https://en.wikipedia.org/wiki/Geography_of_Finland',
};

const WIKI_HELSINKI: Source = {
  name: 'Finnish Meteorological Institute climate normals 1991–2020, Helsinki Kaisaniemi, via Wikipedia',
  url: 'https://en.wikipedia.org/wiki/Helsinki',
};

const LUKE_FOREST: Source = {
  name: 'Natural Resources Institute Finland (Luke), forest statistics',
  url: 'https://www.luke.fi/en/statistics/forest-resources',
};

const EUROSTAT_PROTECTED: Source = {
  name: 'Eurostat, protected areas (env_bio4), 2024',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/env_bio4/default/table',
};

export const geography: Geography = {
  sections: [
    {
      title: 'Territory',
      intro:
        'The northernmost country of the EU, between the Gulf of Bothnia and the Gulf of Finland: low, flat forest shaped by ice sheets, with some 180,000 lakes, a vast archipelago in the south-west and the fells of Lapland in the north.',
      stats: [
        { ...shared['Area'], note: 'About 10% of the surface is fresh water (34,330 km² of lakes and rivers).' },
        {
          label: 'Neighbours',
          value: '3 countries',
          confidence: 'official',
          note: 'Russia 1,309 km, Norway 709 km and Sweden 545 km. Estonia lies 80 km across the Gulf of Finland by sea. The Russian border has been closed to nearly all crossings since December 2023.',
          source: FACTBOOK,
        },
        {
          label: 'Land border',
          value: '2,563 km',
          confidence: 'official',
          note: 'Total with all three neighbours; about half of it is with Russia, now the EU and NATO frontier.',
          source: FACTBOOK,
        },
        {
          label: 'Coastline',
          value: '1,250 km',
          confidence: 'official',
          note: 'On the Baltic Sea. The count excludes the archipelago islands; the shoreline including islands is far longer.',
          source: FACTBOOK,
        },
        {
          label: 'Sea zone',
          value: '82,100 km²',
          confidence: 'computed',
          note: 'A 12-mile territorial sea (3 miles in the Gulf of Finland) and a fishing zone reaching the lines shared with Sweden, Estonia and Russia.',
          source: { name: 'Marine Regions, Maritime Boundaries v11 (Flanders Marine Institute)', url: 'https://www.marineregions.org/' },
        },
        {
          label: 'Highest point',
          value: '1,328 m',
          confidence: 'official',
          note: 'Halti, on the Norwegian border in Lapland. The highest point wholly in Finland is Ridnitšohkka, 1,316 m.',
          source: FACTBOOK,
        },
        {
          label: 'Lowest point',
          value: '0 m',
          confidence: 'official',
          note: 'The Baltic Sea. The land is still rising from the sea by about 0.8 cm a year in the north-west, a rebound since the Ice Age.',
          source: FACTBOOK,
        },
        {
          label: 'Longest river',
          value: 'Kemijoki, 550 km',
          confidence: 'estimate',
          note: 'Rises in Lapland and flows into the Gulf of Bothnia at Kemi. Finland\'s many rivers are short, since its lakes drain slowly.',
          source: WIKI_GEOGRAPHY,
        },
      ],
    },
    {
      title: 'Climate',
      intro:
        'Cold temperate: warm summers and long, snowy winters, milder than the latitude suggests thanks to the Gulf Stream and the Baltic. The north has polar night and midnight sun.',
      stats: [
        {
          label: 'Type',
          value: 'Subarctic, Continental',
          confidence: 'estimate',
          note: 'Humid continental (Dfb) along the south coast and subarctic (Dfc) over most of the rest, with tundra only on the highest Lapland fells.',
          source: FACTBOOK,
        },
        {
          label: 'Mean temperature',
          value: '6.5 °C',
          year: '1991–2020',
          confidence: 'official',
          note: 'Helsinki-Kaisaniemi. The north is far colder: Inari and Sodankylä average close to 0 °C or below.',
          source: WIKI_HELSINKI,
        },
        {
          label: 'Rainfall',
          value: '653 mm',
          year: '1991–2020',
          confidence: 'official',
          note: 'Helsinki-Kaisaniemi; Helsinki Airport gets 683 mm. Much falls as snow in winter; August is the wettest month.',
          source: WIKI_HELSINKI,
        },
        {
          label: 'Record high',
          value: '37.2 °C',
          year: '2010',
          confidence: 'official',
          note: 'Liperi (North Karelia), 29 July 2010.',
          source: WIKI_GEOGRAPHY,
        },
        {
          label: 'Record low',
          value: '−51.5 °C',
          year: '1999',
          confidence: 'official',
          note: 'Pokka (Kittilä, Lapland), 28 January 1999.',
          source: WIKI_GEOGRAPHY,
        },
        {
          label: 'Main hazard',
          value: 'Severe cold & winter storms',
          confidence: 'estimate',
          note: 'Cold spells, heavy snow, ice, and storms that cut power in forested areas. Floods and forest fires are minor; the country has almost no earthquakes.',
          source: FACTBOOK,
        },
      ],
    },
    {
      title: 'Terrain',
      intro:
        'A low plateau of ancient rock scoured by glaciers: flat or rolling plain over most of the country, a lake district in the middle, and fells in the far north.',
      stats: [
        {
          label: 'Mean elevation',
          value: '164 m',
          confidence: 'official',
          source: FACTBOOK,
        },
      ],
      items: [
        { name: 'Lakeland', detail: 'Finnish Lakeland, a maze of lakes, eskers and forest in the centre and east; Saimaa is the largest lake, 4,400 km².' },
        { name: 'Archipelago Sea', detail: 'Tens of thousands of skerries off the south-west coast near Turku, with Åland beyond.' },
        { name: 'Coastal lowlands', detail: 'Clay plains in the south and west where most people and farms are.' },
        { name: 'Ostrobothnian plain', detail: 'Flat farmland on the Gulf of Bothnia, with the rising shoreline of the Kvarken.' },
        { name: 'Karelia & Kainuu', detail: 'Hilly forest and bog in the east along the Russian border.' },
        { name: 'Lapland fells', detail: 'Rounded treeless fells and river valleys north of the Arctic Circle, including Halti.' },
      ],
    },
    {
      title: 'Land & resources',
      stats: [
        { ...shared['Forest cover'], note: 'Share of land area; the highest forest share in the EU. Forests are also the base of an industry that makes about 20% of exports.' },
        {
          label: 'Commonest tree',
          value: 'Scots pine',
          confidence: 'estimate',
          note: 'Pine makes up about half of the standing timber volume, ahead of Norway spruce and birches; no exact current share was checked.',
          source: LUKE_FOREST,
        },
        {
          label: 'Agricultural land',
          value: '7.4%',
          year: '2023',
          confidence: 'official',
          note: 'Almost all arable land (cereals, hay, rapeseed); the long winters limit farming in the north.',
          source: FACTBOOK,
        },
        {
          label: 'Protected land',
          value: '13.7%',
          year: '2024',
          confidence: 'official',
          note: '46,128 km² of terrestrial protected areas as counted by Eurostat, mostly in Lapland national parks and wilderness areas.',
          source: EUROSTAT_PROTECTED,
        },
      ],
      items: [
        { name: 'Timber', detail: 'Pine, spruce and birch feed sawmills, pulp and paper mills; the main resource.' },
        { name: 'Lakes & water', detail: 'About 188,000 lakes and plentiful fresh water; hydropower is about a sixth of electricity.' },
        { name: 'Peat', detail: 'Bogs cover about a third of the land; peat was long a fuel and is now being phased out.' },
        { name: 'Metals', detail: 'Nickel, copper, zinc, gold, chromite and iron at Kemi, Sodankylä, Outokumpu and Sotkamo.' },
        { name: 'Limestone', detail: 'Quarried in the south and west for cement and as a lime source.' },
        { name: 'Wind', detail: 'Coastal and Lapland sites give Finland a quarter of its electricity from wind turbines.' },
      ],
    },
  ],
  landscapes: [
    { name: 'Lapland fells & Pallas-Yllästunturi', detail: 'Rolling treeless fells, pine forest and the northern lights; one of Finland\'s oldest national parks.' },
    { name: 'Saimaa lakeland', detail: 'Finland\'s largest lake, home of the Saimaa ringed seal, one of the world\'s rarest.' },
    { name: 'Archipelago Sea', detail: 'The world\'s largest archipelago by islands, with granite skerries and small red cottages.' },
    { name: 'Koli', detail: 'A national park of hills over Lake Pielinen, the "national landscape" of Finland.' },
    { name: 'Kvarken Archipelago', detail: 'Rising boulder islands and shallows on the Gulf of Bothnia; UNESCO World Heritage.' },
    { name: 'Oulanka & Karelian taiga', detail: 'Gorges and rapids in the north-east, near the Russian border.' },
    { name: 'Midnight-sun Utsjoki', detail: 'The northernmost municipality, on the Teno river, with the sun above the horizon for about 73 days.' },
  ],
  climateNormals: {
    city: 'Helsinki',
    period: '1991–2020',
    source: WIKI_HELSINKI,
    highC: [-0.7, -1.3, 2.3, 8.1, 14.6, 18.8, 21.9, 20.5, 15.4, 9.2, 4.4, 1.4],
    lowC: [-5.6, -6.3, -3.6, 1.1, 6.4, 11.2, 14.5, 13.5, 9.3, 4.2, 0.4, -2.9],
    rainMm: [53, 38, 34, 34, 38, 60, 57, 81, 56, 73, 69, 58],
  },
};
