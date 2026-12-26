import type { StatSection, Source } from '../../types';
import { shared } from './shared';
import { POWER_SOURCES } from '../../energy';

const IMF_2026: Source = { name: 'IMF, Liechtenstein: 2026 Article IV consultation', url: 'https://www.imf.org/-/media/files/publications/cr/2026/english/1lieea2026001-source-pdf.pdf' };
const SP_2026: Source = { name: 'S&P Global Ratings, Liechtenstein (25 May 2026)', url: 'https://www.regierung.li/files/attachments/ratingsdirect-liechtenstein-3568250-may-25-2026.pdf' };
const FIGURES: Source = { name: 'Amt für Statistik, Liechtenstein in Figures 2026', url: 'https://www.statistikportal.li/statistikportal/publications/103-liechtenstein-in-figures/2026/01/1/102.2026.01.1_02_liechtenstein-in-figures-2026.pdf' };
const TRADE_2025: Source = { name: 'Amt für Statistik, goods trade 2025', url: 'https://www.statistikportal.li/de/publikation/warenhandel-2025/2025/17/v-1/p47383/pdf' };
const ENERGY_2025: Source = { name: 'Amt für Statistik, energy statistics 2025', url: 'https://www.statistikportal.li/de/publikation/energie-2025/2025/01/v-1/p47682/pdf' };
const GOV_DATA: Source = { name: 'Government of Liechtenstein, economic and financial data 2025', url: 'https://medienportal.regierung.li/files/attachments/wirtschafts-und-finanzdaten-2025-final.pdf' };
const HILTI: Source = { name: 'Hilti Group, 2025 financial performance', url: 'https://reports.hilti.group/2025/financial-performance' };
const LGT: Source = { name: 'LGT, 2025 results', url: 'https://www.lgt.com/ch-en/about-lgt/lgt-news/lgt-significantly-increases-profit-and-continues-growth-trajectory-336808' };
const LLB: Source = { name: 'LLB, annual report 2025', url: 'https://reports.llb.li/2025/ar/en/letter-to-shareholders' };
const VPB: Source = { name: 'VP Bank, annual report 2025', url: 'https://reports.vpbank.com/2025/ar/en/financial-year-in-figures' };
const IVOCLAR: Source = { name: 'Wikipedia, Ivoclar', url: 'https://en.wikipedia.org/wiki/Ivoclar' };

const POWER = Object.fromEntries(POWER_SOURCES.map((p) => [p.id, p.colour])) as Record<(typeof POWER_SOURCES)[number]['id'], string>;

