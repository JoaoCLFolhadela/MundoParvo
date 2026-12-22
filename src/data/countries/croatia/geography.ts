import type { Geography, Source } from '../../types';
import { shared } from './shared';

const FACTBOOK: Source = {
  name: 'CIA World Factbook (final edition, Jan 2026): Croatia',
  url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/hr.json',
};
const WIKI_EEZ: Source = {
  name: 'Marine Regions / Wikipedia: Exclusive economic zone (Croatia)',
  url: 'https://en.wikipedia.org/wiki/Exclusive_economic_zone',
};
const WIKI_CLIMATE: Source = {
  name: 'Wikipedia: Climate of Croatia',
  url: 'https://en.wikipedia.org/wiki/Climate_of_Croatia',
};
const WIKI_ZAGREB: Source = {
  name: 'Wikipedia: Zagreb (Maksimir station, 1971–2000 normals, Croatian Meteorological and Hydrological Service)',
  url: 'https://en.wikipedia.org/wiki/Zagreb',
};
const WIKI_SAVA: Source = {
  name: 'Wikipedia: Sava',
  url: 'https://en.wikipedia.org/wiki/Sava',
};
const WIKI_EARTHQUAKE: Source = {
  name: 'Wikipedia: 2020 Petrinja earthquake',
  url: 'https://en.wikipedia.org/wiki/2020_Petrinja_earthquake',
};
const EUROSTAT_PROTECTED: Source = {
  name: 'Eurostat, protected areas (env_bio4), 2024',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/env_bio4/default/table',
};
const WIKI_FOREST: Source = {
  name: 'Wikipedia: Forestry in Croatia / Geography of Croatia',
  url: 'https://en.wikipedia.org/wiki/Geography_of_Croatia',
};

