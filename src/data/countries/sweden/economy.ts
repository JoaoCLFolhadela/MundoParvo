import type { StatSection, Source } from '../../types';
import { POWER_SOURCES } from '../../energy';
import { shared } from './shared';
// Company logos from Wikimedia Commons (public domain), where a free file exists
import ericssonLogo from './logos/ericsson.png';
import hmLogo from './logos/hm.png';

const SEK_NOTE = 'Converted at 11.097 kronor per euro (2025 average, World Bank).';

const EUROSTAT_DEFICIT_2025: Source = {
  name: 'Eurostat, government deficit/surplus (gov_10dd_edpt1), 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/gov_10dd_edpt1/default/table',
};
const RIKSGALDEN_RATING: Source = {
  name: 'Swedish National Debt Office (Riksgälden): Sweden’s credit ratings',
  url: 'https://www.riksgalden.se/en/our-operations/central-government-borrowing/sweden-as-an-issuer/rating/',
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
const OWID_ENERGY: Source = {
  name: 'Our World in Data energy dataset (Ember, Energy Institute)',
  url: 'https://github.com/owid/energy-data',
};
const GEONUCLEAR: Source = {
  name: 'GeoNuclearData (from IAEA PRIS)',
  url: 'https://github.com/cristianst85/GeoNuclearData',
};

const SECTOR_COLORS = {
  farming: '#6f7a5a', industry: '#8c3b2e', construction: '#a8a27a',
  trade: '#c98b3a', state: '#4f6b7a', other: '#9a7f6a',
};

/** Power source inks, the same as the map's Energy layers */
const POWER = Object.fromEntries(POWER_SOURCES.map((p) => [p.id, p.colour])) as Record<(typeof POWER_SOURCES)[number]['id'], string>;

export const economy: StatSection[] = [
  {
    title: 'Treasury',
    stats: [
      { ...shared['GDP'], note: 'World Bank figure converted to euros. A small, export-driven economy built on engineering, forestry, steel and a strong tech sector.' },
      shared['GDP per capita'],
      shared['GDP growth'],
      { ...shared['Unemployment'], note: 'International (ILO) measure. High for a Nordic country, and well above the EU average among people born abroad.' },
      shared['Inflation'],
      { ...shared['Exports'], note: 'Goods and services. Machinery and vehicles are the biggest goods group.' },
      { ...shared['Public debt'], note: 'Among the lowest in the EU; the national fiscal framework sets a surplus target over the cycle.' },
      {
        label: 'Budget balance',
        value: '−1.6% deficit',
        year: '2025',
        confidence: 'official',
        note: 'General government net borrowing (Eurostat, ESA 2010), the same as in 2024.',
        source: EUROSTAT_DEFICIT_2025,
      },
      {
        label: 'Credit rating',
        value: 'AAA',
        year: '2026',
        confidence: 'official',
        note: 'Top rating from all three big agencies (S&P AAA, Moody’s Aaa, Fitch AAA), each with a stable outlook according to the National Debt Office.',
        source: RIKSGALDEN_RATING,
      },
      { label: 'Currency', value: 'Swedish krona (SEK)', note: 'Sweden joined the EU in 1995 but voters rejected the euro in a 2003 referendum. In 2025, €1 bought 11.097 kronor on average.', confidence: 'official' },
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
        note: '€539 bn of value added. Manufacturing alone makes 13.3%. Other: professional and administrative services 12.3%, property 9.5%, information 8.6%, finance 4.6%, arts and other services 2.9%.',
        segments: [
          { label: 'Farming & fishing', value: 1.7, color: SECTOR_COLORS.farming },
          { label: 'Industry & energy', value: 17.1, color: SECTOR_COLORS.industry },
          { label: 'Construction', value: 6.0, color: SECTOR_COLORS.construction },
          { label: 'Trade, transport & tourism', value: 16.8, color: SECTOR_COLORS.trade },
          { label: 'State, schools & health', value: 20.6, color: SECTOR_COLORS.state },
          { label: 'Finance, property & other', value: 37.8, color: SECTOR_COLORS.other },
        ],
      },
      {
        title: 'What it exports',
        pie: true,
        year: '2025',
        confidence: 'computed',
        source: EUROSTAT_TRADE_2025,
        note: '€185 bn of goods, to the EU and the rest of the world. Machinery and vehicles include trucks, cars, telecom equipment and mining machinery. Chemicals include medicines. Other manufactures include paper, iron and steel.',
        segments: [
          { label: 'Machinery & vehicles', value: 39.0, color: '#8c3b2e' },
          { label: 'Other manufactures', value: 25.4, color: '#c98b3a' },
          { label: 'Chemicals & medicines', value: 14.6, color: '#6f7a5a' },
          { label: 'Food & drink', value: 7.0, color: '#a8a27a' },
          { label: 'Fuels', value: 6.6, color: '#4f6b7a' },
          { label: 'Raw materials & other', value: 7.4, color: '#d8cdb0' },
        ],
      },
    ],
  },
  {
    title: 'Energy',
    stats: [
      {
        label: 'Power produced', indicator: 'power',
        value: '172.2 TWh',
        year: '2024',
        confidence: 'official',
        note: 'Electricity generated in Sweden; Sweden makes far more than it uses and exports the rest.',
        source: OWID_ENERGY,
      },
      {
        label: 'Power per capita', indicator: 'powerPerPerson',
        value: '16,230 kWh',
        year: '2024',
        confidence: 'computed',
        note: 'Electricity generated divided by residents. Among the highest in the EU.',
        source: OWID_ENERGY,
      },
      {
        label: 'Renewable electricity', indicator: 'renewableShare',
        value: '69.4%',
        year: '2024',
        confidence: 'official',
        note: 'Share of electricity generated: hydro, wind, solar and bioenergy. Nuclear, another 29.4%, is not counted.',
        source: OWID_ENERGY,
      },
      {
        label: 'Energy use per capita', indicator: 'energyPerPerson',
        value: '44,190 kWh',
        year: '2024',
        confidence: 'computed',
        note: 'All primary energy (power, heating, transport fuel and the large forest and steel industries), divided by residents.',
        source: { name: 'Our World in Data: primary energy use per person (Energy Institute, EIA)', url: 'https://ourworldindata.org/grapher/energy-mix?metric=per_capita&source=total' },
      },
      shared['CO2 per capita'],
      {
        label: 'Top power source',
        value: 'Hydro, 37.5%',
        year: '2024',
        confidence: 'official',
        note: 'Nuclear followed with 29.4%, then wind 23.5% and bioenergy 5.9%. Most hydro is in the northern rivers.',
        source: OWID_ENERGY,
      },
      {
        label: 'Nuclear reactors',
        value: '6 running',
        year: '2024',
        confidence: 'official',
        note: 'Three at Forsmark, two at Ringhals (3 and 4) and one at Oskarshamn (3). Sweden voted in 1980 to phase out nuclear power, but the 2023 energy policy now backs building new reactors.',
        source: GEONUCLEAR,
      },
      {
        label: 'Power imports',
        value: 'Net exporter (−24% of use)',
        year: '2024',
        confidence: 'computed',
        note: 'Net exports of 33.4 TWh against 138.7 TWh used. Sweden exports power to its neighbours, which makes it a net supplier rather than an importer.',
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
          { label: 'Hydro', value: 37.5, color: POWER.hydro },
          { label: 'Nuclear', value: 29.4, color: POWER.nuclear },
          { label: 'Wind', value: 23.5, color: POWER.wind },
          { label: 'Bioenergy', value: 5.9, color: POWER.bio },
          { label: 'Solar', value: 2.4, color: POWER.solar },
          { label: 'Oil', value: 1.1, color: POWER.oil },
          { label: 'Gas', value: 0.1, color: POWER.gas },
        ],
      },
    ],
  },
  {
    title: 'Great companies',
    companies: [
      {
        name: 'Volvo Group', initials: 'V', color: '#003057', sector: 'Trucks & machinery',
        figure: '€43.2 bn', figureLabel: 'net sales 2025', detail: 'Volvo trucks, Renault Trucks, Mack, construction equipment; Gothenburg',
        note: `Net sales SEK 479.2 bn, 3% lower than 2024 at constant exchange rates. Adjusted operating income SEK 51.2 bn. ${SEK_NOTE} Not the same company as Volvo Cars.`,
        confidence: 'computed', sourceName: 'Volvo Group, Annual Report 2025 (Feb 2026)',
      },
      {
        name: 'Volvo Cars', initials: 'VC', color: '#1c3d6e', sector: 'Cars',
        figure: '€32.2 bn', figureLabel: 'revenue 2025', detail: 'Over 710,000 cars sold; owned mostly by China’s Geely',
        note: `Revenue SEK 357.3 bn; net loss SEK 3.0 bn; adjusted operating income SEK 12.5 bn. ${SEK_NOTE}`,
        confidence: 'computed', sourceName: 'Volvo Cars, Q4 2025 report (Feb 2026)',
      },
      {
        name: 'Ericsson', logo: ericssonLogo, initials: 'E', color: '#0082f0', sector: 'Telecom equipment',
        figure: '€21.3 bn', figureLabel: 'net sales 2025', detail: '5G networks and core software; net income SEK 28.7 bn',
        note: `Net sales SEK 236.7 bn, down 5% from SEK 247.9 bn; the 2025 profit rebounded after large write-downs in 2024. ${SEK_NOTE}`,
        confidence: 'computed', sourceName: 'Ericsson, Q4 and full-year report 2025 (Jan 2026)',
      },
      {
        name: 'Vattenfall', initials: 'VF', color: '#ffda00', sector: 'Energy',
        figure: '€21.2 bn', figureLabel: 'net sales 2025', detail: 'State-owned; hydro, nuclear, wind, heat and grids in Sweden, Germany and the Netherlands',
        note: `Net sales SEK 234.9 bn (SEK 245.6 bn in 2024); underlying operating profit SEK 30.9 bn. Owned by the Swedish state. ${SEK_NOTE}`,
        confidence: 'computed', sourceName: 'Vattenfall, Q4 and year-end report 2025 (Feb 2026)',
      },
      {
        name: 'H&M Group', logo: hmLogo, initials: 'H&M', color: '#e50010', sector: 'Fashion retail',
        figure: '€20.6 bn', figureLabel: 'net sales 2025', detail: 'H&M, COS, Monki, Weekday; profit after tax SEK 12.1 bn',
        note: `Net sales SEK 228.3 bn for the financial year 1 Dec 2024 to 30 Nov 2025 (SEK 234.5 bn the year before). ${SEK_NOTE}`,
        confidence: 'computed', sourceName: 'H&M, full-year report 2025 (Jan 2026)',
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
        note: 'Share of value added in the business economy by firm size (people employed): €352 bn in total. Micro firms have under 10 people; small 10–49.',
        segments: [
          { label: 'Large (250+)', value: 52.6, color: '#8c3b2e' },
          { label: 'Medium (50–249)', value: 18.5, color: '#c98b3a' },
          { label: 'Small (10–49)', value: 13.7, color: '#a8a27a' },
          { label: 'Micro', value: 15.2, color: '#6f7a5a' },
        ],
      },
    ],
    stats: [
      {
        label: 'Top 5 firms',
        value: '23% of GDP',
        year: '2025',
        confidence: 'computed',
        note: '(€43.2 + 32.2 + 21.3 + 21.2 + 20.6 bn) = €138.5 bn in worldwide sales ÷ GDP of €592 bn. Most is earned abroad.',
        source: { name: 'Company results for 2025 (see each card); GDP from World Bank', url: 'https://data.worldbank.org/indicator/NY.GDP.MKTP.CD' },
      },
      {
        label: 'Large firms',
        value: '52.6%',
        year: '2023',
        confidence: 'computed',
        note: 'Share of business value added made by firms with 250 or more people: €185 bn of €352 bn.',
        source: EUROSTAT_SIZE_2023,
      },
    ],
  },
];
