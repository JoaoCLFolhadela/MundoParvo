import type { Geography, Source } from '../../types';
import { shared } from './shared';

const FACTBOOK: Source = {
  name: 'CIA World Factbook (final edition, Jan 2026): Denmark',
  url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/da.json',
};
const WIKI_GEO: Source = {
  name: 'Wikipedia: Geography of Denmark',
  url: 'https://en.wikipedia.org/wiki/Geography_of_Denmark',
};
const DMI_2025: Source = {
  name: 'DMI (Danish Meteorological Institute): Weather in Denmark, 2025 summary (1991–2020 normals)',
  url: 'https://www.dmi.dk/fileadmin/user_upload/Afrapportering/Aarssammendrag/Sammendrag_2025.pdf',
};
const WIKI_COPENHAGEN: Source = {
  name: 'Wikipedia: Copenhagen, climate table (Copenhagen airport, 1991–2020 normals from DMI)',
  url: 'https://en.wikipedia.org/wiki/Copenhagen',
};
const WIKI_CLIMATE_DK: Source = {
  name: 'Wikipedia: Climate of Denmark',
  url: 'https://en.wikipedia.org/wiki/Climate_of_Denmark',
};
const RECORD_2026: Source = {
  name: 'Asharq Al-Awsat (AFP), quoting DMI: Denmark records hottest day on record at 37°C (27 Jun 2026)',
  url: 'https://english.aawsat.com/node/5289288',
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
        'A low, flat country of one peninsula and over 400 islands, wedged between the North Sea and the Baltic. Nowhere is more than 52 km from the sea. The Kingdom also includes Greenland and the Faroe Islands, which are not counted below.',
      stats: [
        { ...shared['Area'], note: 'Denmark proper, World Bank figure; the Factbook gives 43,094 km² (42,434 km² of land). Greenland (2.17 million km²) and the Faroe Islands (1,393 km²) are separate and excluded.' },
        {
          label: 'Neighbours',
          value: '1 by land (Germany)',
          confidence: 'official',
          note: 'Germany (Schleswig-Holstein) is the only land neighbour. Sweden is across the Øresund, linked by the 16 km Øresund Bridge; Norway lies across the Skagerrak, and Poland and Lithuania across the Baltic. Greenland has a 1.3 km border with Canada on Hans Island, settled in 2022.',
          source: FACTBOOK,
        },
        {
          label: 'Land border',
          value: '68 km',
          confidence: 'estimate',
          note: 'Border with Germany, from Flensburg Fjord to the Wadden Sea. The Factbook lists 140 km, which also counts the Hans Island frontier with Canada and rounding; the Wikipedia figure is used here.',
          source: WIKI_GEO,
        },
        {
          label: 'Coastline',
          value: '7,314 km',
          confidence: 'estimate',
          note: 'Factbook figure including the islands and fjords. The straight “general coastline” is only 1,701 km, and the tidal shoreline is given as 8,750 km, so the number depends on how closely the coast is measured.',
          source: FACTBOOK,
        },
        {
          label: 'Sea zone',
          value: '2.62M km²',
          confidence: 'computed',
          note: 'The whole Kingdom: Greenland and the Faroes make up most of it. Denmark’s own waters are about 106,000 km².',
          source: { name: 'Marine Regions, Maritime Boundaries v11 (Flanders Marine Institute)', url: 'https://www.marineregions.org/' },
        },
        {
          label: 'Highest point',
          value: '171 m',
          confidence: 'estimate',
          note: 'Møllehøj in east Jutland, about 170.9 m. Yding Skovhøj, nearby, is 170.8 m; both sit near Aarhus. Greenland’s Gunnbjørn Fjeld (3,694 m) is not counted.',
          source: FACTBOOK,
        },
        {
          label: 'Lowest point',
          value: '−7 m',
          confidence: 'estimate',
          note: 'Lammefjord, northwest Zealand, reclaimed from the sea in the 1940s and kept dry by drainage. The Factbook value is −7 m.',
          source: FACTBOOK,
        },
        {
          label: 'Longest river',
          value: 'Gudenå, 176 km',
          confidence: 'estimate',
          note: 'Flows from the Tinnet Krat hills to the Randers Fjord. It is a gentle lowland stream, and no Danish river is navigable for large ships. Lakes such as Mossø and Furesø are on its course.',
          source: WIKI_GEO,
        },
      ],
    },
    {
      title: 'Climate',
      intro:
        'Temperate maritime: mild, windy winters and cool summers, with rain through the year. Storms off the North Sea and heat waves in summer are both increasing.',
      stats: [
        {
          label: 'Type',
          value: 'Temperate oceanic',
          confidence: 'estimate',
          note: 'Köppen types Cfb and Cfa meet in Denmark: damp, cloudy and windy, with the sea moderating winter cold.',
          source: WIKI_CLIMATE_DK,
        },
        {
          label: 'Mean temperature',
          value: '8.7 °C',
          year: '1991–2020',
          confidence: 'official',
          note: 'National average from DMI’s 1991–2020 normal. 2025 was far warmer at 9.7 °C. January averages about 1 °C and July about 16.5 °C.',
          source: DMI_2025,
        },
        {
          label: 'Rainfall',
          value: '759 mm',
          year: '1991–2020',
          confidence: 'official',
          note: 'National yearly normal from DMI; 2025 was drier with 687 mm. West Jutland gets more than the east.',
          source: DMI_2025,
        },
        {
          label: 'Record high',
          value: '37.0 °C',
          year: '2026',
          confidence: 'official',
          note: 'Odum, north of Aarhus, 27 June 2026: it beat the 36.4 °C of August 1975 and, an hour earlier the same day, a reading of 36.6 °C north of Odense. Records go back to 1874.',
          source: RECORD_2026,
        },
        {
          label: 'Record low',
          value: '−31.2 °C',
          year: '1982',
          confidence: 'estimate',
          note: 'Recorded in January 1982 according to the Wikipedia climate article; place and date were not checked against DMI.',
          source: WIKI_CLIMATE_DK,
        },
        {
          label: 'Main hazard',
          value: 'Storm floods',
          confidence: 'official',
          note: 'Parts of Jutland and Lolland, behind dikes along the southern and west coasts, flood when a westerly storm drives the sea ashore (the Factbook lists flooding as the main natural hazard). Cloudbursts have also flooded Copenhagen, and sea levels are rising.',
          source: FACTBOOK,
        },
      ],
    },
    {
      title: 'Terrain',
      intro:
        'Flat to gently rolling, shaped by the glaciers of the last ice age: moraine hills in the east and centre, sandy outwash plains in the west.',
      stats: [
        {
          label: 'Mean elevation',
          value: '34 m',
          confidence: 'estimate',
          source: FACTBOOK,
        },
      ],
      items: [
        { name: 'West Jutland coast', detail: 'A straight, sandy North Sea shore of dunes and dikes, with the Wadden Sea tidal flats in the south.' },
        { name: 'Jutland moraine hills', detail: 'The ice-age ridge of east and central Jutland, with Denmark’s highest points near Aarhus.' },
        { name: 'Outwash plains', detail: 'Flat, sandy, heather-covered land west of the ice limit, much of it now farmed or planted.' },
        { name: 'Islands & fjords', detail: 'Zealand, Funen and 440 smaller islands joined by bridges; Limfjorden cuts through northern Jutland.' },
        { name: 'Chalk cliffs', detail: 'Møns Klint and Stevns Klint rise above the Baltic, up to 128 m at Møn.' },
        { name: 'Bornholm', detail: 'A rocky granite island far to the east in the Baltic, unlike the rest of the country.' },
      ],
    },
    {
      title: 'Land & resources',
      stats: [
        { ...shared['Forest cover'] },
        {
          label: 'Commonest tree',
          value: 'Norway spruce',
          confidence: 'estimate',
          note: 'Spruce plantations, much of them Christmas trees and timber, cover the most forest area, followed by beech and oak. Beech is the classic native forest tree. No national forest inventory was checked, hence the estimate.',
          source: WIKI_GEO,
        },
        {
          label: 'Agricultural land',
          value: '65.5%',
          year: '2023',
          confidence: 'estimate',
          note: 'Arable land 59.1%, permanent pasture 5.6%, permanent crops 0.7%: one of the most intensively farmed countries in Europe.',
          source: FACTBOOK,
        },
        {
          label: 'Protected land',
          value: '15.7%',
          year: '2024',
          confidence: 'official',
          note: 'Share of land under Natura 2000 or national protection, counted once (Eurostat). Marine protection is higher.',
          source: EUROSTAT_PROTECTED,
        },
      ],
      items: [
        { name: 'Farmland', detail: 'Two-thirds of the land is farmed, mostly barley, wheat and rapeseed, and feed for pigs and cattle.' },
        { name: 'Oil & gas', detail: 'North Sea fields off Esbjerg, such as Tyra, produce oil and gas; production is being wound down.' },
        { name: 'Wind', detail: 'Steady North Sea winds power Denmark’s offshore and onshore wind farms.' },
        { name: 'Chalk & limestone', detail: 'Quarried at Aalborg and Stevns for cement, one of Denmark’s main industrial minerals.' },
        { name: 'Sand & gravel', detail: 'Dredged from the seabed and glacial deposits for construction and for beach nourishment.' },
        { name: 'Fish', detail: 'Fishing from Skagen and Esbjerg in the North Sea and Skagerrak, plus fish farming.' },
      ],
    },
  ],
  landscapes: [
    { name: 'Møns Klint', detail: 'White chalk cliffs up to 128 m high over the Baltic, with beech forest on top.' },
    { name: 'Wadden Sea', detail: 'Tidal flats on the southwest coast, a World Heritage site and one of the world’s largest migratory-bird stops.' },
    { name: 'Rubjerg Knude', detail: 'A huge shifting dune on the North Sea coast, long topped by a lighthouse now moved inland.' },
    { name: 'Skagen Odde', detail: 'The sandy tip of Jutland where the North Sea and the Baltic meet, with the Råbjerg Mile migrating dune.' },
    { name: 'Lake District', detail: 'Hills and lakes around Silkeborg, Denmark’s highest ground and the Gudenå river’s course.' },
    { name: 'Bornholm', detail: 'A rocky island of granite cliffs and forest in the Baltic, with the Hammershus ruins.' },
    { name: 'Thy National Park', detail: 'Dunes, heath and pine on the North Sea coast, Denmark’s first national park (2008).' },
    { name: 'Danish archipelago', detail: 'Hundreds of small islands in the south, such as Ærø and Langeland, linked by ferries and bridges.' },
  ],
  climateNormals: {
    city: 'Copenhagen (airport)',
    period: '1991–2020',
    source: WIKI_COPENHAGEN,
    highC: [3.3, 3.4, 6.3, 11.3, 15.8, 19.2, 22.7, 21.4, 17.4, 12.2, 7.6, 4.6],
    lowC: [0.7, 0.8, 1.7, 4.0, 7.9, 11.7, 14.0, 14.0, 11.0, 7.2, 3.7, 1.8],
    rainMm: [37.3, 22.7, 35.0, 32.5, 40.5, 50.0, 51.4, 50.1, 58.9, 50.2, 48.0, 46.0],
  },
};
