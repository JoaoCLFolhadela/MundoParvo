import type { StatSection, Source } from '../../types';
import { POWER_SOURCES } from '../../energy';
import { shared } from './shared';
// Company logos from Wikimedia Commons (Škoda Auto and ČEZ: public domain on Commons; Orlen Unipetrol: Zorseat, CC BY-SA 4.0). No free file found for Agrofert or Hyundai Motor Manufacturing Czech.
import skodaLogo from './logos/skoda.png';
import cezLogo from './logos/cez.png';
import unipetrolLogo from './logos/unipetrol.png';

const EUROSTAT_DEFICIT_2025: Source = {
  name: 'Eurostat, government deficit/surplus (gov_10dd_edpt1), 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/gov_10dd_edpt1/default/table',
};

const CNB_RATINGS: Source = {
  name: 'Czech National Bank, sovereign ratings table (updated 2 November 2026)',
  url: 'https://www.cnb.cz/en/about_cnb/international-relations/rating-agencies/',
};

const EUROSTAT_SIZE_2023: Source = {
  name: 'Eurostat, enterprise statistics by size class (sbs_sc_ovw), 2023',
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

const OENERGETICE_EXPORTS: Source = {
  name: 'oenergetice.cz: Czech electricity exports rose last year after years of decline (2025)',
  url: 'https://oenergetice.cz/en/electricity-market/czech-electricity-exports-rose-last-year-after-years-of-decline',
};

/** Power source inks, the same as the map's Energy layers */
const POWER = Object.fromEntries(POWER_SOURCES.map((p) => [p.id, p.colour])) as Record<(typeof POWER_SOURCES)[number]['id'], string>;

const FX = 'Converted at 24.7 CZK per euro (2025 average).';

export const economy: StatSection[] = [
  {
    title: 'Treasury',
    stats: [
      { ...shared['GDP'], note: 'World Bank figure converted to euros. A mid-sized, highly industrial economy tied tightly to German supply chains.' },
      { ...shared['GDP per capita'], note: 'In current euros. Prices are lower than in Germany, so purchasing power is closer than this suggests.' },
      shared['GDP growth'],
      { ...shared['Unemployment'], note: 'International (ILO) measure. Among the lowest rates in the EU for years.' },
      shared['Inflation'],
      { ...shared['Exports'], note: 'Goods and services. Nearly 60% of goods exports are machinery and vehicles, and Germany is by far the biggest buyer.' },
      { ...shared['Public debt'], note: 'Low for the EU, but rising: the 2027 budget plans a deficit of about CZK 310 bn, the largest in the country’s history.' },
      {
        label: 'Budget balance',
        value: '−2.2% deficit',
        year: '2025',
        confidence: 'official',
        note: 'General government deficit as a share of GDP (Eurostat, ESA 2010). It was −2.0% in 2024 and −3.7% in 2023.',
        source: EUROSTAT_DEFICIT_2025,
      },
      {
        label: 'Credit rating',
        value: 'AA-',
        year: '2026',
        confidence: 'official',
        note: 'Fitch and S&P rate Czechia AA-, Moody’s Aa3 (the same grade), and Scope AA-, per the central bank’s table of November 2026. S&P moved its outlook to positive in September 2026; Fitch has warned about the budget.',
        source: CNB_RATINGS,
      },
      { label: 'Currency', value: 'Czech koruna (CZK, Kč)', note: 'Czechia is in the EU but not the euro area, and the government has no date to join. About 24.7 CZK buy one euro (2025 average); the figures on this page are converted at that rate.', confidence: 'official' },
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
        note: '€318 bn of value added. Manufacturing alone makes 20.8%, one of the highest shares in the EU. Other: professional and administrative services 7.4%, property 12.5%, information 7.4%, finance 3.7%, arts and other services 2.3%.',
        segments: [
          { label: 'Farming & fishing', value: 2.2, color: SECTOR_COLORS.farming },
          { label: 'Industry & energy', value: 25.5, color: SECTOR_COLORS.industry },
          { label: 'Construction', value: 5.9, color: SECTOR_COLORS.construction },
          { label: 'Trade, transport & tourism', value: 17.3, color: SECTOR_COLORS.trade },
          { label: 'State, schools & health', value: 15.8, color: SECTOR_COLORS.state },
          { label: 'Finance, property & other', value: 33.3, color: SECTOR_COLORS.other },
        ],
      },
      {
        title: 'What it exports',
        pie: true,
        year: '2025',
        confidence: 'computed',
        source: EUROSTAT_TRADE_2025,
        note: '€251 bn of goods, to the EU and the rest of the world. Machinery and vehicles are mainly cars (Škoda, Hyundai, Toyota), parts and electronics. Food and raw materials share the last slice with fuels.',
        segments: [
          { label: 'Machinery & vehicles', value: 59.1, color: '#8c3b2e' },
          { label: 'Other manufactures', value: 24.9, color: '#c98b3a' },
          { label: 'Chemicals & medicines', value: 6.6, color: '#6f7a5a' },
          { label: 'Food & drink', value: 5.1, color: '#a8a27a' },
          { label: 'Raw materials & fuels', value: 3.9, color: '#4f6b7a' },
          { label: 'Other', value: 0.4, color: '#d8cdb0' },
        ],
      },
    ],
  },
  {
    title: 'Energy',
    stats: [
      {
        label: 'Power produced', indicator: 'power',
        value: '72.8 TWh',
        year: '2024',
        confidence: 'official',
        note: 'Electricity generated in Czechia; down from 86.8 TWh in 2018 as coal plants closed.',
        source: OWID_ENERGY,
      },
      {
        label: 'Power per capita', indicator: 'powerPerPerson',
        value: '6,782 kWh',
        year: '2024',
        confidence: 'computed',
        note: 'Electricity generated divided by residents.',
        source: OWID_ENERGY,
      },
      {
        label: 'Renewable electricity', indicator: 'renewableShare',
        value: '16.9%',
        year: '2024',
        confidence: 'official',
        note: 'Share of electricity generated: biomass, solar, hydro and wind. Czechia has little wind and hydro.',
        source: OWID_ENERGY,
      },
      {
        label: 'Energy use per capita', indicator: 'energyPerPerson',
        value: '38,120 kWh',
        year: '2024',
        confidence: 'computed',
        note: 'All primary energy (power, heating, transport fuel and industry), divided by residents.',
        source: { name: 'Our World in Data: primary energy use per person (Energy Institute, EIA)', url: 'https://ourworldindata.org/grapher/energy-mix?metric=per_capita&source=total' },
      },
      shared['CO2 per capita'],
      {
        label: 'Top power source',
        value: 'Nuclear, 40.8%',
        year: '2024',
        confidence: 'official',
        note: 'Coal followed with 36.4%, then bioenergy 7.4%, gas 5.2% and solar 4.9%. Brown coal still feeds heating and power in north Bohemia.',
        source: OWID_ENERGY,
      },
      {
        label: 'Nuclear reactors',
        value: '6 running',
        year: '2026',
        confidence: 'estimate',
        note: 'Four at Dukovany (about 2,040 MW) and two at Temelín (about 2,170 MW). The state has chosen KHNP of South Korea to build new units at Dukovany; construction is planned from 2029.',
        source: { name: 'Wikipedia: Dukovany and Temelín nuclear power stations (gross capacity)', url: 'https://en.wikipedia.org/wiki/Dukovany_Nuclear_Power_Station' },
      },
      {
        label: 'Power imports',
        value: 'Net exporter, 7.6 TWh out',
        year: '2025',
        confidence: 'official',
        note: 'Czechia sent 7.56 TWh more electricity abroad than it took in, up about 15% on 2024.',
        source: OENERGETICE_EXPORTS,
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
          { label: 'Nuclear', value: 40.8, color: POWER.nuclear },
          { label: 'Coal', value: 36.4, color: POWER.coal },
          { label: 'Bioenergy', value: 7.4, color: POWER.bio },
          { label: 'Gas', value: 5.2, color: POWER.gas },
          { label: 'Solar', value: 4.9, color: POWER.solar },
          { label: 'Hydro', value: 3.7, color: POWER.hydro },
          { label: 'Wind', value: 0.9, color: POWER.wind },
          { label: 'Oil', value: 0.7, color: POWER.oil },
        ],
      },
    ],
  },
  {
    title: 'Great companies',
    companies: [
      {
        name: 'Škoda Auto', logo: skodaLogo, initials: 'Š', color: '#0e3a2f', sector: 'Cars',
        figure: '€30.1 bn', figureLabel: 'revenue 2025', detail: 'Octavia, Fabia, Kodiaq; Volkswagen Group brand, Mladá Boleslav',
        note: 'Group revenue, including plants in India and elsewhere. Operating profit €2.5 bn; 1,043,900 cars delivered. Equal to about 9% of Czech GDP in size, but part of it is earned abroad.',
        confidence: 'official', sourceName: 'Škoda Auto, 2025 results press release (March 2026)',
      },
      {
        name: 'ČEZ Group', logo: cezLogo, initials: 'ČEZ', color: '#e2001a', sector: 'Power utility',
        figure: '€13.5 bn', figureLabel: 'operating revenue 2025', detail: 'Nuclear, coal, solar and retail power; state-controlled',
        note: `Operating revenues of CZK 333.4 bn. ${FX} EBITDA CZK 137.0 bn; net profit CZK 27.4 bn. The Czech state is the majority owner.`,
        confidence: 'computed', sourceName: 'ČEZ Group, 2025 financial results press release',
      },
      {
        name: 'Agrofert', initials: 'AF', color: '#1b6b3a', sector: 'Farming, food & chemicals',
        figure: '€8.6 bn', figureLabel: 'sales 2025', detail: 'Food, fertiliser, farming and forestry; founded by Andrej Babiš',
        note: `Sales of CZK 212.2 bn. ${FX} Profit after tax CZK 2.2 bn. Babiš moved it into trust funds in 2017; the conflict-of-interest dispute continues.`,
        confidence: 'computed', sourceName: 'Agrofert, 2025 results release',
      },
      {
        name: 'Hyundai Motor Manufacturing Czech', initials: 'H', color: '#002c5f', sector: 'Cars',
        figure: '€6.5 bn', figureLabel: 'revenue 2025', detail: 'Nošovice plant; Tucson and Kona; 276,175 cars made',
        note: `Revenue of CZK 159.7 bn, down 15%. ${FX} Net profit fell by almost 60% to CZK 4.3 bn.`,
        confidence: 'computed', sourceName: 'HMMC annual report 2025, via Czech News Agency',
      },
      {
        name: 'Orlen Unipetrol', logo: unipetrolLogo, initials: 'U', color: '#d8232a', sector: 'Oil & petrochemicals',
        figure: '€6.1 bn', figureLabel: 'revenue 2025', detail: 'Refineries at Litvínov and Kralupy; Polish Orlen group',
        note: `Revenue of CZK 150.3 bn. ${FX} A subsidiary of Poland’s Orlen.`,
        confidence: 'computed', sourceName: 'Orlen Unipetrol, via Wikipedia (2025)',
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
        note: 'Share of value added in the business economy by firm size (people employed): €191 bn in total. Micro firms have under 10 people; small 10–49.',
        segments: [
          { label: 'Large (250+)', value: 44.3, color: '#8c3b2e' },
          { label: 'Medium (50–249)', value: 19.1, color: '#c98b3a' },
          { label: 'Small (10–49)', value: 15.3, color: '#a8a27a' },
          { label: 'Micro', value: 21.4, color: '#6f7a5a' },
        ],
      },
    ],
    stats: [
      {
        label: 'Top 5 firms',
        value: '19% of GDP',
        year: '2025',
        confidence: 'computed',
        note: '(€30.1 + 13.5 + 8.6 + 6.5 + 6.1 bn) = €64.8 bn in sales ÷ GDP of €346 bn. Škoda alone is nearly half of that, and a good share of sales is earned abroad. Foxconn’s Czech arm also sells over CZK 100 bn but was not checked.',
        source: { name: 'Company results for 2025 (see each card); GDP from World Bank', url: 'https://data.worldbank.org/indicator/NY.GDP.MKTP.CD' },
      },
      {
        label: 'Large firms',
        value: '44.3%',
        year: '2023',
        confidence: 'computed',
        note: 'Share of business value added made by firms with 250 or more people: €84.5 bn of €190.8 bn.',
        source: EUROSTAT_SIZE_2023,
      },
    ],
  },
];