export const geography: Geography = {
  sections: [
    {
      title: 'Territory',
      intro:
        'A crescent-shaped country wrapped around Bosnia and Herzegovina: the Pannonian plain in the east, the Dinaric mountains in the middle, and a long, island-strewn Adriatic coast in the south-west.',
      stats: [
        { ...shared['Area'], note: 'World Bank figure, which appears to include the territorial sea. The Factbook gives 56,594 km² (55,974 km² of land and 620 km² of inland water).' },
        {
          label: 'Neighbours',
          value: '5 countries',
          confidence: 'official',
          note: 'Bosnia and Herzegovina (956 km), Slovenia (600 km), Hungary (348 km), Serbia (314 km) and Montenegro (19 km). Slovenia and Hungary are in the EU; the other three borders are the EU’s external frontier.',
          source: FACTBOOK,
        },
        {
          label: 'Land border',
          value: '2,237 km',
          confidence: 'estimate',
          note: 'Factbook total for the five neighbours; the long line with Bosnia is the longest.',
          source: FACTBOOK,
        },
        {
          label: 'Coastline',
          value: '5,835 km',
          confidence: 'estimate',
          note: 'Mainland 1,777 km plus 4,058 km around the islands. One of Europe’s most indented coasts, with more than 1,200 islands, islets and reefs.',
          source: FACTBOOK,
        },
        {
          label: 'Sea zone',
          value: '55,378 km²',
          confidence: 'estimate',
          note: 'Marine Regions’ economic zone in the Adriatic, measured to median lines with Italy, Slovenia, Montenegro and Bosnia. Croatia declared an ecological and fisheries protection zone in 2003, applied to EU states from 2021.',
          source: WIKI_EEZ,
        },
        {
          label: 'Highest point',
          value: '1,831 m',
          confidence: 'estimate',
          note: 'Dinara (summit Sinjal), in the Dinaric Alps close to the Bosnian border.',
          source: FACTBOOK,
        },
        {
          label: 'Lowest point',
          value: '0 m',
          confidence: 'estimate',
          note: 'The Adriatic Sea.',
          source: FACTBOOK,
        },
        {
          label: 'Longest river',
          value: 'Sava, 945 km',
          confidence: 'estimate',
          note: 'Total length from Slovenia to the Danube at Belgrade; 562 km flow through or along Croatia, which makes it the longest river inside the country. The Danube forms the border with Serbia for 188 km, and the Drava flows 323 km in the north.',
          source: WIKI_SAVA,
        },
      ],
    },
    {
      title: 'Climate',
      intro:
        'Two climates in one country: continental inland, with cold winters and warm, wet summers, and Mediterranean on the coast, with mild, wet winters and hot, dry summers. Mountains between them bring snow and the cold bora wind.',
      stats: [
        {
          label: 'Type',
          value: 'Continental, Mediterranean, Mountain',
          confidence: 'estimate',
          note: 'Inland is rainy all year with cold winters (Köppen Cfb/Cfa); the central and southern coast is Mediterranean (Csa/Csb); the high Dinaric peaks are cold mountain climate.',
          source: WIKI_CLIMATE,
        },
        {
          label: 'Mean temperature',
          value: '10.7 °C',
          year: '1971–2000',
          confidence: 'estimate',
          note: 'Daily mean at Zagreb-Maksimir, the capital’s station (1971–2000 normals; newer normals were not found). The Adriatic coast is several degrees warmer.',
          source: WIKI_ZAGREB,
        },
        {
          label: 'Rainfall',
          value: '840 mm',
          year: '1971–2000',
          confidence: 'estimate',
          note: 'Yearly average at Zagreb-Maksimir. Across the country the average ranges from 600 mm on outer islands to over 3,500 mm in the Gorski Kotar mountains.',
          source: WIKI_ZAGREB,
        },
        {
          label: 'Record high',
          value: '42.4 °C',
          year: '1950',
          confidence: 'estimate',
          note: 'Karlovac, 5 July 1950, as listed by Wikipedia; sources differ on national extremes.',
          source: WIKI_CLIMATE,
        },
        {
          label: 'Record low',
          value: '−35.5 °C',
          year: '1919',
          confidence: 'estimate',
          note: 'Čakovec, 3 February 1919, in the northern plain.',
          source: WIKI_CLIMATE,
        },
        {
          label: 'Main hazard',
          value: 'Earthquakes',
          year: '2020',
          confidence: 'official',
          note: 'The Factbook names destructive earthquakes. The magnitude-6.4 Petrinja quake of 29 December 2020 killed 7 people and damaged thousands of homes; in March 2020 a 5.3 quake had already hit Zagreb. Summer wildfires on the coast and floods on the Sava are the other main risks.',
          source: WIKI_EARTHQUAKE,
        },
      ],
    },
    {
      title: 'Terrain',
      intro:
        'Three landscapes: lowlands of the Pannonian plain in the north and east, the Dinaric karst ranges across the centre, and a rocky Adriatic coast with 1,200 islands.',
      stats: [
        {
          label: 'Mean elevation',
          value: '331 m',
          confidence: 'estimate',
          source: FACTBOOK,
        },
      ],
      items: [
        { name: 'Pannonian plain', detail: 'Flat, fertile Slavonia between the Sava, Drava and Danube: wheat, maize and sunflowers.' },
        { name: 'Central hills', detail: 'Zagorje and the Zagreb hills: vineyards, spa towns and castles north of the capital.' },
        { name: 'Gorski Kotar', detail: 'Wooded mountain country behind Rijeka, the wettest part of the country.' },
        { name: 'Lika & Dinara karst', detail: 'High limestone plateaus and sinkholes, with Plitvice and the Velebit range.' },
        { name: 'Istria', detail: 'A heart-shaped peninsula of red earth, olive groves and hill towns in the north-west.' },
        { name: 'Dalmatia & islands', detail: 'Rocky coast and a chain of islands, from Zadar to Dubrovnik, drowned mountain ridges.' },
      ],
    },
    {
      title: 'Land & resources',
      stats: [
        { ...shared['Forest cover'] },
        {
          label: 'Commonest tree',
          value: 'Beech',
          year: '2020',
          confidence: 'estimate',
          note: 'European beech dominates the mountains and covers a large share of the growing stock, followed by pedunculate oak in the Slavonian lowlands, silver fir and hornbeam. No national ranking table was checked, hence the estimate.',
          source: WIKI_FOREST,
        },
        {
          label: 'Agricultural land',
          value: '26.6%',
          year: '2023',
          confidence: 'estimate',
          note: 'Arable land 15.5%, permanent pasture 9.6%, permanent crops 1.4%. Most of the arable land is in Slavonia.',
          source: FACTBOOK,
        },
        {
          label: 'Protected land',
          value: '38.2%',
          year: '2024',
          confidence: 'official',
          note: '21,579 km² of land under Natura 2000 or national protection, counted once; 9.8% of the sea is protected too (2023). One of the highest shares in the EU.',
          source: EUROSTAT_PROTECTED,
        },
      ],
      items: [
        { name: 'Oil & gas', detail: 'Wells in Slavonia and gas fields in the northern Adriatic feed INA, the national oil company.' },
        { name: 'Bauxite', detail: 'Mined in Istria and Dalmatia for aluminium; small deposits now.' },
        { name: 'Limestone & building stone', detail: 'Brač limestone has been used since Diocletian; it clads the White House in Washington.' },
        { name: 'Hydropower', detail: 'Dams on the Cetina, Zrmanja, Drava and Dubrovnik rivers give almost half of Croatia’s electricity.' },
        { name: 'Salt', detail: 'Pag and Ston salt pans have been worked for centuries.' },
        { name: 'Timber & truffles', detail: 'Slavonian oak for barrels and Istrian truffles from the Motovun forest.' },
      ],
    },
  ],
  landscapes: [
    { name: 'Plitvice Lakes', detail: 'Sixteen terraced lakes linked by travertine waterfalls in a beech and fir forest.' },
    { name: 'Dalmatian coast', detail: 'Stone towns and rocky bays from Zadar to Dubrovnik, with more than 1,200 islands offshore.' },
    { name: 'Kornati islands', detail: 'A national park of 89 bare limestone islands and islets in a maze of channels.' },
    { name: 'Krka waterfalls', detail: 'A river of travertine cascades that you can see from boardwalks near Šibenik.' },
    { name: 'Istrian hills', detail: 'Truffle woods, vineyards and walled hill towns such as Motovun and Grožnjan.' },
    { name: 'Velebit', detail: 'The longest Croatian mountain range, a limestone wall above the Adriatic with deep pits and caves.' },
    { name: 'Kopački Rit', detail: 'One of Europe’s largest wetlands, a floodplain where the Drava meets the Danube.' },
    { name: 'Slavonian plain', detail: 'Wheat fields, oak forests and villages along the Sava and the Danube in the east.' },
  ],
  climateNormals: {
    city: 'Zagreb (Maksimir)',
    period: '1971–2000',
    source: WIKI_ZAGREB,
    highC: [3.7, 6.8, 11.9, 16.3, 21.5, 24.5, 26.7, 26.3, 22.1, 15.8, 8.9, 4.6],
    lowC: [-3.0, -1.8, 1.6, 5.2, 9.8, 13.0, 14.7, 14.4, 10.8, 6.2, 1.4, -1.7],
    rainMm: [43.2, 38.9, 52.6, 59.3, 72.6, 95.3, 77.4, 92.3, 85.8, 82.9, 80.1, 59.6],
  },
};
