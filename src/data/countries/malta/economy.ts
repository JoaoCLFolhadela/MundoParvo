import type { StatSection, Source } from '../../types';
import { POWER_SOURCES } from '../../energy';
import { shared } from './shared';

const EUROSTAT_DEFICIT_2025: Source = {
  name: 'Eurostat, government deficit/surplus (gov_10dd_edpt1), 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/gov_10dd_edpt1/default/table',
};

const TREASURY_RATINGS: Source = {
  name: 'Malta Ministry for Finance, Credit Ratings (May 2026), with Fitch affirmation of 21 Aug 2026',
  url: 'https://treasury.gov.mt/wp-content/uploads/2026/05/Malta-Credit-Ratings.pdf',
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

const EUROSTAT_IMPORTS: Source = {
  name: 'Eurostat, electricity imports (nrg_ti_eh), 2024',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/nrg_ti_eh/default/table',
};

/** Power source inks, the same as the map's Energy layers */
const POWER = Object.fromEntries(POWER_SOURCES.map((p) => [p.id, p.colour])) as Record<(typeof POWER_SOURCES)[number]['id'], string>;

export const economy: StatSection[] = [
  {
    title: 'Treasury',
    stats: [
      { ...shared['GDP'], note: 'World Bank figure converted to euros. One of the EU’s smallest economies, but among its fastest-growing: services, gaming, finance, tourism and shipping carry it.' },
      shared['GDP per capita'],
      { ...shared['GDP growth'], note: 'Among the fastest in the euro area for several years running.' },
      { ...shared['Unemployment'], note: 'International (ILO) measure; one of the lowest in the EU, helped by a large foreign workforce.' },
      shared['Inflation'],
      { ...shared['Exports'], note: 'Goods and services. Very high for a small island: services such as gaming, tourism and finance, plus re-exports, make up most of it.' },
      { ...shared['Public debt'], note: 'Moderate for the euro area. Fitch expects it to settle around 46% of GDP through 2028.' },
      {
        label: 'Budget balance',
        value: '−2.1% deficit',
        year: '2025',
        confidence: 'official',
        note: 'General government deficit as a share of GDP (Eurostat, ESA 2010), down from 3.5% in 2024. Fitch cites 2.2% on its own vintage of the data and expects about 2% in coming years.',
        source: EUROSTAT_DEFICIT_2025,
      },
      {
        label: 'Credit rating',
        value: 'A+ (Fitch)',
        year: '2026',
        confidence: 'official',
        note: 'Fitch affirmed A+ with a stable outlook in August 2026. Others, all stable: Moody’s A2 (Nov 2026), S&P A- (Dec 2026), Morningstar DBRS A (high) (Apr 2026), Scope A+ (May 2026).',
        source: TREASURY_RATINGS,
      },
      { label: 'Currency', value: 'Euro (€)', note: 'Since 1 January 2008; the Maltese lira before, at 0.4293 lira per euro.', confidence: 'official' },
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
        note: '€22.7 bn of value added. Manufacturing alone makes 5.7%. Finance, property and other: information and communication 13.0% (which includes online gaming), professional and administrative services 17.6%, property 8.2%, finance 8.4%, arts and other services 8.0%.',
        segments: [
          { label: 'Farming & fishing', value: 0.6, color: SECTOR_COLORS.farming },
          { label: 'Industry & energy', value: 7.1, color: SECTOR_COLORS.industry },
          { label: 'Construction', value: 4.0, color: SECTOR_COLORS.construction },
          { label: 'Trade, transport & tourism', value: 18.1, color: SECTOR_COLORS.trade },
          { label: 'State, schools & health', value: 15.1, color: SECTOR_COLORS.state },
          { label: 'Finance, property & other', value: 55.1, color: SECTOR_COLORS.other },
        ],
      },
      {
        title: 'What it exports',
        pie: true,
        year: '2025',
        confidence: 'computed',
        source: EUROSTAT_TRADE_2025,
        note: '€3.5 bn of goods, which is far less than its service exports. Machinery includes semiconductors and electronics (STMicroelectronics in Kirkop), aircraft parts and ships; fuels are re-exports of refined products; chemicals include medicines.',
        segments: [
          { label: 'Machinery & vehicles', value: 35.1, color: '#8c3b2e' },
          { label: 'Other manufactures', value: 23.1, color: '#c98b3a' },
          { label: 'Chemicals & medicines', value: 20.2, color: '#6f7a5a' },
          { label: 'Food & drink', value: 9.7, color: '#a8a27a' },
          { label: 'Fuels', value: 8.5, color: '#4f6b7a' },
          { label: 'Raw materials & other', value: 3.4, color: '#d8cdb0' },
        ],
      },
    ],
  },
  {
    title: 'Energy',
    stats: [
      {
        label: 'Power produced', indicator: 'power',
        value: '2.19 TWh',
        year: '2024',
        confidence: 'official',
        note: 'Electricity generated in Malta, almost all in gas plants at Delimara. Since 2015 a 200 MW cable to Sicily also supplies power.',
        source: OWID_ENERGY,
      },
      {
        label: 'Power per capita', indicator: 'powerPerPerson',
        value: '4,058 kWh',
        year: '2024',
        confidence: 'computed',
        note: 'Electricity generated divided by residents. Air-conditioning in summer is the main driver of demand.',
        source: OWID_ENERGY,
      },
      {
        label: 'Renewable electricity', indicator: 'renewableShare',
        value: '15.5%',
        year: '2024',
        confidence: 'official',
        note: 'Share of electricity generated: nearly all rooftop and ground solar. No hydro or wind of any size.',
        source: OWID_ENERGY,
      },
      {
        label: 'Energy use per capita', indicator: 'energyPerPerson',
        value: '67,320 kWh',
        year: '2024',
        confidence: 'computed',
        note: 'All primary energy, divided by residents.',
        source: { name: 'Our World in Data: primary energy use per person (Energy Institute, EIA)', url: 'https://ourworldindata.org/grapher/energy-mix?metric=per_capita&source=total' },
      },
      shared['CO2 per capita'],
      {
        label: 'Top power source',
        value: 'Gas, 84.0%',
        year: '2024',
        confidence: 'official',
        note: 'Solar followed with 15.1%; oil and bioenergy 0.5% each.',
        source: OWID_ENERGY,
      },
      {
        label: 'Nuclear reactors',
        value: 'None',
        year: '2026',
        confidence: 'official',
        note: 'Malta has never had a nuclear power station and has none planned.',
        source: { name: 'GeoNuclearData (from IAEA PRIS), ODbL', url: 'https://github.com/cristianst85/GeoNuclearData' },
      },
      {
        label: 'Power imports',
        value: '31% of use',
        year: '2024',
        confidence: 'computed',
        note: 'Net imports via the Malta–Sicily interconnector: 0.97 TWh of about 3.16 TWh used (2.19 TWh generated plus imports, minus 0.003 TWh exported).',
        source: EUROSTAT_IMPORTS,
      },
    ],
    bars: [
      {
        title: 'Where power comes from',
        pie: true,
        year: '2024',
        confidence: 'official',
        source: OWID_ENERGY,
        note: 'Share of electricity generated in Malta, by source; imports from Sicily are not included.',
        segments: [
          { label: 'Gas', value: 84.0, color: POWER.gas },
          { label: 'Solar', value: 15.1, color: POWER.solar },
          { label: 'Oil', value: 0.5, color: POWER.oil },
          { label: 'Bioenergy', value: 0.5, color: POWER.bio },
        ],
      },
    ],
  },
  {
    title: 'Great companies',
    companies: [
      {
        name: 'Hili Ventures', initials: 'HV', color: '#0b3d6b', sector: 'Conglomerate',
        figure: '€1.17 bn', figureLabel: 'revenue 2025', detail: 'Family-owned group in retail, hospitality, logistics and property; profit before tax €69.6 m',
        note: 'Privately owned group; most operations are abroad (Hungary, Bulgaria, Turkey and others), so only part of the revenue is earned in Malta.',
        confidence: 'official', sourceName: 'Hili Ventures, 2025 annual report (via Who’s Who Malta)',
      },
      {
        name: 'Bank of Valletta', initials: 'BOV', color: '#c8102e', sector: 'Banking',
        figure: '€497 m', figureLabel: 'operating income 2025', detail: 'Largest domestic bank; profit before tax €260.4 m; assets over €16.5 bn',
        note: 'A bank reports income, not sales, so the figure is not comparable with the other firms. Net interest income was €387.4 m.',
        confidence: 'official', sourceName: 'Bank of Valletta, financial year 2025 results (26 Mar 2026)',
      },
      {
        name: 'GO plc', initials: 'GO', color: '#e30613', sector: 'Telecoms',
        figure: '€254 m', figureLabel: 'revenue 2025', detail: 'Mobile, broadband, TV and enterprise services in Malta and abroad; profit €20.7 m',
        note: 'First year above a quarter of a billion euros in revenue; profit grew 31.8%.',
        confidence: 'official', sourceName: 'GO plc, full-year results 2025',
      },
      {
        name: 'Malta International Airport', initials: 'MIA', color: '#0a5ea8', sector: 'Aviation',
        figure: '€157 m', figureLabel: 'revenue 2025', detail: 'The island’s only airport; record net profit €49.8 m',
        note: 'Revenue rose 9.9% on 2024. The airport is the main gateway for tourists, who arrive almost entirely by air.',
        confidence: 'official', sourceName: 'Malta International Airport, results for the year to 31 Dec 2025',
      },
      {
        name: 'Farsons Group', initials: 'F', color: '#7a1f2b', sector: 'Beverages',
        figure: '€106.5 m', figureLabel: 'beverage revenue to Jan 2026', detail: 'Cisk lager, Kinnie, Coca-Cola bottling and Hop Leaf; food arm spun off',
        note: 'Revenue of the continuing beverage business, up 4.6%; the food business is now reported as discontinued. Net profit of €39.1 m includes a one-off €21.9 m gain on the spin-off.',
        confidence: 'official', sourceName: 'Simonds Farsons Cisk, results to 31 January 2026',
      },
    ],
    shareTitle: 'Their share of the economy',
    intro:
      'How much of the economy the biggest firms account for. Sales are not value added, so they can rival GDP. Several of Malta’s largest employers are foreign-owned or gaming firms that do not publish Malta-only figures.',
    bars: [
      {
        title: 'Who makes the business economy',
        year: '2024',
        confidence: 'computed',
        source: EUROSTAT_SIZE_2024,
        note: 'Share of value added at factor cost in the business economy by firm size (people employed): €16.7 bn in total. Micro firms have under 10 people; small 10–49.',
        segments: [
          { label: 'Large (250+)', value: 33.5, color: '#8c3b2e' },
          { label: 'Medium (50–249)', value: 21.5, color: '#c98b3a' },
          { label: 'Small (10–49)', value: 20.0, color: '#a8a27a' },
          { label: 'Micro', value: 25.0, color: '#6f7a5a' },
        ],
      },
    ],
    stats: [
      {
        label: 'Top 5 firms',
        value: '9% of GDP',
        year: '2025',
        confidence: 'computed',
        note: '(€1,170 + 497 + 254 + 157 + 106.5 m) = €2.18 bn in sales or income ÷ GDP of about €25 bn. Hili Ventures earns most abroad, and the bank figure is income, not sales.',
        source: { name: 'Company results for 2025 (see each card); GDP from World Bank', url: 'https://data.worldbank.org/indicator/NY.GDP.MKTP.CD' },
      },
      {
        label: 'Large firms',
        value: '33.5%',
        year: '2024',
        confidence: 'computed',
        note: 'Share of business value added made by the 117 firms with 250 or more people: €5.6 bn of €16.7 bn. Lower than in Germany: Malta has 56,000 micro firms.',
        source: EUROSTAT_SIZE_2024,
      },
    ],
  },
];
