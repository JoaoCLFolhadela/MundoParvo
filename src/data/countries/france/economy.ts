import type { StatSection, Source } from '../../types';
import { POWER_SOURCES } from '../../energy';
// Company logos from Wikimedia Commons, shown to identify each firm
import totalLogo from './logos/totalenergies.svg';
import axaLogo from './logos/axa.svg';
import edfLogo from './logos/edf.svg';
import carrefourLogo from './logos/carrefour.svg';
import lvmhLogo from './logos/lvmh.svg';

const EUROSTAT_GDP_2025: Source = {
  name: 'Eurostat, GDP and main components (nama_10_gdp), 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/nama_10_gdp/default/table',
};

const EUROSTAT_UNEMP_2025: Source = {
  name: 'Eurostat, unemployment by sex and age (une_rt_a), 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/une_rt_a/default/table',
};

const EUROSTAT_HICP_2025: Source = {
  name: 'Eurostat, harmonised consumer prices, annual average (prc_hicp_aind), 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/prc_hicp_aind/default/table',
};

const INSEE_APU_2025: Source = {
  name: 'Insee, public finances 2025 (Informations Rapides, Mar 2026)',
  url: 'https://www.insee.fr/en/statistiques/9008766',
};

const EUROSTAT_DEBT_2025: Source = {
  name: 'Eurostat, government deficit and debt (gov_10dd_edpt1), 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/gov_10dd_edpt1/default/table',
};

const FITCH_2026: Source = {
  name: 'Fitch review of France, 28 Aug 2026, via Webmanagercenter',
  url: 'https://www.webmanagercenter.com/2026/08/29/572035/france-le-maintien-de-la-note-fitch-ne-regle-rien-au-probleme-de-croissance/',
};

const DOUANE_PRODUCTS_2025: Source = {
  name: 'Douane, Chiffres du commerce extérieur, exports by product 2025',
  url: 'https://www.douane.gouv.fr/sites/default/files/2026-11/09/chiffre_3T2026.pdf',
};

const EUROSTAT_GVA_2025: Source = {
  name: 'Eurostat, value added by industry (nama_10_a10), 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/nama_10_a10/default/table',
};

