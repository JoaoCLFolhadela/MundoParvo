import type { Geography, Source } from '../../types';
import { shared } from './shared';

const FACTBOOK: Source = {
  name: 'CIA World Factbook (final edition, Jan 2026): Slovakia',
  url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/lo.json',
};
const WIKI_GEO: Source = {
  name: 'Wikipedia: Geography of Slovakia',
  url: 'https://en.wikipedia.org/wiki/Geography_of_Slovakia',
};
const WIKI_BRATISLAVA: Source = {
  name: 'Wikipedia: Bratislava (climate table, Bratislava Airport, 1991–2020 normals from the Slovak Hydrometeorological Institute)',
  url: 'https://en.wikipedia.org/wiki/Bratislava',
};
const EUROSTAT_PROTECTED: Source = {
  name: 'Eurostat, protected areas (env_bio4), 2024',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/env_bio4/default/table',
};
const UNESCO_BEECH: Source = {
  name: 'UNESCO World Heritage Centre: Ancient and Primeval Beech Forests of the Carpathians and Other Regions of Europe',
  url: 'https://whc.unesco.org/en/list/1133',
};

export const geography: Geography = {
  sections: [
    {
      title: 'Territory',
      intro:
        'A landlocked country in the northern Carpathians: high mountains in the north, rolling hills in the middle, and Danubian lowlands in the south-west and south-east.',
      stats: [
        { ...shared['Area'], note: 'World Bank figure; the Factbook gives 49,035 km² (48,105 km² of land).' },
        {
          label: 'Neighbours',
          value: '5 countries',
          confidence: 'official',
          note: 'Hungary (627 km), Poland (517 km), Czechia (241 km), Austria (105 km) and Ukraine (97 km). Four are in the EU; Ukraine is not. Bratislava, 60 km from Vienna, is the only national capital that touches two other countries.',
          source: FACTBOOK,
        },
        {
          label: 'Land border',
          value: '1,587 km',
          confidence: 'official',
          note: 'Factbook total for the five neighbours. The Danube and the Ipeľ form much of the border with Hungary.',
          source: FACTBOOK,
        },
        {
          label: 'Coastline',
          value: '0 km',
          confidence: 'official',
          note: 'Landlocked. The Danube gives ships a route to the Black Sea and, through the Rhine–Main–Danube canal, to the North Sea; Bratislava and Komárno are river ports.',
          source: FACTBOOK,
        },
        {
          label: 'Sea zone',
          value: 'None',
          confidence: 'official',
          note: 'No maritime claims.',
          source: FACTBOOK,
        },
        {
          label: 'Highest point',
          value: '2,655 m',
          confidence: 'official',
          note: 'Gerlachovský štít in the High Tatras, the highest summit in the whole Carpathian arc.',
          source: FACTBOOK,
        },
        {
          label: 'Lowest point',
          value: '94 m',
          confidence: 'official',
          note: 'The Bodrok river on the Hungarian border in the south-east.',
          source: FACTBOOK,
        },
        {
          label: 'Longest river',
          value: 'Váh, 403 km',
          confidence: 'official',
          note: 'Rises in the Tatras and joins the Danube at Komárno; the longest river wholly inside Slovakia. The Danube is far bigger but runs through Slovakia for only 172 km, past Bratislava.',
          source: WIKI_GEO,
        },
      ],
    },
    {
      title: 'Climate',
      intro:
        'Between temperate and continental: warm summers, cold, cloudy winters, and snow that lies for months in the mountains. The south-west is the warmest and driest part.',
      stats: [
        {
          label: 'Type',
          value: 'Temperate continental',
          confidence: 'official',
          note: 'Temperate with cool summers and cold, cloudy, humid winters (Factbook); the warm Danube lowlands differ sharply from the Tatras, where it turns alpine.',
          source: FACTBOOK,
        },
        {
          label: 'Mean temperature',
          value: '11.1 °C',
          year: '1991–2020',
          confidence: 'estimate',
          note: 'Bratislava Airport, the reference station for the warm south-west. Mountain stations are far colder; Štrbské Pleso in the Tatras averages near 3 °C.',
          source: WIKI_BRATISLAVA,
        },
        {
          label: 'Rainfall',
          value: '574 mm',
          year: '1991–2020',
          confidence: 'estimate',
          note: 'Yearly average at Bratislava Airport; the Tatras get well over 1,000 mm.',
          source: WIKI_BRATISLAVA,
        },
        {
          label: 'Record high',
          value: '40.3 °C',
          year: '2007',
          confidence: 'estimate',
          note: 'Hurbanovo, 20 July 2007; the Slovak extremes are quoted as 40.3 °C and −41 °C. Bratislava Airport set its own record of 39.9 °C on 3 August 2026, just short of the national mark.',
          source: WIKI_GEO,
        },
        {
          label: 'Record low',
          value: '−41 °C',
          year: '1929',
          confidence: 'estimate',
          note: 'Set in the cold winter of 1929 in the north-east; temperatures below −30 °C are now rare.',
          source: WIKI_GEO,
        },
        {
          label: 'Main hazard',
          value: 'Floods',
          confidence: 'official',
          note: 'Spring snowmelt and summer storms flood the Danube, Morava and Váh valleys; the Bratislava Danube floods of 2002 and 2013 led to new flood walls. Winter storms and mountain avalanches are also a risk.',
          source: FACTBOOK,
        },
      ],
    },
    {
      title: 'Terrain',
      intro:
        'Rugged mountains cover the centre and north; flat plains lie in the south and south-west.',
      stats: [
        {
          label: 'Mean elevation',
          value: '458 m',
          confidence: 'official',
          source: FACTBOOK,
        },
      ],
      items: [
        { name: 'High Tatras', detail: 'The smallest alpine-type high mountain range, with sharp granite peaks, glacial lakes and Gerlachovský štít at 2,655 m.' },
        { name: 'Low Tatras', detail: 'A long, rounded range south of the Váh valley, topped by Ďumbier at 2,043 m, with ridge walks and caves.' },
        { name: 'Slovak Ore Mountains', detail: 'Old mining country in the centre and east, with forested ridges and the karst plateaus of Slovak Karst and Slovak Paradise.' },
        { name: 'Western Carpathian hills', detail: 'The Little Carpathians, White Carpathians and Strážov hills, wooded and vine-clad, running along the Czech and Austrian borders.' },
        { name: 'Danubian Lowland', detail: 'Flat, fertile plains in the south-west around Bratislava, Trnava and Nitra, Slovakia’s breadbasket and main wine area.' },
        { name: 'East Slovak Lowland', detail: 'A warm, flat plain around Michalovce and Košice, with the Tokaj wine hills at its edge.' },
      ],
    },
    {
      title: 'Land & resources',
      stats: [
        { ...shared['Forest cover'], note: 'Forests are concentrated in the mountains; the lowlands are mostly farmed.' },
        {
          label: 'Commonest tree',
          value: 'Beech',
          confidence: 'estimate',
          note: 'Beech makes up roughly a third of Slovak forests, ahead of spruce. No national table was fetched, so this is an estimate: the Carpathian beech forests are listed by UNESCO, and the Poloniny and Vihorlat stands count among Europe’s last primeval beech woods.',
          source: UNESCO_BEECH,
        },
        {
          label: 'Agricultural land',
          value: '38%',
          year: '2023',
          confidence: 'estimate',
          note: 'Arable land 27.2%, permanent pasture 10.4%, permanent crops 0.4%.',
          source: FACTBOOK,
        },
        {
          label: 'Protected land',
          value: '37.4%',
          year: '2024',
          confidence: 'official',
          note: '18,328 km² under Natura 2000 or national protection, counted once. Nine national parks include the Tatras, Slovak Paradise and Poloniny.',
          source: EUROSTAT_PROTECTED,
        },
      ],
      items: [
        { name: 'Timber', detail: 'Forests cover about 40% of the land and feed sawmills, furniture and paper.' },
        { name: 'Magnesite', detail: 'Mined at Jelšava and Lubeník in the east; Slovakia is one of Europe’s main producers of this refractory mineral.' },
        { name: 'Lignite', detail: 'Brown coal from the Upper Nitra basin at Handlová and Nováky, now being phased out for power.' },
        { name: 'Iron, copper & manganese ore', detail: 'Small deposits in the Ore Mountains; medieval Banská Štiavnica, Kremnica and Gelnica grew rich on silver and gold.' },
        { name: 'Salt', detail: 'Rock-salt and brine deposits in the east.' },
        { name: 'Farmland', detail: 'Wheat, maize, rapeseed and sugar beet in the south-west lowlands; sheep pastures in the hills.' },
      ],
    },
  ],
  landscapes: [
    { name: 'High Tatras', detail: 'Granite peaks over glacial tarns, with cog railways, mountain huts and Slovakia’s ski resorts.' },
    { name: 'Slovak Paradise', detail: 'Limestone gorges with ladders and boardwalks up waterfalls, a favourite for hikers.' },
    { name: 'Slovak Karst', detail: 'A plateau of caves and sinkholes along the Hungarian border, shared with Aggtelek; World Heritage since 1995.' },
    { name: 'Poloniny', detail: 'Remote primeval beech and fir forest on the Ukrainian and Polish borders, with bears, wolves and lynx.' },
    { name: 'Orava and Liptov lakes', detail: 'Reservoirs below the Tatras and Western Tatras, popular for sailing and spas.' },
    { name: 'Danube floodplain', detail: 'The Žitný ostrov (Rye Island) and the Danube meadows near Bratislava, rich in birds and wetlands.' },
    { name: 'Little Carpathians', detail: 'Vineyard-clad hills above Bratislava and Pezinok, with castle ruins such as Devín.' },
    { name: 'Malá Fatra', detail: 'A rocky range of crags and meadows around Terchová, birthplace of the outlaw hero Jánošík.' },
  ],
  climateNormals: {
    city: 'Bratislava Airport',
    period: '1991–2020',
    source: WIKI_BRATISLAVA,
    highC: [3.1, 5.8, 11.1, 17.5, 21.7, 25.6, 28.0, 27.9, 21.9, 15.6, 9.3, 3.7],
    lowC: [-2.8, -1.7, 1.7, 5.7, 10.6, 14.2, 16.2, 15.9, 11.2, 6.3, 2.6, -1.5],
    rainMm: [37.4, 32.9, 36.8, 35.9, 58.6, 59.2, 61.8, 60.5, 58.6, 43.6, 46.2, 42.7],
  },
};
