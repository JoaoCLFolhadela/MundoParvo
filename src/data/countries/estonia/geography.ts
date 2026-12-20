import type { Geography, Source } from '../../types';
import { shared } from './shared';

const FACTBOOK: Source = {
  name: 'CIA World Factbook (final edition, Jan 2026): Estonia',
  url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/en.json',
};
const WIKI_GEO: Source = {
  name: 'Wikipedia: Geography of Estonia',
  url: 'https://en.wikipedia.org/wiki/Geography_of_Estonia',
};
const WIKI_CLIMATE: Source = {
  name: 'Wikipedia: Climate of Estonia (Tallinn 1991–2020 normals)',
  url: 'https://en.wikipedia.org/wiki/Climate_of_Estonia',
};
const EEZ: Source = {
  name: 'Marine Regions / VLIZ Maritime Boundaries: exclusive economic zone of Estonia',
  url: 'https://www.marineregions.org/',
};
const EUROSTAT_PROTECTED: Source = {
  name: 'Eurostat, protected areas (env_bio4), 2024',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/env_bio4/default/table',
};
const WIKI_FOREST: Source = {
  name: 'Wikipedia: Forestry in Estonia (Estonian national forest inventory)',
  url: 'https://en.wikipedia.org/wiki/Forestry_in_Estonia',
};

