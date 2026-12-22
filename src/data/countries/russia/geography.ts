import type { Geography, Source } from '../../types';
import { shared } from './shared';

const FACTBOOK: Source = {
  name: 'CIA World Factbook (final edition, Jan 2026): Russia',
  url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/rs.json',
};
const WIKI_GEO: Source = {
  name: 'Wikipedia: Geography of Russia',
  url: 'https://en.wikipedia.org/wiki/Geography_of_Russia',
};
const WIKI_CLIMATE: Source = {
  name: 'Wikipedia: Climate of Moscow (VDNKh station, 1991–2020 normals)',
  url: 'https://en.wikipedia.org/wiki/Climate_of_Moscow',
};
const WIKI_CLIMATE_RU: Source = {
  name: 'Wikipedia: Climate of Russia',
  url: 'https://en.wikipedia.org/wiki/Climate_of_Russia',
};
const WB_RAIN: Source = {
  name: 'World Bank / FAO AQUASTAT: average precipitation in depth (mm per year)',
  url: 'https://data.worldbank.org/indicator/AG.LND.PRCP.MM',
};
const MARINE: Source = {
  name: 'Flanders Marine Institute, Maritime Boundaries / EEZ (v12), via the atlas EEZ layer',
  url: 'https://www.marineregions.org/',
};
const WIKI_RECORDS: Source = {
  name: 'Wikipedia: List of weather records (Russia: Utta 2010, Oymyakon 1933)',
  url: 'https://en.wikipedia.org/wiki/List_of_extreme_temperatures_in_Russia',
};
const WIKI_HAZARD: Source = {
  name: 'Wikipedia: Wildfires in Russia and permafrost thaw (Roshydromet and Avialesookhrana reports)',
  url: 'https://en.wikipedia.org/wiki/2021_Russian_wildfires',
};
const WIKI_TREES: Source = {
  name: 'Wikipedia: Forestry in Russia (larch the most widespread genus)',
  url: 'https://en.wikipedia.org/wiki/Forestry_in_Russia',
};

