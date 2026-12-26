import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const RATINGS_2026: Source = {
  name: 'Greek City Times: S&P keeps Greece at BBB (24 Oct 2026); Greek Reporter: Fitch keeps Greece at BBB (7 Nov 2026)',
  url: 'https://greekcitytimes.com/2026/10/24/greece-bbb-credit-rating-sp-stable-outlook/',
};

const EUROSTAT_SIZE_2024: Source = {
  name: 'Eurostat, enterprise statistics by size class (sbs_sc_ovw), 2024',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/sbs_sc_ovw/default/table',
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

export const economy: StatSection[] = [
  {
    title: 'Treasury',
    stats: [
      { ...shared['GDP'], note: 'The economy is still smaller than before a decade of crisis and bailouts. Tourism and shipping carry much of the recovery.' },
      shared['GDP per capita'],
      shared['GDP growth'],
      { ...shared['Unemployment'], note: 'Still among the highest in the euro area, though far below its 2013 peak.' },
      shared['Inflation'],
      { ...shared['Exports'], note: 'Goods and services. Tourism and shipping services make up a large part of what Greece sells abroad.' },
      { ...shared['Public debt'], note: 'The highest in the EU, a legacy of the 2010–2018 bailouts, but falling fast.' },
      { ...shared['Budget balance'], note: 'One of the few surpluses in the euro area. The primary surplus, before interest, is larger.' },
      {
        label: 'Credit rating',
        value: 'BBB',
        year: '2026',
        confidence: 'official',
        note: 'Investment grade again. S&P affirmed BBB (stable) in October 2026 and Fitch BBB (stable) in November; Moody’s (with a positive outlook) and Scope (to BBB+) also upgraded Greece in September 2026. The rating shown is the S&P and Fitch level.',
        source: RATINGS_2026,
      },
      { label: 'Currency', value: 'Euro (€)', note: 'Since 2001 (cash since 2002); the drachma before.', confidence: 'official' },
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
        note: '€215 bn of value added. Manufacturing makes 11.2%. Other: property 15.2%, professional and administrative services 7.2%, finance 5.3%, information 3.5%, arts and other services 3.4%. Tourism sits inside trade, transport and tourism.',
        segments: [
          { label: 'Farming & fishing', value: 4.1, color: SECTOR_COLORS.farming },
          { label: 'Industry & energy', value: 15.2, color: SECTOR_COLORS.industry },
          { label: 'Construction', value: 2.6, color: SECTOR_COLORS.construction },
          { label: 'Trade, transport & tourism', value: 25.5, color: SECTOR_COLORS.trade },
          { label: 'State, schools & health', value: 17.8, color: SECTOR_COLORS.state },
          { label: 'Finance, property & other', value: 34.7, color: SECTOR_COLORS.other },
        ],
      },
      {
        title: 'What it exports',
        pie: true,
        year: '2025',
        confidence: 'computed',
        source: EUROSTAT_TRADE_2025,
        note: '€48.7 bn of goods. Fuels are refined products from Greece’s large refineries; food and drink include olive oil, feta, fruit and fish. Services such as tourism and shipping are not counted here.',
        segments: [
          { label: 'Fuels', value: 26.1, color: '#4f6b7a' },
          { label: 'Other manufactures', value: 23.3, color: '#c98b3a' },
          { label: 'Food & drink', value: 21.7, color: '#a8a27a' },
          { label: 'Chemicals & medicines', value: 13.0, color: '#6f7a5a' },
          { label: 'Machinery & vehicles', value: 9.8, color: '#8c3b2e' },
          { label: 'Raw materials & other', value: 6.0, color: '#d8cdb0' },
        ],
      },
    ],
  },
  {
    title: 'Energy',
    stats: [
      { ...shared['Power produced'], note: 'Output rose as imports fell and gas and solar grew.' },
      { ...shared['Power per capita'], note: 'Electricity generated divided by residents.' },
      { ...shared['Renewable electricity'], note: 'Share of electricity generated: wind, solar, hydro and biomass. Wind and solar are growing quickly; curtailment at midday is a recurring problem.' },
      { ...shared['Energy use per capita'], note: 'All primary energy (power, heating, transport fuel), divided by residents.' },
      shared['CO2 per capita'],
      {
        label: 'Top power source',
        value: 'Gas, 37.7%',
        year: '2024',
        confidence: 'official',
        note: 'Wind followed with 22.0% and solar 19.7%. Lignite fell to 5.7%; the state plans to close its last lignite plants by 2026–2028.',
        source: OWID_ENERGY,
      },
      {
        label: 'Nuclear reactors',
        value: 'None',
        year: '2026',
        confidence: 'official',
        note: 'Greece has never operated a nuclear power plant, and its only research reactor (Demokritos, Athens) was shut in 2004.',
        source: { name: 'GeoNuclearData (from IAEA PRIS)', url: 'https://github.com/cristianst85/GeoNuclearData' },
      },
      { ...shared['Power imports'], note: 'Greece sold slightly more power than it bought.' },
    ],
    bars: [
      { ...sharedCharts['Where power comes from'], note: 'Share of electricity generated, by source. Coal is lignite.' },
    ],
  },
  {
    title: 'Great companies',
    companies: [
      {
        name: 'HELLENiQ ENERGY', initials: 'HE', color: '#0b5aa6', sector: 'Oil refining & fuels',
        figure: '€11.6 bn', figureLabel: 'sales 2025', detail: 'Refineries at Aspropyrgos, Elefsina and Thessaloniki; Greece’s largest fuel retailer',
        note: 'Sales fell 9% on lower oil prices. Adjusted EBITDA €1.13 bn; reported net income €173 m.',
        confidence: 'official', sourceName: 'HELLENiQ ENERGY, 4Q/FY 2025 results (Feb 2026)',
      },
      {
        name: 'Motor Oil Hellas', initials: 'MO', color: '#d6001c', sector: 'Oil refining & energy',
        figure: '€11.5 bn', figureLabel: 'turnover 2025', detail: 'Corinth refinery, Avin and Coral fuel stations, power and renewables',
        note: 'Turnover down 5.8% from €12.2 bn in 2024; adjusted EBITDA about €1.2 bn, up 21%.',
        confidence: 'official', sourceName: 'Motor Oil Hellas, FY 2025 results (via To Vima)',
      },
      {
        name: 'Public Power Corporation (PPC)', initials: 'PPC', color: '#0a7fd1', sector: 'Electricity',
        figure: '€9.7 bn', figureLabel: 'revenue 2025', detail: 'Greece’s main power utility; also operates in Romania, Bulgaria, Italy and Albania',
        note: 'Revenue up from €9.0 bn in 2024. Adjusted EBITDA about €2 bn and net profit about €450 m. Still partly state-owned.',
        confidence: 'official', sourceName: 'PPC Group, FY 2025 results (Mar 2026)',
      },
      {
        name: 'Metlen Energy & Metals', initials: 'M', color: '#e30613', sector: 'Metals & energy',
        figure: '€7.1 bn', figureLabel: 'turnover 2025', detail: 'Aluminium, power generation, engineering; run from Athens, listed in London and Athens',
        note: 'Turnover up 25%, but EBITDA fell to €753 m and net profit to €314 m on losses in power projects. Redomiciled to the UK in 2025, though its operations are mostly in Greece.',
        confidence: 'official', sourceName: 'Metlen, FY 2025 results (Apr 2026)',
      },
      {
        name: 'Piraeus Bank', initials: 'PB', color: '#f9a825', sector: 'Banking',
        figure: '€2.7 bn', figureLabel: 'net revenues 2025', detail: 'One of the four Greek systemic banks; net profit €1.1 bn',
        note: 'A bank reports income, not sales, so the figure is not comparable with the industrial firms. Normalized net profit was €1.2 bn.',
        confidence: 'official', sourceName: 'Piraeus Bank, Full Year 2025 results (Feb 2026)',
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
        note: 'Share of value added in the business economy by firm size (people employed): €114 bn in total. Micro firms have under 10 people; small 10–49.',
        segments: [
          { label: 'Large (250+)', value: 40.6, color: '#8c3b2e' },
          { label: 'Medium (50–249)', value: 18.4, color: '#c98b3a' },
          { label: 'Small (10–49)', value: 19.2, color: '#a8a27a' },
          { label: 'Micro', value: 21.9, color: '#6f7a5a' },
        ],
      },
    ],
    stats: [
      {
        label: 'Top 5 firms',
        value: '17% of GDP',
        year: '2025',
        confidence: 'computed',
        note: '(€11.6 + 11.5 + 9.7 + 7.1 + 2.7 bn) = €42.6 bn in worldwide sales and bank revenue ÷ GDP of €248 bn. Part is earned abroad, and bank figures are not comparable with sales.',
        source: { name: 'Company results for 2025 (see each card); GDP from World Bank', url: 'https://data.worldbank.org/indicator/NY.GDP.MKTP.CD' },
      },
      {
        label: 'Large firms',
        value: '40.6%',
        year: '2024',
        confidence: 'computed',
        note: 'Share of business value added made by firms with 250 or more people: €46.3 bn of €114.2 bn. Greece has a very high share of micro firms and self-employed.',
        source: EUROSTAT_SIZE_2024,
      },
    ],
  },
];