export const geography: Geography = {
  sections: [
    {
      title: 'Territory',
      intro:
        'A low, flat, forested country on the Baltic: more than 2,200 islands and islets, a long indented coast, countless bogs and lakes, and not a single mountain.',
      stats: [
        { ...shared['Area'], note: 'World Bank figure; the Factbook gives 45,228 km² (42,388 km² of land), including 1,520 islands in the Baltic Sea.' },
        {
          label: 'Neighbours',
          value: '2 countries',
          confidence: 'official',
          note: 'Latvia (333 km) and Russia (324 km, along the Narva River and Lake Peipus). Finland lies 80 km north across the Gulf of Finland and Sweden to the west across the sea.',
          source: FACTBOOK,
        },
        {
          label: 'Land border',
          value: '657 km',
          confidence: 'estimate',
          note: 'Factbook total for the two neighbours. About half the Russian border is water (the Narva River and Lakes Peipus and Pskov).',
          source: FACTBOOK,
        },
        {
          label: 'Coastline',
          value: '3,794 km',
          confidence: 'estimate',
          note: 'Factbook figure including the coasts of the islands (Saaremaa, Hiiumaa, Muhu and about 1,500 more). Other sources give 3,800 km or more depending on how bays are measured.',
          source: FACTBOOK,
        },
        {
          label: 'Sea zone',
          value: '36,304 km²',
          confidence: 'estimate',
          note: 'Exclusive economic zone in the Baltic, shared by median lines with Finland, Sweden, Latvia and Russia. The territorial sea is 12 nautical miles.',
          source: EEZ,
        },
        {
          label: 'Highest point',
          value: '318 m',
          confidence: 'estimate',
          note: 'Suur Munamägi (Egg Mountain) in the south-east, near Haanja, also the highest point in the Baltic states.',
          source: FACTBOOK,
        },
        {
          label: 'Lowest point',
          value: '0 m',
          confidence: 'estimate',
          note: 'The Baltic Sea.',
          source: FACTBOOK,
        },
        {
          label: 'Longest river',
          value: 'Võhandu, 162 km',
          confidence: 'estimate',
          note: 'Flows from the south-east to Lake Peipus. The Narva River (77 km) carries far more water, from Lake Peipus to the Gulf of Finland.',
          source: WIKI_GEO,
        },
      ],
    },
    {
      title: 'Climate',
      intro:
        'Between maritime and continental: snowy, dark winters, short bright summers with long white nights, and rain all year.',
      stats: [
        {
          label: 'Type',
          value: 'Humid continental',
          confidence: 'estimate',
          note: 'Cold, snowy winters and mild summers; the Baltic softens the coast and the islands. The Factbook calls it maritime, with wet, moderate winters and cool summers.',
          source: WIKI_CLIMATE,
        },
        {
          label: 'Mean temperature',
          value: '6.4 °C',
          confidence: 'estimate',
          note: 'National average annual temperature as given by Wikipedia; the averaging period is not stated. Tallinn’s daily highs average 9.9 °C and lows 2.9 °C (1991–2020).',
          source: WIKI_CLIMATE,
        },
        {
          label: 'Rainfall',
          value: '573–761 mm',
          year: '1991–2020',
          confidence: 'estimate',
          note: 'Range of yearly means across the country; Tallinn gets 700 mm. Summer and autumn are the wettest seasons.',
          source: WIKI_CLIMATE,
        },
        {
          label: 'Record high',
          value: '35.6 °C',
          confidence: 'estimate',
          note: 'Official maximum air temperature, set in August. Wikipedia’s article also mentions 38.0 °C at Himmiste, an unofficial reading; the place and date of the official record were not confirmed.',
          source: WIKI_CLIMATE,
        },
        {
          label: 'Record low',
          value: '−43.5 °C',
          confidence: 'estimate',
          note: 'The lowest reading ever recorded in Estonia; the place and date were not confirmed from the source.',
          source: WIKI_CLIMATE,
        },
        {
          label: 'Main hazard',
          value: 'Storm floods',
          confidence: 'estimate',
          note: 'Spring river floods and winter storm surges on the west coast: the record sea level in Pärnu was set in the January 2005 storm. Peat-bog and forest fires are a growing summer risk.',
          source: FACTBOOK,
        },
      ],
    },
    {
      title: 'Terrain',
      intro:
        'A glacial plain: flat in the north and west, rolling hills in the south-east.',
      stats: [
        {
          label: 'Mean elevation',
          value: '61 m',
          confidence: 'estimate',
          source: FACTBOOK,
        },
      ],
      items: [
        { name: 'North Estonian limestone plateau', detail: 'A low plateau ending in the 56-metre-high Baltic Glint cliff, with waterfalls such as Jägala and Valaste.' },
        { name: 'West Estonian lowlands', detail: 'Marshy coastal plain around Pärnu, with shallow bays and wooded meadows.' },
        { name: 'Islands', detail: 'Saaremaa, Hiiumaa and Muhu are the biggest of more than 2,200 islands and islets.' },
        { name: 'Peipus lowland', detail: 'Flat shore of Europe’s fourth-largest lake, Lake Peipus, shared with Russia.' },
        { name: 'Central plain & bogs', detail: 'Low-lying land with vast raised peat bogs, about a fifth of the country is wetland.' },
        { name: 'South-eastern uplands', detail: 'Rolling moraine hills (Haanja, Otepää, Sakala) with deep lakes and the Suur Munamägi summit.' },
      ],
    },
    {
      title: 'Land & resources',
      stats: [
        { ...shared['Forest cover'] },
        {
          label: 'Commonest tree',
          value: 'Scots pine',
          confidence: 'estimate',
          note: 'Pine covers roughly a third of forest area, ahead of birch and Norway spruce; the exact shares were not checked here, hence the estimate.',
          source: WIKI_FOREST,
        },
        {
          label: 'Agricultural land',
          value: '23.1%',
          year: '2023',
          confidence: 'estimate',
          note: 'Arable land 16.6%, permanent pasture 6.4%, permanent crops 0.1%.',
          source: FACTBOOK,
        },
        {
          label: 'Protected land',
          value: '21.3%',
          year: '2024',
          confidence: 'official',
          note: '9,674 km² under Natura 2000 or national protection, counted once. The figure includes protected sea areas.',
          source: EUROSTAT_PROTECTED,
        },
      ],
      items: [
        { name: 'Oil shale', detail: 'Kukersite shale in the north-east, mined since 1916, fuels power plants and shale-oil works and makes Estonia unusual among oil-poor countries.' },
        { name: 'Peat', detail: 'Cut for fuel and horticulture from the big raised bogs; peat bogs also store large amounts of carbon.' },
        { name: 'Limestone & dolomite', detail: 'Quarried in the north and west for cement, lime and building stone.' },
        { name: 'Phosphorite', detail: 'A large deposit in the north-east, left largely unmined after protests in 1987–88.' },
        { name: 'Timber', detail: 'Pine, spruce and birch feed sawmills, pellet plants and furniture factories; wood is a top export.' },
        { name: 'Baltic Sea', detail: 'Fishing for sprat and herring, and sea mud for spas at Pärnu and Haapsalu.' },
      ],
    },
  ],
  landscapes: [
    { name: 'Lahemaa National Park', detail: 'The oldest national park (1971), with bogs, boulders, manors and fishing villages on the northern coast.' },
    { name: 'Soomaa', detail: 'Raised bogs and flooded meadows where locals paddle dugout canoes in the "fifth season" of spring floods.' },
    { name: 'Saaremaa & Hiiumaa', detail: 'Windmills, juniper meadows, lighthouses and meteor craters such as Kaali on the largest islands.' },
    { name: 'Lake Peipus', detail: 'A huge shallow border lake with old-believer villages and sandy shores.' },
    { name: 'Haanja uplands', detail: 'Rolling forested hills with the country’s highest summit and ski slopes.' },
    { name: 'Baltic Glint', detail: 'The limestone cliff along the north coast, with waterfalls at Valaste and Ontika.' },
    { name: 'Matsalu', detail: 'Coastal wetlands on the western shore where hundreds of thousands of migratory birds stop each spring and autumn.' },
  ],
  climateNormals: {
    city: 'Tallinn',
    period: '1991–2020',
    source: WIKI_CLIMATE,
    highC: [-0.7, -1.0, 2.8, 9.5, 15.4, 19.2, 22.2, 21.0, 16.1, 9.5, 4.1, 1.2],
    lowC: [-5.5, -6.2, -3.7, 0.7, 5.2, 9.8, 13.1, 12.3, 8.4, 3.7, -0.2, -3.1],
    rainMm: [56, 40, 37, 35, 37, 68, 82, 85, 58, 78, 66, 59],
  },
};
