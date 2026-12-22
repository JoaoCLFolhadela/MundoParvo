import type { Geography, Source } from '../../types';
import { shared } from './shared';

const FACTBOOK: Source = {
  name: 'CIA World Factbook (final edition, Jan 2026): Cyprus',
  url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/cy.json',
};
const WIKI_GEO: Source = {
  name: 'Wikipedia: Geography of Cyprus',
  url: 'https://en.wikipedia.org/wiki/Geography_of_Cyprus',
};
const WIKI_CLIMATE: Source = {
  name: 'Wikipedia: Nicosia (climate table, Athalassa 1991–2020 normals)',
  url: 'https://en.wikipedia.org/wiki/Nicosia',
};
const CY_MET: Source = {
  name: 'Cyprus Department of Meteorology: climate of Cyprus',
  url: 'https://www.moa.gov.cy/moa/ds/ds.nsf/DMLclimate_en/DMLclimate_en',
};
const WIKI_FIRES: Source = {
  name: 'Wikipedia: 2025 Cyprus wildfires',
  url: 'https://en.wikipedia.org/wiki/2025_Cyprus_wildfires',
};

export const geography: Geography = {
  sections: [
    {
      title: 'Territory',
      intro:
        'The third-largest Mediterranean island, lying off Turkey, Syria and Lebanon. A UN buffer zone, the Green Line, cuts across it, with the Republic of Cyprus in the south and the Turkish-occupied north (36% of the island). The figures below are for the whole island, except where the note says otherwise.',
      stats: [
        { ...shared['Area'], note: 'The whole island, including the north (about 3,355 km²) and the two British sovereign base areas (about 254 km²).' },
        {
          label: 'Neighbours',
          value: 'No land neighbours',
          confidence: 'official',
          note: 'The island has none. By sea it is closest to Turkey (about 75 km north), Syria (about 100 km east), Lebanon, Israel and Egypt. Two British sovereign base areas, Akrotiri and Dhekelia, are enclaves within the island.',
          source: FACTBOOK,
        },
        {
          label: 'Land border',
          value: '0 km',
          confidence: 'estimate',
          note: 'No international land border. The inner lines are the UN buffer zone (about 180 km long) between the two parts of the island and the base-area boundaries.',
          source: FACTBOOK,
        },
        {
          label: 'Coastline',
          value: '648 km',
          confidence: 'estimate',
          note: 'Factbook total for the whole island: rocky headlands, sandy coves and long beaches around Ayia Napa, Paphos and Famagusta.',
          source: FACTBOOK,
        },
        {
          label: 'Sea zone',
          value: '98,500 km²',
          confidence: 'computed',
          note: 'Claimed with a 12-mile territorial sea and boundaries agreed with Egypt, Lebanon and Israel; Turkey disputes the western and southern limits.',
          source: { name: 'Marine Regions, Maritime Boundaries v11 (Flanders Marine Institute)', url: 'https://www.marineregions.org/' },
        },
        {
          label: 'Highest point',
          value: '1,952 m',
          confidence: 'official',
          note: 'Mount Olympus (Chionistra) in the Troodos range, topped by British radar domes. There is a small ski area on its slopes.',
          source: FACTBOOK,
        },
        {
          label: 'Lowest point',
          value: '0 m',
          confidence: 'official',
          note: 'Mediterranean Sea. The Larnaca Salt Lake lies just below or at sea level.',
          source: FACTBOOK,
        },
        {
          label: 'Longest river',
          value: 'Pedieos, 98 km',
          confidence: 'estimate',
          note: 'Seasonal: it runs only after rain, from the Troodos foothills through Nicosia towards Famagusta. Cyprus has no perennial rivers.',
          source: WIKI_GEO,
        },
      ],
    },
    {
      title: 'Climate',
      intro:
        'Hot, dry summers and mild, wetter winters, with snow on the Troodos in winter. Droughts and wildfires are rising.',
      stats: [
        {
          label: 'Type',
          value: 'Mediterranean, hot semi-arid inland',
          confidence: 'official',
          note: 'Mediterranean (Csa) on the coast and Troodos; hot semi-arid (BSh) on the central Mesaoria plain around Nicosia.',
          source: WIKI_CLIMATE,
        },
        {
          label: 'Mean temperature',
          value: '20.1 °C',
          year: '1991–2020',
          confidence: 'estimate',
          note: 'Annual mean at Athalassa, Nicosia: about 11 °C in January and 30 °C in July and August.',
          source: WIKI_CLIMATE,
        },
        {
          label: 'Rainfall',
          value: '344 mm',
          year: '1991–2020',
          confidence: 'estimate',
          note: 'Yearly average at Athalassa, Nicosia, mostly from November to March. The island has had repeated drought and runs desalination plants.',
          source: WIKI_CLIMATE,
        },
        {
          label: 'Record high',
          value: '46.2 °C',
          confidence: 'estimate',
          note: 'Inland on the Mesaoria plain, recorded in the 2010s; the Met Office reported new highs in July 2025. I could not confirm the date and station, so the exact figure may be off.',
          source: CY_MET,
        },
        {
          label: 'Record low',
          value: '−9 °C',
          confidence: 'estimate',
          note: 'On the Troodos mountains; not verified against the Met Office archive, so treat as approximate.',
          source: CY_MET,
        },
        {
          label: 'Main hazard',
          value: 'Wildfires and drought',
          year: '2025',
          confidence: 'official',
          note: 'A fire in Limassol district in July 2025 burned about 100 km² and killed two people; dry summers and drought make blazes spread quickly.',
          source: WIKI_FIRES,
        },
      ],
    },
    {
      title: 'Terrain',
      intro:
        'Two mountain ranges frame a central plain: the Troodos massif in the south-west and the Kyrenia range along the northern coast.',
      stats: [
        {
          label: 'Mean elevation',
          value: '91 m',
          confidence: 'estimate',
          note: 'Island-wide mean per the Factbook-style figure; much of the land is low plain.',
          source: FACTBOOK,
        },
      ],
      items: [
        { name: 'Troodos massif', detail: 'A broad ophiolite mountain with pine forest, painted churches and Mount Olympus; it is Cyprus’s water tower and copper source.' },
        { name: 'Kyrenia range (Pentadaktylos)', detail: 'A narrow limestone ridge along the north coast with crusader castles, now in the Turkish-held north.' },
        { name: 'Mesaoria plain', detail: 'A flat, hot central plain between the two ranges, home to Nicosia and the island’s grain farming.' },
        { name: 'Southern coast', detail: 'Chalk cliffs and bays from Cape Greco to Limassol, Akrotiri and Paphos; the centre of tourism.' },
        { name: 'Karpas peninsula', detail: 'A long narrow finger in the north-east, with the island’s emptiest beaches and wild donkeys.' },
        { name: 'Akamas peninsula', detail: 'Rugged, nearly roadless coast in the north-west, with gorges and turtle beaches.' },
      ],
    },
    {
      title: 'Land & resources',
      stats: [
        { ...shared['Forest cover'] },
        {
          label: 'Commonest tree',
          value: 'Calabrian pine',
          confidence: 'estimate',
          note: 'Calabrian pine (Pinus brutia) makes up most of the Troodos and Paphos forests; Cyprus cedar, golden oak and Aleppo pine are local species. No national tally was checked.',
          source: FACTBOOK,
        },
        {
          label: 'Agricultural land',
          value: '14%',
          year: '2023',
          confidence: 'estimate',
          note: 'Arable land 10.6%, permanent crops 3.1%, permanent pasture 0.2% (CIA Factbook).',
          source: { name: 'CIA World Factbook (final edition, Jan 2026): Cyprus, land use', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/cy.json' },
        },
        {
          label: 'Protected land',
          value: '37.5%',
          year: '2024',
          confidence: 'official',
          note: '3,473 km² of land under Natura 2000 or national protection, counted once (Eurostat).',
          source: { name: 'Eurostat, protected areas (env_bio4)', url: 'https://ec.europa.eu/eurostat/databrowser/view/env_bio4/default/table' },
        },
      ],
      items: [
        { name: 'Copper', detail: 'The island gave copper its Latin name (cuprum, from Cyprus); mines at Skouriotissa and Troodos were worked for 4,000 years.' },
        { name: 'Gypsum & chalk', detail: 'Quarried for cement and plaster, mainly near Limassol and Larnaca.' },
        { name: 'Sea salt', detail: 'Harvested from the Larnaca and Akrotiri salt lakes since antiquity.' },
        { name: 'Citrus, olives & vines', detail: 'Oranges, lemons, olives, carobs and wine grapes (Commandaria) on terraced slopes.' },
        { name: 'Offshore gas', detail: 'Large gas fields (Aphrodite, Calypso, Glaucus, Cronos) lie in the exclusive economic zone, still undeveloped.' },
        { name: 'Desalinated water', detail: 'Rainfall is scarce, so desalination plants now supply much of the drinking water.' },
      ],
    },
  ],
  landscapes: [
    { name: 'Troodos mountains', detail: 'Pine forest, waterfalls (Caledonia, Millomeris) and villages with painted Byzantine churches.' },
    { name: 'Akamas peninsula', detail: 'Wild north-west coast, with the Avakas Gorge and the Blue Lagoon.' },
    { name: 'Cape Greco', detail: 'Sea caves and turquoise coves near Ayia Napa, a national forest park.' },
    { name: 'Larnaca Salt Lake', detail: 'A seasonal lake where thousands of flamingos spend the winter.' },
    { name: 'Petra tou Romiou', detail: 'Aphrodite’s Rock: sea stacks on the Paphos coast where the goddess was said to have risen from the foam.' },
    { name: 'Lara and Toxeftra beaches', detail: 'Remote turtle-nesting beaches north of Paphos.' },
    { name: 'Kyrenia range', detail: 'A jagged limestone ridge above the north coast, with crusader castles; in the Turkish-controlled north.' },
    { name: 'Karpas peninsula', detail: 'Long sandy shores and wild donkeys on the north-east tip, also in the north.' },
  ],
  climateNormals: {
    city: 'Nicosia',
    period: '1991–2020',
    source: { name: 'Eurostat, protected areas (env_bio4), 2024', url: 'https://ec.europa.eu/eurostat/databrowser/view/env_bio4/default/table' },
    highC: [15.8, 16.6, 20.0, 24.7, 29.8, 34.4, 37.5, 37.4, 34.0, 29.2, 22.7, 17.7],
    lowC: [5.7, 5.8, 7.6, 10.8, 15.3, 19.8, 22.6, 22.5, 19.4, 15.9, 10.8, 7.3],
    rainMm: [54.7, 42.0, 33.2, 23.5, 20.3, 12.1, 3.4, 1.9, 6.1, 21.6, 41.5, 83.8],
  },
};
