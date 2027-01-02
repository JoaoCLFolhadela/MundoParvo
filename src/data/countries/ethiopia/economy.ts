import type { StatSection, Source, Company } from '../../types';
import { shared, sharedCharts } from './shared';

const FX = 'Converted at 134.9 birr per euro, the 2025 average behind the World Bank GDP figures.';
const WB_GVA: Source = { name: 'World Bank: value added by sector', url: 'https://data.worldbank.org/indicator/NV.IND.TOTL.ZS?locations=ET' };
const REPORTER = 'The Reporter Ethiopia';

const firm = (c: Omit<Company, 'confidence' | 'source' | 'sourceName'> & { url: string; from: string; confidence?: Company['confidence'] }): Company => {
  const { url, from, confidence = 'computed', ...rest } = c;
  return { ...rest, confidence, source: { name: from, url }, sourceName: from };
};

export const economy: StatSection[] = [
{ title: 'Treasury', stats: [
{ ...shared['GDP'], note: 'World Bank figure in euros. One of the larger economies of sub-Saharan Africa.' },
{ ...shared['GDP per capita'], note: 'GDP divided by population. Among the lowest in the world.' },
{ ...shared['GDP growth'], note: 'Change in output after inflation.' },
{ ...shared['Unemployment'], note: 'International modelled measure. Much work is on family farms.' },
{ ...shared['Inflation'], note: 'Consumer prices, annual average.' },
{ ...shared['Exports'], note: 'Goods and services. Coffee and gold are leading goods, and air travel is a large service.' },
{ ...shared['Public debt'], note: 'The government defaulted in 2023 and has been reworking its foreign debt.' },
shared['Budget balance'],
{ label: 'Credit rating', value: 'CCC+', year: '2026', note: 'Far below investment grade. S&P raised it from selective default on 18 December 2026.', confidence: 'official', source: { name: 'S&P Global Ratings, via Africa.com', url: 'https://africa.com/top-10-news/sp-upgrades-ethiopias-credit-rating' } },
{ label: 'Currency', value: 'Birr', note: `Allowed to float in July 2024, after which it lost much of its value. ${FX}`, confidence: 'official', source: { name: 'World Bank: official exchange rate', url: 'https://data.worldbank.org/indicator/PA.NUS.FCRF?locations=ET' } },
] },
{ title: 'Spending', stats: [
{ ...shared['Military spending'], note: 'As reported; conflicts since 2020 have strained the budget.' },
{ ...shared['Education spending'], note: 'Public spending.' },
{ ...shared['Health spending'], note: 'Public and private together.' },
] },
{ title: 'Industry & trade', stats: [], bars: [
{ title: 'What it makes', pie: true, year: '2025', confidence: 'computed', source: WB_GVA, note: 'Shares of gross value added, rescaled from World Bank shares of GDP. Other industry is mostly building.', segments: [
{ label: 'Farming & fishing', value: 33.8, color: '#6f7a5a' },
{ label: 'Manufacturing', value: 4.3, color: '#8c3b2e' },
{ label: 'Mining, energy & building', value: 24.3, color: '#a8a27a' },
{ label: 'Services', value: 37.6, color: '#d8cdb0' },
] },
{ title: 'What it exports', pie: true, year: '2023', confidence: 'computed', source: { name: 'World Bank: shares of merchandise exports', url: 'https://data.worldbank.org/indicator/TX.VAL.FOOD.ZS.UN?locations=ET' }, note: 'Goods only; services are left out. Food includes coffee and oilseeds.', segments: [
{ label: 'Food & drink', value: 80.4, color: '#6f7a5a' },
{ label: 'Manufactured goods', value: 9.2, color: '#4f6b7a' },
{ label: 'Oil, gas & fuels', value: 0.0, color: '#8c3b2e' },
{ label: 'Ores & metals', value: 0.7, color: '#a8a27a' },
{ label: 'Timber & raw farm goods', value: 9.7, color: '#c98b3a' },
] },
] },
{ title: 'Energy', stats: [
{ ...shared['Power produced'], note: 'Electricity generated.' },
{ ...shared['Power per capita'], note: 'Electricity generated divided by residents. Many homes still have no grid power.' },
{ ...shared['Renewable electricity'], note: 'Almost all from dams, with some wind.' },
{ ...shared['Energy use per capita'], note: 'Primary energy divided by residents. Firewood burned at home is largely missed.' },
shared['CO2 per capita'],
{ label: 'Top power source', value: 'Hydro, 96.5%', year: '2025', note: 'The Grand Ethiopian Renaissance Dam on the Blue Nile was inaugurated in 2025.', confidence: 'official', source: { name: 'Our World in Data energy dataset (Ember, Energy Institute)', url: 'https://github.com/owid/energy-data' } },
{ label: 'Nuclear reactors', value: 'None', year: '2026', confidence: 'official', source: { name: 'Wikipedia: Nuclear power by country', url: 'https://en.wikipedia.org/wiki/Nuclear_power_by_country' } },
{ ...shared['Power imports'], note: 'Sells power to neighbours such as Kenya, Sudan and Djibouti.' },
], bars: [
{ ...sharedCharts['Where power comes from'], note: 'Share of electricity generated, by source.' },
] },
{ title: 'Great companies', companies: [
firm({ name: 'Ethiopian Airlines', initials: 'ET', color: '#1f7a4d', sector: 'Aviation', figure: '€8.1 bn', figureLabel: 'revenue 2025/26', detail: 'State-owned and the largest airline group in Africa', note: 'Revenue 9.1 billion US dollars. Converted at 1.13 US dollars per euro.', url: 'https://www.thereporterethiopia.com/52057/', from: REPORTER }),
firm({ name: 'Ethiopian Petroleum Supply', initials: 'EP', color: '#8c3b2e', sector: 'Fuel imports', figure: '€3.4 bn', figureLabel: 'revenue 2024/25', detail: 'State enterprise that brings in the country’s fuel', note: `Revenue 457 billion birr. ${FX}`, url: 'https://www.thereporterethiopia.com/49599/', from: REPORTER }),
firm({ name: 'Ethio Telecom', initials: 'TC', color: '#3a6ea5', sector: 'Telecoms', figure: '€1.6 bn', figureLabel: 'revenue 2025/26', detail: 'The long-time state telephone company', note: `Revenue close to 216 billion birr. ${FX}`, url: 'https://www.thereporterethiopia.com/52133/', from: REPORTER }),
firm({ name: 'Commercial Bank of Ethiopia', initials: 'CB', color: '#6b3fa0', sector: 'Banking', figure: '€1.4 bn', figureLabel: 'income 2025/26', detail: 'State-owned and by far the largest bank', note: `Interest income of 132 billion birr plus other income of 61 billion. Bank income is not like sales. ${FX}`, confidence: 'estimate', url: 'https://capitalethiopia.com/2026/09/07/cbe-reports-birr-60-51-billion-in-non-interest-income/', from: 'Capital Ethiopia' }),
firm({ name: 'Ethiopian Shipping & Logistics', initials: 'SL', color: '#00736f', sector: 'Shipping and transport', figure: '€1.2 bn', figureLabel: 'revenue 2025/26', detail: 'State-owned carrier that links a landlocked country to the sea', note: `Unaudited revenue of 157 billion birr. ${FX}`, url: 'https://capitalethiopia.com/2026/07/30/ethiopian-shipping-posts-record-profit-despite-regional-security-disruptions/', from: 'Capital Ethiopia' }),
], shareTitle: 'Their share of the economy', intro: 'How much of the economy the biggest firms account for. Sales are not value added, and much of it is earned abroad.', bars: [
{ title: 'Who makes the business economy', confidence: 'official', note: 'No comparable official split by firm size was found.', segments: [] },
], stats: [
{ label: 'Top 5 firms', value: '14% of GDP', year: '2025', note: 'Revenue of the five firms above, about €15.6 billion, divided by 2025 GDP of €112 billion. Their financial years differ slightly.', confidence: 'computed', source: { name: 'Company results (see each card); GDP from World Bank', url: 'https://data.worldbank.org/indicator/NY.GDP.MKTP.CD' } },
{ label: 'Large firms', value: 'No comparable figure', note: 'No official share of output by firm size on a comparable basis was found.', confidence: 'unavailable' },
] },
];