export const geography: Geography = {
  sections: [
    {
      title: 'Territory',
      intro:
        'The largest country on Earth, spanning eleven time zones from the Baltic to the Pacific and from the Arctic Ocean to the Caucasus. About three quarters of its area lies in Asia, but roughly three quarters of its people live in the European part. All figures here cover the whole country within internationally recognised borders: Crimea and the other Ukrainian territory occupied since 2014 and 2022 are not counted as Russian.',
      stats: [
        { ...shared['Area'], note: 'World Bank figure, 11% of the world’s land. Russia’s own total of about 17.1 million km² includes Crimea (about 27,000 km²), which most countries and the UN General Assembly regard as Ukrainian; the World Bank series does not state which it uses, so a difference of 0.2% is possible.' },
        {
          label: 'Neighbours',
          value: '14 countries',
          confidence: 'estimate',
          note: 'Norway, Finland, Estonia, Latvia, Lithuania and Poland (the last two with the Kaliningrad exclave), Belarus, Ukraine, Georgia, Azerbaijan, Kazakhstan, China, Mongolia and North Korea. Abkhazia and South Ossetia, which Russia recognises as states, are counted as Georgia here. Sea neighbours include Japan and the USA (Alaska) across the Bering Strait.',
          source: FACTBOOK,
        },
        {
          label: 'Land border',
          value: '22,408 km',
          confidence: 'estimate',
          note: 'Factbook total. Longest are Kazakhstan (7,644 km), China (4,179 km), Mongolia (3,452 km) and Ukraine (1,944 km, measured to Ukraine’s recognised borders). The second-longest land border in the world.',
          source: FACTBOOK,
        },
        {
          label: 'Coastline',
          value: '37,653 km',
          confidence: 'estimate',
          note: 'Factbook figure, on the Arctic, Pacific, Baltic, Black and Caspian seas. More than half of it lies on the frozen Arctic Ocean, where ports depend on icebreakers.',
          source: FACTBOOK,
        },
        {
          label: 'Sea zone',
          value: '7.69 M km²',
          confidence: 'estimate',
          note: 'Exclusive economic zone including Arctic and Pacific waters; one of the largest in the world. The figure may include waters off Crimea that Ukraine claims. Russia has also lodged a continental-shelf claim in the Arctic with the UN, which is under review.',
          source: MARINE,
        },
        {
          label: 'Highest point',
          value: '5,642 m',
          confidence: 'official',
          note: 'Mount Elbrus in the Caucasus, a dormant volcano and Europe’s highest peak if the Caucasus divide is taken as the boundary. Highest in Asia-side Russia: Klyuchevskaya Sopka, 4,750 m, in Kamchatka.',
          source: FACTBOOK,
        },
        {
          label: 'Lowest point',
          value: '−28 m',
          confidence: 'official',
          note: 'The Caspian Sea shore. Lake levels vary with the Volga flow.',
          source: FACTBOOK,
        },
        {
          label: 'Longest river',
          value: 'Lena, 4,294 km',
          confidence: 'estimate',
          note: 'Flows entirely inside Russia into the Laptev Sea. The Ob–Irtysh system is longer (5,410 km) but runs through Kazakhstan and China, and the Volga (3,530 km) is the longest river in Europe.',
          source: WIKI_GEO,
        },
      ],
    },
    {
      title: 'Climate',
      intro:
        'Mostly continental to subarctic: long, severe winters and short summers across Siberia, milder in the west, subtropical on the Black Sea coast around Sochi. Roshydromet reports that Russia is warming about 2.5 times faster than the global average.',
      stats: [
        {
          label: 'Type',
          value: 'Subarctic, Continental, Tundra',
          confidence: 'estimate',
          note: 'Humid continental in the European west, subarctic across most of Siberia and the Far East, tundra and ice cap in the Arctic north, and humid subtropical on the Black Sea coast.',
          source: WIKI_CLIMATE_RU,
        },
        {
          label: 'Mean temperature',
          value: '−5.5 °C',
          year: '1991–2020',
          confidence: 'estimate',
          note: 'Rough national mean over the whole territory; Moscow averages 6.3 °C, Yakutsk −8.8 °C and Sochi 14 °C. Not found as an official figure, hence the estimate.',
          source: WIKI_CLIMATE_RU,
        },
        {
          label: 'Rainfall',
          value: '460 mm',
          year: '2022',
          confidence: 'official',
          note: 'Average annual precipitation over the whole country. Moscow gets 713 mm; the arid Caspian lowlands under 300 mm.',
          source: WB_RAIN,
        },
        {
          label: 'Record high',
          value: '45.4 °C',
          year: '2010',
          confidence: 'official',
          note: 'Utta, Kalmykia, 12 July 2010, the national record.',
          source: WIKI_RECORDS,
        },
        {
          label: 'Record low',
          value: '−67.7 °C',
          year: '1933',
          confidence: 'estimate',
          note: 'Oymyakon, Yakutia, 6 February 1933 (the old Verkhoyansk record of −67.8 °C is disputed). Oymyakon is the coldest permanently inhabited place on Earth.',
          source: WIKI_RECORDS,
        },
        {
          label: 'Main hazard',
          value: 'Wildfires',
          year: '2021',
          confidence: 'estimate',
          note: 'Siberian and Far East fires burned over 18 million hectares in 2021, the worst on record, and large areas burn every year. Thawing permafrost (about two thirds of the country) is damaging buildings, roads and pipelines, and floods hit Orenburg and Orsk in April 2024.',
          source: WIKI_HAZARD,
        },
      ],
    },
    {
      title: 'Terrain',
      intro:
        'A vast plain in the west and centre, bounded by mountains in the south and east.',
      stats: [
        {
          label: 'Mean elevation',
          value: '600 m',
          confidence: 'estimate',
          source: FACTBOOK,
        },
      ],
      items: [
        { name: 'East European Plain', detail: 'Low rolling country from the Baltic to the Urals: Moscow, the Volga and most of the population.' },
        { name: 'Urals', detail: 'An old, worn mountain chain running north to south, the usual dividing line between Europe and Asia.' },
        { name: 'West Siberian Plain', detail: 'One of the largest flat lowlands on Earth, with vast marshes, rivers and the oil and gas fields of Western Siberia.' },
        { name: 'Central Siberian Plateau', detail: 'A high, forested tableland of permafrost between the Yenisei and Lena rivers, home to Norilsk and the Putorana Plateau.' },
        { name: 'Caucasus', detail: 'Steep, glaciated ranges in the south with Elbrus, Dagestan’s gorges and the Black Sea coast.' },
        { name: 'Far East ranges', detail: 'Altai, Sayan and Baikal highlands, the Verkhoyansk Range and Kamchatka’s active volcanic arc.' },
      ],
    },
    {
      title: 'Land & resources',
      stats: [
        { ...shared['Forest cover'], note: 'Half the country is forest, the largest forest area in the world, mostly taiga in Siberia.' },
        {
          label: 'Commonest tree',
          value: 'Larch',
          year: '2020',
          confidence: 'estimate',
          note: 'Siberian and Dahurian larch cover the largest forest area, followed by Scots pine, spruce and birch. The boreal forest is mostly conifer in the north and mixed forest in the south. No national species ranking was checked, so this is an estimate.',
          source: WIKI_TREES,
        },
        {
          label: 'Agricultural land',
          value: '13.1%',
          year: '2022',
          confidence: 'estimate',
          note: 'Mainly in the black-earth belt of the south and the Volga region. Russia is nevertheless among the top wheat exporters.',
          source: FACTBOOK,
        },
        {
          label: 'Protected land',
          value: '12%',
          year: '2024',
          confidence: 'estimate',
          note: 'Strictly protected zapovedniks, national parks and other reserves. Share is rounded from international databases and not re-verified.',
          source: WIKI_GEO,
        },
      ],
      items: [
        { name: 'Oil & gas', detail: 'Western Siberia, the Arctic shelf and the Volga–Urals fields; Russia holds some of the world’s largest gas reserves.' },
        { name: 'Coal', detail: 'Kuzbass in Siberia and the Arctic Pechora basin.' },
        { name: 'Nickel & palladium', detail: 'Norilsk is the world’s largest producer of palladium and a top nickel supplier.' },
        { name: 'Diamonds & gold', detail: 'Yakutia produces most of Russia’s diamonds; gold comes from Chukotka, Yakutia and Irkutsk.' },
        { name: 'Timber', detail: 'Boreal softwood, one of the largest wood exporters, with a ban on raw log exports from 2022.' },
        { name: 'Black earth', detail: 'The southern chernozem soils feed the wheat and sunflower belts.' },
      ],
    },
  ],
  landscapes: [
    { name: 'Lake Baikal', detail: 'The deepest and oldest lake on Earth (1,642 m deep), holding a fifth of the world’s unfrozen fresh water; it freezes in winter.' },
    { name: 'Taiga', detail: 'The world’s largest forest, an unbroken belt of larch, pine and spruce across Siberia.' },
    { name: 'Tundra', detail: 'Treeless frozen plains along the Arctic coast, with reindeer herders and permafrost.' },
    { name: 'Kamchatka volcanoes', detail: 'Over 150 volcanoes, some active, with geysers in the Valley of Geysers.' },
    { name: 'Caucasus', detail: 'Elbrus and the high ranges of the south, a meeting point of mountains and peoples.' },
    { name: 'Altai mountains', detail: 'The Golden Mountains of Altai in southern Siberia: glaciers, steppe and larch forest.' },
    { name: 'Volga', detail: 'Europe’s longest river, running to a delta on the Caspian Sea.' },
    { name: 'Curonian Spit', detail: 'A narrow sand dune peninsula in the Kaliningrad exclave on the Baltic.' },
  ],
  climateNormals: {
    city: 'Moscow (VDNKh)',
    period: '1991–2020',
    source: WIKI_CLIMATE,
    highC: [-3.9, -3.0, 3.0, 11.7, 19.0, 22.4, 24.7, 22.7, 16.4, 8.9, 1.6, -2.3],
    lowC: [-8.7, -8.8, -4.2, 2.3, 8.1, 12.2, 14.8, 13.0, 8.0, 3.0, -2.4, -6.5],
    rainMm: [53, 44, 39, 37, 61, 78, 84, 78, 66, 70, 52, 51],
  },
};
