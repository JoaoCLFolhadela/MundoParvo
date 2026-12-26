import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const EUROSTAT_GDP: Source = {
  name: 'Eurostat, GDP and main components (nama_10_gdp)',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/nama_10_gdp/default/table',
};

const FITCH_2026: Source = {
  name: 'Luxembourg Government: DBRS and Fitch confirm AAA (24 Oct 2026)',
  url: 'https://gouvernement.lu/fr/actualites/toutes_actualites/communiques/2026/10-octobre/24-dbrs-fitch.html',
};

const EUROSTAT_GVA_2025: Source = {
  name: 'Eurostat, value added by industry (nama_10_a10), 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/nama_10_a10/default/table',
};

const EUROSTAT_SIZE_2024: Source = {
  name: 'Eurostat, business economy by firm size (sbs_sc_ovw), 2024',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/sbs_sc_ovw/default/table',
};

const TE_EXPORTS: Source = {
  name: 'Trading Economics, Luxembourg exports by category (UN Comtrade)',
  url: 'https://tradingeconomics.com/luxembourg/exports-by-category',
};

const SECTOR_COLORS = {
  farming: '#6f7a5a', industry: '#8c3b2e', construction: '#a8a27a',
  trade: '#c98b3a', state: '#4f6b7a', other: '#9a7f6a',
};

const OWID_ENERGY: Source = {
  name: 'Our World in Data energy dataset (Ember, Energy Institute)',
  url: 'https://github.com/owid/energy-data',
};

const WIKI_ENERGY: Source = {
  name: 'Wikipedia, Energy in Luxembourg',
  url: 'https://en.wikipedia.org/wiki/Energy_in_Luxembourg',
};

const WIKI_AM: Source = { name: 'Wikipedia, ArcelorMittal (company filings)', url: 'https://en.wikipedia.org/wiki/ArcelorMittal' };
const WIKI_RTL: Source = { name: 'Wikipedia, RTL Group (company filings)', url: 'https://en.wikipedia.org/wiki/RTL_Group' };
const WIKI_APERAM: Source = { name: 'Wikipedia, Aperam (company filings)', url: 'https://en.wikipedia.org/wiki/Aperam' };
const SES_2025: Source = { name: 'SES, full year 2025 results', url: 'https://www.ses.com/news/press-release/full-year-2025-results' };
const CARGOLUX_2025: Source = {
  name: 'Luxembourg logistics portal: Cargolux 2025 results',
  url: 'https://logistics.public.lu/en/actualites/2026/cargolux-results-2026.html',
};

