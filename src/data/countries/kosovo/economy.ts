import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const IMF_2026: Source = {
  name: 'IMF, Kosovo: 2026 Article IV staff concluding statement (13 February 2026)',
  url: 'https://www.imf.org/en/news/articles/2026/02/13/cs-02132026-kosovo-staff-concluding-statement-for-the-2026-article-iv-consultation-mission',
};
const ERO_2025: Source = {
  name: 'Energy Regulatory Office of Kosovo, Annual Report 2025',
  url: 'https://www.ero-ks.org/zrre/sites/default/files/Publikimet/Raportet%20Vjetor/ERO_Annual%20Report%202025%20-_0.pdf',
};
const GLANCE_2026: Source = {
  name: 'Kosovo Economy at a Glance, June 2026',
  url: 'https://forumiks.org/storage/app/uploads/public/6a2/951/f95/6a2951f954e6b203789693.pdf',
};
const TOP_FIRMS: Source = {
  name: 'VOAL: turnover of the ten largest companies in 2025 (Data4X figures)',
  url: 'https://www.voal.ch/kosove-qarkullimi-i-10-kompanive-me-te-medha-arrin-2-5-miliarde-euro-ne-vitin-2025/multimedia/press/',
};
const firm = (name: string, initials: string, color: string, sector: string, figure: string, detail: string) => ({
  name, initials, color, sector, figure, figureLabel: 'turnover 2025', detail,
  note: 'Turnover from unaudited, modelled figures; other listings differ by a few per cent.',
  confidence: 'estimate' as const, source: TOP_FIRMS, sourceName: 'VOAL (Data4X)',
});

export const economy: StatSection[] = [
  {
    title: 'Treasury',
    stats: [
      { ...shared['GDP'], note: 'Converted to euros. Services, trade and construction lead, and money sent home by Kosovars abroad props up spending.' },
      { ...shared['GDP per capita'], note: 'Among the lowest in Europe.' },
      { ...shared['GDP growth'] },
      { ...shared['Unemployment'], note: 'Labour force survey, ages 15 and over. Only about a third of adults had a job, so many are not looking for work at all.' },
      { ...shared['Inflation'] },
      { ...shared['Exports'], note: 'Goods and services. Most of it is services, much of that spending by the diaspora on visits home.' },
      { ...shared['Public debt'], note: 'One of the lowest debts in Europe; the law caps it.' },
      { label: 'Budget balance', value: '−0.8% of GDP', year: '2025', confidence: 'official', note: 'A small deficit.', source: IMF_2026 },
      { label: 'Credit rating', value: 'BB−', year: '2026', confidence: 'estimate', note: 'Stable outlook. First rated in 2024.', source: { name: 'Trading Economics: Kosovo credit rating', url: 'https://tradingeconomics.com/kosovo/rating' } },
      { label: 'Currency', value: 'Euro (€)', confidence: 'official', note: 'Used without being a member of the euro area: the German mark came first, then the euro in 2002. Kosovo cannot print money.' },
    ],
  },
  {
    title: 'Spending',
    stats: [
      { ...shared['Military spending'], note: 'For the Kosovo Security Force, which is being built into an army. NATO’s KFOR still guards the peace.' },
      { ...shared['Education spending'] },
      { ...shared['Health spending'] },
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
        source: GLANCE_2026,
        note: 'Share of value added. Manufacturing alone makes 16%. Other includes property 6.8%, finance 5.8% and information 2.6%.',
        segments: [
          { label: 'Farming & fishing', value: 9.4, color: '#6f7a5a' },
          { label: 'Industry & energy', value: 21.8, color: '#8c3b2e' },
          { label: 'Construction', value: 9.9, color: '#a8a27a' },
          { label: 'Trade, transport & tourism', value: 26.6, color: '#c98b3a' },
          { label: 'State, schools & health', value: 14.0, color: '#4f6b7a' },
          { label: 'Finance, property & other', value: 18.3, color: '#9a7f6a' },
        ],
      },
      {
        title: 'What it exports',
        pie: true,
        year: '2025',
        confidence: 'computed',
        source: GLANCE_2026,
        note: '€3.9 bn of services (travel, computing, business services) against €956 million of goods. Goods include electricity, plastic window and door frames, scrap metal and soft drinks.',
        segments: [
          { label: 'Services', value: 80.3, color: '#c98b3a' },
          { label: 'Goods', value: 19.7, color: '#8c3b2e' },
        ],
      },
    ],
  },
  {
    title: 'Energy',
    stats: [
      { ...shared['Power produced'] },
      { ...shared['Power per capita'] },
      { ...shared['Renewable electricity'] },
      { ...shared['Energy use per capita'] },
      { ...shared['CO2 per capita'], note: 'Burning lignite makes the power sector very carbon-heavy.' },
      { label: 'Top power source', value: 'Lignite, 89%', year: '2025', confidence: 'computed', note: 'Burnt in the old Kosovo A and Kosovo B stations near Pristina.', source: sharedCharts['Where power comes from'].source },
      { label: 'Nuclear reactors', value: 'None', year: '2026', confidence: 'official', source: { name: 'World Nuclear Association: country profiles', url: 'https://world-nuclear.org/information-library/country-profiles' } },
      { label: 'Power imports', value: 'Net importer, 24% of use', year: '2025', confidence: 'computed', note: 'Demand of about 6.9 TWh against 5.3 TWh made at home.', source: ERO_2025 },
    ],
    bars: [
      sharedCharts['Where power comes from'],
    ],
  },
  {
    title: 'Great companies',
    companies: [
      firm('KESCO', 'K', '#1d5fa8', 'Electricity supply', '€437 m', 'Supplies electricity to homes and firms; part of the Turkish Çalık Limak group'),
      firm('Viva Fresh', 'V', '#3a8c3a', 'Supermarkets', '€393 m', 'Largest supermarket chain'),
      firm('ELKOS', 'E', '#c8202c', 'Retail and food', '€247 m', 'Family group with shops and food factories, based in Peja'),
      firm('HIB Petrol', 'H', '#e8a21f', 'Fuel', '€236 m', 'Fuel importer and filling stations'),
      firm('Proex (Intrex)', 'P', '#4f6b7a', 'Trade', '€235 m', 'Wholesale and retail group'),
    ],
    shareTitle: 'Their share of the economy',
    intro: 'How much of the economy the biggest firms account for. Sales are not value added, so they can rival GDP.',
    bars: [
      {
        title: 'Who makes the business economy',
        confidence: 'official',
        note: 'No official split of value added by firm size was found.',
        segments: [],
      },
    ],
    stats: [
      { label: 'Top 5 firms', value: '14% of GDP', year: '2025', confidence: 'computed', note: '€1,548 million of turnover against a GDP of about €11 billion.', source: TOP_FIRMS },
      { label: 'Large firms', value: 'No comparable figure', confidence: 'unavailable', note: 'No official split of value added by firm size was found.' },
    ],
  },
];
