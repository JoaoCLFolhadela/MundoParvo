import type { Geography, Source } from '../../types';

const INE_AREA: Source = {
  name: 'INE, Portugal in Figures 2017',
  url: 'https://www.ine.pt/ine_novidades/PN2017/5',
};

const FACTBOOK: Source = {
  name: 'CIA World Factbook, via IndexMundi',
  url: 'https://www.indexmundi.com/portugal/geography_profile.html',
};

const EU_BLUE: Source = {
  name: 'EU Blue Economy Observatory',
  url: 'https://blue-economy-observatory.ec.europa.eu/country-profiles/portugal_en',
};

const INFOPEDIA_TEJO: Source = {
  name: 'Infopédia (Porto Editora): Rio Tejo',
  url: 'https://www.infopedia.pt/artigos/$rio-tejo',
};

const IPMA_EXTREMES: Source = {
  name: 'IPMA, climate extremes',
  url: 'https://www.ipma.pt/pt/oclima/extremos.clima/?print=true',
};

const IPMA_CLIMATE: Source = {
  name: 'IPMA, climate of mainland Portugal',
  url: 'https://www.ipma.pt/opencms/pt/educativa/tempo.clima',
};

const IPMA_2025: Source = {
  name: 'IPMA annual bulletin, via RTP (Jan 2026)',
  url: 'https://www.rtp.pt/noticias/pais/ano-2025-foi-o-quinto-mais-quente-e-o-terceiro-mais-chuvoso-em-portugal-continental_n1708527',
};

const IPMA_LISBON_9120: Source = {
  name: 'IPMA climate normals 1991–2020, Lisboa (Gago Coutinho)',
  url: 'https://www.ipma.pt/bin/file.data/climate-normal/cn_91-20_LISBOA_GAGO_COUTINHO.pdf',
};

const PORDATA_FOREST: Source = {
  name: 'Eurostat via PORDATA',
  url: 'https://www.pordata.pt/en/europe/forest+area+in+the+total+area+of+the+country+(percentage)-3626',
};


const IFN6_DN: Source = {
  name: '6th National Forest Inventory, via Diário de Notícias / Lusa',
  url: 'https://www.dn.pt/lusa/interior/sobreiro-e-azinheira-ocupam-a-maior-area-de-floresta-em-portugal---inventario-11056705.html',
};


const APREN_2025: Source = {
  name: 'APREN, 2025 electricity review (Jan 2026)',
  url: 'https://www.apren.pt/wp-content/uploads/2026/01/PR-APREN-Analise-2025.pdf',
};

const EUROSTAT_PROTECTED: Source = {
  name: 'Eurostat, protected areas (env_bio4), 2024',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/env_bio4/default/table',
};
const EMAPS_2025: Source = {
  name: 'Electricity Maps, grid review 2025: Portugal',
  url: 'https://www.electricitymaps.com/grid-in-review-2025/portugal',
};

