import type { Geography, Source } from '../../types';
import { shared } from './shared';

const FACTBOOK: Source = {
  name: 'CIA World Factbook (final edition, Jan 2026): Greece',
  url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/gr.json',
};
const WIKI_GEO: Source = {
  name: 'Wikipedia: Geography of Greece',
  url: 'https://en.wikipedia.org/wiki/Geography_of_Greece',
};
const WIKI_CLIMATE: Source = {
  name: 'Wikipedia: Climate of Greece (downtown Athens, 1991–2020 normals from the Hellenic National Meteorological Service)',
  url: 'https://en.wikipedia.org/wiki/Climate_of_Greece',
};
const EUROSTAT_PROTECTED: Source = {
  name: 'Eurostat, protected areas (env_bio4), 2024',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/env_bio4/default/table',
};
const WIKI_FORESTS: Source = {
  name: 'Wikipedia: Forests of Greece',
  url: 'https://en.wikipedia.org/wiki/Forests_of_Greece',
};
const WIKI_FIRES: Source = {
  name: 'Wikipedia: 2018 Attica wildfires',
  url: 'https://en.wikipedia.org/wiki/2018_Attica_wildfires',
};
const MARINE_REGIONS: Source = {
  name: 'Marine Regions / Flanders Marine Institute: Maritime Boundaries v12, Greek EEZ',
  url: 'https://www.marineregions.org/',
};

