import type { Geography, Source } from '../../types';

const FACTBOOK: Source = {
  name: 'CIA World Factbook (final edition, Jan 2026), France: Geography',
  url: 'https://www.cia.gov/the-world-factbook/countries/france/#geography',
};

const WIKI_EEZ: Source = {
  name: 'Wikipedia: List of exclusive economic zones',
  url: 'https://en.wikipedia.org/wiki/List_of_exclusive_economic_zones',
};

const WIKI_RIVERS: Source = {
  name: 'Wikipedia: List of rivers of France',
  url: 'https://en.wikipedia.org/wiki/List_of_rivers_of_France',
};

const WIKI_MONT_BLANC: Source = {
  name: 'Wikipedia: Mont Blanc (measurement of the summit)',
  url: 'https://en.wikipedia.org/wiki/Mont_Blanc',
};

const METEO_2025: Source = {
  name: 'Météo-France, Bilan climatique 2025',
  url: 'https://meteofrance.fr/sites/meteofrance.fr/files/files/editorial/bilan_climatique_2025-V3.4-web.pdf',
};

const METEO_RECORD: Source = {
  name: 'Wikipedia: 2019 European heat waves (Météo-France record, Vérargues)',
  url: 'https://en.wikipedia.org/wiki/2019_European_heat_waves',
};

const WIKI_MOUTHE: Source = {
  name: 'Wikipedia: Mouthe, Doubs',
  url: 'https://en.wikipedia.org/wiki/Mouthe',
};

const KOPPEN: Source = {
  name: 'Climate-Data.org, France',
  url: 'https://en.climate-data.org/europe/france-8/',
};

const FAO_AQUASTAT: Source = {
  name: 'FAO AQUASTAT, France country profile',
  url: 'https://www.fao.org/aquastat/en/countries-and-basins/country-profile/country/FRA',
};

const IGN_FOREST: Source = {
  name: 'IGN, National Forest Inventory (Inventaire forestier national)',
  url: 'https://inventaire-forestier.ign.fr/',
};

const EUROSTAT_PROTECTED: Source = {
  name: 'Eurostat, protected areas (env_bio4), 2024',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/env_bio4/default/table',
};

const PARIS_9120: Source = {
  name: 'Météo-France climate normals 1991–2020, Paris-Montsouris, via Wikipedia',
  url: 'https://en.wikipedia.org/wiki/Paris#Climate',
};

