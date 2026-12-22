import type { StatSection, Source } from '../../types';
import { POWER_SOURCES } from '../../energy';
import { shared } from './shared';
// Company logos from Wikimedia Commons (public domain), where a free file exists
import kbcLogo from './logos/kbc.svg';
import colruytLogo from './logos/colruyt.svg';

const EUROSTAT_SIZE_2024: Source = {
  name: 'Eurostat (sbs_sc_ovw), business economy by size class, 2024',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/sbs_sc_ovw/default/table',
};
const EUROSTAT_DEFICIT_2025: Source = {
  name: 'Eurostat, government deficit/surplus (gov_10dd_edpt1), 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/gov_10dd_edpt1/default/table',
};

const FITCH_2026: Source = {
  name: 'Brussels Times: Fitch maintains Belgium’s A+ rating (Nov 2026)',
  url: 'https://www.brusselstimes.com/2416720/fitch-maintains-belgiums-a-rating-but-warns-of-political-uncertainty',
};


const EUROSTAT_GVA_2025: Source = {
  name: 'Eurostat, value added by industry (nama_10_a10), 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/nama_10_a10/default/table',
};

const EUROSTAT_TRADE_2025: Source = {
  name: 'Eurostat, EU trade since 2002 by SITC (ext_lt_intratrd), 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/ext_lt_intratrd/default/table',
};

const SECTOR_COLORS = {
  farming: '#6f7a5a', industry: '#8c3b2e', construction: '#a8a27a',
  trade: '#c98b3a', state: '#4f6b7a', other: '#9a7f6a',
};

const OWID_ENERGY: Source = {
  name: 'Our World in Data energy dataset (Ember, Energy Institute)',
  url: 'https://github.com/owid/energy-data',
};

const WNN_NUCLEAR: Source = {
  name: 'World Nuclear News (14 Dec 2026): nuclear agreement still pending as Belgian government collapses',
  url: 'https://world-nuclear-news.org/articles/nuclear-agreement-still-pending-as-belgian-government-collapses',
};

/** Power source inks, the same as the map's Energy layers */
const POWER = Object.fromEntries(POWER_SOURCES.map((p) => [p.id, p.colour])) as Record<(typeof POWER_SOURCES)[number]['id'], string>;

