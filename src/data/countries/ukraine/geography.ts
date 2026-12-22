import type { Geography, Source } from '../../types';
import { shared } from './shared';

const FACTBOOK: Source = {
  name: 'CIA World Factbook (final edition, Jan 2026): Ukraine',
  url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/up.json',
};
const WIKI_GEO: Source = {
  name: 'Wikipedia: Geography of Ukraine',
  url: 'https://en.wikipedia.org/wiki/Geography_of_Ukraine',
};
const WIKI_KYIV: Source = {
  name: 'Wikipedia: Kyiv (climate table, 1991–2020 normals)',
  url: 'https://en.wikipedia.org/wiki/Kyiv',
};
const SREZNEVSKYI: Source = {
  name: 'Central Geophysical Observatory (Sreznevskyi): climate records of Ukraine',
  url: 'https://www.cgo-sreznevskyi.kyiv.ua/en/activity/klimatolohichna/climate-records',
};
const MARINE_REGIONS: Source = {
  name: 'Marine Regions / Flanders Marine Institute: Exclusive Economic Zones (v12)',
  url: 'https://www.marineregions.org/',
};
const WB_PROTECTED: Source = {
  name: 'World Bank (ER.LND.PTLD.ZS), terrestrial protected areas, UNEP-WCMC',
  url: 'https://data.worldbank.org/indicator/ER.LND.PTLD.ZS',
};
const FAO_FRA: Source = {
  name: 'FAO Global Forest Resources Assessment: Ukraine',
  url: 'https://fra-data.fao.org/',
};

