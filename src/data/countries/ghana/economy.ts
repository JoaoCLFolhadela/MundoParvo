import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const FX = 'Converted at 14.19 cedis per euro, the 2025 average used across this atlas.';
const OWID: Source = { name: 'Our World in Data energy dataset (Ember, Energy Institute)', url: 'https://github.com/owid/energy-data' };
const SIGA: Source = { name: 'Daily Graphic: 2025 results of state enterprises', url: 'https://www.graphic.com.gh/business/business-news/ghana-news-25-000-jobs-sit-on-3-soes-payroll-as-cocobod-gpha-ecg-post-divergent-financial-results.html' };

export const economy: StatSection[] = [
{ title: 'Treasury', stats: [
{ ...shared['GDP'], note: 'World Bank figure in euros.' },
{ ...shared['GDP per capita'], note: 'GDP divided by population, in euros. The south is richer than the north.' },
{ ...shared['GDP growth'], note: 'Change in output after inflation.' },
{ ...shared['Unemployment'], note: 'International modelled measure. Much work is informal.' },
{ ...shared['Inflation'], note: 'Consumer prices, annual average. It fell sharply after the 2022 crisis.' },
{ ...shared['Exports'], note: 'Goods and services. Gold, cocoa and oil lead.' },
{ ...shared['Public debt'], note: 'The debt was restructured after a default in 2022.' },
shared['Budget balance'],
{ label: 'Credit rating', value: 'B', year: '2026', note: 'Fitch, raised in May 2026. S&P rates it B− and Moody’s B3, all well below investment grade.', confidence: 'official', source: { name: 'Bloomberg: Fitch upgrade of Ghana', url: 'https://www.bloomberg.com/news/articles/2026-05-08/ghana-s-credit-rating-upgraded-by-fitch-on-improved-finances' } },
{ label: 'Currency', value: 'Cedi', note: `The present cedi dates from 2007. Policy rate 11% (November 2026). ${FX}`, confidence: 'official', source: { name: 'Bank of Ghana: Monetary Policy Committee', url: 'https://www.bog.gov.gh/wp-content/uploads/2026/11/MPC-Press-Release-November-2026.pdf' } },
] },
{ title: 'Spending', stats: [
{ ...shared['Military spending'], note: 'Ghana is a long-standing contributor to UN peacekeeping.' },
{ ...shared['Education spending'], note: 'Public spending. State senior high schools charge no fees.' },
{ ...shared['Health spending'], note: 'Public and private together. A national health insurance scheme has run since the 2000s.' },
] },
{ title: 'Industry & trade', stats: [], bars: [
{ title: 'What it makes', pie: true, year: '2025', confidence: 'computed', source: { name: 'World Bank: value added by sector', url: 'https://data.worldbank.org/indicator/NV.IND.TOTL.ZS?locations=GH' }, note: 'Shares of gross value added, rescaled from World Bank shares of GDP. Other industry is mining, oil, energy and building.', segments: [
{ label: 'Farming & fishing', value: 22.8, color: '#6f7a5a' },
{ label: 'Manufacturing', value: 10.8, color: '#8c3b2e' },
{ label: 'Mining, energy & building', value: 20.5, color: '#a8a27a' },
{ label: 'Services', value: 45.9, color: '#d8cdb0' },
] },
{ title: 'What it exports', pie: true, year: '2025', confidence: 'computed', source: { name: 'World Bank: shares of merchandise exports', url: 'https://data.worldbank.org/indicator/TX.VAL.FOOD.ZS.UN?locations=GH' }, note: 'Goods only; services are left out. Food includes cocoa. Gold falls under other goods.', segments: [
{ label: 'Food & drink', value: 19.7, color: '#6f7a5a' },
{ label: 'Manufactured goods', value: 5.8, color: '#4f6b7a' },
{ label: 'Oil, gas & fuels', value: 8.8, color: '#8c3b2e' },
{ label: 'Ores & metals', value: 2.0, color: '#a8a27a' },
{ label: 'Timber & raw farm goods', value: 0.7, color: '#c98b3a' },
{ label: 'Gold and other goods', value: 63.0, color: '#d8cdb0' },
] },
] },
{ title: 'Energy', stats: [
{ ...shared['Power produced'], note: 'Electricity generated.' },
{ ...shared['Power per capita'], note: 'Electricity generated divided by residents.' },
{ ...shared['Renewable electricity'], note: 'Nearly all from dams on the Volta and the Bui.' },
{ ...shared['Energy use per capita'], note: 'All primary energy, divided by residents.' },
shared['CO2 per capita'],
{ label: 'Top power source', value: 'Gas, 61.4%', year: '2024', note: 'Hydro is second.', confidence: 'official', source: OWID },
{ label: 'Nuclear reactors', value: 'None', year: '2026', note: 'A first nuclear power plant has been planned for years; none is in operation.', confidence: 'official', source: { name: 'Wikipedia: Nuclear power in Ghana', url: 'https://en.wikipedia.org/wiki/Nuclear_power_in_Ghana' } },
{ ...shared['Power imports'], note: 'Power is sold to neighbouring countries.' },
], bars: [
{ ...sharedCharts['Where power comes from'], note: 'Share of electricity generated, by source.' },
] },
{ title: 'Great companies', companies: [
{ name: 'Ghana Cocoa Board', initials: 'CB', color: '#6b3f1f', sector: 'Cocoa', figure: '€3.4 bn', figureLabel: 'operating revenue 2025', detail: 'State board that buys and exports the cocoa crop', note: `Worked out from revenue per employee and staff numbers, about 48.7 billion cedis. ${FX}`, confidence: 'estimate', source: SIGA, sourceName: 'Daily Graphic' },
{ name: 'Newmont (Ahafo mines)', initials: 'NM', color: '#1f4e8c', sector: 'Gold mining', figure: '€2.3 bn', figureLabel: 'gold output value 2025', detail: 'United States miner’s gold mines in the Ahafo region', note: 'Worked out from 734,000 ounces at the company’s average price of 3,498 US dollars. Converted at 1.13 US dollars per euro.', confidence: 'estimate', source: { name: 'Newmont: fourth quarter 2025 results', url: 'https://s24.q4cdn.com/382246808/files/doc_earnings/2025/q4/earnings-result/Newmont-Q4-2025-Earnings-Release_Final.pdf' }, sourceName: 'Newmont' },
{ name: 'MTN Ghana', initials: 'MT', color: '#c9a400', sector: 'Telecoms and mobile money', figure: '€1.7 bn', figureLabel: 'service revenue 2025', detail: 'The largest mobile network, also known for mobile money', note: `Service revenue 24.4 billion cedis. ${FX}`, confidence: 'computed', source: { name: 'Daily Graphic: MTN Ghana 2025 results', url: 'https://www.graphic.com.gh/business/business-news/mtn-ghana-posts-ghc7-8-billion-profit-boosts-dividend-to-ghc0-40.html' }, sourceName: 'Daily Graphic' },
{ name: 'Electricity Company of Ghana', initials: 'EC', color: '#b23a2e', sector: 'Power distribution', figure: '€1.6 bn', figureLabel: 'operating revenue 2025', detail: 'State company that sells power across southern Ghana', note: `Worked out from revenue per employee and staff numbers, about 22.1 billion cedis. ${FX}`, confidence: 'estimate', source: SIGA, sourceName: 'Daily Graphic' },
{ name: 'Gold Fields (Tarkwa)', initials: 'GF', color: '#00736f', sector: 'Gold mining', figure: '€1.5 bn', figureLabel: 'gold sales value 2025', detail: 'South African miner’s large open-pit mine at Tarkwa', note: 'Worked out from 474,200 ounces sold at about 3,500 US dollars. Converted at 1.13 US dollars per euro.', confidence: 'estimate', source: { name: 'Gold Fields: 2025 annual results', url: 'https://www.sec.gov/Archives/edgar/data/1172724/000162828026010046/rr.htm' }, sourceName: 'Gold Fields' },
], shareTitle: 'Their share of the economy', intro: 'How much of the economy the biggest firms account for. Sales are not value added.', bars: [
{ title: 'Who makes the business economy', confidence: 'official', note: 'No comparable official split by firm size was found.', segments: [] },
], stats: [
{ label: 'Top 5 firms', value: '10% of GDP', year: '2025', note: 'Revenue of the five firms shown, about €10.5 billion, divided by 2025 GDP. Several of the revenues are worked out, not published.', confidence: 'estimate', source: { name: 'Company results (see each card); GDP from World Bank', url: 'https://data.worldbank.org/indicator/NY.GDP.MKTP.CD' } },
{ label: 'Large firms', value: 'No comparable figure', note: 'No official share of output by firm size on a comparable basis was found.', confidence: 'unavailable' },
] },
];
