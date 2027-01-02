import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const FX = 'Converted at 655.957 CFA francs per euro, the fixed rate.';
const FB: Source = { name: 'CIA World Factbook: Chad', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/cd.json' };
const OWID: Source = { name: 'Our World in Data energy dataset (Ember, Energy Institute)', url: 'https://github.com/owid/energy-data' };

export const economy: StatSection[] = [
{ title: 'Treasury', stats: [
{ ...shared['GDP'], note: 'World Bank figure in euros. Oil, farming and herding carry the economy.' },
{ ...shared['GDP per capita'], note: 'GDP divided by population, in euros. Among the lowest in the world.' },
{ ...shared['GDP growth'], note: 'Change in output after inflation.' },
{ ...shared['Unemployment'], note: 'International measure. Very low because most people must farm, herd or trade to live.' },
{ ...shared['Inflation'], note: 'Consumer prices, annual average. A minus sign means prices fell.' },
{ ...shared['Exports'], note: 'Goods and services, led by crude oil.' },
{ ...shared['Public debt'], note: 'Chad was the first country to agree a debt deal under the G20 Common Framework, in 2022.' },
{ ...shared['Budget balance'], note: 'Depends heavily on the oil price.' },
{ label: 'Credit rating', value: 'B−', year: '2025', note: 'Six steps below investment grade. Fitch affirmed it in October 2025 with a stable outlook.', confidence: 'official', source: { name: 'Investing.com: Fitch affirms Chad', url: 'https://ng.investing.com/news/world-news/chads-credit-rating-affirmed-at-b-with-stable-outlook-by-fitch-93CH-2166443' } },
{ label: 'Currency', value: 'CFA franc', note: `The Central African CFA franc, shared by six countries and tied to the euro. ${FX}`, confidence: 'official', source: { name: 'Wikipedia: Central African CFA franc', url: 'https://en.wikipedia.org/wiki/Central_African_CFA_franc' } },
] },
{ title: 'Spending', stats: [
{ ...shared['Military spending'], note: 'A large army for a poor country, stretched along troubled borders.' },
{ ...shared['Education spending'], note: 'Public spending on schools and universities.' },
{ ...shared['Health spending'], note: 'Public and private together. Much is paid by patients and foreign aid.' },
] },
{ title: 'Industry & trade', stats: [], bars: [
{ title: 'What it makes', pie: true, year: '2024', confidence: 'computed', source: FB, note: 'Shares of output by sector, rescaled to add to 100. Industry includes oil and building.', segments: [
{ label: 'Farming & fishing', value: 34.4, color: '#6f7a5a' },
{ label: 'Industry & building', value: 31.8, color: '#a8a27a' },
{ label: 'Services', value: 33.8, color: '#d8cdb0' },
] },
{ title: 'What it exports', year: '2023', confidence: 'official', source: FB, note: 'No comparable split by type of goods is published. The main exports are crude oil, gold, oil seeds, gum and cotton.', segments: [] },
] },
{ title: 'Energy', stats: [
{ ...shared['Power produced'], note: 'Electricity generated. Most homes have no connection.' },
{ ...shared['Power per capita'], note: 'Electricity generated divided by residents.' },
{ ...shared['Renewable electricity'], note: 'A wind farm and burnt plant matter; solar is only starting.' },
{ ...shared['Energy use per capita'], note: 'Commercial energy only; firewood and charcoal, used by most households, are largely missed.' },
shared['CO2 per capita'],
{ label: 'Top power source', value: 'Oil, 94.6%', year: '2024', note: 'Mostly oil-fired generators.', confidence: 'official', source: OWID },
{ label: 'Nuclear reactors', value: 'None', year: '2026', confidence: 'official', source: { name: 'IAEA Power Reactor Information System', url: 'https://pris.iaea.org/pris/' } },
{ ...shared['Power imports'], note: 'The grid is small and isolated.' },
], bars: [
{ ...sharedCharts['Where power comes from'], note: 'Share of electricity generated, by source.' },
] },
{ title: 'Great companies', companies: [], shareTitle: 'Their share of the economy', intro: 'The large firms, among them the state oil and cotton companies, publish no yearly revenue that can be compared.', bars: [
{ title: 'Who makes the business economy', confidence: 'official', note: 'No official split by firm size was found.', segments: [] },
], stats: [
{ label: 'Top 5 firms', value: 'No comparable figure', note: 'The firms publish no yearly revenue.', confidence: 'unavailable' },
{ label: 'Large firms', value: 'No comparable figure', note: 'No official share of output by firm size was found.', confidence: 'unavailable' },
] },
];