export const economy: StatSection[] = [
  {
    title: 'Treasury',
    stats: [
      shared['GDP'],
      shared['GDP per capita'],
      shared['GDP growth'],
      shared['Unemployment'],
      shared['Inflation'],
      shared['Exports'],
      shared['Public debt'],
      shared['Budget balance'],
      {
        label: 'Credit rating',
        value: 'AAA',
        year: '2026',
        confidence: 'official',
        note: 'Top rating, confirmed with a stable outlook in October 2026. Moody’s, S&P and DBRS also rate it AAA.',
        source: FITCH_2026,
      },
      { label: 'Currency', value: 'Euro (€)', note: 'Since 1999 (notes and coins from 2002).', confidence: 'official' },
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
        note: '€82.9 bn of gross value added. Other: finance and insurance 26.5%, business and professional services 16.6%, property 7.2%, information and communication 4.7%, arts and other services 1.9%.',
        segments: [
          { label: 'Farming & fishing', value: 0.3, color: SECTOR_COLORS.farming },
          { label: 'Industry & energy', value: 5.8, color: SECTOR_COLORS.industry },
          { label: 'Construction', value: 4.7, color: SECTOR_COLORS.construction },
          { label: 'Trade, transport & tourism', value: 13.3, color: SECTOR_COLORS.trade },
          { label: 'State, schools & health', value: 19.0, color: SECTOR_COLORS.state },
          { label: 'Finance, property & other', value: 56.9, color: SECTOR_COLORS.other },
        ],
      },
      {
        title: 'What it exports',
        pie: true,
        year: '2025',
        confidence: 'estimate',
        source: TE_EXPORTS,
        note: 'Goods only, about US$16.7 bn (UN Comtrade via Trading Economics, shares worked out from its 24 largest product groups). Services, mainly finance, are far bigger than goods. Machinery includes electrical equipment; metals are iron, steel, aluminium, copper and metal goods; food includes dairy, drinks and tobacco.',
        segments: [
          { label: 'Metals', value: 17.3, color: '#8c3b2e' },
          { label: 'Machinery', value: 16.2, color: '#c98b3a' },
          { label: 'Plastics & rubber', value: 15.9, color: '#4f6b7a' },
          { label: 'Vehicles', value: 10.4, color: '#6f7a5a' },
          { label: 'Food & drink', value: 8.8, color: '#a8a27a' },
          { label: 'Other', value: 31.4, color: '#d8cdb0' },
        ],
      },
    ],
  },
  {
    title: 'Energy',
    stats: [
      { ...shared['Power produced'], note: 'The country uses far more electricity than it makes.' },
      { ...shared['Power per capita'], note: 'Electricity generated divided by residents.' },
      { ...shared['Renewable electricity'], note: 'Share of electricity generated at home, not of what is used, most of which is imported.' },
      { ...shared['Energy use per capita'], note: 'All primary energy (power, heating, transport fuel), divided by residents. Among the highest in Europe: cheap fuel sold to drivers from neighbouring countries and a big steel industry count here.' },
      shared['CO2 per capita'],
      {
        label: 'Top power source',
        value: 'Wind, 30.5%',
        year: '2024',
        confidence: 'official',
        note: 'Bioenergy (29.1%) and solar (23.8%) follow. In 2025 wind and solar tied at 30.5%.',
        source: OWID_ENERGY,
      },
      {
        label: 'Nuclear reactors',
        value: 'None, ever',
        year: '2026',
        confidence: 'official',
        note: 'A 1,200 MW plant at Remerschen on the Moselle was negotiated with RWE in 1972 and cancelled in 1977 after protests. France’s Cattenom plant, built just across the border from 1979, still sparks tension.',
        source: WIKI_ENERGY,
      },
      { ...shared['Power imports'], note: 'Mostly from Germany and Belgium.' },
    ],
    bars: [
      { ...sharedCharts['Where power comes from'], note: 'Share of electricity generated in Luxembourg, by source (not of the imports).' },
    ],
  },
  {
    title: 'Great companies',
    companies: [
      {
        name: 'ArcelorMittal', initials: 'AM', color: '#c8602a', sector: 'Steel',
        figure: '€54.3 bn', figureLabel: 'sales 2025', detail: 'World’s second-largest steelmaker, headquartered in Luxembourg City',
        note: 'Sales of US$61.352 bn converted at 1.13 US dollars per euro (World Bank 2025 average). 59% of GDP in size, but nearly all of it is earned abroad. Net income US$3.152 bn.',
        confidence: 'estimate', source: WIKI_AM,
      },
      {
        name: 'RTL Group', initials: 'RTL', color: '#1f4f8a', sector: 'Broadcasting & media',
        figure: '€6.0 bn', figureLabel: 'revenue 2025', detail: 'TV, streaming and Fremantle; Kirchberg-based',
        note: '6.6% of GDP in size; mostly earned in Germany, France and the Netherlands. Rounded figure from the filings.',
        confidence: 'estimate', source: WIKI_RTL,
      },
      {
        name: 'Aperam', initials: 'AP', color: '#4f6b7a', sector: 'Stainless steel',
        figure: '€6.1 bn', figureLabel: 'revenue 2025', detail: 'Stainless and electrical steel; spun off from ArcelorMittal in 2011',
        note: '6.7% of GDP in size. Net income was only €9 m in a weak year.',
        confidence: 'estimate', source: WIKI_APERAM,
      },
      {
        name: 'SES', initials: 'SES', color: '#7a2a4a', sector: 'Satellites',
        figure: '€2.6 bn', figureLabel: 'revenue 2025', detail: 'Operates one of the world’s biggest satellite fleets; Betzdorf',
        note: '2.9% of GDP in size. Reported revenue, with Intelsat counted from 17 July 2025; €3.5 bn if counted for the full year.',
        confidence: 'official', source: SES_2025,
      },
      {
        name: 'Cargolux', initials: 'CL', color: '#2f5d3a', sector: 'Air freight',
        figure: '€3.0 bn', figureLabel: 'revenue 2025', detail: 'Europe’s largest all-cargo airline, based at Findel airport',
        note: 'Revenue of US$3,406 m converted at 1.13 US dollars per euro; profit after tax was US$465 m. 3.3% of GDP in size.',
        confidence: 'estimate', source: CARGOLUX_2025,
      },
    ],
    shareTitle: 'Their share of the economy',
    intro:
      'How much of the economy the biggest firms account for. Sales are not value added, so they can rival GDP, and most of these firms earn their money outside Luxembourg.',
    bars: [
      {
        title: 'Who makes the business economy',
        year: '2024',
        confidence: 'computed',
        source: EUROSTAT_SIZE_2024,
        note: 'Share of value added at factor cost by firm size (people employed), business economy excluding public administration and membership organisations. Micro firms have under 10 people: €8.1 bn of €60.8 bn.',
        segments: [
          { label: 'Large (250+)', value: 41.1, color: '#8c3b2e' },
          { label: 'Medium (50–249)', value: 26.6, color: '#c98b3a' },
          { label: 'Small (10–49)', value: 18.9, color: '#a8a27a' },
          { label: 'Micro', value: 13.4, color: '#6f7a5a' },
        ],
      },
    ],
    stats: [
      {
        label: 'Top 5 firms',
        value: '79% of GDP',
        year: '2025',
        confidence: 'estimate',
        note: '(€54.3 + 6.0 + 6.1 + 2.6 + 3.0 bn) = €72.0 bn in worldwide sales in 2025 ÷ GDP of €91.3 bn. Almost all of it is earned abroad.',
        source: EUROSTAT_GDP,
      },
      {
        label: 'Large firms',
        value: '41.1%',
        year: '2024',
        confidence: 'computed',
        note: 'Share of business value added made by firms with 250 or more people: €25.0 bn of €60.8 bn. Value added, not sales.',
        source: EUROSTAT_SIZE_2024,
      },
    ],
  },
];
