import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const FX = 'Converted at 1.4768 Singapore dollars per euro, the 2025 average used across this atlas.';
const WB_GVA: Source = { name: 'World Bank: value added by sector', url: 'https://data.worldbank.org/indicator/NV.IND.TOTL.ZS?locations=SG' };
const FORTUNE: Source = { name: 'Fortune Southeast Asia 500 (2026)', url: 'https://fortune.com/2026/06/18/singapore-leads-southeast-asia-500-trafigura-dbs-flex-wilmar-olam-singtel/' };
const USD = 'Converted at 1.13 US dollars per euro.';

export const economy: StatSection[] = [
{ title: 'Treasury', stats: [
{ ...shared['GDP'], note: 'World Bank figure in euros. A trading, finance and factory hub far larger than its size suggests.' },
{ ...shared['GDP per capita'], note: 'GDP divided by population. Much of the output earns profits for foreign firms, so households see less of it.' },
{ ...shared['GDP growth'], note: 'Change in output after inflation.' },
{ ...shared['Unemployment'], note: 'International measure, covering all residents and foreigners.' },
{ ...shared['Inflation'], note: 'Consumer prices, annual average.' },
{ ...shared['Exports'], note: 'Goods and services. Far above GDP because much is shipped in and sent on again.' },
{ ...shared['Public debt'], note: 'The government borrows mainly to invest and to back the pension fund, and holds assets larger than the debt.' },
{ ...shared['Budget balance'], note: 'IMF measure. It counts income that Singapore’s own budget leaves out, such as land sales.' },
{ label: 'Credit rating', value: 'AAA', year: '2026', note: 'The top grade, with a stable outlook. Moody’s and Fitch give their top grade too.', confidence: 'official', source: { name: 'S&P Global Ratings, via Trading Economics', url: 'https://tradingeconomics.com/singapore/rating' } },
{ label: 'Currency', value: 'Singapore dollar', note: `The central bank steers the exchange rate rather than an interest rate. The Brunei dollar is exchanged one for one. ${FX}`, confidence: 'official', source: { name: 'Monetary Authority of Singapore', url: 'https://www.mas.gov.sg/monetary-policy' } },
] },
{ title: 'Spending', stats: [
{ ...shared['Military spending'], note: 'National service is compulsory for young men.' },
{ ...shared['Education spending'], note: 'Public spending.' },
shared['Health spending'],
] },
{ title: 'Industry & trade', stats: [], bars: [
{ title: 'What it makes', pie: true, year: '2025', confidence: 'computed', source: WB_GVA, note: 'Shares of gross value added, rescaled from World Bank shares of GDP. Other industry is mostly building and utilities.', segments: [
{ label: 'Farming & fishing', value: 0.0, color: '#6f7a5a' },
{ label: 'Manufacturing', value: 18.5, color: '#8c3b2e' },
{ label: 'Building & utilities', value: 5.6, color: '#a8a27a' },
{ label: 'Services', value: 75.9, color: '#d8cdb0' },
] },
{ title: 'What it exports', pie: true, year: '2025', confidence: 'computed', source: { name: 'World Bank: shares of merchandise exports', url: 'https://data.worldbank.org/indicator/TX.VAL.MANF.ZS.UN?locations=SG' }, note: 'Goods only; services are left out. Electronics, machinery and chemicals lead.', segments: [
{ label: 'Manufactured goods', value: 78.2, color: '#4f6b7a' },
{ label: 'Oil, gas & fuels', value: 9.4, color: '#8c3b2e' },
{ label: 'Food & drink', value: 2.3, color: '#6f7a5a' },
{ label: 'Ores & metals', value: 0.9, color: '#a8a27a' },
{ label: 'Timber & raw farm goods', value: 0.3, color: '#c98b3a' },
{ label: 'Other goods', value: 8.9, color: '#d8cdb0' },
] },
] },
{ title: 'Energy', stats: [
{ ...shared['Power produced'], note: 'Electricity generated.' },
{ ...shared['Power per capita'], note: 'Electricity generated divided by residents.' },
{ ...shared['Renewable electricity'], note: 'Mostly waste burning and solar panels on roofs and reservoirs.' },
{ ...shared['Energy use per capita'], note: 'Very high because it counts oil refining, chemicals and fuel for industry, divided by residents.' },
shared['CO2 per capita'],
{ label: 'Top power source', value: 'Gas, 91.1%', year: '2025', note: 'Nearly all the gas is imported, by pipeline and by tanker.', confidence: 'official', source: { name: 'Our World in Data energy dataset (Ember, Energy Institute)', url: 'https://github.com/owid/energy-data' } },
{ label: 'Nuclear reactors', value: 'None', year: '2026', note: 'The government is studying whether small reactors could be used one day.', confidence: 'official', source: { name: 'Wikipedia: Nuclear power in Singapore', url: 'https://en.wikipedia.org/wiki/Nuclear_power_in_Singapore' } },
{ ...shared['Power imports'], note: 'A small but growing amount arrives from neighbouring countries.' },
], bars: [
{ ...sharedCharts['Where power comes from'], note: 'Share of electricity generated, by source.' },
] },
{ title: 'Great companies', companies: [
{ name: 'Trafigura', initials: 'TR', color: '#1f4e8c', sector: 'Commodity trading', figure: '€212.7 bn', figureLabel: 'revenue 2025', detail: 'Trades oil and metals around the world', note: `Revenue 240.3 billion US dollars, nearly all earned outside Singapore. ${USD}`, confidence: 'computed', source: FORTUNE, sourceName: 'Fortune' },
{ name: 'Wilmar International', initials: 'WI', color: '#2f6b5a', sector: 'Food and farming', figure: '€62.3 bn', figureLabel: 'revenue 2025', detail: 'One of Asia’s largest food firms, big in palm oil', note: `Revenue 70.4 billion US dollars. ${USD}`, confidence: 'computed', source: FORTUNE, sourceName: 'Fortune' },
{ name: 'Olam Group', initials: 'OG', color: '#8c6b2e', sector: 'Food trading', figure: '€45.6 bn', figureLabel: 'revenue 2025', detail: 'Supplies cocoa, coffee, nuts and grains', note: `Revenue 51.5 billion US dollars. ${USD}`, confidence: 'computed', source: FORTUNE, sourceName: 'Fortune' },
{ name: 'DBS', initials: 'DB', color: '#b23a2e', sector: 'Banking', figure: '€25.0 bn', figureLabel: 'revenue 2025', detail: 'The largest bank in Southeast Asia', note: `Revenue 28.3 billion US dollars. Bank revenue includes interest and is not like sales. ${USD}`, confidence: 'computed', source: FORTUNE, sourceName: 'Fortune' },
{ name: 'Flex', initials: 'FX', color: '#00736f', sector: 'Electronics manufacturing', figure: '€24.7 bn', figureLabel: 'revenue 2025', detail: 'Builds electronics for other brands', note: `Revenue 27.9 billion US dollars. Registered in Singapore but run from the United States. ${USD}`, confidence: 'computed', source: FORTUNE, sourceName: 'Fortune' },
], shareTitle: 'Their share of the economy', intro: 'How much of the economy the biggest firms account for. Sales are not value added, and most of it is earned abroad.', bars: [
{ title: 'Who makes the business economy', confidence: 'official', note: 'No official split by firm size on a comparable basis was found.', segments: [] },
], stats: [
{ label: 'Top 5 firms', value: '69% of GDP', year: '2025', note: 'Revenue of Trafigura, Wilmar, Olam, DBS and Flex, about €370 billion, divided by 2025 GDP of €534 billion. Sales are not value added, and most are made abroad.', confidence: 'computed', source: { name: 'Company results (see each card); GDP from World Bank', url: 'https://data.worldbank.org/indicator/NY.GDP.MKTP.CD' } },
{ label: 'Large firms', value: 'No comparable figure', note: 'No official share of output by firm size on a comparable basis was found.', confidence: 'unavailable' },
] },
];
