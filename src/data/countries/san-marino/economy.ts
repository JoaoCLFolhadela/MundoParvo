import type { StatSection, Source, Stat, ShareBar } from '../../types';
import { shared } from './shared';

const STATS_RELAZIONE: Source = {
  name: 'San Marino Statistics Office, economic report for the 2025 state budget',
  url: 'https://statistica.sm/pub2/StatisticaSM/dam/jcr:f5625218-65b4-4d99-87ac-bbb82d501625/Relazione%20economico%20statistica%20al%20bilancio%20di%20previsione%20dello%20stato%202025.pdf',
};
const BUDGET_2026: Source = {
  name: 'San Marino Finance Secretariat, Budget in Brief 2026',
  url: 'https://finanze.sm/pub2/FinanzeSM/dam/jcr:d145d090-53e3-43d5-93d7-8d0d0a1cb6a0/BILANCIO%20IN%20BREVE%202026.pdf',
};

const none = (label: string, note: string): Stat => ({ label, value: 'No comparable figure', confidence: 'official', note });
const emptyBar = (title: string, note: string): ShareBar => ({ title, confidence: 'official', segments: [], note });

export const economy: StatSection[] = [
  {
    title: 'Treasury',
    stats: [
      shared['GDP'],
      shared['GDP per capita'],
      shared['GDP growth'],
      {
        label: 'Unemployment',
        value: '4.6%',
        year: '2026',
        confidence: 'official',
        note: 'June 2026, counting everyone registered as out of work. Counting only those free to start at once, it is 2.7%.',
        source: {
          name: 'San Marino Statistics Office, bulletin summary, June 2026',
          url: 'https://www.statistica.sm/pub2/dam/jcr:57923015-1185-4642-9656-fe0521563289/comunicato_Boll_graf_202606.pdf',
        },
      },
      shared['Inflation'],
      shared['Exports'],
      shared['Public debt'],
      shared['Budget balance'],
      {
        label: 'Credit rating',
        value: 'A−',
        year: '2026',
        confidence: 'official',
        note: 'S&P raised it to A− in June 2026; Fitch rates it BBB.',
        source: BUDGET_2026,
      },
      { label: 'Currency', value: 'Euro (€)', confidence: 'official', note: 'Used by agreement with the EU, although San Marino is not a member. It mints its own euro coins.' },
    ],
  },
  {
    title: 'Spending',
    stats: [
      { ...shared['Military spending'], note: 'The armed corps are small and largely ceremonial; Italy guards the borders by arrangement.' },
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
        year: '2023',
        confidence: 'computed',
        source: STATS_RELAZIONE,
        note: 'Shares of value added. Other: property 6.0%, business services 7.3%, information and communication 5.9%, finance 4.0% and the rest.',
        segments: [
          { label: 'Manufacturing', value: 33.9, color: '#8c3b2e' },
          { label: 'Construction', value: 4.0, color: '#a8a27a' },
          { label: 'Shops & vehicle repair', value: 15.0, color: '#c98b3a' },
          { label: 'Public administration', value: 12.1, color: '#4f6b7a' },
          { label: 'Other', value: 35.0, color: '#9a7f6a' },
        ],
      },
      emptyBar('What it exports', 'No breakdown of exports by product was found.'),
    ],
  },
  {
    title: 'Energy',
    stats: [
      none('Power produced', 'World energy series do not report San Marino separately from Italy.'),
      none('Power per capita', 'No separate national figure was found.'),
      none('Renewable electricity', 'No separate national figure was found.'),
      none('Energy use per capita', 'World energy series do not report San Marino separately from Italy.'),
      shared['CO2 per capita'],
      none('Top power source', 'No national breakdown was found.'),
      { label: 'Nuclear reactors', value: 'None', year: '2026', confidence: 'official', source: { name: 'IAEA Power Reactor Information System', url: 'https://pris.iaea.org/PRIS/' } },
      none('Power imports', 'Electricity comes largely through the Italian grid, but no yearly share was found.'),
    ],
    bars: [emptyBar('Where power comes from', 'No national breakdown was found.')],
  },
  {
    title: 'Great companies',
    companies: [
      {
        name: 'Colombini Group', initials: 'CG', color: '#8c3b2e', sector: 'Furniture',
        figure: '€290 m', figureLabel: 'revenue 2025', detail: 'Maker of fitted furniture and kitchens',
        confidence: 'estimate', source: { name: 'Il Resto del Carlino, Colombini in 2026', url: 'https://www.ilrestodelcarlino.it/rimini/cronaca/colombini-arreda-il-2026-dagli-23f05881' },
      },
      {
        name: 'SIT Group', initials: 'SIT', color: '#2f5d7a', sector: 'Packaging',
        figure: '€235 m', figureLabel: 'turnover, 2024', detail: 'Flexible packaging, with five plants',
        note: 'Reported as over this sum in November 2024, for the whole group, plants abroad included.',
        confidence: 'estimate', source: { name: 'Il Sole 24 Ore, packaging in San Marino (11 Nov 2024)', url: 'https://en.ilsole24ore.com/art/packaging-new-san-marino-pillar-AG1EJoy' },
      },
      {
        name: 'ASA Group', initials: 'ASA', color: '#6f7a5a', sector: 'Metal packaging',
        figure: '€150 m', figureLabel: 'turnover, 2024', detail: 'Tins and cans, founded in 1961',
        note: 'A rounded figure for the whole group, plants abroad included.',
        confidence: 'estimate', source: { name: 'Il Sole 24 Ore, packaging in San Marino (11 Nov 2024)', url: 'https://en.ilsole24ore.com/art/packaging-new-san-marino-pillar-AG1EJoy' },
      },
      {
        name: 'Banca Agricola Commerciale', initials: 'BAC', color: '#2f6b5a', sector: 'Banking',
        figure: '€28 m', figureLabel: 'total income 2025', detail: 'One of the country’s banks',
        note: 'Group accounts. Net profit was €6.7 m and total assets €1.18 bn.',
        confidence: 'official', source: { name: 'BAC consolidated accounts 2025', url: 'https://www.bac.sm/wp-content/uploads/2026/08/ENG_BilancioConsolidato_2025_BAC.pdf' },
      },
      {
        name: 'Banca di San Marino', initials: 'BSM', color: '#4f4a7a', sector: 'Banking',
        figure: '€1.8 m', figureLabel: 'net profit 2024', detail: 'Controlled by the Cassa di Faetano foundation',
        confidence: 'estimate', source: { name: 'Milano Finanza, Banca di San Marino (7 Jan 2026)', url: 'https://www.milanofinanza.it/news/banca-di-san-marino-e-ancora-in-vendita-202601072127209550' },
      },
    ],
    shareTitle: 'Their share of the economy',
    intro: 'These are well-known firms, not an official top five: San Marino publishes no ranking by size.',
    bars: [emptyBar('Who makes the business economy', 'The statistics office counts firms by size but not what each size produces.')],
    stats: [
      none('Top 5 firms', 'The figures above mix revenue, income and profit, so they cannot be added.'),
      none('Large firms', 'No share of value added by firm size is published.'),
    ],
  },
];
