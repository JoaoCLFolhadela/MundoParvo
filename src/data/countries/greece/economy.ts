import type { StatSection, Source } from '../../types';
import { POWER_SOURCES } from '../../energy';
import { shared } from './shared';

const EUROSTAT_DEFICIT_2025: Source = {
  name: 'Eurostat, government deficit/surplus (gov_10dd_edpt1), 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/gov_10dd_edpt1/default/table',
};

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

/** Power source inks, the same as the map's Energy layers */
const POWER = Object.fromEntries(POWER_SOURCES.map((p) => [p.id, p.colour])) as Record<(typeof POWER_SOURCES)[number]['id'], string>;

export const economy: StatSection[] = [
  {
    title: 'Treasury',
    stats: [
      { ...shared['GDP'], note: 'World Bank figure converted to euros. The economy is about a quarter smaller than in 2008, before a decade of crisis and bailouts; tourism and shipping carry much of the recovery.' },
      shared['GDP per capita'],
      shared['GDP growth'],
      { ...shared['Unemployment'], note: 'International (ILO) measure. Still among the highest in the euro area, though far below the 28% peak of 2013.' },
      shared['Inflation'],
      { ...shared['Exports'], note: 'Goods and services. Tourism and shipping services make up a large part of what Greece sells abroad.' },
      { ...shared['Public debt'], note: 'The highest in the EU, a legacy of the 2010–2018 bailouts, but falling fast: it was 207% of GDP in 2020.' },
      {
        label: 'Budget balance',
        value: '+2.0% surplus',
        year: '2025',
        confidence: 'official',
        note: 'A surplus of €4.9 bn for general government (Eurostat, ESA 2010), one of the few in the euro area. The primary surplus, before interest, is larger.',
        source: EUROSTAT_DEFICIT_2025,
      },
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
      {
        label: 'Power produced', indicator: 'power',
        value: '57.1 TWh',
        year: '2024',
        confidence: 'official',
        note: 'Electricity generated in Greece, up from 48.9 TWh in 2023 as imports fell and gas and solar output rose.',
        source: OWID_ENERGY,
      },
      {
        label: 'Power per capita', indicator: 'powerPerPerson',
        value: '5,681 kWh',
        year: '2024',
        confidence: 'computed',
        note: 'Electricity generated divided by residents.',
        source: OWID_ENERGY,
      },
      {
        label: 'Renewable electricity', indicator: 'renewableShare',
        value: '49.2%',
        year: '2024',
        confidence: 'official',
        note: 'Share of electricity generated: wind, solar, hydro and biomass. Wind and solar are growing quickly; curtailment at midday is a recurring problem.',
        source: OWID_ENERGY,
      },
      {
        label: 'Energy use per capita', indicator: 'energyPerPerson',
        value: '28,240 kWh',
        year: '2024',
        confidence: 'computed',
        note: 'All primary energy (power, heating, transport fuel), divided by residents.',
        source: { name: 'Our World in Data: primary energy use per person (Energy Institute, EIA)', url: 'https://ourworldindata.org/grapher/energy-mix?metric=per_capita&source=total' },
      },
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
      {
        label: 'Power imports',
        value: '−0.5% of use',
        year: '2024',
        confidence: 'computed',
        note: 'Net exports of 0.3 TWh against 56.8 TWh used: Greece sold slightly more than it bought in 2024. In 2023 it imported 4.9 TWh, 9.1% of use.',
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
        note: 'Share of electricity generated, by source. Coal is lignite.',
        segments: [
          { label: 'Gas', value: 37.7, color: POWER.gas },
          { label: 'Wind', value: 22.0, color: POWER.wind },
          { label: 'Solar', value: 19.7, color: POWER.solar },
          { label: 'Oil', value: 7.3, color: POWER.oil },
          { label: 'Hydro', value: 6.3, color: POWER.hydro },
          { label: 'Coal', value: 5.7, color: POWER.coal },
          { label: 'Bioenergy', value: 1.2, color: POWER.bio },
        ],
      },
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
