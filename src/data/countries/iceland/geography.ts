import type { Geography, Source } from '../../types';
import { shared } from './shared';

const FACTBOOK: Source = {
  name: 'CIA World Factbook (final edition, Jan 2026): Iceland',
  url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/ic.json',
};
const WIKI_GEO: Source = {
  name: 'Wikipedia: Geography of Iceland',
  url: 'https://en.wikipedia.org/wiki/Geography_of_Iceland',
};
const WIKI_CLIMATE: Source = {
  name: 'Wikipedia: Climate of Iceland',
  url: 'https://en.wikipedia.org/wiki/Climate_of_Iceland',
};
const WIKI_REYKJAVIK: Source = {
  name: 'Wikipedia: Reykjavík (climate table, Icelandic Met Office 1991–2020 normals)',
  url: 'https://en.wikipedia.org/wiki/Reykjav%C3%ADk',
};
const EEA_PROTECTED: Source = {
  name: 'European Environment Agency: Iceland, terrestrial protected areas (2024)',
  url: 'https://www.eea.europa.eu/en/europe-environment-2025/countries/iceland/terrestrial-protected-areas',
};

export const geography: Geography = {
  sections: [
    {
      title: 'Territory',
      intro:
        'A volcanic island in the North Atlantic, just south of the Arctic Circle, sitting on the ridge where the American and Eurasian plates pull apart. About one tenth of it is under ice.',
      stats: [
        { ...shared['Area'], note: 'World Bank figure; the Factbook gives 103,000 km² (100,250 km² of land and 2,750 km² of water). Glaciers cover about 10.2% of the land.' },
        {
          label: 'Neighbours',
          value: 'None by land',
          confidence: 'official',
          note: 'An island with no land border. The nearest land is Greenland (about 290 km across the Denmark Strait), the Faroe Islands (about 420 km) and Scotland (about 800 km).',
          source: FACTBOOK,
        },
        {
          label: 'Land border',
          value: '0 km',
          confidence: 'official',
          note: 'Iceland is an island.',
          source: FACTBOOK,
        },
        {
          label: 'Coastline',
          value: '4,970 km',
          confidence: 'estimate',
          note: 'Deep fjords in the north-west and east, black sand beaches and lava cliffs in the south. Factbook figure; measured length depends on how the fjords are traced.',
          source: FACTBOOK,
        },
        {
          label: 'Sea zone',
          value: '758,400 km²',
          confidence: 'computed',
          note: 'A 200-mile belt more than seven times the land area, holding the fishing grounds on which the economy long depended.',
          source: { name: 'Marine Regions, Maritime Boundaries v11 (Flanders Marine Institute)', url: 'https://www.marineregions.org/' },
        },
        {
          label: 'Highest point',
          value: '2,110 m',
          confidence: 'official',
          note: 'Hvannadalshnúkur, the peak on the rim of the Öræfajökull volcano under the Vatnajökull ice cap.',
          source: FACTBOOK,
        },
        {
          label: 'Lowest point',
          value: '0 m',
          confidence: 'official',
          note: 'Sea level, the Atlantic Ocean.',
          source: FACTBOOK,
        },
        {
          label: 'Longest river',
          value: 'Þjórsá, 230 km',
          confidence: 'estimate',
          note: 'Rises under the Hofsjökull ice cap and flows south to the Atlantic. Several hydropower stations stand on it. Ölfusá–Hvítá is the river with the largest flow.',
          source: WIKI_GEO,
        },
      ],
    },
    {
      title: 'Climate',
      intro:
        'Cool and windy but milder than the latitude suggests, thanks to the warm North Atlantic Current. The weather changes by the hour; the interior is far colder.',
      stats: [
        {
          label: 'Type',
          value: 'Subpolar oceanic',
          confidence: 'estimate',
          note: 'Köppen Cfc on the south and west coasts; tundra (ET) in the highlands. Winters are mild for the latitude, summers are cool and damp.',
          source: WIKI_CLIMATE,
        },
        {
          label: 'Mean temperature',
          value: '5.1 °C',
          year: '1991–2020',
          confidence: 'estimate',
          note: 'Daily mean at Reykjavík, with highs of 14.9 °C in July and lows of −1.9 °C in February. The interior is colder.',
          source: WIKI_REYKJAVIK,
        },
        {
          label: 'Rainfall',
          value: '876 mm',
          year: '1991–2020',
          confidence: 'estimate',
          note: 'Yearly average at Reykjavík. The south coast receives over 2,000 mm and the north and interior far less.',
          source: WIKI_REYKJAVIK,
        },
        {
          label: 'Record high',
          value: '30.5 °C',
          year: '1939',
          confidence: 'estimate',
          note: 'Set in the Eastern Fjords in 1939 (Teigarhorn, 22 June). Summers are cool, and 25 °C is rare.',
          source: WIKI_CLIMATE,
        },
        {
          label: 'Record low',
          value: '−38.0 °C',
          year: '1918',
          confidence: 'estimate',
          note: 'Grímsstaðir and Möðrudalur in the north-east, 21 January 1918. Another Wikipedia page gives −39.7 °C without a place or date.',
          source: { name: 'Wikipedia: Grímsstaðir', url: 'https://en.wikipedia.org/wiki/Gr%C3%ADmssta%C3%B0ir' },
        },
        {
          label: 'Main hazard',
          value: 'Volcanoes',
          confidence: 'official',
          note: 'Iceland sits on a hotspot and has an eruption roughly every four to five years. Eyjafjallajökull (2010) grounded European air traffic, and eruptions near Grindavík since 2023 forced the town to be evacuated. Katla is watched as likely to erupt; earthquakes, glacial floods and storms are also frequent.',
          source: FACTBOOK,
        },
      ],
    },
    {
      title: 'Terrain',
      intro:
        'A high, empty interior surrounded by a narrow inhabited coastal belt. Nearly everyone lives below 200 m.',
      stats: [
        {
          label: 'Mean elevation',
          value: '557 m',
          confidence: 'estimate',
          source: FACTBOOK,
        },
      ],
      items: [
        { name: 'Highlands', detail: 'A cold, barren plateau of lava, sand and gravel at 500–800 m, with no roads open in winter and no permanent settlement.' },
        { name: 'Glaciers', detail: 'Vatnajökull (about 7,764 km²) is the largest ice cap in Europe by volume, with Langjökull, Hofsjökull and Mýrdalsjökull. All are shrinking.' },
        { name: 'Lava fields', detail: 'One in ten square kilometres of Iceland is lava less than 12,000 years old, mostly covered in moss.' },
        { name: 'Coastal lowlands', detail: 'The southern plain around Selfoss and the Reykjavík peninsula hold most farms and towns.' },
        { name: 'Fjords', detail: 'The Westfjords and the east coast are carved by glaciers into steep fjords with few and small communities.' },
        { name: 'Rift valley', detail: 'The Mid-Atlantic Ridge crosses the island from Reykjanes to Öxarfjörður and widens by about 2 cm a year; at Þingvellir you can walk between the plates.' },
      ],
    },
    {
      title: 'Land & resources',
      stats: [
        { ...shared['Forest cover'], note: 'Native birch woods covered a quarter or more of the island at settlement in the 9th century; felling and sheep grazing stripped them. Reforestation is under way.' },
        {
          label: 'Commonest tree',
          value: 'Downy birch',
          confidence: 'estimate',
          note: 'Betula pubescens forms the native woodland, with rowan and willow. Planted Siberian larch, Sitka spruce and lodgepole pine are growing in importance. No national tree-count ranking was checked, hence the estimate.',
          source: WIKI_GEO,
        },
        {
          label: 'Agricultural land',
          value: '16.2%',
          year: '2023',
          confidence: 'estimate',
          note: 'Arable land 1.2%, permanent pasture 15%. Sheep graze on the highlands in summer and are rounded up in autumn.',
          source: FACTBOOK,
        },
        {
          label: 'Protected land',
          value: '20%',
          year: '2024',
          confidence: 'official',
          note: '20,675 km² under national parks, nature reserves and other protected areas, up from 12,366 km² in 2000.',
          source: EEA_PROTECTED,
        },
      ],
      items: [
        { name: 'Fish', detail: 'Cod, haddock, herring, capelin and mackerel from some of the world’s best-managed fisheries, with a quota system since 1984.' },
        { name: 'Hydropower', detail: 'Glacial rivers drive hydropower stations, which supply 70.7% of the electricity.' },
        { name: 'Geothermal heat', detail: 'Hot water from the ground heats about nine in ten homes and supplies the rest of the power, with the Svartsengi, Hellisheiði and Krafla fields.' },
        { name: 'Diatomite', detail: 'Mined from the bed of Lake Mývatn until 2004, listed by the Factbook as a natural resource.' },
        { name: 'Pumice & lava rock', detail: 'Quarried for building and road material from old lava fields and the Hekla region.' },
        { name: 'Pasture', detail: 'Permanent grassland covers 15% of the country and feeds sheep, horses and dairy cattle.' },
      ],
    },
  ],
  landscapes: [
    { name: 'Vatnajökull', detail: 'Europe’s largest ice cap by volume, with glacier tongues, ice caves and volcanoes under the ice; the national park covers about 14% of the country.' },
    { name: 'Þingvellir', detail: 'A rift valley where the first parliament met in 930, with the Almannagjá fault wall and a lake fed by clear spring water.' },
    { name: 'Gullfoss and Geysir', detail: 'A broad two-step waterfall on the Hvítá river, near the geysers that gave the English language the word.' },
    { name: 'Jökulsárlón', detail: 'A glacier lagoon where icebergs calve from the Breiðamerkurjökull outlet and drift to the black beach known as Diamond Beach.' },
    { name: 'Landmannalaugar', detail: 'Rhyolite mountains in orange, pink and green, steaming hot springs and the start of the Laugavegur trek.' },
    { name: 'Westfjords', detail: 'The remote north-west peninsula, with sheer cliffs at Látrabjarg, Dynjandi waterfall and puffin colonies.' },
    { name: 'Mývatn', detail: 'A shallow volcanic lake with pseudo-craters, lava forms, steaming vents and abundant birdlife, in the north.' },
    { name: 'Surtsey', detail: 'A new island born in the 1963 eruption off the south coast, closed to the public to study how life colonises bare land.' },
  ],
  climateNormals: {
    city: 'Reykjavík',
    period: '1991–2020',
    source: WIKI_REYKJAVIK,
    highC: [3.2, 3.3, 4.2, 6.9, 10.1, 13.0, 14.9, 14.1, 11.4, 7.6, 4.7, 3.3],
    lowC: [-1.7, -1.9, -1.3, 1.0, 4.0, 7.2, 9.1, 8.6, 6.2, 2.7, -0.1, -1.6],
    rainMm: [87.1, 90.6, 80.7, 59.0, 52.6, 43.3, 49.9, 64.5, 87.0, 79.8, 86.5, 94.9],
  },
};
