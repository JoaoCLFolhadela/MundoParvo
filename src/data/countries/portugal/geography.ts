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

const IFN6: Source = {
  name: '6th National Forest Inventory (ICNF), via Portuguese Government',
  url: 'https://portugal.gov.pt/gc21/comunicacao/comunicados/6-inventario-florestal-nacional-esta-concluido',
};

const IFN6_DN: Source = {
  name: '6th National Forest Inventory, via Diário de Notícias / Lusa',
  url: 'https://www.dn.pt/lusa/interior/sobreiro-e-azinheira-ocupam-a-maior-area-de-floresta-em-portugal---inventario-11056705.html',
};

const GOV_PROTECTED: Source = {
  name: 'Portuguese Government (Nov 2023)',
  url: 'https://portugal.gov.pt/gc23/comunicacao/comunicados/portugal-continental-tem-348-da-superficie-terrestre-com-estatuto-de-protecao',
};

const APREN_2025: Source = {
  name: 'APREN, 2025 electricity review (Jan 2026)',
  url: 'https://www.apren.pt/wp-content/uploads/2026/01/PR-APREN-Analise-2025.pdf',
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
          note: '92,225.61 km²: mainland 89,102.14, Azores 2,321.96, Madeira 801.51.',
          source: INE_AREA,
        },
        {
          label: 'Islands share',
          value: '3.4%',
          confidence: 'computed',
          note: '(2,321.96 + 801.51) ÷ 92,225.61 = 3,123.47 km² of islands, about 3.4% of the total.',
        },
        {
          label: 'Coastline',
          value: '1,793 km',
          confidence: 'estimate',
          note: 'Measured lengths vary a lot with method; the EU Blue Economy Observatory gives about 2,500 km including the islands.',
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
          label: 'Exclusive economic zone',
          value: '≈ 1.7 million km²',
          confidence: 'official',
          note: 'About 18 times the land area, one of the largest EEZs in Europe. A continental-shelf claim under UN review could take the sea area under Portuguese jurisdiction to about 4.1 million km².',
          source: EU_BLUE,
        },
        {
          label: 'Highest point',
          value: '2,351 m',
          confidence: 'estimate',
          note: 'Mount Pico (Ponta do Pico), a volcano on Pico island in the Azores.',
          source: FACTBOOK,
        },
        {
          label: 'Highest on the mainland',
          value: '1,993 m',
          confidence: 'estimate',
          note: 'Torre, the summit plateau of the Serra da Estrela.',
          source: {
            name: 'Wikipedia: Torre (Serra da Estrela)',
            url: 'https://en.wikipedia.com/wiki/Torre_(Serra_da_Estrela)',
          },
        },
        {
          label: 'Longest river',
          value: 'Tagus (Tejo), 1,009 km',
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
          label: 'Köppen type (mainland)',
          value: 'Csa / Csb',
          confidence: 'official',
          note: 'Dry-summer Mediterranean: hot summers (Csa) in the south and interior, warm summers (Csb) in the north and along the west coast.',
          source: IPMA_CLIMATE,
        },
        {
          label: 'Köppen type (islands)',
          value: 'Cfb / Csa–Csb',
          confidence: 'estimate',
          note: 'Azores mostly temperate oceanic, wet all year; Madeira subtropical-Mediterranean, Funchal averages 20.0 °C (IPMA 1991–2020).',
        },
        {
          label: 'Mean temperature (mainland)',
          value: '16.5 °C',
          year: '2025',
          confidence: 'official',
          note: '16.47 °C, +0.81 °C above the 1991–2020 normal; 5th warmest year since 1931.',
          source: IPMA_2025,
        },
        {
          label: 'Rainfall, north vs south',
          value: '1,147 mm vs 455 mm',
          year: '1991–2020',
          confidence: 'official',
          note: 'Annual normals for Porto (Pedras Rubras) and Faro. Minho is the wettest region, interior Baixo Alentejo the driest.',
          source: {
            name: 'IPMA climate normals 1991–2020',
            url: 'https://www.ipma.pt/pt/oclima/normais.clima/1991-2020/',
          },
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
          label: 'Burned area',
          value: '≈ 270,000 ha',
          year: '2025',
          confidence: 'estimate',
          note: 'Preliminary, to 30 November. 4th worst year this century; hot, dry summers make wildfires a recurring threat.',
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
        {
          label: 'Mean temperature range',
          value: '≈ 7 °C to 18 °C',
          year: '1961–1990',
          confidence: 'official',
          note: 'Annual mean from the high interior north and centre to the southern coast.',
          source: IPMA_CLIMATE,
        },
      ],
      items: [
        { name: 'Serra da Estrela', detail: 'Highest mainland range, glacial valleys, the only ski slopes in Portugal.' },
        { name: 'Peneda-Gerês', detail: 'Granite massifs on the Spanish border; the only national park.' },
        { name: 'Marão & Alvão', detail: 'Ranges that cut the humid coast off from dry Trás-os-Montes.' },
        { name: 'Serra de Monchique', detail: 'Wooded hills shielding the Algarve from the north.' },
        { name: 'Alentejo peneplain', detail: 'Low, wide plains of wheat, cork oak and olive groves.' },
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
          label: 'Cork & holm oak (montado)',
          value: '1.06 million ha',
          year: '2015',
          confidence: 'official',
          note: 'Largest forest type. Reference year of the 6th National Forest Inventory (published 2019).',
          source: IFN6,
        },
        {
          label: 'Eucalyptus',
          value: '844,000 ha',
          year: '2015',
          confidence: 'official',
          note: 'About 26% of mainland forest; feeds the pulp and paper industry.',
          source: IFN6_DN,
        },
        {
          label: 'Maritime pine',
          value: '714,000 ha',
          year: '2015',
          confidence: 'official',
          note: 'Down on the previous inventory (2010).',
          source: IFN6,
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
          label: 'Protected land (mainland)',
          value: '22.5%',
          year: '2023',
          confidence: 'official',
          note: 'National protected areas plus Natura 2000. Adding Ramsar sites, biosphere reserves and geoparks: 34.8%.',
          source: GOV_PROTECTED,
        },
        {
          label: 'Renewable electricity',
          value: '75.6%',
          year: '2025',
          confidence: 'official',
          note: 'Share of mainland electricity generation (48.9 TWh). Renewables covered 68% of consumption.',
          source: APREN_2025,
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
