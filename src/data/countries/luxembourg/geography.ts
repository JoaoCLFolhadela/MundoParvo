import type { Geography, Source } from '../../types';

const FACTBOOK: Source = {
  name: 'CIA World Factbook (final edition, Jan 2026), Luxembourg',
  url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/lu.json',
};

const WIKI_GEO: Source = {
  name: 'Wikipedia, Geography of Luxembourg',
  url: 'https://en.wikipedia.org/wiki/Geography_of_Luxembourg',
};

const WIKI_CITY: Source = {
  name: 'MeteoLux climate normals 1991–2020, Luxembourg Airport (Findel), via Wikipedia',
  url: 'https://en.wikipedia.org/wiki/Luxembourg_City#Climate',
};

const WORLD_BANK_FOREST: Source = {
  name: 'World Bank / FAO, forest area (% of land area)',
  url: 'https://data.worldbank.org/indicator/AG.LND.FRST.ZS?locations=LU',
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
        'A landlocked grand duchy squeezed between Belgium, France and Germany: hilly Ardennes forest in the north, farmland and the capital in the south, vineyards on the Moselle in the east.',
      stats: [
        {
          label: 'Total area',
          indicator: 'area',
          value: '2,586 km²',
          confidence: 'estimate',
          note: 'All land, with no inland water counted. Portugal is 35 times bigger.',
          source: FACTBOOK,
        },
        {
          label: 'Neighbours',
          value: '3 countries',
          confidence: 'official',
          note: 'Belgium (west and north), France (south) and Germany (east).',
          source: FACTBOOK,
        },
        {
          label: 'Land border',
          value: '327 km',
          confidence: 'estimate',
          note: 'Belgium 130 km, Germany 128 km, France 69 km (Factbook). Other sources give 359 km, with Belgium 148, Germany 138 and France 73, because rivers are measured differently. Much of the German border follows the Moselle, Sûre and Our.',
          source: FACTBOOK,
        },
        {
          label: 'Coastline',
          value: '0 km',
          confidence: 'official',
          note: 'Landlocked. The nearest sea is the North Sea, over 200 km away in Belgium.',
          source: FACTBOOK,
        },
        {
          label: 'Sea zone (EEZ)',
          value: 'None',
          confidence: 'official',
          note: 'No coast, so no maritime claim.',
          source: FACTBOOK,
        },
        {
          label: 'Highest point',
          value: '560 m',
          confidence: 'estimate',
          note: 'Kneiff near Wilwerdange in the Ösling (the Factbook lists Buurgplaatz at 559 m, the same hilltop area).',
          source: WIKI_GEO,
        },
        {
          label: 'Lowest point',
          value: '133 m',
          confidence: 'estimate',
          note: 'The Moselle at Wasserbillig, on the German border.',
          source: WIKI_GEO,
        },
        {
          label: 'Longest river',
          value: 'Sûre, 173 km',
          confidence: 'estimate',
          note: 'Rises in Belgium, cuts the country from west to east and joins the Moselle at Wasserbillig. The Moselle (544 km) has only 31 km on the border; the Alzette, which runs through the capital, is 73 km.',
          source: WIKI_GEO,
        },
      ],
    },
    {
      title: 'Climate',
      intro:
        'Temperate and changeable: mild winters, cool summers and rain all year. The north is wetter and colder, the Moselle valley warmer.',
      stats: [
        {
          label: 'Köppen type',
          value: 'Cfb',
          confidence: 'estimate',
          note: 'Oceanic: no dry season and warm, not hot, summers. The Atlantic reaches the north first, so the Ösling is cloudier and drizzlier than the Gutland.',
          source: WIKI_CITY,
        },
        {
          label: 'Mean temperature',
          value: '9.8 °C',
          year: '1991–2020',
          confidence: 'official',
          note: 'At Findel airport near the capital (368 m): coldest in January (1.4 °C), warmest in July (18.7 °C). The Factbook gives about 10 °C for the south.',
          source: WIKI_CITY,
        },
        {
          label: 'Rainfall',
          value: '832 mm',
          year: '1991–2020',
          confidence: 'official',
          note: 'At Findel, over 124 days with measurable rain a year. The Ösling gets up to 1,200 mm.',
          source: WIKI_CITY,
        },
        {
          label: 'Record high',
          value: '39.0 °C',
          confidence: 'estimate',
          note: 'Luxembourg Airport, July (record series 1947 to the 2020s). Other stations in the Moselle valley may run hotter.',
          source: WIKI_CITY,
        },
        {
          label: 'Record low',
          value: '−20.2 °C',
          confidence: 'estimate',
          note: 'Luxembourg Airport, February (record series 1947 to the 2020s).',
          source: WIKI_CITY,
        },
        {
          label: 'Main hazard',
          value: 'Flooding',
          year: '2021',
          confidence: 'estimate',
          note: 'Flash floods and river floods in the narrow valleys; the Factbook lists "occasional flooding". In July 2021 heavy rain flooded the east, including Echternach and the Müllerthal, along with neighbouring Germany and Belgium.',
          source: FACTBOOK,
        },
      ],
    },
    {
      title: 'Terrain',
      intro:
        'Two halves: the wooded Ösling plateau in the north and the gentler Gutland, "good land", in the south, cut by deep river valleys.',
      stats: [
        {
          label: 'Mean elevation',
          value: '325 m',
          confidence: 'estimate',
          source: FACTBOOK,
        },
      ],
      items: [
        { name: 'Ösling (Éislek)', detail: 'The Ardennes plateau, 450 to 560 m: forest, pasture and the Upper Sûre reservoir; the northern third of the country.' },
        { name: 'Gutland', detail: 'Rolling farmland over the southern two thirds, with the capital and most towns; the average height is about 200 m.' },
        { name: 'Minett (Red Lands)', detail: 'Iron-rich red soil in the far south on the French border. Mined for iron ore until 1981; steel towns such as Esch-sur-Alzette still stand here.' },
        { name: 'Moselle valley', detail: 'Sunny vineyard slopes on the German border, 133 m at the river, the lowest ground.' },
        { name: 'Müllerthal (Little Switzerland)', detail: 'Sandstone gorges, boulders and caves in the east; a hiking region of wooded ravines.' },
        { name: 'Sûre and Our valleys', detail: 'Deep winding valleys in the north with castles at Vianden and Bourscheid.' },
      ],
    },
    {
      title: 'Land & resources',
      stats: [
        {
          label: 'Forest cover',
          indicator: 'forest',
          value: '34.5%',
          year: '2022',
          confidence: 'official',
          note: 'Share of land area. Forest is densest in the Ösling and the Müllerthal.',
          source: WORLD_BANK_FOREST,
        },
        {
          label: 'Commonest tree',
          value: 'Beech',
          confidence: 'estimate',
          note: 'Beech and oak dominate the broadleaf forests of the north and east. No recent inventory share found for the single most common species, so beech is named on the strength of descriptions of the forest; check before relying on it.',
          source: WIKI_GEO,
        },
        {
          label: 'Agricultural land',
          value: '51.7%',
          year: '2023',
          confidence: 'estimate',
          note: 'Arable 23.8%, permanent crops 0.6%, permanent pasture 27.1% (Factbook estimate).',
          source: FACTBOOK,
        },
        {
          label: 'Protected land',
          value: '39.1%',
          year: '2024',
          confidence: 'official',
          note: 'Share of land under Natura 2000 or national protection, counted once: 1,016 km². One of the highest in the EU.',
          source: EUROSTAT_PROTECTED,
        },
      ],
      items: [
        { name: 'Iron ore', detail: 'The Minett mines fuelled the steel industry; the last mine closed in 1981 and the Factbook lists the ore as "no longer exploited".' },
        { name: 'Wine', detail: 'White wines (Rivaner, Auxerrois, Riesling) and crémant from the Moselle valley.' },
        { name: 'Arable land & pasture', detail: 'Wheat, barley and dairy cattle on the Gutland; milk and cheese are the main farm products.' },
        { name: 'Timber', detail: 'Beech and oak forests, with spruce planted in the Ösling.' },
        { name: 'Building stone', detail: 'Luxembourg sandstone and limestone built the old town’s walls and houses.' },
        { name: 'Drinking water', detail: 'The Upper Sûre dam (1960s) stores the national drinking water supply.' },
      ],
    },
  ],
  landscapes: [
    { name: 'Ösling (Éislek)', detail: 'Wooded Ardennes hills and plateau in the north, with the Upper Sûre Natural Park.' },
    { name: 'Gutland', detail: 'Gently rolling farmland and the capital in the south and centre.' },
    { name: 'Minett', detail: 'Red iron-ore country in the south, now a mix of steelworks, nature reserves and the Belval campus.' },
    { name: 'Moselle valley', detail: 'Terraced vineyards and wine villages along the German border.' },
    { name: 'Müllerthal', detail: '"Little Switzerland": sandstone rocks, gorges and waterfalls near Echternach.' },
    { name: 'Upper Sûre lake', detail: 'The largest body of water in the country, a reservoir behind a dam at Esch-sur-Sûre.' },
    { name: 'Our valley', detail: 'Quiet river valley on the northeastern border with Germany and Belgium.' },
  ],
  climateNormals: {
    city: 'Luxembourg (Findel)',
    period: '1991–2020',
    source: WIKI_CITY,
    highC: [3.8, 5.2, 9.8, 14.4, 18.4, 21.7, 23.9, 23.5, 19.0, 13.5, 7.7, 4.5],
    lowC: [-1.0, -0.7, 2.0, 5.1, 8.7, 11.8, 13.8, 13.6, 10.3, 6.6, 2.8, 0.0],
    rainMm: [72.0, 59.0, 57.0, 49.0, 71.2, 75.6, 71.5, 71.9, 66.2, 76.6, 72.1, 89.4],
  },
};
