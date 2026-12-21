import type { Geography, Source } from '../../types';
import { shared } from './shared';

const FACTBOOK: Source = {
  name: 'CIA World Factbook (final edition, Jan 2026): Czechia',
  url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/ez.json',
};
const WIKI_GEO: Source = {
  name: 'Wikipedia: Geography of the Czech Republic',
  url: 'https://en.wikipedia.org/wiki/Geography_of_the_Czech_Republic',
};
const WIKI_PRAGUE: Source = {
  name: 'Wikipedia: Prague (Klementinum station, 1991–2020 normals from the Czech Hydrometeorological Institute)',
  url: 'https://en.wikipedia.org/wiki/Prague',
};
const ECHO24_RECORD: Source = {
  name: 'Echo24: Rekord překonán. V Česku naměřili téměř 42 stupňů (June 2026)',
  url: 'https://echo24.cz/a/HmBrZ/zpravy-domov-teplotni-rekord-pres-41-stupnu-v-doksanech',
};
const CHMI_1929: Source = {
  name: 'Czech Hydrometeorological Institute: February 1929 temperature record',
  url: 'https://intranet.chmi.cz/files/portal/docs/tiskove_zpravy/2019/Unor_1929_teplotni_rekord.pdf',
};
const WIKI_FLOODS: Source = {
  name: 'Wikipedia: 2002 European floods',
  url: 'https://en.wikipedia.org/wiki/2002_European_floods',
};
const EUROSTAT_PROTECTED: Source = {
  name: 'Eurostat, protected areas (env_bio4), 2024',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/env_bio4/default/table',
};
const WIKI_FOREST: Source = {
  name: 'Wikipedia: Forestry in the Czech Republic (Norway spruce about half of tree stock)',
  url: 'https://en.wikipedia.org/wiki/Forestry_in_the_Czech_Republic',
};

