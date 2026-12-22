import type { StatSection, Source } from '../../types';
import { POWER_SOURCES } from '../../energy';
import { shared } from './shared';

const EUROSTAT_DEFICIT_2025: Source = {
  name: 'Eurostat, government deficit/surplus (gov_10dd_edpt1), 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/gov_10dd_edpt1/default/table',
};

const RATINGS: Source = {
  name: 'Latvian State Treasury (Kase): S&P affirmation of 29 May 2026; Moody’s of 16 Jan 2026; Fitch of 24 Apr 2026',
  url: 'https://www.kase.gov.lv/en/news/sp-global-affirmed-latvias-credit-rating-stable-0',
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

const TOP101: Source = {
  name: 'TOP 101 Latvia’s most valuable companies, 2026 edition (turnover 2025, from company accounts)',
  url: 'https://top101.lv/en/',
};

/** Power source inks, the same as the map's Energy layers */
const POWER = Object.fromEntries(POWER_SOURCES.map((p) => [p.id, p.colour])) as Record<(typeof POWER_SOURCES)[number]['id'], string>;

export const economy: StatSection[] = [
  {
    title: 'Treasury',
    stats: [
      { ...shared['GDP'], note: 'World Bank figure converted to euros. A small, open economy: services, transit through the ports of Riga, Ventspils and Liepāja, timber and food.' },
      shared['GDP per capita'],
      { ...shared['GDP growth'], note: 'Growth has been slow since the 2022 energy shock; the government puts underlying growth at about 2%.' },
      { ...shared['Unemployment'], note: 'International (ILO) measure. Regional gaps are wide: Latgale in the east is far above Riga.' },
      { ...shared['Inflation'], note: 'Annual average consumer price rise. Food, energy and services drove prices up faster than in most euro-area countries.' },
      { ...shared['Exports'], note: 'Goods and services. Wood products, food and machinery lead the goods; transit and transport services count too.' },
      { ...shared['Public debt'], note: 'Low by euro-area standards, but rising because of defence spending and a larger deficit.' },
      {
        label: 'Budget balance',
        value: '−2.5% deficit',
        year: '2025',
        confidence: 'official',
        note: 'General government deficit, ESA 2010 (Eurostat). The new government expects the 2027 deficit to exceed 3% of GDP while defence spending rises above 5%.',
        source: EUROSTAT_DEFICIT_2025,
      },
      {
        label: 'Credit rating',
        value: 'A (S&P)',
        year: '2026',
        confidence: 'official',
        note: 'S&P: A, stable (29 May 2026). Moody’s: A3, stable (16 Jan 2026). Fitch: A-, stable (24 Apr 2026). All three are upper-medium grade.',
        source: RATINGS,
      },
      { label: 'Currency', value: 'Euro (€)', note: 'Since 1 January 2014; the lats before.', confidence: 'official' },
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
        note: '€38.0 bn of value added. Manufacturing alone makes 11.6%. Other: finance 4.1%, information 7.3%, property 9.1%, professional and administrative services 8.1%, arts and other services 3.3% (together 31.8%).',
        segments: [
          { label: 'Farming & fishing', value: 5.3, color: SECTOR_COLORS.farming },
          { label: 'Industry & energy', value: 15.0, color: SECTOR_COLORS.industry },
          { label: 'Construction', value: 6.4, color: SECTOR_COLORS.construction },
          { label: 'Trade, transport & tourism', value: 21.5, color: SECTOR_COLORS.trade },
          { label: 'State, schools & health', value: 20.0, color: SECTOR_COLORS.state },
          { label: 'Finance, property & other', value: 31.8, color: SECTOR_COLORS.other },
        ],
      },
      {
        title: 'What it exports',
        pie: true,
        year: '2025',
        confidence: 'computed',
        source: EUROSTAT_TRADE_2025,
        note: '€19.9 bn of goods to the EU and the rest of the world. Food and drink includes grain and fish; raw materials include sawn wood, a leading Latvian export. Machinery and vehicles include electrical equipment and parts.',
        segments: [
          { label: 'Other manufactures', value: 25.7, color: '#c98b3a' },
          { label: 'Machinery & vehicles', value: 21.1, color: '#8c3b2e' },
          { label: 'Food & drink', value: 20.8, color: '#a8a27a' },
          { label: 'Raw materials & other', value: 13.5, color: '#d8cdb0' },
          { label: 'Fuels', value: 8.7, color: '#4f6b7a' },
          { label: 'Chemicals & medicines', value: 10.2, color: '#6f7a5a' },
        ],
      },
    ],
  },
  {
    title: 'Energy',
    stats: [
      {
        label: 'Power produced', indicator: 'power',
        value: '6.33 TWh',
        year: '2024',
        confidence: 'official',
        note: 'Electricity generated in Latvia, mostly by the Daugava hydro cascade (Pļaviņas, Ķegums, Rīga) and two gas plants in Riga.',
        source: OWID_ENERGY,
      },
      {
        label: 'Power per capita', indicator: 'powerPerPerson',
        value: '3,382 kWh',
        year: '2024',
        confidence: 'computed',
        note: 'Electricity generated divided by residents.',
        source: OWID_ENERGY,
      },
      {
        label: 'Renewable electricity', indicator: 'renewableShare',
        value: '73.5%',
        year: '2024',
        confidence: 'official',
        note: 'Share of electricity generated: hydro, biomass, wind and solar. It swings with river flow: 77.7% in 2023.',
        source: OWID_ENERGY,
      },
      {
        label: 'Energy use per capita', indicator: 'energyPerPerson',
        value: '17,530 kWh',
        year: '2024',
        confidence: 'computed',
        note: 'All primary energy (power, heating including wood, transport fuel), divided by residents.',
        source: { name: 'Our World in Data: primary energy use per person (Energy Institute, EIA)', url: 'https://ourworldindata.org/grapher/energy-mix?metric=per_capita&source=total' },
      },
      shared['CO2 per capita'],
      {
        label: 'Top power source',
        value: 'Hydro, 50.7%',
        year: '2024',
        confidence: 'official',
        note: 'Gas followed with 26.5%, then bioenergy 9.8%, solar 8.5% and wind 4.4%. Hydro fell from 59.4% in 2023, a dry year effect.',
        source: OWID_ENERGY,
      },
      {
        label: 'Nuclear reactors',
        value: 'None',
        year: '2026',
        confidence: 'official',
        note: 'Latvia has never run a nuclear power plant. It left the Baltic synchronous grid with Russia in February 2025 and now runs in sync with continental Europe.',
        source: OWID_ENERGY,
      },
      {
        label: 'Power imports',
        value: '14% of use',
        year: '2024',
        confidence: 'computed',
        note: 'Net imports: 1.07 TWh of 7.40 TWh used, up from 11% in 2023. Imports come over the Lithuanian, Estonian and (until 2025) Russian links.',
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
          { label: 'Hydro', value: 50.7, color: POWER.hydro },
          { label: 'Gas', value: 26.5, color: POWER.gas },
          { label: 'Bioenergy', value: 9.8, color: POWER.bio },
          { label: 'Solar', value: 8.5, color: POWER.solar },
          { label: 'Wind', value: 4.4, color: POWER.wind },
        ],
      },
    ],
  },
  {
    title: 'Great companies',
    companies: [
      {
        name: 'Latvenergo', initials: 'LE', color: '#c8102e', sector: 'Power & gas',
        figure: '€1.57 bn', figureLabel: 'revenue 2025', detail: 'State-owned electricity generator and retailer in the three Baltic states',
        note: 'Group revenue fell 8% in 2025 on lower power prices; profit €198.8 m, EBITDA €440.1 m. The Daugava hydro plants are the core.',
        confidence: 'official', sourceName: 'Latvenergo Group audited results for 2025',
      },
      {
        name: 'Rimi Latvia', initials: 'R', color: '#e30613', sector: 'Food retail',
        figure: '€1.20 bn', figureLabel: 'turnover 2025', detail: 'Supermarkets and hypermarkets; Baltic arm of Sweden’s ICA Gruppen',
        note: 'Turnover of the Latvian company only, as listed in the TOP 101 ranking from company accounts. Largest or second-largest grocer.',
        confidence: 'official', sourceName: 'TOP 101 Latvia, 2026 edition',
      },
      {
        name: 'Maxima Latvija', initials: 'M', color: '#e2001a', sector: 'Food retail',
        figure: '€1.14 bn', figureLabel: 'turnover 2025', detail: 'Discount supermarkets; owned by Lithuania’s Vilniaus Prekyba group',
        note: 'Turnover rose 3.2% while profit fell 1.2% to €50.2 m (Lursoft database, via LSM).',
        confidence: 'official', sourceName: 'Lursoft via LSM.lv, 30 April 2026',
      },
      {
        name: 'ELKO Group', initials: 'EK', color: '#005eb8', sector: 'IT distribution',
        figure: '€1.11 bn', figureLabel: 'revenue 2025', detail: 'Riga-listed distributor of consumer electronics and IT products across the Baltics and Nordics',
        note: 'Group revenue, earned mostly outside Latvia; net profit €12.7 m. Thin margins are normal in distribution.',
        confidence: 'official', sourceName: 'ELKO Group audited annual report 2025',
      },
      {
        name: 'airBaltic', initials: 'aB', color: '#9bca3e', sector: 'Airline',
        figure: '€746 m', figureLabel: 'turnover', detail: 'National carrier flying Airbus A220-300s from Riga; majority state-owned, with Lufthansa as a minority holder',
        note: 'TOP 101 lists turnover of €746.0 m and EBITDA of €123 m but does not state the financial year, so the figure is an estimate for 2025. Banks are left out of this list: their turnover counts money flows, not sales.',
        confidence: 'estimate', sourceName: 'TOP 101 Latvia, 2026 edition',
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
        note: 'Share of value added in industry, construction and market services by firm size (people employed): €22.3 bn in total. Micro firms have under 10 people; small 10–49 (worked out as the remainder).',
        segments: [
          { label: 'Large (250+)', value: 31.5, color: '#8c3b2e' },
          { label: 'Medium (50–249)', value: 25.6, color: '#c98b3a' },
          { label: 'Small (10–49)', value: 23.1, color: '#a8a27a' },
          { label: 'Micro', value: 19.8, color: '#6f7a5a' },
        ],
      },
    ],
    stats: [
      {
        label: 'Top 5 firms',
        value: '13% of GDP',
        year: '2025',
        confidence: 'computed',
        note: '(€1.57 + 1.20 + 1.14 + 1.11 + 0.75 bn) = €5.77 bn in sales ÷ GDP of €43 bn. Elko earns most of its sales abroad, and airBaltic’s year is unconfirmed.',
        source: TOP101,
      },
      {
        label: 'Large firms',
        value: '31.5%',
        year: '2024',
        confidence: 'computed',
        note: 'Share of business value added made by firms with 250 or more people: €7.0 bn of €22.3 bn. Well below Germany (54%): Latvia has many small firms.',
        source: EUROSTAT_SIZE_2024,
      },
    ],
  },
];
