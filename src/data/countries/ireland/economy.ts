import type { StatSection, Source } from '../../types';
import { POWER_SOURCES } from '../../energy';
// Company logos from Wikimedia Commons (public domain or simple text logos), shown to identify each firm
import accentureLogo from './logos/accenture.svg';
import crhLogo from './logos/crh.svg';
import medtronicLogo from './logos/medtronic.svg';
import ryanairLogo from './logos/ryanair.svg';
import flutterLogo from './logos/flutter.svg';

const CSO_ANA_2025: Source = {
  name: 'CSO, Annual National Accounts 2025 (Jul 2026)',
  url: 'https://www.cso.ie/en/releasesandpublications/ep/p-ana/annualnationalaccounts2025/keyfindings/',
};

const CSO_GFS_2025: Source = {
  name: 'CSO, Government Finance Statistics 2025 (Apr 2026)',
  url: 'https://www.cso.ie/en/releasesandpublications/ep/p-gfsa/governmentfinancestatistics2025april2026/keyfindings/',
};

const CSO_POP_2025: Source = {
  name: 'CSO, Population and Migration Estimates April 2025',
  url: 'https://www.cso.ie/en/releasesandpublications/ep/p-yin/ireland2025theyearinnumbers/2025highlights/',
};

const CSO_BII_2021: Source = {
  name: 'CSO, Business in Ireland 2021 detailed results: SMEs',
  url: 'https://www.cso.ie/en/releasesandpublications/ep/p-biidr/businessinireland2021detailedresults/smallandmediumenterprises/',
};

const WB_UNEMPLOYMENT: Source = {
  name: 'World Bank (SL.UEM.TOTL.ZS), from ILO and CSO',
  url: 'https://data.worldbank.org/indicator/SL.UEM.TOTL.ZS?locations=IE',
};

const WB_CPI: Source = {
  name: 'World Bank (FP.CPI.TOTL.ZG)',
  url: 'https://data.worldbank.org/indicator/FP.CPI.TOTL.ZG?locations=IE',
};

const WB_EXPORTS: Source = {
  name: 'World Bank (NE.EXP.GNFS.ZS)',
  url: 'https://data.worldbank.org/indicator/NE.EXP.GNFS.ZS?locations=IE',
};

const FITCH_2026: Source = {
  name: 'AJ Bell, Fitch affirms Ireland at AA, stable outlook (2026)',
  url: 'https://www.ajbell.co.uk/news/articles/fitch-affirms-ireland-sovereign-debt-rating-aa-stable-outlook',
};

const FACTBOOK: Source = {
  name: 'CIA World Factbook, Ireland (final edition, Jan 2026)',
  url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/ei.json',
};

const OWID_ENERGY: Source = {
  name: 'Our World in Data energy dataset (Ember, Energy Institute)',
  url: 'https://github.com/owid/energy-data',
};

const SECTOR_COLORS = {
  farming: '#6f7a5a', industry: '#8c3b2e', services: '#c98b3a', taxes: '#9a7f6a',
};

/** Power source inks, the same as the map's Energy layers */
const POWER = Object.fromEntries(POWER_SOURCES.map((p) => [p.id, p.colour])) as Record<(typeof POWER_SOURCES)[number]['id'], string>;