export const geography: Geography = {
  sections: [
    {
      title: 'Territory',
      intro:
        'A strip of the Iberian Atlantic coast plus two mid-ocean archipelagos, the Azores and Madeira. Small on land, huge at sea.',
      stats: [
        {
          label: 'Total area',
          indicator: 'area',
          value: '92,226 km²',
          confidence: 'official',
          note: '92,225.61 km²: mainland 89,102.14, Azores 2,321.96, Madeira 801.51. The islands make 3.4% of the total.',
          source: INE_AREA,
        },
        {
          label: 'Neighbours',
          value: '1 country',
          confidence: 'official',
          note: 'Spain, on the east and north. Everywhere else is the Atlantic.',
          source: FACTBOOK,
        },
        {
          label: 'Land border',
          value: '1,224 km',
          confidence: 'estimate',
          note: 'Only one neighbour: Spain. One of the oldest stable borders in Europe.',
          source: FACTBOOK,
        },
        {
          label: 'Coastline',
          value: '1,793 km',
          confidence: 'estimate',
          note: 'Measured lengths vary a lot with method; the EU Blue Economy Observatory gives about 2,500 km including the islands.',
          source: FACTBOOK,
        },
        {
          label: 'Sea zone (EEZ)',
          value: '1.7 M km²',
          confidence: 'official',
          note: 'About 18 times the land area, one of the largest EEZs in Europe. A continental-shelf claim under UN review could take the sea area under Portuguese jurisdiction to about 4.1 million km².',
          source: EU_BLUE,
        },
        {
          label: 'Highest point',
          value: '2,351 m',
          confidence: 'estimate',
          note: 'Mount Pico (Ponta do Pico), a volcano on Pico island in the Azores. On the mainland: Torre, 1,993 m, the summit plateau of the Serra da Estrela.',
          source: FACTBOOK,
        },
        {
          label: 'Lowest point',
          value: '0 m',
          confidence: 'estimate',
          note: 'The Atlantic Ocean.',
          source: FACTBOOK,
        },
        {
          label: 'Longest river',
          value: 'Tagus, 1,009 km',
          confidence: 'estimate',
          note: 'Total length, most of it in Spain. It reaches the sea at Lisbon; 24,900 km² of its 79,800 km² basin lies in Portugal.',
          source: INFOPEDIA_TEJO,
        },
      ],
    },
    {
      title: 'Climate',
      intro:
        'Mediterranean with an Atlantic twist: wet, green north; hot, dry south; mild oceanic islands.',
      stats: [
        {
          label: 'Köppen type',
          value: 'Csa / Csb',
          confidence: 'official',
          note: 'Dry-summer Mediterranean: hot summers (Csa) in the south and interior, warm summers (Csb) in the north and along the west coast. The Azores are mostly temperate oceanic (Cfb), wet all year; Madeira is subtropical-Mediterranean.',
          source: IPMA_CLIMATE,
        },
        {
          label: 'Mean temperature',
          value: '16.5 °C',
          year: '2025',
          confidence: 'official',
          note: 'Mainland: 16.47 °C, +0.81 °C above the 1991–2020 normal; 5th warmest year since 1931. Yearly means run from 7 °C in the high interior north to 18 °C on the southern coast.',
          source: IPMA_2025,
        },
        {
          label: 'Rainfall',
          value: '1,065 mm',
          year: '2025',
          confidence: 'official',
          note: 'Mainland: 245 mm above the 1991–2020 normal of about 819 mm; 3rd wettest year since 1931. A normal year brings 1,147 mm to Porto and 455 mm to Faro.',
          source: IPMA_2025,
        },
        {
          label: 'Record high',
          value: '47.3 °C',
          year: '2003',
          confidence: 'official',
          note: 'Amareleja (Alentejo), 1 August 2003. In June 2025 Mora hit 46.6 °C, a June record.',
          source: IPMA_EXTREMES,
        },
        {
          label: 'Record low',
          value: '−16.0 °C',
          confidence: 'official',
          note: 'Penhas da Saúde (Serra da Estrela), February 1954 and 1956.',
          source: IPMA_EXTREMES,
        },
        {
          label: 'Main hazard',
          value: 'Wildfires',
          year: '2025',
          confidence: 'estimate',
          note: 'About 270,000 ha burned in 2025 (preliminary, to 30 November), the 4th worst year this century. Hot, dry summers make fires a yearly threat.',
          source: {
            name: 'Diário de Notícias (Dec 2025)',
            url: 'https://www.dn.pt/sociedade/mesmo-com-menos-fogos-2025-foi-o-quarto-pior-ano-deste-sculo-em-rea-ardida',
          },
        },
      ],
    },
    {
      title: 'Terrain',
      intro:
        'The Tagus splits the country: mountains and high plateaus to the north, rolling plains to the south.',
      stats: [
        {
          label: 'Mean elevation',
          value: '372 m',
          confidence: 'estimate',
          source: FACTBOOK,
        },
      ],
      items: [
        { name: 'Serra da Estrela', detail: 'Highest mainland range, glacial valleys, the only ski slopes in Portugal.' },
        { name: 'Peneda-Gerês', detail: 'Granite massifs on the Spanish border; the only national park.' },
        { name: 'Marão & Alvão', detail: 'Ranges that cut the humid coast off from dry Trás-os-Montes.' },
        { name: 'Serra de Monchique', detail: 'Wooded hills shielding the Algarve from the north.' },
        { name: 'Alentejo peneplain', detail: 'Low, wide plains of wheat, cork oak and olive groves.' },
        { name: 'Douro valley', detail: 'Steep schist slopes terraced for the vines of port wine.' },
      ],
    },
    {
      title: 'Land & resources',
      stats: [
        {
          label: 'Forest cover',
          indicator: 'forest',
          value: '36.3%',
          year: '2023',
          confidence: 'official',
          note: 'Share of total area. Forest is the main land use on the mainland.',
          source: PORDATA_FOREST,
        },
        {
          label: 'Commonest tree',
          value: 'Eucalyptus',
          year: '2015',
          confidence: 'official',
          note: '844,000 ha, about 26% of mainland forest; it feeds the pulp and paper industry. Cork and holm oak together (the montado) cover 1.06 M ha, maritime pine 714,000 ha. 6th National Forest Inventory, reference year 2015.',
          source: IFN6_DN,
        },
        {
          label: 'Agricultural land',
          value: '43%',
          year: '2021',
          confidence: 'estimate',
          note: '43.25% of land area (World Bank / FAO series).',
          source: {
            name: 'World Bank data via TheGlobalEconomy',
            url: 'https://www.theglobaleconomy.com/Portugal/Percent_agricultural_land/',
          },
        },
        {
          label: 'Protected land',
          value: '22.6%',
          year: '2024',
          confidence: 'official',
          note: 'Share of land under Natura 2000 or national protection, counted once. Adding Ramsar sites, biosphere reserves and geoparks: 34.8% of the mainland (Portuguese Government, 2023).',
          source: EUROSTAT_PROTECTED,
        },
        {
          label: 'Renewable electricity',
          value: '75.6%',
          year: '2025',
          confidence: 'official',
          note: 'Share of mainland electricity generation (48.9 TWh). Renewables covered 68% of consumption.',
          source: APREN_2025,
        },
        {
          label: 'Top power source',
          value: 'Wind, 30.3%',
          year: '2025',
          confidence: 'estimate',
          note: 'Share of electricity produced in Portugal. Hydro followed with 27.7%, gas 16.9% and solar 13.8%.',
          source: EMAPS_2025,
        },
      ],
      items: [
        { name: 'Lithium', detail: 'Barroso mine (Boticas) is on the EU Strategic Projects list (2025); possibly Europe’s largest spodumene deposit.' },
        { name: 'Copper & zinc', detail: 'Neves-Corvo in the Iberian Pyrite Belt, one of Europe’s main copper mines.' },
        { name: 'Tungsten', detail: 'Panasqueira, mined for over a century.' },
        { name: 'Marble', detail: 'Estremoz–Borba–Vila Viçosa “Alentejo marble”.' },
        { name: 'Cork', detail: 'World leader; cork exports hit a record €1,232 million in 2023 (APCOR).' },
        { name: 'Sea', detail: 'Fish, salt and a vast seabed under the Azores–Madeira EEZ.' },
      ],
    },
  ],
  landscapes: [
    { name: 'Minho', detail: 'Rain-soaked green hills, vinho verde vineyards, granite villages.' },
    { name: 'Douro Valley', detail: 'Terraced vineyard slopes of port wine; UNESCO World Heritage.' },
    { name: 'Serra da Estrela', detail: 'Granite mountains with glacial valleys and winter snow.' },
    { name: 'Alentejo', detail: 'Endless plains of cork oak, wheat and whitewashed towns.' },
    { name: 'Algarve', detail: 'Golden cliffs and sea caves on the coast, limestone Barrocal hills inland.' },
    { name: 'Azores', detail: 'Nine volcanic islands: crater lakes, hot springs and Mount Pico.' },
    { name: 'Madeira', detail: 'Steep volcanic island with Laurisilva laurel forest, UNESCO World Heritage (1999).' },
  ],
  climateNormals: {
    city: 'Lisbon',
    period: '1991–2020',
    source: IPMA_LISBON_9120,
    highC: [14.4, 15.7, 18.4, 19.9, 22.8, 26.1, 28.3, 29.0, 26.8, 22.6, 17.6, 14.9],
    lowC: [7.8, 8.4, 10.3, 11.8, 14.1, 16.5, 18.0, 18.5, 17.4, 14.9, 11.2, 8.7],
    rainMm: [95.9, 71.2, 66.7, 63.4, 50.7, 13.4, 2.9, 5.0, 35.9, 102.9, 114.6, 100.0],
  },
};