export const economy: StatSection[] = [
  {
    title: 'Treasury',
    stats: [
      { ...shared['GDP'], note: 'World Bank figure converted to euros. Belgium is a small, open economy with a very large trade volume through Antwerp and Zeebrugge.' },
      shared['GDP per capita'],
      shared['GDP growth'],
      { ...shared['Unemployment'], note: 'International (ILO) measure. Regional gaps are wide: far lower in Flanders than in Brussels and Wallonia.' },
      shared['Inflation'],
      { ...shared['Exports'], note: 'Goods and services. Includes re-exports: much of what Belgium ships abroad passes through its ports and was made elsewhere.' },
      { ...shared['Public debt'], note: 'Among the highest in the euro area. Fitch calls it very high and rising.' },
      {
        label: 'Budget balance',
        value: '−5.2% deficit',
        year: '2025',
        confidence: 'official',
        note: 'A deficit of €33.4 bn for general government (Eurostat, ESA 2010), the largest in the euro area according to Belgian press.',
        source: EUROSTAT_DEFICIT_2025,
      },
      {
        label: 'Credit rating',
        value: 'A+',
        year: '2026',
        confidence: 'official',
        note: 'Affirmed in November 2026 with a stable outlook. Fitch warns that debt is very high and rising, and that failure to agree budget measures would push it up faster.',
        source: FITCH_2026,
      },
      { label: 'Currency', value: 'Euro (€)', note: 'Since 1999 (cash since 2002); the Belgian franc before.', confidence: 'official' },
    ],
  },
  {
    title: 'Spending',
    stats: [
      shared['Military spending'],
      shared['Education spending'],
      shared['Health spending'],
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
        note: '€580 bn of value added. Manufacturing alone makes 12.2%. Other: professional and administrative services 15.9%, property 10.0%, finance 5.7%, information 4.3%, arts and other services 2.0%.',
        segments: [
          { label: 'Farming & fishing', value: 0.9, color: SECTOR_COLORS.farming },
          { label: 'Industry & energy', value: 14.9, color: SECTOR_COLORS.industry },
          { label: 'Construction', value: 5.6, color: SECTOR_COLORS.construction },
          { label: 'Trade, transport & tourism', value: 18.3, color: SECTOR_COLORS.trade },
          { label: 'State, schools & health', value: 22.3, color: SECTOR_COLORS.state },
          { label: 'Finance, property & other', value: 38.0, color: SECTOR_COLORS.other },
        ],
      },
      {
        title: 'What it exports',
        pie: true,
        year: '2025',
        confidence: 'computed',
        source: EUROSTAT_TRADE_2025,
        note: '€509 bn of goods, to the EU and the rest of the world. Chemicals include medicines and vaccines, a Belgian specialty. Machinery and vehicles include cars assembled in Ghent and Antwerp.',
        segments: [
          { label: 'Chemicals & medicines', value: 29.8, color: '#6f7a5a' },
          { label: 'Machinery & vehicles', value: 23.1, color: '#8c3b2e' },
          { label: 'Other manufactures', value: 21.6, color: '#c98b3a' },
          { label: 'Food & drink', value: 11.9, color: '#a8a27a' },
          { label: 'Fuels', value: 9.4, color: '#4f6b7a' },
          { label: 'Raw materials & other', value: 4.2, color: '#d8cdb0' },
        ],
      },
    ],
  },
  {
    title: 'Energy',
    stats: [
      {
        label: 'Power produced', indicator: 'power',
        value: '76.0 TWh',
        year: '2024',
        confidence: 'official',
        note: 'Electricity generated in Belgium; down from 99.4 TWh in 2021 as old reactors closed.',
        source: OWID_ENERGY,
      },
      {
        label: 'Power per capita', indicator: 'powerPerPerson',
        value: '6,475 kWh',
        year: '2024',
        confidence: 'computed',
        note: 'Electricity generated divided by residents.',
        source: OWID_ENERGY,
      },
      {
        label: 'Renewable electricity', indicator: 'renewableShare',
        value: '35.2%',
        year: '2024',
        confidence: 'official',
        note: 'Share of electricity generated: wind, solar, biomass and hydro.',
        source: OWID_ENERGY,
      },
      {
        label: 'Energy use per capita', indicator: 'energyPerPerson',
        value: '53,430 kWh',
        year: '2024',
        confidence: 'computed',
        note: 'All primary energy (power, heating, transport fuel, and the large oil and chemical sector), divided by residents.',
        source: { name: 'Our World in Data: primary energy use per person (Energy Institute, EIA)', url: 'https://ourworldindata.org/grapher/energy-mix?metric=per_capita&source=total' },
      },
      shared['CO2 per capita'],
      {
        label: 'Top power source',
        value: 'Nuclear, 41.1%',
        year: '2024',
        confidence: 'official',
        note: 'Gas followed with 18.6%, then wind 18.5% and solar 11.3%.',
        source: OWID_ENERGY,
      },
      {
        label: 'Nuclear reactors',
        value: '2 running',
        year: '2026',
        confidence: 'official',
        note: 'Doel 4 and Tihange 3, both extended to 2035. Doel 3, Tihange 2, Doel 1, Tihange 1 and Doel 2 have shut since 2022. The 2003 phase-out law was repealed in 2025, and the state is negotiating to take over Engie’s reactors (letter of intent valid to 30 June 2027).',
        source: WNN_NUCLEAR,
      },
      {
        label: 'Power imports',
        value: '12% of use',
        year: '2024',
        confidence: 'computed',
        note: 'Net imports: 10.3 TWh of 86.4 TWh used, up from 2% in 2023.',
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
          { label: 'Nuclear', value: 41.1, color: POWER.nuclear },
          { label: 'Gas', value: 18.6, color: POWER.gas },
          { label: 'Wind', value: 18.5, color: POWER.wind },
          { label: 'Solar', value: 11.3, color: POWER.solar },
          { label: 'Oil', value: 5.0, color: POWER.oil },
          { label: 'Bioenergy', value: 4.7, color: POWER.bio },
          { label: 'Hydro', value: 0.7, color: POWER.hydro },
        ],
      },
    ],
  },
  {
    title: 'Great companies',
    companies: [
      {
        name: 'AB InBev', initials: 'AB', color: '#c8102e', sector: 'Beer',
        figure: '€52.5 bn', figureLabel: 'revenue 2025', detail: 'Budweiser, Stella Artois, Corona; headquartered in Leuven',
        note: 'Reported revenue was $59.32 bn, converted at $1.13 per euro (2025 average). About 8% of GDP in size, but earned worldwide. Normalized EBITDA $21.2 bn.',
        confidence: 'computed', sourceName: 'AB InBev, full-year 2025 results (Feb 2026)',
      },
      {
        name: 'Umicore', initials: 'U', color: '#e2001a', sector: 'Materials & recycling',
        figure: '€19.4 bn', figureLabel: 'turnover 2025', detail: 'Catalysts, battery materials, metals recycling',
        note: 'Turnover includes the value of metals handled; revenue excluding metal is €3.6 bn. Adjusted EBITDA €847 m.',
        confidence: 'official', sourceName: 'Umicore, full-year results 2025 (Feb 2026)',
      },
      {
        name: 'KBC Group', logo: kbcLogo, initials: 'KBC', color: '#009fe3', sector: 'Banking & insurance',
        figure: '€12.2 bn', figureLabel: 'total income 2025', detail: 'Net profit €3.57 bn; Belgium, Czechia, Slovakia, Hungary, Bulgaria, Ireland',
        note: 'A bank reports income, not sales, so the figure is not comparable with the industrial firms. Total assets €397 bn.',
        confidence: 'official', sourceName: 'KBC Group, Q4 2025 results (Feb 2026)',
      },
      {
        name: 'Colruyt Group', logo: colruytLogo, initials: 'C', color: '#e30613', sector: 'Food retail',
        figure: '€10.6 bn', figureLabel: 'revenue 2025/26', detail: 'Colruyt Lowest Prices, Okay, Bio-Planet; net profit €304 m',
        note: 'Year to 31 March 2026, up 3.1%. Family-influenced retailer that has been losing market share at home.',
        confidence: 'official', sourceName: 'Colruyt Group, FY 2025/26 press release',
      },
      {
        name: 'D’Ieteren Group', initials: 'D', color: '#0a3d62', sector: 'Cars & vehicle glass',
        figure: '€8.0 bn', figureLabel: 'consolidated sales 2025', detail: 'Volkswagen-group importer in Belgium; Belron (Carglass) stake; profit €424.5 m',
        note: 'IFRS consolidated sales of €8.034 bn, down 1.5%. Profit is attributable to shareholders.',
        confidence: 'official', sourceName: 'D’Ieteren Group FY 2025 results (via Nasdaq/RTT)',
      },
    ],
    shareTitle: 'Their share of the economy',
    intro:
      'How much of the economy the biggest firms account for. Sales are not value added, so they can rival GDP.',
    bars: [
      {
        title: 'Who makes the business economy',
        year: '2024',
        confidence: 'computed',
        source: EUROSTAT_SIZE_2024,
        note: 'Share of value added in the business economy by firm size (people employed): €382 bn in total. Micro firms have under 10 people; small 10–49.',
        segments: [
          { label: 'Large (250+)', value: 44.1, color: '#8c3b2e' },
          { label: 'Medium (50–249)', value: 16.8, color: '#c98b3a' },
          { label: 'Small (10–49)', value: 14.8, color: '#a8a27a' },
          { label: 'Micro', value: 24.3, color: '#6f7a5a' },
        ],
      },
    ],
    stats: [
      {
        label: 'Top 5 firms',
        value: '16% of GDP',
        year: '2025',
        confidence: 'computed',
        note: '(€52.5 + 19.4 + 12.2 + 10.6 + 8.0 bn) = €102.7 bn in worldwide sales ÷ GDP of €642 bn. Nearly all is earned abroad, and bank and metal figures are not comparable with sales.',
        source: { name: 'Company results for 2025 (see each card); GDP from World Bank', url: 'https://data.worldbank.org/indicator/NY.GDP.MKTP.CD' },
      },
      {
        label: 'Large firms',
        value: '44.1%',
        year: '2024',
        confidence: 'computed',
        note: 'Share of business value added made by firms with 250 or more people: €169 bn of €382 bn. Belgium has many micro firms.',
        source: EUROSTAT_SIZE_2024,
      },
    ],
  },
];
