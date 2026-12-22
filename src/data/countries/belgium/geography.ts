import type { Geography, Source } from '../../types';
import { shared } from './shared';

const FACTBOOK: Source = {
  name: 'CIA World Factbook (final edition, Jan 2026): Belgium',
  url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/be.json',
};
const WIKI_GEO: Source = {
  name: 'Wikipedia: Geography of Belgium',
  url: 'https://en.wikipedia.org/wiki/Geography_of_Belgium',
};
const WIKI_CLIMATE: Source = {
  name: 'Wikipedia: Climate of Belgium (Uccle, 1991–2020 normals from the Royal Meteorological Institute)',
  url: 'https://en.wikipedia.org/wiki/Climate_of_Belgium',
};
const KMI_EXTREMES: Source = {
  name: 'Royal Meteorological Institute (KMI/IRM): temperature extremes of the 20th century',
  url: 'https://www.meteo.be/nl/info/veelgestelde-vragen/het-weer-in-belgie/welke-temperatuurextremen-werden-in-de-20ste-eeuw-opgemeten-in-belgie',
};
const RECORD_2019: Source = {
  name: 'Business Recorder (Reuters), quoting the Royal Meteorological Institute (26 Jul 2019)',
  url: 'https://www.brecorder.com/news/513040',
};
const WIKI_FLOODS: Source = {
  name: 'Wikipedia: 2021 European floods',
  url: 'https://en.wikipedia.org/wiki/2021_European_floods',
};
const EUROSTAT_PROTECTED: Source = {
  name: 'Eurostat, protected areas (env_bio4), 2024',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/env_bio4/default/table',
};
const EEA_FOREST: Source = {
  name: 'EEA Forest Information System: Belgian regional forest inventories (Wallonia, Flanders)',
  url: 'https://forest.eea.europa.eu/resources/national-resource-catalogue/resources/wallonia-rfi-2-2011-table-d-growing-stock-figures-by-tree-species-and-stand-structure',
};