export const geography: Geography = {
  sections: [
    {
      title: 'Territory',
      intro:
        'A mountainous peninsula and some 6,000 islands and islets, of which about 227 are inhabited, between the Ionian, Aegean and Mediterranean seas. Four-fifths of the land is hills and mountains.',
      stats: [
        { ...shared['Area'], note: 'World Bank figure; the Factbook gives 131,957 km² (130,647 km² of land). About a fifth of the land is islands.' },
        {
          label: 'Neighbours',
          value: '4 countries',
          confidence: 'official',
          note: 'Albania (212 km), Bulgaria (472 km), North Macedonia (234 km) and Turkey (192 km). Cyprus lies by sea, and Greece shares sea borders with Italy, Libya and Egypt.',
          source: FACTBOOK,
        },
        {
          label: 'Land border',
          value: '1,110 km',
          confidence: 'estimate',
          note: 'Factbook total for the four neighbours. The Evros river forms most of the Turkish border.',
          source: FACTBOOK,
        },
        {
          label: 'Coastline',
          value: '13,676 km',
          confidence: 'estimate',
          note: 'One of the longest coastlines in Europe, more than ten times the land border, because of the islands and deeply cut gulfs. No point in the mainland lies more than about 130 km from the sea.',
          source: FACTBOOK,
        },
        {
          label: 'Sea zone',
          value: '482,995 km²',
          confidence: 'estimate',
          note: 'Area of the exclusive economic zone in the Marine Regions dataset, nearly four times the land area. Greece claims a 6-nautical-mile territorial sea, and its EEZ limits with Turkey and Libya are disputed.',
          source: MARINE_REGIONS,
        },
        {
          label: 'Highest point',
          value: '2,917 m',
          confidence: 'official',
          note: 'Mytikas on Mount Olympus, in the myths the home of the twelve gods.',
          source: FACTBOOK,
        },
        {
          label: 'Lowest point',
          value: '0 m',
          confidence: 'official',
          note: 'The Mediterranean Sea.',
          source: FACTBOOK,
        },
        {
          label: 'Longest river',
          value: 'Haliacmon, 297 km',
          confidence: 'estimate',
          note: 'Flows from the Pindus to the Thermaic Gulf near Thessaloniki, the longest river wholly inside Greece. The Evros (Maritsa) is 480 km in all, but it runs through Bulgaria and forms the border with Turkey.',
          source: WIKI_GEO,
        },
      ],
    },
    {
      title: 'Climate',
      intro:
        'Mediterranean: mild, wet winters and long, hot, dry summers. The mountains of the north and west are cooler and far wetter, and snow is common inland.',
      stats: [
        {
          label: 'Type',
          value: 'Mediterranean, Mountain',
          confidence: 'estimate',
          note: 'Hot-summer Mediterranean on the coasts and islands; semi-arid in the south-east Aegean and Attica; colder, continental and alpine in the north and the high Pindus.',
          source: FACTBOOK,
        },
        {
          label: 'Mean temperature',
          value: '19.2 °C',
          year: '1991–2020',
          confidence: 'computed',
          note: 'Mean of the daily highs (23.3 °C) and lows (15.0 °C) in downtown Athens. Averages across the country run from about 4 °C on the highest peaks to about 22 °C on the south-east islands.',
          source: WIKI_CLIMATE,
        },
        {
          label: 'Rainfall',
          value: '433 mm',
          year: '1991–2020',
          confidence: 'official',
          note: 'Yearly total in downtown Athens, mostly November to March. The west is far wetter, with up to about 2,500 mm in Epirus, and Crete’s dry south-east under 250 mm.',
          source: WIKI_CLIMATE,
        },
        {
          label: 'Record high',
          value: '48.0 °C',
          year: '1977',
          confidence: 'official',
          note: 'Elefsina and Tatoi (Attica), 10 July 1977, among the highest ever recorded in Europe.',
          source: WIKI_CLIMATE,
        },
        {
          label: 'Record low',
          value: '−27.8 °C',
          confidence: 'official',
          note: 'Ptolemaida, the lowest official reading. A sinkhole at Kechroti has recorded −35.3 °C but is not a standard station.',
          source: WIKI_CLIMATE,
        },
        {
          label: 'Main hazard',
          value: 'Wildfires',
          year: '2018',
          confidence: 'official',
          note: 'Fires at Mati near Athens killed 104 people in July 2018, the deadliest in Greek history. Summers are getting hotter and drier, and Greece also faces severe earthquakes: it is the most seismically active country in Europe.',
          source: WIKI_FIRES,
        },
      ],
    },
    {
      title: 'Terrain',
      intro:
        'The Pindus range runs down the western spine of the mainland; the Peloponnese hangs off it, and the Aegean islands are the tops of a drowned mountain range.',
      stats: [
        {
          label: 'Mean elevation',
          value: '498 m',
          confidence: 'estimate',
          source: FACTBOOK,
        },
      ],
      items: [
        { name: 'Pindus range', detail: 'The mountain spine of the mainland, up to 2,637 m, cut by gorges such as Vikos and home to Zagori’s stone villages.' },
        { name: 'Olympus and Macedonian highlands', detail: 'Mount Olympus rises almost straight from the sea; further north are the Rhodope and Pelagonia ranges.' },
        { name: 'Thessalian plain', detail: 'Greece’s largest and most productive lowland, drained by the Pineios, the country’s breadbasket for grain and cotton.' },
        { name: 'Peloponnese', detail: 'A mountainous peninsula cut off from the mainland by the Corinth Canal, with Taygetus at 2,404 m.' },
        { name: 'Aegean islands', detail: 'Cyclades, Dodecanese and Sporades: bare, windy hills with tiny coastal plains.' },
        { name: 'Crete', detail: 'The largest island, a long mountain chain topped by Psiloritis (2,456 m) and the White Mountains.' },
      ],
    },
    {
      title: 'Land & resources',
      stats: [
        { ...shared['Forest cover'] },
        {
          label: 'Commonest tree',
          value: 'Oak',
          confidence: 'estimate',
          note: 'Evergreen and deciduous oaks, with Aleppo pine, Black pine and fir in the mountains, make up the bulk of the forest. No single national ranking was found, hence the estimate; olive trees are the most important cultivated tree.',
          source: WIKI_FORESTS,
        },
        {
          label: 'Agricultural land',
          value: '41.7%',
          year: '2023',
          confidence: 'estimate',
          note: 'Arable land 14.4%, permanent pasture 19.2%, permanent crops 8.0% (olives, grapes, fruit).',
          source: FACTBOOK,
        },
        {
          label: 'Protected land',
          value: '34.7%',
          year: '2024',
          confidence: 'official',
          note: '45,865 km² under Natura 2000 or national protection, counted once: one of the highest shares in the EU.',
          source: EUROSTAT_PROTECTED,
        },
      ],
      items: [
        { name: 'Lignite', detail: 'Brown coal from Western Macedonia and Megalopolis fuelled power for decades, now being phased out.' },
        { name: 'Bauxite', detail: 'Mined near Parnassus and Fokida, the base of Greece’s aluminium industry.' },
        { name: 'Marble', detail: 'Pentelic and Thasos marble built the Parthenon and is still quarried and exported.' },
        { name: 'Olives', detail: 'Greece is among the top olive oil producers and consumes the most per person in the world.' },
        { name: 'Nickel, magnesite and salt', detail: 'Nickel ore in Euboea, magnesite on Euboea and Chalkidiki, salt from coastal pans.' },
        { name: 'Sea', detail: 'Fishing, aquaculture of sea bream and bass, and the largest merchant fleet in the world by capacity owned by Greeks.' },
      ],
    },
  ],
  landscapes: [
    { name: 'Meteora', detail: 'Sandstone pillars crowned with Orthodox monasteries above the Thessalian plain.' },
    { name: 'Santorini caldera', detail: 'A flooded volcanic crater ringed by white villages, formed by the Minoan eruption of about 1600 BC.' },
    { name: 'Mount Olympus', detail: 'The country’s highest peak, a national park of beech and fir with deep gorges.' },
    { name: 'Vikos Gorge', detail: 'A 12 km canyon in Epirus, one of the deepest in the world for its width.' },
    { name: 'Samaria Gorge', detail: 'A 16 km walk through the White Mountains of Crete to the Libyan Sea.' },
    { name: 'Navagio and the Ionian coast', detail: 'Turquoise coves and white cliffs on Zakynthos, and green, wetter islands such as Corfu and Lefkada.' },
    { name: 'Mani', detail: 'A stark, stony peninsula in the southern Peloponnese with fortified tower houses.' },
    { name: 'Lake Prespa and the northern lakes', detail: 'Shared with Albania and North Macedonia, home of pelicans and rare wetland birds.' },
  ],
  climateNormals: {
    city: 'Athens',
    period: '1991–2020',
    source: WIKI_CLIMATE,
    highC: [13.3, 14.2, 17.0, 21.1, 26.5, 31.6, 34.3, 34.3, 30.6, 24.4, 18.9, 14.4],
    lowC: [7.1, 7.3, 9.2, 12.3, 17.0, 21.6, 24.2, 24.4, 20.4, 16.2, 12.2, 8.7],
    rainMm: [55.6, 44.4, 45.6, 27.6, 20.7, 11.6, 10.7, 5.4, 25.8, 38.6, 70.8, 76.3],
  },
};