export const geography: Geography = {
  sections: [
    {
      title: 'Territory',
      intro:
        'The largest country wholly in Europe: a vast steppe and forest-steppe plain, bounded by the Carpathians in the west and the Black Sea in the south. Figures describe Ukraine’s internationally recognised borders (1991), including Crimea, which Russia has occupied since 2014; parts of the Donetsk, Luhansk, Zaporizhzhia and Kherson regions are occupied too.',
      stats: [
        { ...shared['Area'], note: 'World Bank figure within the internationally recognised borders, including Crimea (about 27,000 km²). The Factbook gives 603,550 km² (579,330 km² of land).' },
        {
          label: 'Neighbours',
          value: '7 countries',
          confidence: 'official',
          note: 'Belarus (1,111 km), Hungary (128), Moldova (1,202), Poland (498), Romania (601), Russia (1,944) and Slovakia (97). Four are in the EU and a fifth, Moldova, is a candidate. Russia and Belarus launched or supported the 2022 invasion.',
          source: FACTBOOK,
        },
        {
          label: 'Land border',
          value: '5,581 km',
          confidence: 'estimate',
          note: 'Factbook total for the seven neighbours, using Ukraine’s recognised borders. Part of the border with Russia and Belarus is militarised or occupied.',
          source: FACTBOOK,
        },
        {
          label: 'Coastline',
          value: '2,782 km',
          confidence: 'estimate',
          note: 'On the Black Sea and the Sea of Azov, including the Crimean coast. Odesa, Mykolaiv, Kherson and Mariupol are the main ports; the coast near Mariupol and Crimea is under Russian occupation, and the Black Sea ports operate under constant threat.',
          source: FACTBOOK,
        },
        {
          label: 'Sea zone',
          value: '135,920 km²',
          confidence: 'estimate',
          note: 'Exclusive economic zone in the Black Sea and Azov Sea, including waters around Crimea, which Russia disputes. The Danube delta forms the border with Romania.',
          source: MARINE_REGIONS,
        },
        {
          label: 'Highest point',
          value: '2,061 m',
          confidence: 'official',
          note: 'Hoverla in the Chornohora range of the Ukrainian Carpathians.',
          source: FACTBOOK,
        },
        {
          label: 'Lowest point',
          value: '0 m',
          confidence: 'estimate',
          note: 'The Black Sea shore, per the Factbook. Some sources give −5 m at the Kuyalnik Estuary near Odesa.',
          source: FACTBOOK,
        },
        {
          label: 'Longest river',
          value: 'Dnipro, 2,201 km',
          confidence: 'estimate',
          note: 'From Russia through Belarus and across Ukraine to the Black Sea; 981 km flow through Ukraine, making it the country’s longest. Kyiv, Dnipro and Kherson lie on it, and the front line follows it near Kherson.',
          source: WIKI_GEO,
        },
      ],
    },
    {
      title: 'Climate',
      intro:
        'Temperate continental over most of the country: cold, snowy winters and warm to hot summers, wetter in the north and west and dry in the south. Crimea’s south coast is mild and Mediterranean-like.',
      stats: [
        {
          label: 'Type',
          value: 'Continental, Semi-arid',
          confidence: 'estimate',
          note: 'Humid continental in the north and centre, semi-arid steppe in the south-east, a milder oceanic influence in the west and a Mediterranean strip on the south Crimean coast.',
          source: WIKI_GEO,
        },
        {
          label: 'Mean temperature',
          value: '9.0 °C',
          year: '1991–2020',
          confidence: 'estimate',
          note: 'Yearly mean in Kyiv, the reference city. Winters average about −3 °C in January and summers 20 °C in July in the capital, and the south is warmer.',
          source: WIKI_KYIV,
        },
        {
          label: 'Rainfall',
          value: '618 mm',
          year: '1991–2020',
          confidence: 'estimate',
          note: 'Yearly average at Kyiv, with most falling in summer. The Carpathians get over 1,000 mm and the Black Sea steppe under 400 mm.',
          source: WIKI_KYIV,
        },
        {
          label: 'Record high',
          value: '42.0 °C',
          year: '2010',
          confidence: 'official',
          note: 'Luhansk weather station, 12 August 2010. The city is currently under Russian occupation. The Kyiv record is 39.4 °C (1936).',
          source: SREZNEVSKYI,
        },
        {
          label: 'Record low',
          value: '−41.9 °C',
          year: '1935',
          confidence: 'official',
          note: 'Luhansk weather station, 8 January 1935. The Kyiv record is −32.2 °C (1929).',
          source: SREZNEVSKYI,
        },
        {
          label: 'Main hazard',
          value: 'Drought and floods',
          year: '2023',
          confidence: 'estimate',
          note: 'Droughts hit the southern steppe and harvests; spring thaws and Carpathian cloudbursts flood river valleys. In June 2023 the destruction of the Kakhovka dam on the Dnipro flooded the lower river and emptied its reservoir. Mines and unexploded shells also make large areas hazardous.',
          source: { name: 'Wikipedia: Kakhovka Dam', url: 'https://en.wikipedia.org/wiki/Kakhovka_Dam' },
        },
      ],
    },
    {
      title: 'Terrain',
      intro:
        'Mostly flat: the East European Plain covers most of the country, interrupted by low uplands, with the Carpathians and Crimean Mountains at the edges.',
      stats: [
        {
          label: 'Mean elevation',
          value: '175 m',
          confidence: 'estimate',
          source: FACTBOOK,
        },
      ],
      items: [
        { name: 'Polissia', detail: 'A flat, forested and marshy lowland in the north along the Belarus border, including the Chernobyl exclusion zone.' },
        { name: 'Forest-steppe', detail: 'The central belt of rolling black-soil farmland and oak woods, around Kyiv and Poltava.' },
        { name: 'Steppe', detail: 'Treeless grassland in the south and east, the world’s great grain plain, now cut by the front line.' },
        { name: 'Podillia and Dnipro Uplands', detail: 'Low ridges and river-cut plateaus in the west and the right bank of the Dnipro.' },
        { name: 'Carpathians', detail: 'Forested mountains in the far west with Hoverla, the highest peak, and the Hutsul highlands.' },
        { name: 'Crimean Mountains', detail: 'A limestone ridge along the south coast of Crimea, currently under Russian occupation.' },
      ],
    },
    {
      title: 'Land & resources',
      stats: [
        { ...shared['Forest cover'] },
        {
          label: 'Commonest tree',
          value: 'Scots pine',
          year: '2020',
          confidence: 'estimate',
          note: 'Scots pine dominates the Polissia and Carpathian foothills, followed by oak and beech. Species shares are from national forest inventories; no exact national ranking was read this session, hence the estimate.',
          source: FAO_FRA,
        },
        {
          label: 'Agricultural land',
          value: '71.3%',
          year: '2023',
          confidence: 'official',
          note: 'Arable land 56.8%, permanent pasture 13.0%, permanent crops 1.5%. A large share is chernozem, the deep black soil of the steppe. Some farmland is mined or occupied.',
          source: FACTBOOK,
        },
        {
          label: 'Protected land',
          value: '17.1%',
          year: '2025',
          confidence: 'official',
          note: 'Terrestrial protected areas as a share of land, including national parks, reserves and Emerald Network sites.',
          source: WB_PROTECTED,
        },
      ],
      items: [
        { name: 'Black soil (chernozem)', detail: 'Ukraine’s defining resource: it feeds wheat, maize, sunflower and sugar beet crops that supply much of the world’s export market.' },
        { name: 'Iron ore', detail: 'Kryvyi Rih basin, one of the world’s largest iron-ore areas, feeds the steel mills.' },
        { name: 'Coal', detail: 'Donbas coal, much of it now in the occupied or frontline zone, and a smaller Lviv–Volyn basin in the west.' },
        { name: 'Natural gas', detail: 'Domestic fields in Kharkiv and Poltava regions plus large gas storage in the west, among Europe’s biggest.' },
        { name: 'Titanium, lithium and rare metals', detail: 'Deposits drew a 2025 US–Ukraine minerals agreement; some lie in occupied territory.' },
        { name: 'Salt and manganese', detail: 'Salt at Soledar and manganese ore at Nikopol, both in areas hit by the war.' },
      ],
    },
  ],
  landscapes: [
    { name: 'Carpathians', detail: 'Forested ranges of the west, with Hoverla, alpine meadows and Hutsul villages.' },
    { name: 'Polissia wetlands', detail: 'Birch, pine and peat bog in the north, among Europe’s largest wetland and wilderness areas.' },
    { name: 'The steppe', detail: 'Rolling grassland in the south and east, including the Askania-Nova biosphere reserve.' },
    { name: 'Dnipro river', detail: 'The great river and its reservoirs, flowing through Kyiv to the Black Sea.' },
    { name: 'Danube delta', detail: 'Marshes, reed beds and birds where the Danube meets the Black Sea on the Romanian border.' },
    { name: 'Black Sea coast', detail: 'Sandy shores and limans (salt lagoons) around Odesa and the Kinburn spit.' },
    { name: 'Crimean Mountains', detail: 'Limestone peaks and a Mediterranean-like coast on the peninsula, occupied by Russia since 2014.' },
    { name: 'Dnipro Rapids and Khortytsia', detail: 'Cossack island and cliffs in the city of Zaporizhzhia, cradle of the Zaporozhian Sich.' },
  ],
  climateNormals: {
    city: 'Kyiv',
    period: '1991–2020',
    source: WIKI_KYIV,
    highC: [-0.8, 0.7, 6.5, 15.0, 21.1, 24.6, 26.5, 25.9, 20.0, 12.9, 5.3, 0.5],
    lowC: [-5.5, -5.0, -0.8, 5.7, 10.9, 14.8, 16.7, 15.7, 10.6, 5.1, 0.4, -3.9],
    rainMm: [38, 40, 40, 42, 65, 73, 68, 56, 57, 46, 46, 47],
  },
};
