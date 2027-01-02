import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const FX = 'Converted at 9,761 francs per euro, a 2025 average worked out from World Bank figures.';
const OWID: Source = { name: 'Our World in Data energy dataset (Ember, Energy Institute)', url: 'https://github.com/owid/energy-data' };

export const economy: StatSection[] = [
{ title: 'Treasury', stats: [
{ ...shared['GDP'], note: 'World Bank figure in euros. Mining is the engine: bauxite, gold and, newly, iron ore.' },
{ ...shared['GDP per capita'], note: 'GDP divided by population, in euros.' },
{ ...shared['GDP growth'], note: 'Change in output after inflation.' },
{ ...shared['Unemployment'], note: 'International measure. Most work is on family farms or informal, so the figure says little about poverty.' },
{ ...shared['Inflation'], note: 'Consumer prices, annual average.' },
{ ...shared['Exports'], note: 'Goods and services.' },
shared['Public debt'],
shared['Budget balance'],
{ label: 'Credit rating', value: 'B+', year: '2026', note: 'S&P, first given in November 2025. The outlook was raised to positive in March 2026.', confidence: 'official', source: { name: 'S&P Global Ratings, via Capmad', url: 'https://www.capmad.com/?p=107874' } },
{ label: 'Currency', value: 'Guinean franc', note: `Guinea left the CFA franc in 1960. ${FX}`, confidence: 'official', source: { name: 'Wikipedia: Guinean franc', url: 'https://en.wikipedia.org/wiki/Guinean_franc' } },
] },
{ title: 'Spending', stats: [
shared['Military spending'],
{ ...shared['Education spending'], note: 'Public spending.' },
shared['Health spending'],
] },
{ title: 'Industry & trade', stats: [], bars: [
{ title: 'What it makes', pie: true, year: '2024', confidence: 'computed', source: { name: 'World Bank: value added by sector', url: 'https://data.worldbank.org/indicator/NV.IND.TOTL.ZS?locations=GN' }, note: 'Shares of value added, rescaled from World Bank shares of GDP. Mining makes up much of the industry outside manufacturing.', segments: [
{ label: 'Farming & fishing', value: 33.7, color: '#6f7a5a' },
{ label: 'Manufacturing', value: 10.3, color: '#8c3b2e' },
{ label: 'Mining, energy & building', value: 29.0, color: '#a8a27a' },
{ label: 'Services', value: 27.0, color: '#d8cdb0' },
] },
{ title: 'What it exports', pie: true, year: '2016', confidence: 'computed', source: { name: 'World Bank: shares of merchandise exports', url: 'https://data.worldbank.org/indicator/TX.VAL.MMTL.ZS.UN?locations=GN' }, note: 'Goods only, and the latest full split is old. Most of the large remainder is gold; bauxite is counted under ores and metals.', segments: [
{ label: 'Gold & other goods', value: 63.9, color: '#d8cdb0' },
{ label: 'Ores & metals', value: 25.8, color: '#a8a27a' },
{ label: 'Food & drink', value: 4.3, color: '#6f7a5a' },
{ label: 'Manufactured goods', value: 3.7, color: '#4f6b7a' },
{ label: 'Timber & raw farm goods', value: 1.8, color: '#c98b3a' },
{ label: 'Oil, gas & fuels', value: 0.5, color: '#8c3b2e' },
] },
] },
{ title: 'Energy', stats: [
{ ...shared['Power produced'], note: 'Electricity generated.' },
{ ...shared['Power per capita'], note: 'Electricity generated divided by residents. Many homes, above all in the countryside, have no power.' },
{ ...shared['Renewable electricity'], note: 'Almost all of it from river dams.' },
{ ...shared['Energy use per capita'], note: 'All primary energy counted by the source, divided by residents. Firewood and charcoal are largely left out.' },
shared['CO2 per capita'],
{ label: 'Top power source', value: 'Hydro, 74.4%', year: '2024', note: 'Oil supplies nearly all the rest.', confidence: 'official', source: OWID },
{ label: 'Nuclear reactors', value: 'None', year: '2026', confidence: 'official', source: { name: 'Wikipedia: Nuclear power by country', url: 'https://en.wikipedia.org/wiki/Nuclear_power_by_country' } },
shared['Power imports'],
], bars: [
{ ...sharedCharts['Where power comes from'], note: 'Share of electricity generated, by source.' },
] },
{ title: 'Great companies', companies: [], shareTitle: 'Their share of the economy', intro: 'The big names are mining ventures such as the Compagnie des Bauxites de Guinée, half owned by the state. No yearly revenue for them could be confirmed, so none is ranked.', bars: [
{ title: 'Who makes the business economy', confidence: 'official', note: 'No official split by firm size was found.', segments: [] },
], stats: [
{ label: 'Top 5 firms', value: 'No comparable figure', note: 'Published revenues for the largest firms could not be confirmed.', confidence: 'unavailable' },
{ label: 'Large firms', value: 'No comparable figure', note: 'No official share of output by firm size was found.', confidence: 'unavailable' },
] },
];
