import type { Geography, Source } from '../../types';
import { shared } from './shared';

const FACTBOOK: Source = {
  name: 'CIA World Factbook (final edition, Jan 2026)',
  url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/bk.json',
};
const WIKI_GEOGRAPHY: Source = {
  name: 'Wikipedia: Geography of Bosnia and Herzegovina',
  url: 'https://en.wikipedia.org/wiki/Geography_of_Bosnia_and_Herzegovina',
};
const WIKI_SARAJEVO: Source = {
  name: 'Wikipedia: Sarajevo (climate table, 1991–2020 normals)',
  url: 'https://en.wikipedia.org/wiki/Sarajevo',
};
const WB_LAND: Source = {
  name: 'World Bank (AG.LND.AGRI.ZS, ER.LND.PTLD.ZS)',
  url: 'https://data.worldbank.org/country/bosnia-and-herzegovina',
};
const EEZ: Source = {
  name: 'Sea Around Us / Marine Regions, exclusive economic zones',
  url: 'https://www.marineregions.org/',
};

export const geography: Geography = {
  sections: [
    {
      title: 'Territory',
      intro:
        'A mostly mountainous country in the western Balkans, with a hilly north along the Sava river, the Dinaric Alps through the centre and a Mediterranean-style south in Herzegovina. Almost landlocked: it reaches the Adriatic at a 20 km strip near Neum, with Croatian land on both sides.',
      stats: [
        { ...shared['Area'], note: 'About 51% lies in the Federation of Bosnia and Herzegovina and 49% in Republika Srpska; the small Brčko District in the north (about 493 km²) is shared by both and belongs to neither.' },
        {
          label: 'Neighbours',
          value: '3 countries',
          confidence: 'official',
          note: 'Croatia 956 km, Serbia 345 km and Montenegro 242 km. The border with Croatia is the longest in the country and the Sava forms much of the northern part of it.',
          source: FACTBOOK,
        },
        {
          label: 'Land border',
          value: '1,543 km',
          confidence: 'estimate',
          note: 'Total with all three neighbours. Factbook figure.',
          source: FACTBOOK,
        },
        {
          label: 'Coastline',
          value: '20 km',
          confidence: 'estimate',
          note: 'The Neum corridor on the Adriatic, which splits Croatia\'s Dubrovnik region from the rest of the country. Factbook figure. The Pelješac Bridge (2022) now links the two parts of Croatia without crossing it.',
          source: FACTBOOK,
        },
        {
          label: 'Sea zone',
          value: 'Small, shared with Croatia',
          confidence: 'estimate',
          note: 'Neum\'s waters are enclosed by Croatia\'s, so the claim is very small. The Factbook gives no maritime claims.',
          source: EEZ,
        },
        {
          label: 'Highest point',
          value: '2,386 m',
          confidence: 'official',
          note: 'Maglić, on the border with Montenegro, in Sutjeska National Park.',
          source: FACTBOOK,
        },
        {
          label: 'Lowest point',
          value: '0 m',
          confidence: 'official',
          note: 'The Adriatic Sea at Neum. The lowest inland point lies on the Sava in the far north.',
          source: FACTBOOK,
        },
        {
          label: 'Longest river',
          value: 'Sava, 945 km',
          confidence: 'estimate',
          note: 'Total length of the Sava, which forms the northern border for about 330 km. The longest river wholly in the country is the Bosna, about 270 km. The Neretva, Drina, Una and Vrbas are the other main rivers.',
          source: WIKI_GEOGRAPHY,
        },
      ],
    },
    {
      title: 'Climate',
      intro:
        'Continental in the north and centre (hot summers, cold snowy winters), mountain climate on the high plateaus, and a mild, wetter Mediterranean climate in Herzegovina and on the coast.',
      stats: [
        {
          label: 'Type',
          value: 'Continental, Mountain, Mediterranean',
          confidence: 'estimate',
          note: 'Humid continental (Dfb) in much of the north and mountains, oceanic (Cfb) around Sarajevo, and hot-summer Mediterranean (Csa) in the Neretva valley around Mostar and on the coast.',
          source: WIKI_GEOGRAPHY,
        },
        {
          label: 'Mean temperature',
          value: '10.9 °C',
          year: '1991–2020',
          confidence: 'computed',
          note: 'Sarajevo (518 m): average of the mean daily maximum (16.4 °C) and minimum (5.4 °C). Banja Luka is warmer at 12.1 °C and Mostar warmest at 14.6 °C (older averages).',
          source: WIKI_SARAJEVO,
        },
        {
          label: 'Rainfall',
          value: '950 mm',
          year: '1991–2020',
          confidence: 'official',
          note: 'Sarajevo. Mostar gets about 1,520 mm and Banja Luka about 1,040 mm; the mountains behind the Adriatic are among the wettest in Europe.',
          source: WIKI_SARAJEVO,
        },
        {
          label: 'Record high',
          value: '46.2 °C',
          confidence: 'estimate',
          note: 'Mostar, the hottest town; the year was not confirmed. Sarajevo\'s own record is 40.0 °C (19 August 1946) and Banja Luka\'s 41.6 °C.',
          source: WIKI_GEOGRAPHY,
        },
        {
          label: 'Record low',
          value: '−26.8 °C',
          confidence: 'estimate',
          note: 'Sarajevo, the lowest value found for a city. Higher mountain stations get colder, but no national record could be checked.',
          source: WIKI_GEOGRAPHY,
        },
        {
          label: 'Main hazard',
          value: 'Earthquakes & floods',
          confidence: 'official',
          note: 'The Factbook names destructive earthquakes. Floods are also severe: in May 2014 the worst floods in a century hit the Sava and Bosna basins, and in October 2024 floods and landslides killed about 20 people around Jablanica.',
          source: FACTBOOK,
        },
      ],
    },
    {
      title: 'Terrain',
      intro:
        'Three belts: the lowlands of the Sava in the north, the Dinaric ranges and plateaus through the middle (the country is about 50% mountain) and the karst highlands and valleys of Herzegovina in the south.',
      stats: [
        {
          label: 'Mean elevation',
          value: '500 m',
          confidence: 'estimate',
          source: FACTBOOK,
        },
      ],
      items: [
        { name: 'Sava lowlands', detail: 'Flat farmland and wetlands along the northern border with Croatia, around Bosanski Brod and Brčko.' },
        { name: 'Central Bosnian mountains', detail: 'Bjelašnica, Igman and Jahorina near Sarajevo, which hosted the 1984 Winter Olympics.' },
        { name: 'Prenj and Čvrsnica', detail: 'Rugged high mountains in Herzegovina, among the wildest in the Dinaric Alps.' },
        { name: 'Maglić and Volujak', detail: 'The highest massif, on the Montenegrin border in Sutjeska National Park.' },
        { name: 'Karst plateaus', detail: 'Limestone poljes, sinkholes and caves in the west and south, such as Livno and Popovo Polje.' },
        { name: 'Neretva valley', detail: 'A warm canyon and delta, with figs, pomegranates and vineyards around Mostar.' },
      ],
    },
    {
      title: 'Land & resources',
      stats: [
        { ...shared['Forest cover'], note: 'Share of land area. Among the most wooded countries in Europe, with dense beech and fir mountain forests.' },
        {
          label: 'Commonest tree',
          value: 'European beech',
          confidence: 'estimate',
          note: 'Beech dominates the mountain forests, mixed with fir and spruce. Its share was not found in a published figure.',
          source: WIKI_GEOGRAPHY,
        },
        {
          label: 'Agricultural land',
          value: '22.4%',
          year: '2024',
          confidence: 'official',
          note: 'Mostly pasture (about 12.8%) and arable land (7.2%), with permanent crops 1.4% (Factbook, 2023).',
          source: WB_LAND,
        },
        {
          label: 'Protected land',
          value: '9.5%',
          year: '2025',
          confidence: 'official',
          note: 'Terrestrial protected areas, including Sutjeska, Kozara and Una national parks and Hutovo Blato.',
          source: WB_LAND,
        },
      ],
      items: [
        { name: 'Coal', detail: 'Brown coal and lignite at Tuzla, Kakanj, Gacko and Ugljevik feed most of the country\'s power.' },
        { name: 'Hydropower', detail: 'Dams on the Neretva, Vrbas and Drina; the second main power source.' },
        { name: 'Iron ore & metals', detail: 'Ore at Ljubija and Vareš, with bauxite, lead, zinc and manganese in smaller quantities.' },
        { name: 'Salt', detail: 'Rock salt from Tuzla, which gives the city its name (tuz means salt).' },
        { name: 'Timber', detail: 'Beech and fir forests supply sawmills and the furniture industry.' },
        { name: 'Water', detail: 'Rivers and springs are plentiful; the Danube basin drains most of the country into the Black Sea.' },
      ],
    },
  ],
  landscapes: [
    { name: 'Neretva canyon & Mostar', detail: 'A turquoise river through a deep gorge, the old town and bridge of Mostar.' },
    { name: 'Kravice waterfalls', detail: 'Wide travertine cascades on the Trebižat river near Ljubuški.' },
    { name: 'Una National Park', detail: 'Emerald river with tufa falls at Štrbački buk and Martin Brod, on the border with Croatia.' },
    { name: 'Sutjeska & Perućica', detail: 'One of Europe\'s last primeval forests, in the oldest national park of the country, beneath Maglić.' },
    { name: 'Jahorina & Bjelašnica', detail: 'The Olympic mountains above Sarajevo, with ski runs and alpine meadows.' },
    { name: 'Hutovo Blato', detail: 'A wetland of lakes and reeds near the Neretva delta, a bird sanctuary with over 240 species.' },
    { name: 'Blidinje Nature Park', detail: 'A high alpine lake and plateau in the Dinaric Alps beneath Čvrsnica.' },
  ],
  climateNormals: {
    city: 'Sarajevo',
    period: '1991–2020',
    source: WIKI_SARAJEVO,
    highC: [4.1, 6.6, 11.5, 16.5, 21.4, 25.4, 27.8, 28.3, 22.5, 17.3, 10.6, 4.3],
    lowC: [-2.9, -1.9, 1.4, 5.1, 9.0, 12.6, 14.2, 14.3, 10.4, 6.5, 2.8, -1.7],
    rainMm: [68.3, 67.3, 66.7, 78.1, 88.7, 87.8, 75.1, 62.9, 89.3, 91.4, 84.9, 89.0],
  },
};
