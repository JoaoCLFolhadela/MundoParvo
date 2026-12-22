import type { Geography, Source } from '../../types';
import { shared } from './shared';

const FACTBOOK: Source = {
  name: 'CIA World Factbook (final edition, Jan 2026): Bulgaria',
  url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/bu.json',
};
const WIKI_GEO: Source = {
  name: 'Wikipedia: Geography of Bulgaria',
  url: 'https://en.wikipedia.org/wiki/Geography_of_Bulgaria',
};
const WIKI_SOFIA: Source = {
  name: 'Wikipedia: Sofia (climate, 1991–2020 normals from the National Institute of Meteorology and Hydrology)',
  url: 'https://en.wikipedia.org/wiki/Sofia',
};
const EUROSTAT_PROTECTED: Source = {
  name: 'Eurostat, protected areas (env_bio4), 2024',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/env_bio4/default/table',
};
const EEZ: Source = {
  name: 'Mundo Parvo EEZ layer (Marine Regions maritime boundaries)',
  url: 'https://www.marineregions.org/',
};

export const geography: Geography = {
  sections: [
    {
      title: 'Territory',
      intro:
        'A Balkan country with a Black Sea coast in the east, the Danube plain in the north, and two great mountain systems: the Balkan range across the middle and the Rila, Pirin and Rhodope massifs in the south-west.',
      stats: [
        { ...shared['Area'], note: 'World Bank figure; the Factbook gives 110,879 km² (108,489 km² of land).' },
        {
          label: 'Neighbours',
          value: '5 countries',
          confidence: 'official',
          note: 'Romania (605 km), Greece (472 km), Serbia (344 km), Turkey (223 km) and North Macedonia (162 km). Romania and Greece are in the EU, Turkey and North Macedonia in NATO, Serbia in neither; the Danube forms most of the Romanian border.',
          source: FACTBOOK,
        },
        {
          label: 'Land border',
          value: '1,806 km',
          confidence: 'estimate',
          note: 'Factbook total for the five neighbours.',
          source: FACTBOOK,
        },
        {
          label: 'Coastline',
          value: '354 km',
          confidence: 'estimate',
          note: 'The Black Sea coast, with sandy resorts such as Sunny Beach and Golden Sands and the ports of Varna and Burgas.',
          source: FACTBOOK,
        },
        {
          label: 'Sea zone',
          value: '34,686 km²',
          confidence: 'estimate',
          note: 'Bulgarian exclusive economic zone in the Black Sea (200 nm claimed, cut by median lines with Romania, Turkey and others).',
          source: EEZ,
        },
        {
          label: 'Highest point',
          value: '2,925 m',
          confidence: 'estimate',
          note: 'Musala in the Rila Mountains, the highest peak in the Balkans.',
          source: FACTBOOK,
        },
        {
          label: 'Lowest point',
          value: '0 m',
          confidence: 'estimate',
          note: 'The Black Sea.',
          source: FACTBOOK,
        },
        {
          label: 'Longest river',
          value: 'Iskar, 368 km',
          confidence: 'estimate',
          note: 'The longest river wholly inside Bulgaria; it rises in the Rila and cuts through the Balkan range north of Sofia. The Danube, Europe’s second-longest, forms 470 km of the northern border with Romania.',
          source: WIKI_GEO,
        },
      ],
    },
    {
      title: 'Climate',
      intro:
        'Temperate continental in the north, with cold winters and hot summers; milder, Mediterranean-influenced in the south and on the Black Sea; alpine in the high mountains.',
      stats: [
        {
          label: 'Type',
          value: 'Continental, Mediterranean, Mountain',
          confidence: 'estimate',
          note: 'Continental in the north and centre, Mediterranean in the far south and east, with cold, snowy winters in the mountains.',
          source: FACTBOOK,
        },
        {
          label: 'Mean temperature',
          value: '10.6 °C',
          confidence: 'estimate',
          note: 'Country average. Sofia (1991–2020) is 10.9 °C.',
          source: WIKI_GEO,
        },
        {
          label: 'Rainfall',
          value: '670 mm',
          confidence: 'estimate',
          note: 'Yearly country average; Sofia gets 626 mm, the high mountains well over 1,000 mm and the Danube plain less than 500 mm.',
          source: WIKI_GEO,
        },
        {
          label: 'Record high',
          value: '45.2 °C',
          year: '1916',
          confidence: 'estimate',
          note: 'Sadovo (Plovdiv province), 1916. Frequently cited; the national weather service figure was not checked.',
          source: WIKI_GEO,
        },
        {
          label: 'Record low',
          value: '−38.3 °C',
          year: '1947',
          confidence: 'estimate',
          note: 'Tran valley (Pernik province), 1947, in a temperature inversion.',
          source: WIKI_GEO,
        },
        {
          label: 'Main hazard',
          value: 'Earthquakes',
          confidence: 'official',
          note: 'Bulgaria lies in a seismic zone; the 1977 Vrancea quake wrecked much of Svishtov on the Danube. Landslides, floods and summer wildfires are also frequent.',
          source: FACTBOOK,
        },
      ],
    },
    {
      title: 'Terrain',
      intro:
        'Land rises in steps from the Black Sea and Danube plains to the Balkan range and the highest peaks of the south-west.',
      stats: [
        {
          label: 'Mean elevation',
          value: '472 m',
          confidence: 'estimate',
          source: FACTBOOK,
        },
      ],
      items: [
        { name: 'Danubian Plain', detail: 'Rolling loess farmland in the north, the grain basket, ending at the Danube.' },
        { name: 'Balkan Mountains (Stara Planina)', detail: 'A 550 km range across the middle that gave the peninsula its name; it splits the country in two.' },
        { name: 'Upper Thracian Plain', detail: 'The warm, fertile basin of the Maritsa river around Plovdiv, home to rose and wheat fields.' },
        { name: 'Rila & Pirin', detail: 'Alpine massifs in the south-west with Musala (2,925 m) and Vihren (2,914 m), glacial lakes and ski resorts.' },
        { name: 'Rhodope Mountains', detail: 'A broad, forested, rounded range on the Greek border, with caves, villages and old mining towns.' },
        { name: 'Black Sea coast', detail: 'A low coast of sandy beaches, cliffs and lagoons from the Romanian border to the Turkish border.' },
      ],
    },
    {
      title: 'Land & resources',
      stats: [
        { ...shared['Forest cover'] },
        {
          label: 'Commonest tree',
          value: 'Oak',
          year: '2020',
          confidence: 'estimate',
          note: 'Oaks (several species) form the largest share of Bulgaria’s broadleaf forests, followed by beech, with Scots pine and Norway spruce the main conifers. No national ranking was checked, hence the estimate.',
          source: WIKI_GEO,
        },
        {
          label: 'Agricultural land',
          value: '46.1%',
          year: '2023',
          confidence: 'estimate',
          note: 'Arable land 32.1%, permanent pasture 12.7%, permanent crops 1.3%.',
          source: FACTBOOK,
        },
        {
          label: 'Protected land',
          value: '44.3%',
          year: '2024',
          confidence: 'official',
          note: '49,136 km² under Natura 2000 or national protection, counted once, including some marine area.',
          source: EUROSTAT_PROTECTED,
        },
      ],
      items: [
        { name: 'Coal (lignite)', detail: 'The Maritsa-Iztok basin feeds big power stations and is the country’s main fuel resource.' },
        { name: 'Copper', detail: 'Open-pit mines at Medet and Assarel, and the Pirdop smelter, make Bulgaria a notable copper producer.' },
        { name: 'Lead & zinc', detail: 'Mines in the Rhodope around Madan and Rudozem.' },
        { name: 'Farmland', detail: 'Wheat, sunflower and maize on the plains; roses and lavender in the Rose Valley.' },
        { name: 'Timber', detail: 'Beech, oak and conifer forests cover over a third of the land.' },
        { name: 'Black Sea', detail: 'Fishing, tourism and a gas field offshore at Galata.' },
      ],
    },
  ],
  landscapes: [
    { name: 'Black Sea coast', detail: 'Sandy beaches, cliffs at Kaliakra and the old harbour of Nessebar.' },
    { name: 'Rila lakes', detail: 'Seven glacial lakes beneath the highest peaks of the Balkans.' },
    { name: 'Rose Valley', detail: 'A sheltered valley at Kazanlak, pink with rose fields in late May.' },
    { name: 'Pirin', detail: 'Marble peaks, glacial lakes and ancient Bosnian pines, a UNESCO site.' },
    { name: 'Rhodope Mountains', detail: 'Rounded forested ranges, deep caves and the Devil’s Throat sinkhole.' },
    { name: 'Danube riverbank', detail: 'Wide floodplain and reed beds; Srebarna lake shelters pelicans.' },
    { name: 'Belogradchik Rocks', detail: 'Red sandstone towers in the north-west, with a Roman and Ottoman fortress built into them.' },
    { name: 'Balkan Mountains', detail: 'Long forested ridges and gorges such as Iskar and Trigrad, with remote monasteries.' },
  ],
  climateNormals: {
    city: 'Sofia',
    period: '1991–2020',
    source: WIKI_SOFIA,
    highC: [3.5, 6.5, 11.4, 16.7, 21.4, 25.2, 27.8, 28.3, 23.3, 17.6, 10.7, 4.6],
    lowC: [-3.9, -2.4, 1.1, 5.3, 9.8, 13.4, 15.3, 15.0, 10.9, 6.3, 1.9, -2.4],
    rainMm: [35.9, 35.5, 45.3, 52.3, 73.1, 81.6, 64.7, 53.1, 52.3, 53.9, 38.1, 39.9],
  },
};
