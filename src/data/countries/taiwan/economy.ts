import type { StatSection } from '../../types';
import { shared, sharedCharts } from './shared';

export const economy: StatSection[] = [
{ title: 'Treasury', stats: [
{ ...shared['GDP'], note: 'Dollar figure from the IMF, in euros.' },
{ ...shared['GDP per capita'], note: 'GDP divided by population, in euros.' },
{ ...shared['GDP growth'], note: 'Change in output after inflation. Demand for chips and AI servers drove it.' },
{ ...shared['Unemployment'], note: 'Annual average.' },
{ ...shared['Inflation'], note: 'Consumer prices, annual average.' },
{ ...shared['Exports'], note: 'Goods and services. Chips and electronics lead.' },
{ ...shared['Public debt'], note: 'General government, as the IMF counts it.' },
{ ...shared['Budget balance'], note: 'A small surplus.' },
{ label: 'Credit rating', value: 'AA+', year: '2026', note: 'S&P, with a stable outlook.', confidence: 'official', source: { name: 'S&P Global Ratings, via Taipei Times', url: 'https://www.taipeitimes.com/News/biz/archives/2026/04/30/2003856473' } },
{ label: 'Currency', value: 'New Taiwan dollar', note: 'Issued by the island’s own central bank. Converted at 35.2 New Taiwan dollars per euro, the 2025 average.', confidence: 'official', source: { name: 'Central Bank of the Republic of China (Taiwan)', url: 'https://www.cbc.gov.tw/en/mp-2.html' } },
] },
{ title: 'Spending', stats: [
{ ...shared['Military spending'], note: 'Pressure from China and the United States has pushed it up.' },
{ ...shared['Education spending'], note: 'No figure on the same basis as other countries.' },
{ ...shared['Health spending'], note: 'Public and private together. A single public insurer covers nearly everyone.' },
] },
{ title: 'Industry & trade', stats: [
], bars: [
{ title: 'What it makes', pie: true, confidence: 'estimate', source: { name: 'Wikipedia: Economy of Taiwan', url: 'https://en.wikipedia.org/wiki/Economy_of_Taiwan' }, note: 'Shares of output by broad sector. Industry is mostly manufacturing, led by electronics.', segments: [
{ label: 'Farming & fishing', value: 1.8, color: '#6f7a5a' },
{ label: 'Industry & building', value: 36.0, color: '#8c3b2e' },
{ label: 'Services', value: 62.1, color: '#d8cdb0' },
] },
{ title: 'What it exports', confidence: 'official', note: 'No split on the same basis as other countries. Electronics and computer goods make up most sales abroad.', segments: [
] },
] },
{ title: 'Energy', stats: [
{ ...shared['Power produced'], note: 'Electricity generated.' },
{ ...shared['Power per capita'], note: 'Electricity generated divided by residents.' },
{ ...shared['Renewable electricity'], note: 'Mostly solar and wind, much of the wind at sea.' },
{ ...shared['Energy use per capita'], note: 'All primary energy (power, heating, transport and industry), divided by residents.' },
shared['CO2 per capita'],
{ label: 'Top power source', value: 'Gas, 48.8%', year: '2025', note: 'Coal is next with 36.3%. Nearly all fuel is imported.', confidence: 'official', source: { name: 'Our World in Data energy dataset (Ember, Energy Institute)', url: 'https://github.com/owid/energy-data' } },
{ label: 'Nuclear reactors', value: '0 units', year: '2026', note: 'The last reactor, at Maanshan, shut in May 2025. Restarting it is under debate.', confidence: 'official', source: { name: 'Wikipedia: Nuclear power in Taiwan', url: 'https://en.wikipedia.org/wiki/Nuclear_power_in_Taiwan' } },
{ ...shared['Power imports'], note: 'The grid has no link to any other.' },
], bars: [
{ ...sharedCharts['Where power comes from'], note: 'Share of electricity generated, by source.' },
] },
{ title: 'Great companies', companies: [
{ name: 'Foxconn', initials: 'FX', color: '#1d4f91', sector: 'Electronics assembly', figure: '€230.2 bn', figureLabel: 'revenue 2025', detail: 'Hon Hai, the world’s largest contract maker of electronics', note: 'Revenue 8,103 billion New Taiwan dollars, much of it made in factories abroad. Converted at 35.2 New Taiwan dollars per euro, the 2025 average.', confidence: 'computed', source: { name: 'Wikipedia (from the 2025 annual report): Foxconn', url: 'https://en.wikipedia.org/wiki/Foxconn' }, sourceName: 'Wikipedia: Foxconn' },
{ name: 'TSMC', initials: 'TS', color: '#b23a2e', sector: 'Computer chips', figure: '€108.2 bn', figureLabel: 'revenue 2025', detail: 'Makes chips designed by other companies', note: 'Revenue 3,809 billion New Taiwan dollars. Converted at 35.2 New Taiwan dollars per euro, the 2025 average.', confidence: 'computed', source: { name: 'Wikipedia (from the 2025 annual report): TSMC', url: 'https://en.wikipedia.org/wiki/TSMC' }, sourceName: 'Wikipedia: TSMC' },
{ name: 'Wistron', initials: 'WS', color: '#00736f', sector: 'Computers and servers', figure: '€62.1 bn', figureLabel: 'revenue 2025', detail: 'Builds computers and servers for other brands', note: 'Revenue 2,187 billion New Taiwan dollars, including subsidiaries. Converted at 35.2 New Taiwan dollars per euro, the 2025 average.', confidence: 'computed', source: { name: 'Wikipedia (from the 2025 annual report): Wistron', url: 'https://en.wikipedia.org/wiki/Wistron' }, sourceName: 'Wikipedia: Wistron' },
{ name: 'Quanta Computer', initials: 'QC', color: '#6b3fa0', sector: 'Computers and servers', figure: '€60.3 bn', figureLabel: 'revenue 2025', detail: 'A large maker of laptops and data-centre servers', note: 'Revenue 2,124 billion New Taiwan dollars. Converted at 35.2 New Taiwan dollars per euro, the 2025 average.', confidence: 'computed', source: { name: 'Wikipedia (from the 2025 annual report): Quanta Computer', url: 'https://en.wikipedia.org/wiki/Quanta_Computer' }, sourceName: 'Wikipedia: Quanta Computer' },
{ name: 'Pegatron', initials: 'PG', color: '#c98b3a', sector: 'Electronics assembly', figure: '€31.7 bn', figureLabel: 'revenue 2025', detail: 'Assembles phones, computers and other devices', note: 'Revenue 1,117 billion New Taiwan dollars. Converted at 35.2 New Taiwan dollars per euro, the 2025 average.', confidence: 'computed', source: { name: 'Wikipedia (from the 2025 annual report): Pegatron', url: 'https://en.wikipedia.org/wiki/Pegatron' }, sourceName: 'Wikipedia: Pegatron' },
], shareTitle: 'Their share of the economy', intro: 'How much of the economy the biggest firms account for. Sales are not value added, and much of it is earned abroad.', bars: [
{ title: 'Who makes the business economy', confidence: 'official', note: 'No comparable official split by firm size was found.', segments: [
] },
], stats: [
{ label: 'Top 5 firms', value: '60% of GDP', year: '2025', note: 'Revenue of Foxconn, TSMC, Wistron, Quanta and Pegatron, about €492 billion, divided by 2025 GDP of €815 billion. Sales are not value added.', confidence: 'computed', source: { name: 'Company results (see each card); GDP from the IMF', url: 'https://www.imf.org/external/datamapper/NGDPD' } },
{ label: 'Large firms', value: 'No comparable figure', note: 'No official share of output by firm size on a comparable basis was found.', confidence: 'unavailable' },
] },
];