export const geography: Geography = {
  sections: [
    {
      title: 'Territory',
      intro:
        'A landlocked country in the heart of Europe, ringed by low mountains: Bohemia in the west and Moravia in the east, with Czech Silesia in the north-east. The country’s rivers drain to the North, Baltic and Black Seas.',
      stats: [
        { ...shared['Area'], note: 'World Bank figure; the Factbook gives 78,867 km² (77,247 km² of land).' },
        {
          label: 'Neighbours',
          value: '4 countries',
          confidence: 'official',
          note: 'Germany (704 km), Poland (699 km), Austria (402 km) and Slovakia (241 km). All four are in the EU.',
          source: FACTBOOK,
        },
        {
          label: 'Land border',
          value: '2,046 km',
          confidence: 'estimate',
          note: 'Factbook total for the four neighbours. Much of it follows mountain ridges: the Ore Mountains, the Bohemian Forest, the Giant Mountains and the Carpathian foothills.',
          source: FACTBOOK,
        },
        {
          label: 'Coastline',
          value: 'None (landlocked)',
          confidence: 'official',
          note: 'The nearest sea is the Baltic, about 300 km north, or the North Sea via the Elbe at Hamburg.',
          source: FACTBOOK,
        },
        {
          label: 'Sea zone',
          value: 'None',
          confidence: 'official',
          note: 'Landlocked, so no territorial sea or exclusive economic zone.',
          source: FACTBOOK,
        },
        {
          label: 'Highest point',
          value: '1,602 m',
          confidence: 'estimate',
          note: 'Sněžka, on the Polish border in the Giant Mountains (Krkonoše). The Factbook gives 1,602 m; Czech surveys give 1,603 m.',
          source: FACTBOOK,
        },
        {
          label: 'Lowest point',
          value: '115 m',
          confidence: 'estimate',
          note: 'The Elbe (Labe) where it leaves the country at Hřensko, near Germany.',
          source: FACTBOOK,
        },
        {
          label: 'Longest river',
          value: 'Vltava, 433 km',
          confidence: 'estimate',
          note: 'The Vltava (Moldau) rises in the Bohemian Forest, runs through Český Krumlov and Prague and joins the Elbe at Mělník. The Elbe, which carries it to the North Sea, is 1,094 km long, 370 km of it in Czechia.',
          source: WIKI_GEO,
        },
      ],
    },
    {
      title: 'Climate',
      intro:
        'Temperate and continental: warm summers, cold winters, and moderate rain at all seasons, with drier lowlands and wetter mountains. Summers are now reaching record heat.',
      stats: [
        {
          label: 'Type',
          value: 'Temperate, oceanic to humid continental',
          confidence: 'estimate',
          note: 'Oceanic influences in Bohemia, more continental in Moravia; the mountains are cooler and snowy.',
          source: FACTBOOK,
        },
        {
          label: 'Mean temperature',
          value: '11.5 °C',
          year: '1991–2020',
          confidence: 'estimate',
          note: 'Daily mean at Prague–Klementinum, the long-running reference station in the city centre; the country as a whole is cooler, about 9 °C, because of its hills.',
          source: WIKI_PRAGUE,
        },
        {
          label: 'Rainfall',
          value: '454 mm',
          year: '1991–2020',
          confidence: 'estimate',
          note: 'Yearly total at Prague–Klementinum, one of the driest places in the country; the Giant Mountains and the Bohemian Forest get over 1,000 mm.',
          source: WIKI_PRAGUE,
        },
        {
          label: 'Record high',
          value: '41.9 °C',
          year: '2026',
          confidence: 'estimate',
          note: 'Doksany (Litoměřice district), 28 June 2026, reported as a new national record; the press said it still had to be verified. The old record was 40.4 °C at Dobřichovice on 20 August 2012.',
          source: ECHO24_RECORD,
        },
        {
          label: 'Record low',
          value: '−42.2 °C',
          year: '1929',
          confidence: 'official',
          note: 'Litvínovice near České Budějovice, 11 February 1929, during the coldest winter of the century.',
          source: CHMI_1929,
        },
        {
          label: 'Main hazard',
          value: 'Floods',
          year: '2002',
          confidence: 'official',
          note: 'In August 2002 the Vltava and Elbe flooded Prague and much of Bohemia, with 17 deaths in Czechia. Large floods came again in 2013 and September 2024, and heat waves and droughts are increasing.',
          source: WIKI_FLOODS,
        },
      ],
    },
    {
      title: 'Terrain',
      intro:
        'A bowl of hills and plateaus. Bohemia is a basin ringed by mountains; Moravia lies to the east between the Bohemian-Moravian Highlands and the Carpathians.',
      stats: [
        {
          label: 'Mean elevation',
          value: '433 m',
          confidence: 'estimate',
          source: FACTBOOK,
        },
      ],
      items: [
        { name: 'Bohemian Basin', detail: 'A rolling plateau drained by the Vltava and Elbe, with Prague at its centre and fertile lowlands along the Elbe.' },
        { name: 'Bohemian-Moravian Highlands', detail: 'Low forested hills and ponds across the middle of the country, the watershed between the North and Black Seas.' },
        { name: 'Giant Mountains (Krkonoše)', detail: 'The highest range, on the Polish border, with Sněžka at 1,602 m and the source of the Elbe.' },
        { name: 'Bohemian Forest (Šumava)', detail: 'Wooded mountains on the Bavarian and Austrian border, with moors, lakes and the country’s largest national park.' },
        { name: 'Moravian lowlands', detail: 'The warm southern Moravian plain along the Morava and Dyje rivers, famous for wine and orchards.' },
        { name: 'Beskids and Jeseníky', detail: 'The eastern and north-eastern mountains, leading into the Carpathians; the Silesian coalfield lies at their foot around Ostrava.' },
      ],
    },
    {
      title: 'Land & resources',
      stats: [
        { ...shared['Forest cover'] },
        {
          label: 'Commonest tree',
          value: 'Norway spruce',
          year: '2023',
          confidence: 'estimate',
          note: 'Spruce planted in monocultures covers about half of Czech forest and has been devastated by drought and bark beetle since 2018; beech and pine follow. Forest inventory shares were not checked in detail, hence the estimate.',
          source: WIKI_FOREST,
        },
        {
          label: 'Agricultural land',
          value: '45.8%',
          year: '2023',
          confidence: 'estimate',
          note: 'Arable land 32.7%, permanent pasture 12.5%, permanent crops 0.5%.',
          source: FACTBOOK,
        },
        {
          label: 'Protected land',
          value: '21.9%',
          year: '2024',
          confidence: 'official',
          note: '17,263 km² under Natura 2000 or national protection, counted once.',
          source: EUROSTAT_PROTECTED,
        },
      ],
      items: [
        { name: 'Coal', detail: 'Hard coal around Ostrava and brown coal in north Bohemia still fuel power and heating, but mines are closing and a phase-out is planned.' },
        { name: 'Kaolin & clay', detail: 'Western Bohemia is a world source of white kaolin for porcelain, paper and ceramics.' },
        { name: 'Lithium', detail: 'The Cínovec deposit in the Ore Mountains is one of the largest hard-rock lithium finds in Europe.' },
        { name: 'Farmland', detail: 'Wheat, barley, rapeseed, sugar beet and hops, with the world’s best-known hops at Žatec.' },
        { name: 'Timber', detail: 'Forests supply sawmills, paper and furniture, despite bark beetle losses.' },
        { name: 'Graphite & uranium', detail: 'Graphite from south Bohemia; uranium mining, once a major Cold War industry, ended in 2017.' },
      ],
    },
  ],
  landscapes: [
    { name: 'Bohemian Paradise', detail: 'Sandstone towers and castles north-east of Prague, the first Czech geopark.' },
    { name: 'Bohemian Switzerland', detail: 'Deep gorges and the Pravčická Gate, Europe’s largest natural sandstone arch, by the Elbe.' },
    { name: 'Šumava', detail: 'Czechia’s largest national park, a forest of spruce, bogs and glacial lakes on the Bavarian border.' },
    { name: 'Krkonoše', detail: 'The Giant Mountains, with Sněžka, alpine meadows and ski resorts.' },
    { name: 'Moravian Karst', detail: 'A limestone plateau with the Macocha Abyss and hundreds of caves, north of Brno.' },
    { name: 'South Bohemian ponds', detail: 'Třeboň’s fish ponds, medieval and still farmed, among peat bogs and oak woods.' },
    { name: 'Lednice-Valtice', detail: 'A designed landscape of palaces, ponds and follies in South Moravia.' },
    { name: 'Moravian vineyards', detail: 'Rolling wine country around Mikulov, Znojmo and Hustopeče.' },
  ],
  climateNormals: {
    city: 'Prague (Klementinum)',
    period: '1991–2020',
    source: WIKI_PRAGUE,
    highC: [3.9, 5.6, 10.0, 16.1, 20.9, 24.4, 26.5, 25.9, 20.4, 14.4, 8.5, 4.8],
    lowC: [-0.5, 0.0, 2.9, 6.9, 11.3, 14.8, 16.6, 16.3, 12.2, 7.9, 3.9, 0.6],
    rainMm: [18.1, 16.2, 26.3, 24.7, 58.1, 68.6, 67.4, 61.9, 33.9, 29.8, 26.2, 22.6],
  },
};