export const geography: Geography = {
  sections: [
    {
      title: 'Territory',
      intro:
        'A small, flat, crowded country at the crossroads of Western Europe: a short North Sea coast, rich lowlands, and the wooded Ardennes in the south-east.',
      stats: [
        { ...shared['Area'], note: 'World Bank figure; the Factbook gives 30,528 km² (30,278 km² of land).' },
        {
          label: 'Neighbours',
          value: '4 countries',
          confidence: 'official',
          note: 'France (556 km), the Netherlands (478 km), Germany (133 km) and Luxembourg (130 km). All four are in the EU.',
          source: FACTBOOK,
        },
        {
          label: 'Land border',
          value: '1,297 km',
          confidence: 'estimate',
          note: 'Factbook total for the four neighbours.',
          source: FACTBOOK,
        },
        {
          label: 'Coastline',
          value: '66.5 km',
          confidence: 'estimate',
          note: 'A short, straight, sandy North Sea coast between France and the Netherlands, lined with resorts, dunes and the ports of Ostend and Zeebrugge.',
          source: FACTBOOK,
        },
        {
          label: 'Sea zone',
          value: '3,481 km²',
          confidence: 'computed',
          note: 'Belgian part of the North Sea, with a 12-mile territorial sea and a shelf shared by median lines with neighbours. One of the smallest zones in the EU, yet crowded with wind farms and shipping lanes.',
          source: { name: 'Marine Regions, Maritime Boundaries v11 (Flanders Marine Institute)', url: 'https://www.marineregions.org/' },
        },
        {
          label: 'Highest point',
          value: '694 m',
          confidence: 'estimate',
          note: 'Signal de Botrange in the High Fens (Hautes Fagnes), near Eupen. Some sources give 695 m.',
          source: FACTBOOK,
        },
        {
          label: 'Lowest point',
          value: '−3 m',
          confidence: 'estimate',
          note: 'De Moeren polder, near the French border. The Factbook gives 0 m at the North Sea.',
          source: WIKI_GEO,
        },
        {
          label: 'Longest river',
          value: 'Meuse, 925 km',
          confidence: 'estimate',
          note: 'Total length from France to the Dutch delta; only 183 km runs through Belgium. The Scheldt is 350 km in all, 200 km in Belgium, so it is the longer of the two inside the country. Antwerp lies on the Scheldt.',
          source: WIKI_GEO,
        },
      ],
    },
    {
      title: 'Climate',
      intro:
        'Maritime temperate: mild winters, cool summers, rain all year and plenty of cloud. Heat waves are getting stronger.',
      stats: [
        {
          label: 'Type',
          value: 'Oceanic',
          confidence: 'estimate',
          note: 'Oceanic climate over most of the country; the High Fens and higher Ardennes are cooler and wetter.',
          source: WIKI_CLIMATE,
        },
        {
          label: 'Mean temperature',
          value: '10.9 °C',
          year: '1991–2020',
          confidence: 'estimate',
          note: 'Daily mean at Uccle (Brussels), the reference station. Antwerp (1981–2010) is 10.6 °C. Summer 2026 was the hottest on record in Belgium.',
          source: WIKI_CLIMATE,
        },
        {
          label: 'Rainfall',
          value: '837 mm',
          year: '1991–2020',
          confidence: 'estimate',
          note: 'Yearly average at Uccle, spread evenly through the year; the Ardennes get far more.',
          source: WIKI_CLIMATE,
        },
        {
          label: 'Record high',
          value: '41.8 °C',
          year: '2019',
          confidence: 'official',
          note: 'Begijnendijk (Flemish Brabant), 25 July 2019, the highest since measurements began. The Uccle record is 39.7 °C. The hottest day of 2026 was lower.',
          source: RECORD_2019,
        },
        {
          label: 'Record low',
          value: '−30.1 °C',
          year: '1940',
          confidence: 'official',
          note: 'Rochefort (Namur province), 20 January 1940.',
          source: KMI_EXTREMES,
        },
        {
          label: 'Main hazard',
          value: 'Floods',
          year: '2021',
          confidence: 'official',
          note: 'In July 2021 the Vesdre valley (Pepinster, Verviers, Liège province) flooded and 39 people died in Belgium. Low coasts and polders are protected by dunes, dikes and storm-surge barriers, and heat waves are an increasing risk.',
          source: WIKI_FLOODS,
        },
      ],
    },
    {
      title: 'Terrain',
      intro:
        'Land rises gently from the sea in the north-west to the Ardennes plateau in the south-east.',
      stats: [
        {
          label: 'Mean elevation',
          value: '181 m',
          confidence: 'estimate',
          source: FACTBOOK,
        },
      ],
      items: [
        { name: 'Coastal plain & polders', detail: 'Dunes, then land reclaimed from the sea and kept dry by dikes and drainage canals.' },
        { name: 'Flemish plain', detail: 'Low, flat, densely farmed and built up, from Ghent and Bruges to Antwerp and Brussels.' },
        { name: 'Campine (Kempen)', detail: 'Sandy heath and pine woods in the north-east, once poor farmland, now a belt of industry and nature parks.' },
        { name: 'Central plateau', detail: 'Rolling loess hills (Hesbaye, Brabant) with Belgium’s richest arable soil.' },
        { name: 'Ardennes', detail: 'A rugged, heavily forested plateau cut by the Meuse and its tributaries; poor for farming.' },
        { name: 'High Fens (Hautes Fagnes)', detail: 'Cold, wet upland moor at the German border, with the highest point.' },
      ],
    },
    {
      title: 'Land & resources',
      stats: [
        { ...shared['Forest cover'] },
        {
          label: 'Commonest tree',
          value: 'Spruce',
          year: '2011',
          confidence: 'estimate',
          note: 'Norway spruce plantations dominate the Ardennes forests of Wallonia, which holds most of the forest; oak, beech and Scots pine lead elsewhere, especially in Flanders. Regional inventories differ and no national ranking was checked, hence the estimate.',
          source: EEA_FOREST,
        },
        {
          label: 'Agricultural land',
          value: '44.4%',
          year: '2023',
          confidence: 'estimate',
          note: 'Arable land 28.3%, permanent pasture 15.3%, permanent crops 0.8%.',
          source: FACTBOOK,
        },
        {
          label: 'Protected land',
          value: '15.5%',
          year: '2024',
          confidence: 'official',
          note: '4,766 km² under Natura 2000 or national protection, counted once.',
          source: EUROSTAT_PROTECTED,
        },
      ],
      items: [
        { name: 'Silica sand', detail: 'Pits in Limburg and Wallonia feed Belgium’s glass industry.' },
        { name: 'Limestone & bluestone', detail: 'Quarried in Hainaut and the Meuse valley for cement, lime and building stone.' },
        { name: 'Coal (closed)', detail: 'Wallonia’s mines shut by 1984 and the last Campine mine, Zolder, in 1992.' },
        { name: 'Farmland', detail: 'Arable land makes up 28% of the country, with sugar beet, potatoes, wheat and vegetables.' },
        { name: 'Timber', detail: 'Ardennes spruce and beech supply sawmills and paper.' },
        { name: 'North Sea', detail: 'Fishing from Ostend and Zeebrugge, plus offshore wind farms on the Belgian shelf.' },
      ],
    },
  ],
  landscapes: [
    { name: 'Flemish coast', detail: 'Long sandy beaches and dunes from De Panne to Knokke, with the Zwin tidal inlet.' },
    { name: 'Polders', detail: 'Reclaimed farmland behind the coast, crossed by canals and lines of poplars.' },
    { name: 'Hoge Kempen', detail: 'Belgium’s only national park: heath, pine and old mining slag heaps in Limburg.' },
    { name: 'High Fens', detail: 'A raised bog plateau of peat and boardwalks, rain-soaked and often foggy.' },
    { name: 'Ardennes', detail: 'Wooded hills and river gorges, with caves, castles and the Semois and Ourthe valleys.' },
    { name: 'Meuse valley', detail: 'A winding river gorge past Namur, Dinant and its citadel.' },
    { name: 'Gaume', detail: 'Sheltered Lorraine corner in the far south.' },
    { name: 'Sonian Forest', detail: 'Beech woods on Brussels’ edge, part of the Ancient Beech Forests World Heritage site.' },
  ],
  climateNormals: {
    city: 'Brussels (Uccle)',
    period: '1991–2020',
    source: WIKI_CLIMATE,
    highC: [6.1, 7.1, 10.9, 15.0, 18.4, 21.2, 23.2, 23.0, 19.5, 14.9, 9.9, 6.6],
    lowC: [1.4, 1.5, 3.5, 6.0, 9.2, 12.0, 14.1, 13.9, 11.3, 8.1, 4.6, 2.1],
    rainMm: [75.5, 65.1, 59.3, 46.7, 59.7, 70.8, 76.9, 86.5, 65.3, 67.8, 76.2, 87.4],
  },
};
