import type { Geography, Source } from '../../types';
import { shared } from './shared';

const FACTBOOK: Source = {
  name: 'CIA World Factbook (final edition, Jan 2026): Malta',
  url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/mt.json',
};
const WIKI_GEO: Source = {
  name: 'Wikipedia: Geography of Malta',
  url: 'https://en.wikipedia.org/wiki/Geography_of_Malta',
};
const WIKI_CLIMATE: Source = {
  name: 'Wikipedia: Climate of Malta (Luqa, 1991–2020 normals from Malta Meteorological Office)',
  url: 'https://en.wikipedia.org/wiki/Climate_of_Malta',
};
const MARINE_REGIONS: Source = {
  name: 'Marine Regions (Flanders Marine Institute), Maritime Boundaries Geodatabase: Exclusive Economic Zones',
  url: 'https://www.marineregions.org/',
};

export const geography: Geography = {
  sections: [
    {
      title: 'Territory',
      intro:
        'A small limestone archipelago in the middle of the Mediterranean, 93 km south of Sicily and 290 km from Libya. Only Malta, Gozo and Comino are inhabited.',
      stats: [
        { ...shared['Area'], note: 'World Bank figure; the Factbook gives 316 km². Malta island is about 246 km², Gozo 67 km² and Comino 3.5 km².' },
        {
          label: 'Neighbours',
          value: 'None by land',
          confidence: 'official',
          note: 'An island state. Nearest are Italy (Sicily, 93 km north), Tunisia and Libya to the south.',
          source: FACTBOOK,
        },
        {
          label: 'Land border',
          value: '0 km',
          confidence: 'official',
          note: 'No land border.',
          source: FACTBOOK,
        },
        {
          label: 'Coastline',
          value: '253 km',
          confidence: 'estimate',
          note: 'Factbook: 196.8 km, which excludes 56 km for Gozo, so the total is about 253 km. Deep harbours such as the Grand Harbour and Marsamxett shaped Malta’s history.',
          source: FACTBOOK,
        },
        {
          label: 'Sea zone',
          value: '52,921 km²',
          confidence: 'estimate',
          note: 'Exclusive economic zone and shelf as drawn in the Marine Regions dataset. Malta claims a 12-nm territorial sea and a 25-nm fishing zone; boundaries with Italy, Libya and Tunisia are partly disputed.',
          source: MARINE_REGIONS,
        },
        {
          label: 'Highest point',
          value: '253 m',
          confidence: 'official',
          note: 'Ta’ Dmejrek, on the Dingli Cliffs in the south-west of Malta island.',
          source: FACTBOOK,
        },
        {
          label: 'Lowest point',
          value: '0 m',
          confidence: 'official',
          note: 'The Mediterranean Sea.',
          source: FACTBOOK,
        },
        {
          label: 'Longest river',
          value: 'None',
          confidence: 'estimate',
          note: 'Malta has no permanent rivers or natural lakes. Rainwater runs off in dry valleys (wieden) that flow only after storms; water comes from groundwater and desalination.',
          source: WIKI_GEO,
        },
      ],
    },
    {
      title: 'Climate',
      intro:
        'Hot-summer Mediterranean: long, dry, sunny summers and mild, wet winters. Over 3,000 hours of sun a year and almost no rain from May to August.',
      stats: [
        {
          label: 'Type',
          value: 'Hot-summer Mediterranean',
          confidence: 'official',
          note: 'Köppen class Csa, tempered by the sea. The sirocco, a hot wind from Africa, occasionally pushes heat up in summer.',
          source: WIKI_CLIMATE,
        },
        {
          label: 'Mean temperature',
          value: '19.5 °C',
          year: '1991–2020',
          confidence: 'official',
          note: 'Daily mean at Luqa airport; August highs average 32.0 °C and January lows 10.1 °C.',
          source: WIKI_CLIMATE,
        },
        {
          label: 'Rainfall',
          value: '581 mm',
          year: '1991–2020',
          confidence: 'official',
          note: 'Yearly total at Luqa, about 61 days with rain; nearly all falls from September to March, with July almost dry.',
          source: WIKI_CLIMATE,
        },
        {
          label: 'Record high',
          value: '43.8 °C',
          year: '1999',
          confidence: 'estimate',
          note: 'Luqa, 9 August 1999, as given in the Wikipedia climate article; treat as the airport record.',
          source: WIKI_CLIMATE,
        },
        {
          label: 'Record low',
          value: '1.4 °C',
          year: '1981',
          confidence: 'estimate',
          note: 'Luqa, January 1981, as given in the Wikipedia climate article. Frost is virtually unknown.',
          source: WIKI_CLIMATE,
        },
        {
          label: 'Main hazard',
          value: 'Drought and heat',
          confidence: 'estimate',
          note: 'The Factbook lists occasional droughts. Water is scarce, and summer heat waves, flash floods after autumn storms and coastal erosion are growing risks.',
          source: FACTBOOK,
        },
      ],
    },
    {
      title: 'Terrain',
      intro:
        'Low limestone plateaus tilted toward the north-east, ending in cliffs on the south-west coast. No point is more than 253 m above the sea.',
      stats: [
        {
          label: 'Mean elevation',
          value: 'Not published',
          confidence: 'estimate',
          note: 'No official mean elevation was found: the Factbook gives only the extremes (0 m to 253 m). Most of the land is low plateau below 150 m; the figure should be computed from a digital elevation model.',
          source: FACTBOOK,
        },
      ],
      items: [
        { name: 'Dingli Cliffs', detail: 'Sheer limestone cliffs on the south-west coast, the highest ground at 253 m.' },
        { name: 'Bajada plateau and Rabat–Mdina ridge', detail: 'A central upland with the old capital Mdina on its hilltop.' },
        { name: 'Northern ridges and bays', detail: 'Parallel ridges and valleys running south-west to north-east, ending in sandy bays such as Mellieħa and Għajn Tuffieħa.' },
        { name: 'Grand Harbour and the south-east', detail: 'Deep natural harbours, where Valletta, the Three Cities and Marsaxlokk sit.' },
        { name: 'Gozo', detail: 'Greener and hillier than Malta, with flat-topped hills and the Dwejra coast.' },
        { name: 'Comino', detail: 'A tiny, car-free islet with the Blue Lagoon, between Malta and Gozo.' },
      ],
    },
    {
      title: 'Land & resources',
      stats: [
        { ...shared['Forest cover'], note: 'Almost no natural woodland; the remaining patches, such as Buskett Gardens, are small. The Factbook gives 1.5%.' },
        {
          label: 'Commonest tree',
          value: 'Carob',
          confidence: 'estimate',
          note: 'No national forest ranking exists. Carob, olive, Aleppo pine and holm oak are the commonest trees in the few wooded areas and terraced fields; no survey was found, hence the estimate.',
          source: WIKI_GEO,
        },
        {
          label: 'Agricultural land',
          value: '25.9%',
          year: '2023',
          confidence: 'estimate',
          note: 'Arable land 22.8%, permanent crops 3.2%, essentially no permanent pasture. Fields are tiny and terraced.',
          source: FACTBOOK,
        },
        {
          label: 'Protected land',
          value: '29.0%',
          year: '2024',
          confidence: 'official',
          note: '92 km² of land under Natura 2000 or national protection, counted once (Eurostat). A further 4,190 km² of sea is protected.',
          source: { name: 'Eurostat, protected areas (env_bio4), 2024', url: 'https://ec.europa.eu/eurostat/databrowser/view/env_bio4/default/table' },
        },
      ],
      items: [
        { name: 'Limestone', detail: 'Globigerina (soft) and coralline (hard) limestone are the main building stone and Malta’s only significant mineral.' },
        { name: 'Salt', detail: 'Evaporation pans on Gozo and at Salina Bay have produced sea salt for centuries.' },
        { name: 'Arable land', detail: 'Potatoes, tomatoes, vegetables and some grapes on tiny terraced fields.' },
        { name: 'Groundwater', detail: 'Aquifers supply part of the water; the rest comes from reverse-osmosis desalination plants.' },
        { name: 'Fishing', detail: 'Bluefin tuna farming and lampuki (dolphinfish) season in the autumn.' },
        { name: 'Sun and wind', detail: 'Rooftop solar supplies about 15% of electricity, with plans for offshore wind.' },
      ],
    },
  ],
  landscapes: [
    { name: 'Dingli Cliffs', detail: 'Cliffs 250 m high that drop to the sea on Malta’s south-west coast.' },
    { name: 'Blue Lagoon, Comino', detail: 'A shallow turquoise bay of white sand between Comino and its islet.' },
    { name: 'Azure Window site, Dwejra', detail: 'Gozo’s dramatic coast, where the famous arch collapsed in 2017.' },
    { name: 'Marsaxlokk Bay', detail: 'A fishing harbour of painted luzzu boats in the south-east.' },
    { name: 'Grand Harbour', detail: 'A deep natural harbour ringed by bastions, the finest in the Mediterranean.' },
    { name: 'Ramla Bay, Gozo', detail: 'A broad red-sand beach below Calypso’s cave.' },
    { name: 'Ġnejna and Għajn Tuffieħa', detail: 'Sandy bays on the north-west coast under steep clay slopes.' },
    { name: 'Buskett Gardens', detail: 'Malta’s largest wooded area, with citrus, carob and Aleppo pine.' },
  ],
  climateNormals: {
    city: 'Luqa (Malta airport)',
    period: '1991–2020',
    source: WIKI_CLIMATE,
    highC: [15.7, 15.7, 17.4, 20.0, 24.2, 28.7, 31.7, 32.0, 28.6, 25.0, 20.8, 17.2],
    lowC: [10.1, 9.5, 10.9, 12.8, 15.8, 19.6, 22.1, 23.0, 21.2, 18.4, 14.9, 11.8],
    rainMm: [79.3, 73.2, 45.3, 20.7, 11.0, 6.2, 0.2, 17.0, 60.7, 81.8, 91.0, 93.7],
  },
};
