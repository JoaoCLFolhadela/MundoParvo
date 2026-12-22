import type { StatSection, Source } from '../../types';
import { POWER_SOURCES } from '../../energy';
import { shared } from './shared';

const EUROSTAT_DEFICIT_2025: Source = {
  name: 'Eurostat, government deficit/surplus (gov_10dd_edpt1), 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/gov_10dd_edpt1/default/table',
};

const RATINGS_2026: Source = {
  name: 'Lithuanian Ministry of Finance: sovereign ratings of Central and Eastern Europe (updated 10 Nov 2026)',
  url: 'https://finmin.lrv.lt/en/competence-areas/state-debt-management/credit-ratings/sovereign-ratings-central-and-eastern-europe/',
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
      { ...shared['GDP'], note: 'World Bank figure converted to euros. A small, open, digital economy, in the euro since 2011.' },
      shared['GDP per capita'],
      { ...shared['GDP growth'], note: 'Weak recovery after output fell in 2022–2024, one of the longest slumps in the EU. Tax rises and weak demand in the Nordic neighbours held growth back.' },
      { ...shared['Unemployment'], note: 'International (ILO) measure. Up sharply since 2022, well above the 2019 level of about 4.4%.' },
      { ...shared['Inflation'], note: 'Among the highest in the euro area, driven by the 2024–2025 rises in VAT (to 24%) and excise duties.' },
      { ...shared['Exports'], note: 'Goods and services. Electronics, machinery, wood products and ICT services lead; Finland, Sweden and Latvia are the main customers.' },
      { ...shared['Public debt'], note: 'Among the lowest in the EU, though rising fast from 6% of GDP in 2019 because of defence spending and deficits.' },
      {
        label: 'Budget balance',
        value: '−2.0% deficit',
        year: '2025',
        confidence: 'official',
        note: 'General government deficit (Eurostat, ESA 2010), after −1.6% in 2024. Defence spending is about 5% of GDP (OSW, Sept 2026).',
        source: EUROSTAT_DEFICIT_2025,
      },
      {
        label: 'Credit rating',
        value: 'A+ / A1',
        year: '2026',
        confidence: 'estimate',
        note: 'Fitch A+ (stable) and Moody’s A1 (stable) per the Lithuanian finance ministry’s table of November 2026. S&P, which held Estonia at A+ in 2024, is shown as unrated on that table, and the reason was not found, hence the estimate flag.',
        source: RATINGS_2026,
      },
      { label: 'Currency', value: 'Euro (€)', note: 'Since 1 January 2011 (the first former Soviet republic to adopt it); the kroon before, pegged to the German mark and then the euro.', confidence: 'official' },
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
        note: '€36.5 bn of value added. Manufacturing alone makes 12.5%. Other: property 10.7%, professional and administrative services 10.4%, information and communication 9.4%, finance 6.2%, arts and other services 2.9%.',
        segments: [
          { label: 'Farming & fishing', value: 1.9, color: SECTOR_COLORS.farming },
          { label: 'Industry & energy', value: 16.5, color: SECTOR_COLORS.industry },
          { label: 'Construction', value: 6.2, color: SECTOR_COLORS.construction },
          { label: 'Trade, transport & tourism', value: 18.0, color: SECTOR_COLORS.trade },
          { label: 'State, schools & health', value: 17.8, color: SECTOR_COLORS.state },
          { label: 'Finance, property & other', value: 39.6, color: SECTOR_COLORS.other },
        ],
      },
      {
        title: 'What it exports',
        pie: true,
        year: '2025',
        confidence: 'computed',
        source: EUROSTAT_TRADE_2025,
        note: '€18.6 bn of goods. Machinery includes telecoms equipment and electronics; other manufactures include wood products and furniture, a Baltic specialty. Fuels are mostly refined oil and shale oil. Services, notably ICT and transport, are not counted here.',
        segments: [
          { label: 'Machinery & vehicles', value: 33.0, color: '#8c3b2e' },
          { label: 'Other manufactures', value: 28.8, color: '#c98b3a' },
          { label: 'Food & drink', value: 11.6, color: '#a8a27a' },
          { label: 'Raw materials', value: 8.9, color: '#6f7a5a' },
          { label: 'Fuels', value: 8.5, color: '#4f6b7a' },
          { label: 'Chemicals & other', value: 9.2, color: '#d8cdb0' },
        ],
      },
    ],
  },
  {
    title: 'Energy',
    stats: [
      {
        label: 'Power produced', indicator: 'power',
        value: '6.26 TWh',
        year: '2024',
        confidence: 'official',
        note: 'Electricity generated in Estonia; the output of the Narva oil-shale plants has fallen from about 12 TWh in the early 2010s, as the EU carbon price made them uncompetitive.',
        source: OWID_ENERGY,
      },
      {
        label: 'Power per capita', indicator: 'powerPerPerson',
        value: '4,601 kWh',
        year: '2024',
        confidence: 'computed',
        note: 'Electricity generated divided by residents.',
        source: OWID_ENERGY,
      },
      {
        label: 'Renewable electricity', indicator: 'renewableShare',
        value: '55.8%',
        year: '2024',
        confidence: 'official',
        note: 'Share of electricity generated: wood and biomass, solar, wind and a little hydro. It was 31% in 2022.',
        source: OWID_ENERGY,
      },
      {
        label: 'Energy use per capita', indicator: 'energyPerPerson',
        value: '38,920 kWh',
        year: '2024',
        confidence: 'computed',
        note: 'All primary energy (power, heating, transport fuel and the shale-oil industry), divided by residents.',
        source: { name: 'Our World in Data: primary energy use per person (Energy Institute, EIA)', url: 'https://ourworldindata.org/grapher/energy-mix?metric=per_capita&source=total' },
      },
      shared['CO2 per capita'],
      {
        label: 'Top power source',
        value: 'Oil shale, 43.0%',
        year: '2024',
        confidence: 'official',
        note: 'Counted as oil in the energy data; it is Estonia’s own oil shale, burned in the Narva region. Biomass followed with 21.4%, then solar 17.1% and wind 16.8%.',
        source: OWID_ENERGY,
      },
      {
        label: 'Nuclear reactors',
        value: 'None',
        year: '2026',
        confidence: 'official',
        note: 'Estonia has never had a nuclear plant on its own soil. The Russian-built Sillamäe uranium works and the Paldiski naval training reactors (closed 1994) are the only nuclear legacy.',
        source: OWID_ENERGY,
      },
      {
        label: 'Power imports',
        value: '32% of use',
        year: '2024',
        confidence: 'computed',
        note: 'Net imports: 2.92 TWh of 9.18 TWh used, mostly from Finland, Latvia and Lithuania, after the Baltic grid left the Russian system in February 2025.',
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
        note: 'Share of electricity generated, by source. Oil is oil shale. Gas 1.3% and hydro 0.5% are not shown separately.',
        segments: [
          { label: 'Oil shale', value: 43.0, color: POWER.oil },
          { label: 'Bioenergy', value: 21.4, color: POWER.bio },
          { label: 'Solar', value: 17.1, color: POWER.solar },
          { label: 'Wind', value: 16.8, color: POWER.wind },
          { label: 'Gas', value: 1.3, color: POWER.gas },
          { label: 'Hydro', value: 0.5, color: POWER.hydro },
        ],
      },
    ],
  },
  {
    title: 'Great companies',
    companies: [
      {
        name: 'Bolt', initials: 'B', color: '#34d186', sector: 'Ride-hailing & delivery',
        figure: '€2.27 bn', figureLabel: 'revenue 2025', detail: 'Tallinn-born app for taxis, scooters and food delivery in 50 countries',
        note: 'Revenue rose 14%; net profit was €0.92 m, its first annual profit since 2013. Nearly all revenue is earned abroad.',
        confidence: 'official', sourceName: 'ZAG Daily, reporting Bolt’s 2025 annual report',
      },
      {
        name: 'Infortar', initials: 'IF', color: '#1d4e89', sector: 'Energy, shipping & property',
        figure: '€1.84 bn', figureLabel: 'revenue, latest year', detail: 'Holding group with gas and electricity retail and a major stake in the ferry line Tallink',
        note: 'Aggregator figure for the latest full year, not checked against the annual report.',
        confidence: 'estimate', sourceName: 'TradingView (listed company revenue)',
      },
      {
        name: 'Eesti Energia', initials: 'EE', color: '#00a0e3', sector: 'Power & oil shale',
        figure: '€1.65 bn', figureLabel: 'revenue 2025', detail: 'State-owned utility (Enefit): oil-shale power, shale oil, renewables, retail',
        note: 'EBITDA €317.2 m; net loss €82.6 m after a €197.6 m write-down of oil-shale assets.',
        confidence: 'official', sourceName: 'Eesti Energia, 2025 results (Feb 2026)',
      },
      {
        name: 'TKM Grupp', initials: 'TKM', color: '#e30613', sector: 'Retail',
        figure: '€0.92 bn', figureLabel: 'revenue, latest year', detail: 'Tallinna Kaubamaja: Selver supermarkets, department stores, Viking Motors',
        note: 'Aggregator figure for the latest full year, not checked against the annual report.',
        confidence: 'estimate', sourceName: 'TradingView (listed company revenue)',
      },
      {
        name: 'Tallink Grupp', initials: 'T', color: '#003a70', sector: 'Ferries & hotels',
        figure: '€0.77 bn', figureLabel: 'revenue, latest year', detail: 'Baltic Sea ferries linking Tallinn with Helsinki, Stockholm and Riga',
        note: 'Aggregator figure for the latest full year, not checked against the annual report.',
        confidence: 'estimate', sourceName: 'TradingView (listed company revenue)',
      },
    ],
    shareTitle: 'Their share of the economy',
    intro:
      'How much of the economy the biggest firms account for. Sales are not value added, so they can rival GDP. Unlisted retailers and fuel sellers were not compared, so this list may miss a firm or two.',
    bars: [
      {
        title: 'Who makes the business economy',
        year: '2024',
        confidence: 'computed',
        source: EUROSTAT_SIZE_2024,
        note: 'Share of value added at factor cost in the business economy by firm size (people employed): €23.5 bn in total. Micro firms have under 10 people; small 10–49. Shares sum to 99.9 because of rounding.',
        segments: [
          { label: 'Large (250+)', value: 24.4, color: '#8c3b2e' },
          { label: 'Medium (50–249)', value: 23.6, color: '#c98b3a' },
          { label: 'Small (10–49)', value: 22.2, color: '#a8a27a' },
          { label: 'Micro', value: 29.7, color: '#6f7a5a' },
        ],
      },
    ],
    stats: [
      {
        label: 'Top 5 firms',
        value: '18% of GDP',
        year: '2025',
        confidence: 'estimate',
        note: '(€2.27 + 1.84 + 1.65 + 0.92 + 0.77 bn) = €7.4 bn in sales ÷ GDP of €42 bn. Three of the five figures come from an aggregator, and Bolt earns nearly all its revenue abroad.',
        source: { name: 'Company results and TradingView (see each card); GDP from World Bank', url: 'https://data.worldbank.org/indicator/NY.GDP.MKTP.CD' },
      },
      {
        label: 'Large firms',
        value: '24.4%',
        year: '2024',
        confidence: 'computed',
        note: 'Share of business value added made by firms with 250 or more people: €5.7 bn of €23.5 bn. Far below Germany (54%): Estonia’s economy rests on small and medium firms.',
        source: EUROSTAT_SIZE_2024,
      },
    ],
  },
];
