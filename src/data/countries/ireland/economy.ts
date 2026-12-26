import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';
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

const CSO_POP_2025: Source = {
  name: 'CSO, Ireland 2025: The Year in Numbers',
  url: 'https://www.cso.ie/en/releasesandpublications/ep/p-yin/ireland2025theyearinnumbers/2025highlights/',
};

const EUROSTAT_SIZE_2024: Source = { name: 'Eurostat, enterprise statistics by size class (sbs_sc_ovw), 2024', url: 'https://ec.europa.eu/eurostat/databrowser/view/sbs_sc_ovw/default/table' };

const EUROSTAT_GVA_2025: Source = { name: 'Eurostat, value added by industry (nama_10_a10) and GDP, 2025', url: 'https://ec.europa.eu/eurostat/databrowser/view/nama_10_a10/default/table' };

const FITCH_2026: Source = {
  name: 'AJ Bell, Fitch affirms Ireland at AA, stable outlook (2026)',
  url: 'https://www.ajbell.co.uk/news/articles/fitch-affirms-ireland-sovereign-debt-rating-aa-stable-outlook',
};

const OWID_ENERGY: Source = {
  name: 'Our World in Data energy dataset (Ember, Energy Institute)',
  url: 'https://github.com/owid/energy-data',
};

const SECTOR_COLORS = {
  farming: '#6f7a5a', industry: '#8c3b2e', services: '#c98b3a', taxes: '#9a7f6a',
};

export const economy: StatSection[] = [
  {
    title: 'Treasury',
    stats: [
      { ...shared['GDP'], note: '€602.4 billion at current prices, up 8.0% in real terms. Inflated by multinationals that book profits and intellectual property in Ireland: the CSO’s modified measure, GNI*, is €334.0 billion, 55% of GDP.' },
      { ...shared['GDP per capita'], note: 'Overstated for the same reason as GDP; GNI* per person is far lower, at €61,200.' },
      { ...shared['GDP growth'], note: 'Driven by multinational sectors (+14.5%); domestic sectors grew 2.2% and GNI* 4.7%.' },
      { ...shared['Unemployment'], note: 'ILO measure, yearly average.' },
      { ...shared['Inflation'], note: 'It rose through the year.' },
      { ...shared['Exports'], note: 'Goods and services, so more than GDP itself. Goods alone were €228 bn in January–October 2025, of which 55% were medical and pharmaceutical products.' },
      { ...shared['Public debt'], note: '€209.9 billion of gross debt. Many Irish analysts prefer to compare it with GNI*, a narrower measure of the economy, which gives a much higher ratio.' },
      { ...shared['Budget balance'], note: 'A general government surplus of €11.2 billion (€11,222 million), helped by corporation tax from multinationals.' },
      {
        label: 'Credit rating',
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
        note: 'Share of GDP of €602 bn by sector. Taxes on products (net of subsidies) are the remainder. Manufacturing alone is €177 bn. Industry includes construction.',
        segments: [
          { label: 'Farming & fishing', value: 1.2, color: SECTOR_COLORS.farming },
          { label: 'Industry & construction', value: 33.2, color: SECTOR_COLORS.industry },
          { label: 'Services', value: 60.8, color: SECTOR_COLORS.services },
          { label: 'Taxes on products', value: 4.8, color: SECTOR_COLORS.taxes },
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
      shared['Power produced'],
      { ...shared['Power per capita'], note: 'Electricity generated divided by residents.' },
      { ...shared['Renewable electricity'], note: 'Share of electricity generated: mostly wind, with some solar, hydro and biomass.' },
      { ...shared['Energy use per capita'], note: 'All primary energy (power, heating, transport fuel), divided by residents.' },
      shared['CO2 per capita'],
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
      { ...shared['Power imports'], note: 'Comes mainly through the interconnectors to Great Britain; a link to France (Celtic Interconnector) is under construction.' },
    ],
    bars: [
      { ...sharedCharts['Where power comes from'], note: 'Share of electricity generated, by source.' },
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
        year: '2024',
        confidence: 'computed',
        source: EUROSTAT_SIZE_2024,
        note: 'Share of value added in the business economy by firm size (people employed): €493 bn in total. Large firms dominate because of the multinationals. Micro firms have under 10 people; small 10–49.',
        segments: [
          { label: 'Large (250+)', value: 62.1, color: '#8c3b2e' },
          { label: 'Medium (50–249)', value: 11.8, color: '#c98b3a' },
          { label: 'Small (10–49)', value: 8.3, color: '#a8a27a' },
          { label: 'Micro', value: 17.7, color: '#6f7a5a' },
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
        value: '62.1%',
        year: '2024',
        confidence: 'computed',
        note: 'Share of business value added made by firms with 250 or more people: €306 bn of €493 bn.',
        source: EUROSTAT_SIZE_2024,
      },
    ],
  },
];
