import type { StatSection, Source } from '../../types';
import { POWER_SOURCES } from '../../energy';

const EUROSTAT_GDP: Source = {
  name: 'Eurostat, GDP and main components (nama_10_gdp), 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/nama_10_gdp/default/table',
};
const EUROSTAT_GDP_PC: Source = {
  name: 'Eurostat, GDP per capita (nama_10_pc), 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/nama_10_pc/default/table',
};
const EUROSTAT_UNEMP: Source = {
  name: 'Eurostat, unemployment rate by sex and age (une_rt_a), 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/une_rt_a/default/table',
};
const EUROSTAT_HICP: Source = {
  name: 'Eurostat, HICP annual average rate of change (prc_hicp_aind), 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/prc_hicp_aind/default/table',
};
const EUROSTAT_GOV: Source = {
  name: 'Eurostat, government deficit and debt (gov_10dd_edpt1), 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/gov_10dd_edpt1/default/table',
};
const FITCH_2025: Source = {
  name: 'Fitch Ratings via Austrian Federal Financing Agency (Jun 2025)',
  url: 'https://www.oebfa.at/dam/jcr:94a0ac09-3d44-4095-a35d-e8d6779d90bd/Fitch_Republic%20of%20Austria_6Jun2025.pdf',
};
const EUROSTAT_GVA_2025: Source = {
  name: 'Eurostat, value added by industry (nama_10_a10), 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/nama_10_a10/default/table',
};
const EUROSTAT_TRADE_2025: Source = {
  name: 'Eurostat, international trade in goods by SITC section (ext_lt_intratrd), 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/ext_lt_intratrd/default/table',
};
const EUROSTAT_SIZE_2024: Source = {
  name: 'Eurostat, business economy by firm size (sbs_sc_ovw), 2024',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/sbs_sc_ovw/default/table',
};

const SECTOR_COLORS = {
  farming: '#6f7a5a', industry: '#8c3b2e', construction: '#a8a27a',
  trade: '#c98b3a', state: '#4f6b7a', other: '#9a7f6a',
};

const OWID_ENERGY: Source = {
  name: 'Our World in Data energy dataset (Ember, Energy Institute)',
  url: 'https://github.com/owid/energy-data',
};
const GND: Source = {
  name: 'GeoNuclearData (from IAEA PRIS)',
  url: 'https://github.com/cristianst85/GeoNuclearData',
};

/** Power source inks, the same as the map's Energy layers */
const POWER = Object.fromEntries(POWER_SOURCES.map((p) => [p.id, p.colour])) as Record<(typeof POWER_SOURCES)[number]['id'], string>;