export const geography: Geography = {
  sections: [
    {
      title: 'Territory',
      intro:
        'The hexagon: Europe’s largest EU country, open to the Atlantic, the Channel and the Mediterranean, with a second France scattered overseas from the Caribbean to the Pacific.',
      stats: [
        {
          label: 'Total area',
          indicator: 'area',
          value: '643,801 km²',
          year: '2025',
          confidence: 'official',
          note: 'With the overseas departments; metropolitan France alone is 551,500 km² (land 549,970 km²). Largest country of the EU.',
          source: FACTBOOK,
        },
        {
          label: 'Neighbours',
          value: '8 in Europe, 11 in all',
          confidence: 'official',
          note: 'Belgium, Luxembourg, Germany, Switzerland, Italy, Monaco, Spain and Andorra. Overseas: Brazil and Suriname (French Guiana) and the Dutch half of Saint Martin (Sint Maarten).',
          source: FACTBOOK,
        },
        {
          label: 'Land border',
          value: '3,956 km',
          confidence: 'estimate',
          note: 'Of which 2,751 km in metropolitan France: longest with Spain (646 km), Switzerland (525 km) and Belgium (556 km). French Guiana adds 1,205 km. Measured lengths differ by source.',
          source: FACTBOOK,
        },
        {
          label: 'Coastline',
          value: '4,853 km',
          confidence: 'estimate',
          note: 'Metropolitan France has 3,427 km on the Channel, Atlantic and Mediterranean; the rest is overseas. Measured lengths vary a lot with method.',
          source: FACTBOOK,
        },
        {
          label: 'Sea zone (EEZ)',
          value: '10.2 million km²',
          confidence: 'estimate',
          note: 'The second largest in the world after the United States, about 97% of it around the overseas territories (Polynesia, New Caledonia, the Indian Ocean islands). Metropolitan waters are only about 3%.',
          source: WIKI_EEZ,
        },
        {
          label: 'Highest point',
          value: '4,806 m',
          confidence: 'estimate',
          note: 'Mont Blanc, on the Italian border. The ice cap changes with the snow, so the summit has been measured between 4,805 and 4,810 m (the Factbook gives 4,810 m); the rock beneath is 4,792 m. Disputed between France and Italy.',
          source: WIKI_MONT_BLANC,
        },
        {
          label: 'Lowest point',
          value: '−2 m',
          confidence: 'estimate',
          note: 'Rhône delta, in the Camargue.',
          source: FACTBOOK,
        },
        {
          label: 'Longest river',
          value: 'Loire, 1,006 km',
          confidence: 'estimate',
          note: 'The longest river wholly in France, from the Massif Central to the Atlantic. Next: the Seine (777 km), the Garonne and the Rhône. The Rhine and the Meuse are shared with neighbours.',
          source: WIKI_RIVERS,
        },
      ],
    },
    {
      title: 'Climate',
      intro:
        'Temperate and varied: oceanic in the west and north, continental in the east, alpine in the mountains and Mediterranean along the south coast.',
      stats: [
        {
          label: 'Köppen type',
          value: 'Cfb / Csa',
          confidence: 'estimate',
          note: 'Oceanic (Cfb) over most of the country, e.g. Paris and Brittany; hot-summer Mediterranean (Csa) on the Riviera and in Languedoc; humid continental and highland types in the east and Alps.',
          source: KOPPEN,
        },
        {
          label: 'Mean temperature',
          value: '12.9 °C',
          year: '1991–2020',
          confidence: 'estimate',
          note: 'The national thermal indicator for the 1991–2020 normal. Météo-France ranked 2025 the fourth-hottest year on record, and summer 2026 the hottest ever, at 24.0 °C, 3.6 °C above normal (Al Jazeera, Sep 2026).',
          source: METEO_2025,
        },
        {
          label: 'Rainfall',
          value: '867 mm',
          year: 'Long-term',
          confidence: 'estimate',
          note: 'Long-term national average, from about 600 mm in the Paris basin to over 2,000 mm in the Alps and Pyrenees.',
          source: FAO_AQUASTAT,
        },
        {
          label: 'Record high',
          value: '46.0 °C',
          year: '2019',
          confidence: 'official',
          note: 'Vérargues (Hérault), 28 June 2019, in the south of France; the national record. Summer 2026 was the hottest on record but did not break it, to the best of the sources checked.',
          source: METEO_RECORD,
        },
        {
          label: 'Record low',
          value: '−36.7 °C',
          year: '1968',
          confidence: 'estimate',
          note: 'Mouthe (Doubs, Jura mountains), 13 January 1968, the coldest official reading. Unofficial readings of about −41 °C were reported there in 1985.',
          source: WIKI_MOUTHE,
        },
        {
          label: 'Main hazard',
          value: 'Floods',
          confidence: 'official',
          note: 'The Factbook lists flooding first, with avalanches, winter storms, drought and forest fires in the south; heat waves are rising fast (the 2003 heat wave killed about 15,000 people). Overseas: cyclones and volcanoes.',
          source: FACTBOOK,
        },
      ],
    },
    {
      title: 'Terrain',
      intro:
        'Flat or rolling plains in the north and west, ringed by old worn-down massifs and, in the south and east, the Alps and the Pyrenees.',
      stats: [
        {
          label: 'Mean elevation',
          value: '375 m',
          confidence: 'estimate',
          source: FACTBOOK,
        },
      ],
      items: [
        { name: 'Alps', detail: 'Mont Blanc and the French Alps along the Italian and Swiss borders; the highest peaks in Western Europe.' },
        { name: 'Pyrenees', detail: 'A steep wall 430 km long on the Spanish border, with peaks over 3,000 m.' },
        { name: 'Massif Central', detail: 'Ancient volcanic uplands in the middle of the country, source of the Loire.' },
        { name: 'Jura & Vosges', detail: 'Wooded ranges along the Swiss and German borders; the Rhine rift valley of Alsace lies between the Vosges and the Black Forest.' },
        { name: 'Paris Basin', detail: 'A great lowland of chalk and limestone drained by the Seine, the Loire and the Marne; the country’s granary.' },
        { name: 'Armorican Massif', detail: 'Low, worn granite hills of Brittany and Normandy.' },
      ],
    },
    {
      title: 'Land & resources',
      stats: [
        {
          label: 'Forest cover',
          indicator: 'forest',
          value: '32.7%',
          year: '2023',
          confidence: 'official',
          note: 'Share of the whole territory including overseas; French Guiana is almost entirely rainforest.',
          source: FACTBOOK,
        },
        {
          label: 'Commonest tree',
          value: 'Oak',
          year: '2024',
          confidence: 'estimate',
          note: 'Pedunculate and sessile oaks together are the most widespread trees of metropolitan forests, ahead of beech, pine and chestnut. Not checked against the latest inventory table.',
          source: IGN_FOREST,
        },
        {
          label: 'Agricultural land',
          value: '52.5%',
          year: '2023',
          confidence: 'official',
          note: 'Of which arable 31.4%, permanent pasture 19.2% and permanent crops (vines, orchards) 1.9%.',
          source: FACTBOOK,
        },
        {
          label: 'Protected land',
          value: '28.5%',
          year: '2024',
          confidence: 'official',
          note: 'Share of land under Natura 2000 or national protection, counted once; about 156,000 km².',
          source: EUROSTAT_PROTECTED,
        },
      ],
      items: [
        { name: 'Farmland', detail: 'The biggest farm output in the EU: wheat, maize, sugar beet, wine, dairy and beef.' },
        { name: 'Hydropower', detail: 'Alpine and Rhône dams give about 12.7% of electricity, the second source after nuclear.' },
        { name: 'Wind and sun', detail: 'Wind (8.1%) and solar (4.4%) are growing; offshore wind farms off Normandy and Brittany began to deliver power from 2022.' },
        { name: 'Forests', detail: 'A third of the land; timber and oak for wine barrels, with a growing biomass sector.' },
        { name: 'Uranium & coal', detail: 'Mining of both has ended (the last uranium mine closed in 2001, the last coal mine in 2004); reactors burn imported fuel.' },
        { name: 'Sea resources', detail: 'The world’s second-largest sea zone holds fish, tuna fisheries in the Indian Ocean and Pacific, and nickel in New Caledonia.' },
      ],
    },
  ],
  landscapes: [
    { name: 'French Alps', detail: 'Mont Blanc, the Mer de Glace and the ski valleys of Savoie; Western Europe’s highest peaks.' },
    { name: 'Pyrenees', detail: 'Cirque de Gavarnie and a national park along the Spanish border.' },
    { name: 'Brittany coast', detail: 'Granite cliffs, tidal bays and the pink granite of Ploumanac’h.' },
    { name: 'Loire Valley', detail: 'One of Europe’s last wild big rivers, lined with châteaux and vineyards; UNESCO World Heritage.' },
    { name: 'Camargue', detail: 'The Rhône delta: lagoons, flamingos, white horses and black bulls.' },
    { name: 'Verdon Gorge', detail: 'One of Europe’s deepest canyons, in Provence, with turquoise water and cliffs up to 700 m.' },
    { name: 'Chaîne des Puys', detail: 'A line of dormant volcanic cones in the Auvergne; UNESCO World Heritage.' },
    { name: 'Dune du Pilat', detail: 'Europe’s tallest sand dune, on the Atlantic coast near Arcachon.' },
    { name: 'Corsica', detail: 'A mountain island in the Mediterranean with maquis scrub and wild coasts.' },
  ],
  climateNormals: {
    city: 'Paris',
    period: '1991–2020',
    source: PARIS_9120,
    highC: [7.6, 8.8, 12.8, 16.6, 20.2, 23.4, 25.7, 25.6, 21.5, 16.5, 11.1, 8.0],
    lowC: [3.2, 3.3, 5.6, 7.9, 11.1, 14.2, 16.2, 16.0, 13.0, 9.9, 6.2, 3.8],
    rainMm: [47.6, 41.8, 45.2, 45.8, 69.0, 51.3, 59.4, 58.0, 44.7, 55.2, 54.3, 62.0],
  },
};
