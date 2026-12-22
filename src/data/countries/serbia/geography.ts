import type { Geography, Source } from '../../types';
import { shared } from './shared';

const FACTBOOK: Source = {
  name: 'CIA World Factbook (final edition, Jan 2026): Serbia',
  url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/ri.json',
};
const WIKI_GEO: Source = {
  name: 'Wikipedia: Geography of Serbia',
  url: 'https://en.wikipedia.org/wiki/Geography_of_Serbia',
};
const RHMZ_EXTREMES: Source = {
  name: 'Republic Hydrometeorological Service of Serbia: temperature regime in Serbia',
  url: 'https://www.hidmet.gov.rs/eng/meteorologija/klimatologija_temp_rezim.php',
};
const WIKI_BELGRADE: Source = {
  name: 'Wikipedia: Belgrade (climate table, 1991\u20132020 normals from the Republic Hydrometeorological Service)',
  url: 'https://en.wikipedia.org/wiki/Belgrade',
};
const WIKI_FLOODS: Source = {
  name: 'Wikipedia: 2014 Southeast Europe floods',
  url: 'https://en.wikipedia.org/wiki/2014_Southeast_Europe_floods',
};
const WB_PROTECTED: Source = {
  name: 'World Bank (ER.LND.PTLD.ZS), terrestrial protected areas',
  url: 'https://data.worldbank.org/indicator/ER.LND.PTLD.ZS',
};
const WIKI_FOREST: Source = {
  name: 'Wikipedia: Forestry in Serbia and Serbia national forest inventory (beech and oak lead)',
  url: 'https://en.wikipedia.org/wiki/Geography_of_Serbia',
};