const EUROSTAT_SIZE_2023: Source = {
  name: 'Eurostat, business economy by firm size (sbs_sc_ovw), 2023',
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
        value: '€2,991 bn',
        year: '2025',
        confidence: 'official',
        note: '€2,991.1 billion at current prices, up 1.9% on 2024 (€2,935.2 bn). Includes the overseas departments.',
        source: EUROSTAT_GDP_2025,
      },
      {
        label: 'GDP per person', indicator: 'gdpPerCapita',
        value: '€43,420',
        year: '2025',
        confidence: 'computed',
        note: '€2,991.1 billion ÷ 68.9 million people (1 January 2025).',
        source: EUROSTAT_GDP_2025,
      },
      {
        label: 'Real GDP growth', indicator: 'gdpGrowth',
        value: '+0.8%',
        year: '2025',
        confidence: 'official',
        note: 'Volume growth after the revisions in Eurostat’s annual accounts; Insee’s first estimate was +0.9%.',
        source: EUROSTAT_GDP_2025,
      },
      {
        label: 'Unemployment', indicator: 'unemployment',
        value: '7.7%',
        year: '2025',
        confidence: 'official',
        note: 'International (ILO) measure of people aged 15–74 in the labour force.',
        source: EUROSTAT_UNEMP_2025,
      },
      {
        label: 'Inflation (CPI)', indicator: 'inflation',
        value: '0.9%',
        year: '2025',
        confidence: 'official',
        note: 'Yearly average of the EU-harmonised consumer price index (HICP), one of the lowest in the euro area.',
        source: EUROSTAT_HICP_2025,
      },
      {
        label: 'Exports', indicator: 'exports',
        value: '33.7% of GDP',
        year: '2025',
        confidence: 'computed',
        note: 'Goods and services: €1,009.4 bn ÷ €2,991.1 bn. Goods alone were €614.7 bn (Customs), a trade deficit of €69.2 bn.',
        source: EUROSTAT_GDP_2025,
      },
      {
        label: 'Public debt', indicator: 'debt',
        value: '115.7% of GDP',
        year: '2025',
        confidence: 'official',
        note: 'About €3.46 trillion (Maastricht definition), up from 112.6% in 2024.',
        source: EUROSTAT_DEBT_2025,
      },
      {
        label: 'Budget balance',
        value: '−5.1% deficit',
        year: '2025',
        confidence: 'official',
        note: 'A deficit of €152.5 bn, down from 5.8% (€169.1 bn) in 2024.',
        source: INSEE_APU_2025,
      },
      {
        label: 'Credit rating (Fitch)',
        value: 'A+',
        year: '2026',
        confidence: 'official',
        note: 'Cut from AA− in September 2025; affirmed at A+ with a stable outlook in March and again on 28 August 2026.',
        source: FITCH_2026,
      },
      { label: 'Currency', value: 'Euro (€)', note: 'Since 1999 (cash from 2002); the French franc before. Overseas territories in the Pacific use the CFP franc.', confidence: 'official' },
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
        note: '€2,665 bn of value added. Other: property 14.1%, business services 14.6%, information 5.5%, finance 3.6%, arts and other services 3.1%.',
        segments: [
          { label: 'Farming & fishing', value: 1.6, color: SECTOR_COLORS.farming },
          { label: 'Industry & energy', value: 13.4, color: SECTOR_COLORS.industry },
          { label: 'Construction', value: 5.6, color: SECTOR_COLORS.construction },
          { label: 'Trade, transport & tourism', value: 16.7, color: SECTOR_COLORS.trade },
          { label: 'State, schools & health', value: 21.8, color: SECTOR_COLORS.state },
          { label: 'Finance, property & other', value: 40.9, color: SECTOR_COLORS.other },
        ],
      },
      {
        title: 'What it exports',
        pie: true,
        year: '2025',
        confidence: 'computed',
        source: DOUANE_PRODUCTS_2025,
        note: '€602.8 bn of goods (excluding military and small flows). Aerospace €66.3 bn, cars €51.1 bn, chemicals €48.3 bn plus perfumes and cosmetics €24.9 bn, medicines €41.0 bn, food and drink €64.9 bn plus farm produce €19.4 bn.',
        segments: [
          { label: 'Aerospace', value: 11.0, color: '#4f6b7a' },
          { label: 'Cars', value: 8.5, color: '#8c3b2e' },
          { label: 'Chemicals & perfumes', value: 12.1, color: '#6f7a5a' },
          { label: 'Medicines', value: 6.8, color: '#a8a27a' },
          { label: 'Food, drink & farm', value: 14.0, color: '#c98b3a' },
          { label: 'Other', value: 47.6, color: '#d8cdb0' },
        ],
      },
    ],
  },
  {
    title: 'Energy',
    stats: [
      {
        label: 'Power produced', indicator: 'power',
        value: '562 TWh',
        year: '2024',
        confidence: 'official',
        note: 'Electricity generated, the highest since 2019 after nuclear and hydro recovered.',
        source: OWID_ENERGY,
      },
      {
        label: 'Power per person', indicator: 'powerPerPerson',
        value: '8,442 kWh',
        year: '2024',
        confidence: 'computed',
        note: 'Electricity generated divided by residents (66.5 million in the OWID series, which leaves out part of the overseas population).',
        source: OWID_ENERGY,
      },
      {
        label: 'Renewable electricity', indicator: 'renewableShare',
        value: '27.2%',
        year: '2024',
        confidence: 'official',
        note: 'Share of electricity generated: hydro 12.7%, wind 8.1%, solar 4.4%, bioenergy 1.9%. Low-carbon nuclear adds 67.7%.',
        source: OWID_ENERGY,
      },
      {
        label: 'Energy use per person', indicator: 'energyPerPerson',
        value: '37,866 kWh',
        year: '2024',
        confidence: 'computed',
        note: 'All primary energy (power, heating, transport fuel), divided by residents.',
        source: OWID_ENERGY,
      },
      {
        label: 'Top power source',
        value: 'Nuclear, 67.7%',
        year: '2024',
        confidence: 'official',
        note: 'The highest nuclear share of any large country; hydro followed with 12.7%, then wind 8.1%.',
        source: OWID_ENERGY,
      },
      {
        label: 'Nuclear reactors',
        value: '57 operating',
        year: '2026',
        confidence: 'estimate',
        note: 'Run by EDF at 18 plants, the most in Europe. The IAEA-based database lists 56 operating plus Flamanville 3, which joined the grid in December 2024; the Fessenheim reactors closed in 2020.',
        source: GND,
      },
      {
        label: 'Power imports',
        value: 'None: net exporter',
        year: '2024',
        confidence: 'official',
        note: 'Net exports of 90.0 TWh, a record and the largest in Europe, to Italy, Britain, Switzerland and Germany.',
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
        note: 'Share of electricity generated, by source. Coal is 0.2%.',
        segments: [
          { label: 'Nuclear', value: 67.7, color: POWER.nuclear },
          { label: 'Hydro', value: 12.7, color: POWER.hydro },
          { label: 'Wind', value: 8.1, color: POWER.wind },
          { label: 'Solar', value: 4.4, color: POWER.solar },
          { label: 'Gas', value: 3.2, color: POWER.gas },
          { label: 'Bioenergy', value: 1.9, color: POWER.bio },
          { label: 'Oil', value: 1.7, color: POWER.oil },
        ],
      },
    ],
  },
  {
    title: 'Great companies',
    companies: [
      {
        name: 'TotalEnergies', logo: totalLogo, initials: 'T', color: '#e30613', sector: 'Oil, gas & power',
        figure: '€161.4 bn', figureLabel: 'sales 2025', detail: 'Net income $13.1 bn (€11.6 bn)',
        note: 'Reported as $182.3 bn, converted at $1.13 per euro (2025 average). Equal to about 5.4% of GDP in size, mostly earned abroad.',
        confidence: 'computed', sourceName: 'TotalEnergies, full-year 2025 results',
        source: { name: 'TotalEnergies SE: Fourth Quarter and Full Year 2025 Results', url: 'https://www.businesswire.com/news/home/20260210719011/en/' },
      },
      {
        name: 'AXA', logo: axaLogo, initials: 'AXA', color: '#00008f', sector: 'Insurance',
        figure: '€116 bn', figureLabel: 'premiums and revenues 2025', detail: 'Underlying earnings €8.4 bn',
        note: 'Insurers have no "sales": this is gross written premiums and other revenues, up 6%. About 3.9% of GDP in size.',
        confidence: 'official', sourceName: 'AXA full-year 2025 earnings',
        source: { name: 'AXA, Full Year 2025 Earnings', url: 'https://www.axa.com/press/press-releases/2025-full-year-earnings' },
      },
      {
        name: 'EDF', logo: edfLogo, initials: 'EDF', color: '#005bbb', sector: 'Electricity',
        figure: '€113.3 bn', figureLabel: 'sales 2025', detail: 'EBITDA €29.3 bn; state-owned',
        note: 'Net income, group share, €8.4 bn. Operates all 57 French reactors; fully nationalised in 2023.',
        confidence: 'official', sourceName: 'EDF 2025 annual results',
        source: { name: 'EDF, 2025 annual results', url: 'https://www.edf.fr/en/2025-annual-results' },
      },
      {
        name: 'Carrefour', logo: carrefourLogo, initials: 'C', color: '#004e9f', sector: 'Retail',
        figure: '€82.1 bn', figureLabel: 'net sales 2025', detail: 'Net income €319 m (2024: €723 m)',
        note: 'Hypermarkets and supermarkets in France, Spain, Brazil and elsewhere. About 2.7% of GDP in size.',
        confidence: 'official', sourceName: 'Carrefour full-year 2025 results',
        source: { name: 'Carrefour Group FY25 results, via Nasdaq', url: 'https://www.nasdaq.com/articles/carrefour-group-fy25-profit-down' },
      },
      {
        name: 'LVMH', logo: lvmhLogo, initials: 'LV', color: '#222222', sector: 'Luxury',
        figure: '€80.8 bn', figureLabel: 'revenue 2025', detail: 'Louis Vuitton, Dior, Moët & Hennessy, Sephora; profit €10.9 bn',
        note: 'Profit from recurring operations €17.8 bn. Revenue fell 5% on weaker demand and currency swings.',
        confidence: 'official', sourceName: 'LVMH 2025 results, Jan 2026',
        source: { name: 'LVMH, 2025 results', url: 'https://www.lvmh.com/en/publications/solid-performance-in-a-disrupted-global-economic-and-geopolitical-environment' },
      },
    ],
    shareTitle: 'Their share of the economy',
    intro:
      'How much of the economy the biggest firms account for. Sales are not value added, so they can rival GDP.',
    bars: [
      {
        title: 'Who makes the business economy',
        year: '2023',
        confidence: 'computed',
        source: EUROSTAT_SIZE_2023,
        note: 'Share of value added in the business economy by firm size (people employed): €850.8 bn of €1,520.3 bn for large firms. Micro firms have under 10.',
        segments: [
          { label: 'Large (250+)', value: 56.0, color: '#8c3b2e' },
          { label: 'Medium (50–249)', value: 11.8, color: '#c98b3a' },
          { label: 'Small (10–49)', value: 12.4, color: '#a8a27a' },
          { label: 'Micro', value: 19.8, color: '#6f7a5a' },
        ],
      },
    ],
    stats: [
      {
        label: 'Top 5 firms',
        value: '18.5% of GDP',
        year: '2025',
        confidence: 'computed',
        note: '(€161.4 + 116.0 + 113.3 + 82.1 + 80.8 bn) = €553.6 bn in worldwide sales ÷ GDP of €2,991 bn. Much is earned abroad.',
        source: EUROSTAT_GDP_2025,
      },
      {
        label: 'Large firms',
        value: '56.0%',
        year: '2023',
        confidence: 'computed',
        note: 'Share of business value added made by firms with 250 or more people: €850.8 bn of €1,520.3 bn (business economy excluding finance and public sector).',
        source: EUROSTAT_SIZE_2023,
      },
    ],
  },
];