export const economy: StatSection[] = [
  {
    title: 'Treasury',
    stats: [
      {
        label: 'GDP (nominal)', indicator: 'gdp',
        value: '€602 bn',
        year: '2025',
        confidence: 'official',
        note: '€602.4 billion at current prices, up 8.0% in real terms. Inflated by multinationals that book profits and intellectual property in Ireland: the CSO’s modified measure, GNI*, is €334.0 billion, 55% of GDP.',
        source: CSO_ANA_2025,
      },
      {
        label: 'GDP per capita', indicator: 'gdpPerCapita',
        value: '€110,360',
        year: '2025',
        confidence: 'computed',
        note: '€602.4 billion ÷ 5,458,600 people (April 2025). Overstated for the same reason as GDP; GNI* per capita is €61,200 (€334.0 bn ÷ 5.46 M).',
        source: CSO_POP_2025,
      },
      {
        label: 'Real GDP growth', indicator: 'gdpGrowth',
        value: '+8.0%',
        year: '2025',
        confidence: 'official',
        note: 'Driven by multinational sectors (+14.5%); domestic sectors grew 2.2% and GNI* 4.7%.',
        source: CSO_ANA_2025,
      },
      {
        label: 'Unemployment', indicator: 'unemployment',
        value: '4.6%',
        year: '2025',
        confidence: 'official',
        note: 'ILO measure, yearly average. The CSO’s seasonally adjusted monthly rate was 5.0% in December 2025.',
        source: WB_UNEMPLOYMENT,
      },
      {
        label: 'Inflation (CPI)', indicator: 'inflation',
        value: '2.2%',
        year: '2025',
        confidence: 'official',
        note: 'Yearly average of consumer prices. It rose through the year: the CSO’s CPI was 1.9% in January and 3.2% in November.',
        source: WB_CPI,
      },
      {
        label: 'Exports', indicator: 'exports',
        value: '140.1% of GDP',
        year: '2025',
        confidence: 'official',
        note: 'Goods and services, so more than GDP itself. Goods alone were €228 bn in January–October 2025, of which 55% were medical and pharmaceutical products.',
        source: WB_EXPORTS,
      },
      {
        label: 'Public debt', indicator: 'debt',
        value: '32.9% of GDP',
        year: '2025',
        confidence: 'official',
        note: '€209.9 billion gross general government debt. Against GNI* the ratio is 62.8% (computed: 209.9 ÷ 334.0), the figure many Irish analysts prefer.',
        source: CSO_GFS_2025,
      },
      {
        label: 'Budget balance',
        value: '+1.8% surplus',
        year: '2025',
        confidence: 'official',
        note: 'A general government surplus of €11.2 billion (€11,222 million), helped by corporation tax from multinationals.',
        source: CSO_GFS_2025,
      },
      {
        label: 'Credit rating (Fitch)',
        value: 'AA',
        year: '2026',
        confidence: 'official',
        note: 'Fitch affirmed AA with a stable outlook in 2026 (exact date not confirmed). S&P moved Ireland to AA+, one notch below the top, in March 2026.',
        source: FITCH_2026,
      },
      { label: 'Currency', value: 'Euro (€)', note: 'Joined the euro at its launch in 1999; notes and coins since 2002. The Irish pound came before.', confidence: 'official' },
    ],
  },
  {
    title: 'Industry & trade',
    stats: [],
    bars: [
      {
        title: 'What it makes',
        pie: true,
        year: '2024',
        confidence: 'estimate',
        source: FACTBOOK,
        note: 'Share of GDP by sector of origin (Factbook). Taxes on products are the remainder, 6.3 (computed). The CSO says multinational-dominated sectors make 50.4% of all value added in 2025. Industry includes construction.',
        segments: [
          { label: 'Farming & fishing', value: 1.1, color: SECTOR_COLORS.farming },
          { label: 'Industry & construction', value: 30.8, color: SECTOR_COLORS.industry },
          { label: 'Services', value: 61.8, color: SECTOR_COLORS.services },
          { label: 'Taxes on products', value: 6.3, color: SECTOR_COLORS.taxes },
        ],
      },
      {
        title: 'What it exports',
        pie: true,
        year: '2025',
        confidence: 'computed',
        source: CSO_POP_2025,
        note: 'Share of goods exports, January–October 2025 (€228 bn): medical and pharmaceutical products 55%, the rest 45%. Other big lines in the Factbook list are organic chemicals, integrated circuits and hormones.',
        segments: [
          { label: 'Medicines & medical products', value: 55, color: '#6f7a5a' },
          { label: 'Everything else', value: 45, color: '#d8cdb0' },
        ],
      },
    ],
  },
  {
    title: 'Energy',
    stats: [
      {
        label: 'Power produced', indicator: 'power',
        value: '31.1 TWh',
        year: '2024',
        confidence: 'official',
        note: 'Electricity generated in Ireland, down from 31.6 TWh in 2023.',
        source: OWID_ENERGY,
      },
      {
        label: 'Power per capita', indicator: 'powerPerPerson',
        value: '5,914 kWh',
        year: '2024',
        confidence: 'computed',
        note: 'Electricity generated divided by residents.',
        source: OWID_ENERGY,
      },
      {
        label: 'Renewable electricity', indicator: 'renewableShare',
        value: '46.5%',
        year: '2024',
        confidence: 'official',
        note: 'Share of electricity generated, from 45.3% in 2023: mostly wind, with some solar, hydro and biomass.',
        source: OWID_ENERGY,
      },
      {
        label: 'Energy use per capita', indicator: 'energyPerPerson',
        value: '34,730 kWh',
        year: '2023',
        confidence: 'computed',
        note: 'All primary energy (power, heating, transport fuel), divided by residents.',
        source: OWID_ENERGY,
      },
      {
        label: 'Top power source',
        value: 'Gas, 48.6%',
        year: '2024',
        confidence: 'official',
        note: 'Wind followed with 37.3%, then solar 3.5%, bioenergy 3.2%, oil 2.9%, hydro 2.5% and coal 2.0%.',
        source: OWID_ENERGY,
      },
      {
        label: 'Nuclear reactors',
        value: 'None',
        year: '2026',
        confidence: 'official',
        note: 'Ireland has never had a nuclear power station; a 1970s plan for one at Carnsore Point, Wexford, was dropped after protests.',
        source: { name: 'Our World in Data energy dataset: nuclear share 0%', url: 'https://github.com/owid/energy-data' },
      },
      {
        label: 'Power imports',
        value: '11% of use',
        year: '2023',
        confidence: 'computed',
        note: 'Net imports (3.89 TWh imported − 0.44 TWh exported = 3.45 TWh) of 32.3 TWh consumed. Comes mainly through the interconnectors to Great Britain; a link to France (Celtic Interconnector) is under construction.',
        source: FACTBOOK,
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
          { label: 'Gas', value: 48.6, color: POWER.gas },
          { label: 'Wind', value: 37.3, color: POWER.wind },
          { label: 'Solar', value: 3.5, color: POWER.solar },
          { label: 'Bioenergy', value: 3.2, color: POWER.bio },
          { label: 'Oil', value: 2.9, color: POWER.oil },
          { label: 'Hydro', value: 2.5, color: POWER.hydro },
          { label: 'Coal', value: 2.0, color: POWER.coal },
        ],
      },
    ],
  },
  {
    title: 'Great companies',
    companies: [
      {
        name: 'Accenture', logo: accentureLogo, initials: 'A', color: '#a100ff', sector: 'Consulting & IT services',
        figure: '€61.7 bn', figureLabel: 'revenue FY2025', detail: 'Dublin-registered, US-run; staff in 120 countries',
        note: 'Revenue of US$69.7 bn (year to August 2025) converted at 1.13 US$/€. Irish-incorporated, but almost all its work and staff are abroad. About 10% of GDP in size. The full-year figure comes from the company’s results, which could not be re-read here.',
        confidence: 'estimate', sourceName: 'Accenture, Q4 and FY2025 results', source: { name: 'Accenture, FY2025 results', url: 'https://newsroom.accenture.com/news/2025/accenture-reports-fourth-quarter-and-full-year-fiscal-2025-results' },
      },
      {
        name: 'CRH', logo: crhLogo, initials: 'CRH', color: '#0f4c81', sector: 'Building materials',
        figure: '€33.1 bn', figureLabel: 'revenue 2025', detail: 'Cement, aggregates, asphalt; net income US$3.8 bn',
        note: 'Revenue of US$37.4 bn converted at 1.13 US$/€; most sales are in North America, where it is listed. About 5.5% of GDP in size.',
        confidence: 'official', sourceName: 'CRH, Feb 2026', source: { name: 'CRH, Q4 and FY 2025 results', url: 'https://www.crh.com/media/press-releases/2026/crh-reports-q4-and-fy-2025-results/' },
      },
      {
        name: 'Medtronic', logo: medtronicLogo, initials: 'MDT', color: '#0054a6', sector: 'Medical devices',
        figure: '€32.2 bn', figureLabel: 'revenue FY2026', detail: 'Pacemakers, insulin pumps, surgical robots; net income US$4.8 bn',
        note: 'Revenue of US$36.4 bn (year to April 2026, up 8.4%) converted at 1.13 US$/€. Tax-resident in Ireland since 2015, with its operating base in Minnesota. About 5.3% of GDP in size.',
        confidence: 'official', sourceName: 'Medtronic, Jun 2026', source: { name: 'Medtronic, FY2026 results (Jun 2026)', url: 'https://news.medtronic.com/2026-06-03-Medtronic-reports-fourth-quarter-and-full-year-fiscal-2026-results-delivers-highest-annual-revenue-growth-in-10-years' },
      },
      {
        name: 'Ryanair', logo: ryanairLogo, initials: 'RY', color: '#073590', sector: 'Airline',
        figure: '€15.5 bn', figureLabel: 'revenue FY2026', detail: 'Europe’s biggest airline by passengers; profit after tax €2.26 bn',
        note: 'Year to March 2026, revenue up 11%, profit after tax up 40%. About 2.6% of GDP in size; profit is about 0.4% of GDP.',
        confidence: 'official', sourceName: 'Ryanair, May 2026', source: { name: 'Ryanair, FY26 results', url: 'https://investor.ryanair.com/wp-content/uploads/2026/05/FY26-Ryanair-Results.pdf' },
      },
      {
        name: 'Flutter Entertainment', logo: flutterLogo, initials: 'FL', color: '#ffb81c', sector: 'Online betting',
        figure: '€14.5 bn', figureLabel: 'revenue 2025', detail: 'Paddy Power, Betfair, FanDuel, Sky Bet',
        note: 'Revenue of US$16.38 bn (up 17%) converted at 1.13 US$/€; FanDuel in the US is the biggest business. It made a net loss of US$407 m after exiting India, but adjusted EBITDA was US$2.85 bn. About 2.4% of GDP in size.',
        confidence: 'official', sourceName: 'Flutter, Feb 2026', source: { name: 'Flutter, Q4 and FY2025 results', url: 'https://igamingfuture.com/flutter-reports-q4-and-fy25-results/' },
      },
    ],
    shareTitle: 'Their share of the economy',
    intro:
      'How much of the economy the biggest firms account for. Sales are not value added, so they can rival GDP. Ireland’s largest firms are mostly global groups based here for tax and listing reasons; the biggest employers and exporters at home are the multinationals (Apple, Pfizer, Intel, Google, Meta) whose Irish arms report to foreign parents.',
    bars: [
      {
        title: 'Who makes the business economy',
        year: '2021',
        confidence: 'official',
        source: CSO_BII_2021,
        note: 'Share of gross value added (€330.1 bn) by firm size (people employed). Large firms dominate because of the multinationals; in 2022 their share was 59.4% (CSO, Business in Ireland 2022). Micro firms have under 10 people.',
        segments: [
          { label: 'Large (250+)', value: 65.2, color: '#8c3b2e' },
          { label: 'Medium (50–249)', value: 11.1, color: '#c98b3a' },
          { label: 'Small (10–49)', value: 7.5, color: '#a8a27a' },
          { label: 'Micro', value: 16.2, color: '#6f7a5a' },
        ],
      },
    ],
    stats: [
      {
        label: 'Top 5 firms',
        value: '26% of GDP',
        year: '2025',
        confidence: 'computed',
        note: '(€61.7 + 33.1 + 32.2 + 15.5 + 14.5 bn) = €157.0 bn in worldwide revenue ÷ GDP of €602.4 bn. Almost all is earned abroad; against GNI* (€334.0 bn) it is 47%. Mixed financial years.',
        source: CSO_ANA_2025,
      },
      {
        label: 'Large firms',
        value: '65.2%',
        year: '2021',
        confidence: 'official',
        note: 'Share of gross value added made by firms with 250 or more people: €215 bn of €330.1 bn (computed from the CSO share). It was 59.4% in 2022.',
        source: CSO_BII_2021,
      },
    ],
  },
];