export const economy: StatSection[] = [
  {
    title: 'Treasury',
    stats: [
      {
        label: 'GDP (nominal)', indicator: 'gdp',
        value: '€518 bn',
        year: '2025',
        confidence: 'official',
        note: '€518,196 million at current prices (Eurostat, national accounts of Statistics Austria).',
        source: EUROSTAT_GDP,
      },
      {
        label: 'GDP per person', indicator: 'gdpPerCapita',
        value: '€56,300',
        year: '2025',
        confidence: 'official',
        note: 'Eurostat figure at current prices per inhabitant.',
        source: EUROSTAT_GDP_PC,
      },
      {
        label: 'Real GDP growth', indicator: 'gdpGrowth',
        value: '+0.7%',
        year: '2025',
        confidence: 'official',
        note: 'Volume change on 2024, after two years of contraction in 2023 and 2024.',
        source: EUROSTAT_GDP,
      },
      {
        label: 'Unemployment', indicator: 'unemployment',
        value: '5.7%',
        year: '2025',
        confidence: 'official',
        note: 'International (ILO) measure, ages 15–74. The national register of the Public Employment Service (AMS) counts jobless people differently and gives a higher rate.',
        source: EUROSTAT_UNEMP,
      },
      {
        label: 'Inflation (CPI)', indicator: 'inflation',
        value: '3.6%',
        year: '2025',
        confidence: 'official',
        note: 'Yearly average of the harmonised index (HICP); well above the euro-area average, driven by services and food.',
        source: EUROSTAT_HICP,
      },
      {
        label: 'Exports', indicator: 'exports',
        value: '54.9% of GDP',
        year: '2025',
        confidence: 'computed',
        note: 'Goods and services: €284,344 million ÷ GDP of €518,196 million. Goods alone were €196.6 bn.',
        source: EUROSTAT_GDP,
      },
      {
        label: 'Public debt', indicator: 'debt',
        value: '80.7% of GDP',
        year: '2025',
        confidence: 'official',
        note: '€418.4 billion of general government debt (Maastricht definition).',
        source: EUROSTAT_GOV,
      },
      {
        label: 'Budget balance',
        value: '−4.1% deficit',
        year: '2025',
        confidence: 'official',
        note: 'A deficit of €21.4 bn. Above the EU 3% limit, so Austria is under the EU excessive deficit procedure.',
        source: EUROSTAT_GOV,
      },
      {
        label: 'Credit rating (Fitch)',
        value: 'AA',
        year: '2025',
        confidence: 'official',
        note: 'Cut from AA+ on 6 June 2025 with a stable outlook, over budget slippage and weak growth. No later Fitch action was found.',
        source: FITCH_2025,
      },
      { label: 'Currency', value: 'Euro (€)', note: 'Since 1999 (cash from 2002); the Austrian schilling before.', confidence: 'official' },
    ],
  },
  {
    title: 'Industry & trade',
    stats: [],
    bars: [
      {
        title: 'What it makes',
        pie: true,
        year: '2025',
        confidence: 'computed',
        source: EUROSTAT_GVA_2025,
        note: '€463.1 bn of value added. Other: property 9.8%, business services 10.0%, finance 4.7%, information 4.1%, arts and other services 2.7%.',
        segments: [
          { label: 'Farming & fishing', value: 1.4, color: SECTOR_COLORS.farming },
          { label: 'Industry & energy', value: 20.3, color: SECTOR_COLORS.industry },
          { label: 'Construction', value: 6.2, color: SECTOR_COLORS.construction },
          { label: 'Trade, transport & tourism', value: 21.0, color: SECTOR_COLORS.trade },
          { label: 'State, schools & health', value: 19.7, color: SECTOR_COLORS.state },
          { label: 'Finance, property & other', value: 31.4, color: SECTOR_COLORS.other },
        ],
      },
      {
        title: 'What it exports',
        pie: true,
        year: '2025',
        confidence: 'computed',
        source: EUROSTAT_TRADE_2025,
        note: '€196.6 bn of goods, by SITC section. Machinery and vehicles include engines, machines and electrical goods. "Other" is raw materials, fuels and the rest.',
        segments: [
          { label: 'Machinery & vehicles', value: 38.5, color: '#8c3b2e' },
          { label: 'Metals & other manufactures', value: 29.9, color: '#c98b3a' },
          { label: 'Chemicals & medicines', value: 15.2, color: '#6f7a5a' },
          { label: 'Food & drink', value: 8.7, color: '#a8a27a' },
          { label: 'Other', value: 7.7, color: '#d8cdb0' },
        ],
      },
    ],
  },
  {
    title: 'Energy',
    stats: [
      {
        label: 'Power produced', indicator: 'power',
        value: '78.5 TWh',
        year: '2024',
        confidence: 'official',
        note: 'Electricity generated in Austria. 2025: 73.2 TWh, a dry year for hydro.',
        source: OWID_ENERGY,
      },
      {
        label: 'Power per person', indicator: 'powerPerPerson',
        value: '8,603 kWh',
        year: '2024',
        confidence: 'computed',
        note: 'Electricity generated divided by residents.',
        source: OWID_ENERGY,
      },
      {
        label: 'Renewable electricity', indicator: 'renewableShare',
        value: '86.2%',
        year: '2024',
        confidence: 'official',
        note: 'Share of electricity generated. 2025: 83.6%.',
        source: OWID_ENERGY,
      },
      {
        label: 'Energy use per person', indicator: 'energyPerPerson',
        value: '45,208 kWh',
        year: '2024',
        confidence: 'computed',
        note: 'All primary energy (power, heating, transport fuel), divided by residents.',
        source: OWID_ENERGY,
      },
      {
        label: 'Top power source',
        value: 'Hydro, 58.3%',
        year: '2024',
        confidence: 'official',
        note: 'Run-of-river plants on the Danube and storage dams in the Alps. Wind followed with 11.6%, then solar 10.4% and gas 9.6%. There has been no coal power since 2020.',
        source: OWID_ENERGY,
      },
      {
        label: 'Nuclear reactors',
        value: 'None',
        year: '2026',
        confidence: 'official',
        note: 'The Zwentendorf plant was finished in 1978 but never started: a referendum that year voted against it. A 1999 law bans nuclear power.',
        source: GND,
      },
      {
        label: 'Power imports',
        value: 'Net exporter',
        year: '2024',
        confidence: 'computed',
        note: 'Net exports of 6.8 TWh in 2024 (9% of use). In 2025 Austria was a net importer of 2.6 TWh, 3.5% of the 75.8 TWh used.',
        source: OWID_ENERGY,
      },
    ],
    bars: [
      {
        title: 'Where power comes from',
        pie: true,
        year: '2024',
        confidence: 'official',
        source: OWID_ENERGY,
        note: 'Share of electricity generated, by source.',
        segments: [
          { label: 'Hydro', value: 58.2, color: POWER.hydro },
          { label: 'Wind', value: 11.6, color: POWER.wind },
          { label: 'Solar', value: 10.4, color: POWER.solar },
          { label: 'Gas', value: 9.6, color: POWER.gas },
          { label: 'Bioenergy', value: 6.0, color: POWER.bio },
          { label: 'Oil', value: 4.2, color: POWER.oil },
        ],
      },
    ],
  },
  {
    title: 'Great companies',
    companies: [
      {
        name: 'OMV', initials: 'OMV', color: '#00a0a0', sector: 'Oil, gas & chemicals',
        figure: '€24.3 bn', figureLabel: 'sales 2025', detail: 'Vienna; owns Borealis and Petrom; profit €1.5 bn',
        note: 'Sales worldwide are 4.7% of GDP in size, mostly earned abroad. Net income €1.52 bn (2025 annual report).',
        confidence: 'official', sourceName: 'OMV annual report 2025',
      },
      {
        name: 'Strabag', initials: 'S', color: '#f2a900', sector: 'Construction',
        figure: '€17.4 bn', figureLabel: 'output 2024', detail: 'Vienna; building and civil works across Europe',
        note: 'Latest figure found is the 2024 annual report (net income €828 million); 3.4% of 2025 GDP in size.',
        confidence: 'official', sourceName: 'Strabag annual report 2024',
      },
      {
        name: 'voestalpine', initials: 'V', color: '#0a5aa0', sector: 'Steel & technology',
        figure: '€15.1 bn', figureLabel: 'revenue 2025/26', detail: 'Linz; special steels, rails, car parts',
        note: 'Business year to March 2026; 2.9% of GDP in size. Operating profit €676 million, net income €425 million.',
        confidence: 'official', sourceName: 'voestalpine annual report 2025/26',
      },
      {
        name: 'Red Bull', initials: 'RB', color: '#1e3a8a', sector: 'Drinks',
        figure: '€12.2 bn', figureLabel: 'revenue 2025', detail: 'Fuschl am See; energy drinks, plus F1 and football teams',
        note: 'Company-published turnover, 2.4% of GDP in size, almost all earned abroad.',
        confidence: 'estimate', sourceName: 'Red Bull company announcement (via Wikipedia)',
      },
      {
        name: 'Wienerberger', initials: 'W', color: '#c0392b', sector: 'Building materials',
        figure: '€4.6 bn', figureLabel: 'revenue 2025', detail: 'Vienna; world No. 1 in bricks; net income €166 million',
        note: 'Listed here as the fifth firm with a verified 2025 figure. Larger groups exist, notably the banks (Erste, Raiffeisen) and the retailers (Rewe, Spar), but no comparable 2025 sales figure was found.',
        confidence: 'official', sourceName: 'Wienerberger 2025 results',
      },
    ],
    shareTitle: 'Their share of the economy',
    intro:
      'How much of the economy the biggest firms account for. Sales are not value added, so they can rival GDP.',
    bars: [
      {
        title: 'Who makes the business economy',
        year: '2024',
        confidence: 'official',
        source: EUROSTAT_SIZE_2024,
        note: 'Share of value added in the business economy by firm size (people employed): €309.1 bn in all. Micro firms have under 10 people.',
        segments: [
          { label: 'Large (250+)', value: 44.8, color: '#8c3b2e' },
          { label: 'Medium (50–249)', value: 19.2, color: '#c98b3a' },
          { label: 'Small (10–49)', value: 18.1, color: '#a8a27a' },
          { label: 'Micro', value: 17.9, color: '#6f7a5a' },
        ],
      },
    ],
    stats: [
      {
        label: 'Top 5 firms',
        value: '14% of GDP',
        year: '2025',
        confidence: 'computed',
        note: '(€24.3 + 17.4 + 15.1 + 12.2 + 4.6 bn) = €73.6 bn in worldwide sales ÷ GDP of €518.2 bn. Mixes 2024, 2025 and 2025/26 figures; much is earned abroad.',
        source: EUROSTAT_GDP,
      },
      {
        label: 'Large firms',
        value: '44.8%',
        year: '2024',
        confidence: 'computed',
        note: 'Share of business value added made by firms with 250 or more people: €138.4 bn of €309.1 bn, from 871 firms.',
        source: EUROSTAT_SIZE_2024,
      },
    ],
  },
];