export const economy: StatSection[] = [
  {
    title: 'Treasury',
    stats: [
      { ...shared['GDP'], note: 'National figures lag by about two years: 7.4 billion francs in 2023.' },
      { ...shared['GDP per capita'], note: 'Flattered by commuters: more than half of those who work here live abroad.' },
      { ...shared['GDP growth'], note: 'The latest year in the world series. The IMF puts growth at −0.3% in 2024 and 0.0% in 2025.' },
      { label: 'Unemployment', value: '2.0%', year: '2025', confidence: 'estimate', note: 'Registered jobless were 1.9%. The wider survey measure in the IMF report is 3.5%.', source: SP_2026 },
      { label: 'Inflation', value: '0.2%', year: '2025', confidence: 'estimate', note: 'Swiss consumer prices are used, as the two countries share a currency and market.', source: IMF_2026 },
      { label: 'Exports', value: '€3.2 bn', year: '2025', confidence: 'official', note: 'Goods only, and not counting sales to Switzerland: 3,052 million francs, at 0.939 francs to the euro. Germany takes 34%, the United States and Austria 11% each.', source: TRADE_2025 },
      { ...shared['Public debt'], note: 'The state holds far more in reserves than it owes.' },
      shared['Budget balance'],
      { label: 'Credit rating', value: 'AAA', year: '2026', confidence: 'official', note: 'S&P, with a stable outlook.', source: SP_2026 },
      { label: 'Currency', value: 'Swiss franc (CHF)', note: 'In use since the 1920s under a treaty with Switzerland. About 0.94 francs to the euro.', confidence: 'official' },
    ],
  },
  {
    title: 'Spending',
    stats: [
      { ...shared['Military spending'], note: 'There has been no army since 1868.' },
      { ...shared['Education spending'], note: 'No recent figure in the world series; the last one was 2.6% of GDP in 2011.' },
      shared['Health spending'],
    ],
  },
  {
    title: 'Industry & trade',
    stats: [],
    bars: [
      {
        title: 'What it makes', pie: true, year: '2023', confidence: 'official', source: FIGURES,
        note: 'Share of gross value added. Manufacturing is unusually large for a rich country.',
        segments: [
          { label: 'Services', value: 59.4, color: '#4f6b7a' },
          { label: 'Industry & building', value: 40.4, color: '#8c3b2e' },
          { label: 'Farming', value: 0.2, color: '#6f7a5a' },
        ],
      },
      {
        title: 'What it exports', pie: true, year: '2025', confidence: 'official', source: TRADE_2025,
        note: 'Goods sold abroad, not counting Switzerland.',
        segments: [
          { label: 'Metal goods', value: 19.6, color: '#8c3b2e' },
          { label: 'Machinery', value: 11.7, color: '#c98b3a' },
          { label: 'Electrical goods', value: 10.4, color: '#4f6b7a' },
          { label: 'Vehicles & parts', value: 10.2, color: '#6f7a5a' },
          { label: 'Other', value: 48.1, color: '#d8cdb0' },
        ],
      },
    ],
  },
  {
    title: 'Energy',
    stats: [
      { label: 'Power produced', value: '0.13 TWh', year: '2025', confidence: 'official', note: '134,539 MWh generated at home.', source: ENERGY_2025 },
      { label: 'Power per capita', value: '3,263 kWh', year: '2025', confidence: 'computed', note: 'Electricity generated at home divided by 41,237 residents.', source: ENERGY_2025 },
      { label: 'Renewable electricity', value: '99%', year: '2025', confidence: 'computed', note: 'Water and solar as a share of the power made at home, not of what is used.', source: ENERGY_2025 },
      { label: 'Energy use per capita', value: '26,900 kWh', year: '2025', confidence: 'official', note: 'All energy used or imported, including heating and fuel.', source: ENERGY_2025 },
      shared['CO2 per capita'],
      { label: 'Top power source', value: 'Solar, 53%', year: '2025', confidence: 'computed', note: 'Solar overtook water power, which fell by 23% that year.', source: ENERGY_2025 },
      { label: 'Nuclear reactors', value: 'None', year: '2026', confidence: 'official', source: ENERGY_2025 },
      { label: 'Power imports', value: '67% of use', year: '2025', confidence: 'computed', note: 'Home output of 135 GWh against use of about 408 GWh (410 GWh in 2024, down 0.6%).', source: ENERGY_2025 },
    ],
    bars: [
      {
        title: 'Where power comes from', pie: true, year: '2025', confidence: 'computed', source: ENERGY_2025,
        note: 'Power made in Liechtenstein, by source (imports not counted).',
        segments: [
          { label: 'Solar', value: 52.5, color: POWER.solar },
          { label: 'Hydro', value: 46.9, color: POWER.hydro },
          { label: 'Gas', value: 0.6, color: POWER.gas },
        ],
      },
    ],
  },
  {
    title: 'Great companies',
    companies: [
      { name: 'Hilti', initials: 'H', color: '#b3202a', sector: 'Power tools', figure: '€6.7 bn', figureLabel: 'sales 2025', detail: 'Drills and fixings for builders, from Schaan', note: '6.3 billion francs, at 0.939 francs to the euro. Net income 516 million francs. About 34,000 staff worldwide.', confidence: 'official', source: HILTI },
      { name: 'LGT', initials: 'LGT', color: '#1f3a6b', sector: 'Private bank', figure: '€3.1 bn', figureLabel: 'income 2025', detail: 'Owned by the princely family', note: 'Operating income of 2.90 billion francs; profit 446 million; 386 billion francs looked after for clients.', confidence: 'official', source: LGT },
      { name: 'Ivoclar', initials: 'IV', color: '#2f6b5a', sector: 'Dental products', figure: '€0.9 bn', figureLabel: 'revenue', detail: 'Teeth, ceramics and fillings for dentists', note: '856 million francs; the year is not stated in the source.', confidence: 'estimate', source: IVOCLAR },
      { name: 'LLB', initials: 'LLB', color: '#5a4a2a', sector: 'Bank', figure: '€651 m', figureLabel: 'income 2025', detail: 'The oldest bank, mostly state-owned', note: 'Operating income of 612 million francs; net profit 167 million.', confidence: 'official', source: LLB },
      { name: 'VP Bank', initials: 'VP', color: '#4f6b7a', sector: 'Bank', figure: '€359 m', figureLabel: 'income 2025', detail: 'Private bank in Vaduz', note: 'Operating income of 337 million francs; net profit 47 million.', confidence: 'official', source: VPB },
    ],
    shareTitle: 'Their share of the economy',
    intro: 'How much of the economy the biggest firms account for. Sales and bank income are not value added, and most are earned abroad.',
    bars: [
      {
        title: 'Who makes the business economy', year: '2023', confidence: 'computed', source: GOV_DATA,
        note: 'Share of all jobs, not of value added: the 19 firms with 250 or more jobs had 14,790.',
        segments: [
          { label: 'Large (250+ jobs)', value: 33, color: '#8c3b2e' },
          { label: 'All others', value: 67, color: '#a8a27a' },
        ],
      },
    ],
    stats: [
      { label: 'Top 5 firms', value: '142% of GDP', year: '2025', confidence: 'estimate', note: 'Worldwide sales and bank income of the five above (€11.7 bn) against GDP of €8.2 bn in 2024.', source: HILTI },
      { label: 'Large firms', value: '33% of jobs', year: '2023', confidence: 'computed', note: 'Firms with 250 or more jobs: 19 of them in 2023, 21 in 2024.', source: GOV_DATA },
    ],
  },
];