export const geography: Geography = {
  sections: [
    {
      title: 'Territory',
      intro:
        'A landlocked country on the Pannonian plain and the central Balkans: flat Vojvodina in the north, hills and river valleys in the centre, high mountains in the south and east. The Danube, Sava and Morava make it a crossroads.',
      stats: [
        { ...shared['Area'], note: 'World Bank figure, which includes Kosovo. Without Kosovo, which Serbia claims but does not govern, the Factbook gives 77,474 km\u00b2.' },
        {
          label: 'Neighbours',
          value: '7 countries',
          confidence: 'official',
          note: 'Romania (531 km), Bosnia and Herzegovina (345 km), Bulgaria (344 km), Croatia (314 km), Hungary (164 km), North Macedonia (101 km) and Montenegro (157 km). The Factbook also lists a 366 km boundary with Kosovo; Serbia does not recognise its independence, which most EU states do.',
          source: FACTBOOK,
        },
        {
          label: 'Land border',
          value: '2,322 km',
          confidence: 'estimate',
          note: 'Factbook total, including the 366 km boundary with Kosovo. The longest stretch is with Romania, much of it along the Danube.',
          source: FACTBOOK,
        },
        {
          label: 'Coastline',
          value: '0 km',
          confidence: 'official',
          note: 'Landlocked. The nearest sea is the Adriatic in Montenegro, about 200 km south-west of Belgrade; the Danube leads to the Black Sea.',
          source: FACTBOOK,
        },
        {
          label: 'Sea zone',
          value: 'None',
          confidence: 'official',
          note: 'No sea claims, as the country is landlocked.',
          source: FACTBOOK,
        },
        {
          label: 'Highest point',
          value: '2,169 m',
          confidence: 'estimate',
          note: 'Midžor in the Stara Planina (Balkan Mountains) on the Bulgarian border. Higher peaks such as Đeravica (2,656 m) lie in Kosovo.',
          source: FACTBOOK,
        },
        {
          label: 'Lowest point',
          value: '35 m',
          confidence: 'estimate',
          note: 'Where the Danube and the Timok river leave Serbia, at the Romanian and Bulgarian border.',
          source: FACTBOOK,
        },
        {
          label: 'Longest river',
          value: 'Danube, 2,850 km',
          confidence: 'estimate',
          note: 'Total length of the Danube; 588 km of it flows through Serbia or along its border. About 92% of the country drains to the Danube. Within Serbia the Sava, Tisza, Drina and Morava feed it, and Belgrade stands at the Sava confluence.',
          source: WIKI_GEO,
        },
      ],
    },
    {
      title: 'Climate',
      intro:
        'Continental: cold winters and hot, humid summers with rain spread through the year. Southern valleys feel Mediterranean influence, and the mountains have heavy snow.',
      stats: [
        {
          label: 'Type',
          value: 'Continental, Mountain',
          confidence: 'estimate',
          note: 'Humid continental in the north and centre; moderate continental to Mediterranean-influenced in the south, and alpine on the high mountains.',
          source: FACTBOOK,
        },
        {
          label: 'Mean temperature',
          value: '13.2 \u00b0C',
          year: '1991\u20132020',
          confidence: 'estimate',
          note: 'Daily mean at Belgrade, the reference city. The mountains are far colder.',
          source: WIKI_BELGRADE,
        },
        {
          label: 'Rainfall',
          value: '699 mm',
          year: '1991\u20132020',
          confidence: 'estimate',
          note: 'Yearly total at Belgrade, wettest in June. Mountains in the west get over 1,000 mm.',
          source: WIKI_BELGRADE,
        },
        {
          label: 'Record high',
          value: '44.9 \u00b0C',
          year: '2007',
          confidence: 'official',
          note: 'Smederevska Palanka, 24 July 2007, in a heat wave that also hit the whole Balkans.',
          source: RHMZ_EXTREMES,
        },
        {
          label: 'Record low',
          value: '\u221239.5 \u00b0C',
          year: '1985',
          confidence: 'official',
          note: 'Karaji\u0107a Bunari on the Pe\u0161ter plateau, 13 January 1985.',
          source: RHMZ_EXTREMES,
        },
        {
          label: 'Main hazard',
          value: 'Floods',
          year: '2014',
          confidence: 'official',
          note: 'In May 2014 the Sava, Kolubara and Morava rivers flooded Obrenovac and much of western Serbia; at least 51 people died in Serbia. Earthquakes (Kraljevo 2010, magnitude 5.5) and summer droughts are also risks.',
          source: WIKI_FLOODS,
        },
      ],
    },
    {
      title: 'Terrain',
      intro:
        'Low plains in the north rise to hills in the centre and mountains in the south and east.',
      stats: [
        {
          label: 'Mean elevation',
          value: '442 m',
          confidence: 'estimate',
          source: FACTBOOK,
        },
      ],
      items: [
        { name: 'Vojvodina plain', detail: 'Flat, fertile Pannonian lowland north of the Danube and Sava, crossed by canals; Fruška Gora is a low island of hills.' },
        { name: 'Šumadija', detail: 'Rolling forested hills in the centre, the historic core of the modern state.' },
        { name: 'Morava valley', detail: 'The Great and South Morava form the main north-south corridor, with Niš and the main road and rail line.' },
        { name: 'Dinaric ranges', detail: 'Zlatibor, Tara and Golija in the west: limestone plateaus, gorges and forests along the Drina.' },
        { name: 'Carpathian-Balkan mountains', detail: 'Limestone ridges of eastern Serbia, the Iron Gates gorge and Stara Planina, with the highest point.' },
        { name: 'Rila-Rhodope massif', detail: 'Old mountains in the far south-east around Besna Kobila above the South Morava.' },
      ],
    },
    {
      title: 'Land & resources',
      stats: [
        { ...shared['Forest cover'] },
        {
          label: 'Commonest tree',
          value: 'Beech',
          year: '2008',
          confidence: 'estimate',
          note: 'Beech and oak are the leading broadleaves of the national forest inventory; beech dominates the mountain forests of central and western Serbia. No national species ranking was checked here, hence the estimate.',
          source: WIKI_FOREST,
        },
        {
          label: 'Agricultural land',
          value: '40.4%',
          year: '2023',
          confidence: 'estimate',
          note: 'Arable land 31%, permanent pasture 6.6%, permanent crops 2.5%.',
          source: FACTBOOK,
        },
        {
          label: 'Protected land',
          value: '14.0%',
          year: '2025',
          confidence: 'official',
          note: 'Terrestrial protected areas, including national parks (Djerdap, Tara, Kopaonik, Fruška Gora, Šar Planina) and nature parks.',
          source: WB_PROTECTED,
        },
      ],
      items: [
        { name: 'Lignite coal', detail: 'Kolubara and Kostolac basins supply the power plants that make most of Serbia\u2019s electricity.' },
        { name: 'Copper & gold', detail: 'Bor and Majdanpek in the east, among Europe\u2019s large copper mines, now run by China\u2019s Zijin.' },
        { name: 'Farmland', detail: 'Maize, wheat, sugar beet, sunflower and fruit on the Vojvodina plain; Serbia is a leading raspberry exporter.' },
        { name: 'Oil & gas', detail: 'Small fields in Vojvodina feed the Pančevo refinery, but most crude and gas is imported.' },
        { name: 'Lithium (disputed)', detail: 'The Jadar valley near Loznica holds a large lithium-borate deposit; plans to mine it caused mass protests and an on-and-off licence.' },
        { name: 'Timber & water', detail: 'Mountain beech and spruce, and hydropower from the Danube (Djerdap) and Drina.' },
      ],
    },
  ],
  landscapes: [
    { name: 'Djerdap Gorge', detail: 'The Danube cuts through the Carpathians at the Iron Gates, the longest gorge in Europe, with Roman and prehistoric sites.' },
    { name: 'Vojvodina plain', detail: 'Endless fields, marshes and the Ludaš and Palić lakes, with storks on every village roof.' },
    { name: 'Tara National Park', detail: 'Dense fir and spruce forests over the Drina canyon, home of the endemic Serbian spruce.' },
    { name: 'Kopaonik & Stara Planina', detail: 'High ridges with Serbia\u2019s main ski resorts and wild beech forest.' },
    { name: 'Uvac canyon', detail: 'Meanders of the Uvac river cut into limestone, famed for griffon vultures.' },
    { name: 'Đavolja varoš', detail: 'The Devil\u2019s Town: red earth pillars with stone caps near Kuršumlija.' },
    { name: 'Zlatibor', detail: 'Rolling grassy highland in the west with farms and mountain villages.' },
  ],
  climateNormals: {
    city: 'Belgrade',
    period: '1991\u20132020',
    source: WIKI_BELGRADE,
    highC: [5.2, 7.8, 13.1, 18.9, 23.6, 27.1, 29.3, 29.7, 24.3, 18.7, 12.2, 6.1],
    lowC: [-0.7, 0.6, 4.2, 8.8, 13.2, 16.7, 18.4, 18.5, 14.1, 9.4, 5.1, 0.5],
    rainMm: [47.9, 43.5, 48.7, 51.5, 72.3, 95.6, 66.5, 55.1, 58.6, 54.8, 49.6, 54.8],
  },
};
