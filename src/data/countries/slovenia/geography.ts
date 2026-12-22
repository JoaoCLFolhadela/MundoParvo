import type { Geography, Source } from '../../types';
import { shared } from './shared';

const FACTBOOK: Source = {
  name: 'CIA World Factbook (final edition, Jan 2026)',
  url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/si.json',
};

const WIKI_CLIMATE: Source = {
  name: 'Wikipedia: Climate of Slovenia (ARSO records)',
  url: 'https://en.wikipedia.org/wiki/Geography_of_Slovenia',
};

const WIKI_SAVA: Source = {
  name: 'Wikipedia: Sava',
  url: 'https://en.wikipedia.org/wiki/Sava',
};

const WIKI_LJUBLJANA: Source = {
  name: 'ARSO climate normals 1991–2020, Ljubljana (Bežigrad), via Wikipedia',
  url: 'https://en.wikipedia.org/wiki/Ljubljana',
};

const SFS_FOREST: Source = {
  name: 'Slovenia Forest Service, forests in Slovenia',
  url: 'https://www.zgs.si/en/',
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
        'A small country where the Alps, the Dinaric karst, the Pannonian plain and the Mediterranean meet. It holds only 46.6 km of Adriatic coast but controls major transit routes between central Europe and the Balkans.',
      stats: [
        { ...shared['Area'], note: 'More than half the land is forest. Slovenia is about the size of Wales.' },
        {
          label: 'Neighbours',
          value: '4 countries',
          confidence: 'official',
          note: 'Croatia 600 km, Austria 299 km, Italy 218 km and Hungary 94 km. The Piran Bay border with Croatia has been disputed since independence; a 2017 arbitration award gave Slovenia a link to the high seas, which Croatia rejects.',
          source: FACTBOOK,
        },
        {
          label: 'Land border',
          value: '1,211 km',
          confidence: 'official',
          note: 'Total with all four neighbours.',
          source: FACTBOOK,
        },
        {
          label: 'Coastline',
          value: '46.6 km',
          confidence: 'official',
          note: 'On the Gulf of Trieste, with the ports of Koper and Piran and the resort of Portorož.',
          source: FACTBOOK,
        },
        {
          label: 'Sea zone',
          value: '213 km²',
          confidence: 'computed',
          note: 'Territorial sea of 12 nautical miles claimed (Factbook), as far as the borders in the gulf allow. The area is the map\u2019s sea-zone figure and the boundary is contested with Croatia.',
          source: { name: 'Marine Regions, Maritime Boundaries v11 (Flanders Marine Institute)', url: 'https://www.marineregions.org/' },
        },
        {
          label: 'Highest point',
          value: '2,864 m',
          confidence: 'official',
          note: 'Triglav in the Julian Alps, the national symbol and the centre of the flag\u2019s coat of arms. Climbing it is a national custom.',
          source: FACTBOOK,
        },
        {
          label: 'Lowest point',
          value: '0 m',
          confidence: 'official',
          note: 'The Adriatic Sea.',
          source: FACTBOOK,
        },
        {
          label: 'Longest river',
          value: 'Sava, 221 km in Slovenia',
          confidence: 'estimate',
          note: 'Slovenia\u2019s longest river by length inside the country; the Sava is 945 km long in all and joins the Danube at Belgrade. The Mura and Drava also drain the north.',
          source: WIKI_SAVA,
        },
      ],
    },
    {
      title: 'Climate',
      intro:
        'Three climates meet: Mediterranean on the coast, alpine in the mountains and continental on the plateaus and in the east, with hot summers and cold winters.',
      stats: [
        {
          label: 'Type',
          value: 'Continental, Mountain, Mediterranean',
          confidence: 'estimate',
          note: 'Continental on the plateaus and in the east, with hot summers and cold winters (Köppen Cfb/Cfa); mountain climate in the Alps (Dfb and colder); Mediterranean influence on the short coast.',
          source: WIKI_CLIMATE,
        },
        {
          label: 'Mean temperature',
          value: '11.4 °C',
          year: '1991–2020',
          confidence: 'official',
          note: 'Ljubljana (Bežigrad). The coast at Portorož is warmer, about 14 °C; mountain stations are far colder.',
          source: WIKI_LJUBLJANA,
        },
        {
          label: 'Rainfall',
          value: '1,368 mm',
          year: '1991–2020',
          confidence: 'official',
          note: 'Ljubljana (Bežigrad). The Julian Alps are among the wettest areas in Europe, with Bovec and Kredarica receiving 3,000 mm or more; the north-east gets under 1,000 mm.',
          source: WIKI_LJUBLJANA,
        },
        {
          label: 'Record high',
          value: '40.8 °C',
          year: '2013',
          confidence: 'estimate',
          note: 'Cerklje ob Krki in the Krško plain, 8 August 2013, as given by the Environmental Agency; the figure was not checked against the primary table.',
          source: WIKI_CLIMATE,
        },
        {
          label: 'Record low',
          value: '−49.0 °C',
          year: '1956',
          confidence: 'estimate',
          note: 'Babno Polje in the Notranjska karst basin, February 1956, the coldest ever in the country; the figure was not checked against the primary table.',
          source: WIKI_CLIMATE,
        },
        {
          label: 'Main hazard',
          value: 'Floods & earthquakes',
          confidence: 'official',
          note: 'In August 2023 the worst floods in the country\u2019s history hit roughly two thirds of the country and killed six people. Slovenia also lies on active faults: the 1895 Ljubljana earthquake destroyed much of the city.',
          source: FACTBOOK,
        },
      ],
    },
    {
      title: 'Terrain',
      intro:
        'Four zones: the Alps in the north-west, the Dinaric karst in the south-west and centre, the Pannonian plain in the north-east and the coast. About 90% of the land lies above 200 m.',
      stats: [
        {
          label: 'Mean elevation',
          value: '492 m',
          confidence: 'estimate',
          source: FACTBOOK,
        },
      ],
      items: [
        { name: 'Julian Alps', detail: 'Triglav (2,864 m), Lake Bled and Bohinj, and the Soča valley.' },
        { name: 'Kamnik-Savinja Alps', detail: 'Limestone peaks and valleys on the Austrian border, with the Logar Valley.' },
        { name: 'Karawanks', detail: 'The long ridge on the Austrian border, crossed by a motorway tunnel.' },
        { name: 'Karst plateau', detail: 'The Kras: limestone riddled with caves (over 14,000 are known nationwide) and the sinking rivers that gave the world the word karst.' },
        { name: 'Pannonian plain', detail: 'Flat farmland and vineyards in Prekmurje and along the Drava and Mura.' },
        { name: 'Slovenian Istria', detail: 'Hills and salt pans on the Adriatic, with the ports of Koper and Piran.' },
      ],
    },
    {
      title: 'Land & resources',
      stats: [
        { ...shared['Forest cover'], note: 'Share of land area. Slovenia is the third most forested country in the EU after Finland and Sweden; the forest has grown for over a century.' },
        {
          label: 'Commonest tree',
          value: 'European beech',
          confidence: 'estimate',
          note: 'Beech and Norway spruce are each about a third of the growing stock, with fir, oak and pine behind; which comes first depends on whether trees or timber volume are counted, and the exact shares were not checked.',
          source: SFS_FOREST,
        },
        {
          label: 'Agricultural land',
          value: '30.4%',
          year: '2023',
          confidence: 'estimate',
          note: 'Mostly pasture: permanent pasture 18.8%, arable land 8.9%, permanent crops 2.7%.',
          source: FACTBOOK,
        },
        {
          label: 'Protected land',
          value: '40.4%',
          year: '2024',
          confidence: 'official',
          note: '8,193 km² of terrestrial protected areas as counted by Eurostat, mostly Natura 2000 sites. Triglav National Park alone is 840 km².',
          source: EUROSTAT_PROTECTED,
        },
      ],
      items: [
        { name: 'Forests', detail: 'Beech, spruce and fir cover most of the country; timber and wood are a quiet export.' },
        { name: 'Hydropower', detail: 'The Sava, Drava and Soča are dammed in chains; hydro is a third of the electricity.' },
        { name: 'Lignite', detail: 'Mined at Velenje and burned at Šoštanj; coal is due to be phased out.' },
        { name: 'Mercury', detail: 'Idrija\u2019s mine, closed in 1995 after 500 years, was once the second-largest in the world.' },
        { name: 'Building stone', detail: 'Karst limestone and marble from Hotavlje and Podpeč.' },
        { name: 'Water', detail: 'Plentiful groundwater and springs; the right to drinking water is in the constitution (2016).' },
      ],
    },
  ],
  landscapes: [
    { name: 'Triglav & Julian Alps', detail: 'The highest massif, with Triglav National Park, the country\u2019s only national park.' },
    { name: 'Lake Bled', detail: 'A glacial lake with an island church and a clifftop castle.' },
    { name: 'Škocjan Caves', detail: 'A vast underground canyon of the Reka river; UNESCO World Heritage.' },
    { name: 'Soča Valley', detail: 'A turquoise alpine river through gorges, the site of the First World War Isonzo front.' },
    { name: 'Postojna Cave', detail: 'A 24 km karst cave system with a train inside, and the olm, a blind salamander.' },
    { name: 'Logar Valley', detail: 'A glacial valley in the Kamnik-Savinja Alps with the Rinka waterfall.' },
    { name: 'Piran & the coast', detail: 'A Venetian-style town on a headland and the salt pans of Sečovlje.' },
  ],
  climateNormals: {
    city: 'Ljubljana',
    period: '1991–2020',
    source: WIKI_LJUBLJANA,
    highC: [4.1, 7.0, 12.3, 17.2, 21.8, 25.8, 27.9, 27.6, 21.8, 16.1, 9.6, 4.2],
    lowC: [-1.7, -1.2, 2.4, 6.3, 10.6, 14.4, 16.0, 15.9, 11.7, 7.9, 3.9, -0.9],
    rainMm: [67, 84, 83, 97, 114, 125, 122, 124, 160, 150, 138, 104],
  },
};
