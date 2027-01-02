import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const FX = 'Converted at 6,723 guaraníes per euro, the rate of 21 December 2026.';
const RATE: Source = { name: 'Exchange-Rates.org: euro to guaraní', url: 'https://www.exchange-rates.org/converter/eur-pyg' };

export const economy: StatSection[] = [
{ title: 'Treasury', stats: [
{ ...shared['GDP'], note: 'World Bank figure in euros. Farming and river dams weigh heavily in it.' },
{ ...shared['GDP per capita'], note: 'GDP divided by population, in euros.' },
{ ...shared['GDP growth'], note: 'Change in output after inflation. Harvests swing it sharply from year to year.' },
{ ...shared['Unemployment'], note: 'International measure. Much work is informal.' },
{ ...shared['Inflation'], note: 'Consumer prices, annual average.' },
{ ...shared['Exports'], note: 'Goods and services. Soybeans, beef and electricity lead.' },
{ ...shared['Public debt'], note: 'IMF figure for government debt.' },
shared['Budget balance'],
{ label: 'Credit rating', value: 'BBB−', year: '2025', note: 'Investment grade from S&P since December 2025. Moody’s rates it the same level; Fitch is one step lower.', confidence: 'official', source: { name: 'Bloomberg: S&P lifts Paraguay rating to investment grade', url: 'https://www.bloomberg.com/news/articles/2025-12-17/s-p-lifts-paraguay-rating-to-investment-grade-joining-moody-s' } },
{ label: 'Currency', value: 'Guaraní', note: `In use since 1944, one of the oldest unchanged currencies in South America. ${FX}`, confidence: 'official', source: RATE },
] },
{ title: 'Spending', stats: [
{ ...shared['Military spending'], note: 'Among the smaller shares in South America.' },
{ ...shared['Education spending'], note: 'Public spending on schools and universities.' },
shared['Health spending'],
] },
{ title: 'Industry & trade', stats: [], bars: [
{ title: 'What it makes', pie: true, year: '2025', confidence: 'computed', source: { name: 'World Bank: value added by sector', url: 'https://data.worldbank.org/indicator/NV.IND.TOTL.ZS?locations=PY' }, note: 'Shares of gross value added, rescaled from World Bank shares of GDP. Other industry includes the big dams and building.', segments: [
{ label: 'Farming & fishing', value: 12.6, color: '#6f7a5a' },
{ label: 'Manufacturing', value: 21.1, color: '#8c3b2e' },
{ label: 'Mining, energy & building', value: 14.0, color: '#a8a27a' },
{ label: 'Services', value: 52.3, color: '#d8cdb0' },
] },
{ title: 'What it exports', pie: true, year: '2025', confidence: 'computed', source: { name: 'World Bank: shares of merchandise exports', url: 'https://data.worldbank.org/indicator/TX.VAL.FOOD.ZS.UN?locations=PY' }, note: 'Goods only; services are left out. Food includes soybeans and beef. Fuels include the electricity sold abroad.', segments: [
{ label: 'Food & drink', value: 69.1, color: '#6f7a5a' },
{ label: 'Manufactured goods', value: 16.3, color: '#4f6b7a' },
{ label: 'Oil, gas & fuels', value: 11.0, color: '#8c3b2e' },
{ label: 'Ores & metals', value: 1.7, color: '#a8a27a' },
{ label: 'Timber & raw farm goods', value: 1.6, color: '#c98b3a' },
{ label: 'Other goods', value: 0.3, color: '#d8cdb0' },
] },
] },
{ title: 'Energy', stats: [
{ ...shared['Power produced'], note: 'Electricity generated. Half of Itaipu and of Yacyretá counts as Paraguay’s.' },
{ ...shared['Power per capita'], note: 'Electricity generated divided by residents.' },
{ ...shared['Renewable electricity'], note: 'Almost all of it from river dams.' },
{ ...shared['Energy use per capita'], note: 'All primary energy (power, heating, transport and industry), divided by residents.' },
shared['CO2 per capita'],
{ label: 'Top power source', value: 'Hydro, 99.5%', year: '2025', note: 'The rest comes from burning plant matter.', confidence: 'official', source: { name: 'Our World in Data energy dataset (Ember, Energy Institute)', url: 'https://github.com/owid/energy-data' } },
{ label: 'Nuclear reactors', value: 'None', year: '2026', confidence: 'official', source: { name: 'Wikipedia: Nuclear power by country', url: 'https://en.wikipedia.org/wiki/Nuclear_power_by_country' } },
{ ...shared['Power imports'], note: 'Paraguay sells its unused share of the dams to Brazil and Argentina.' },
], bars: [
{ ...sharedCharts['Where power comes from'], note: 'Share of electricity generated, by source.' },
] },
{ title: 'Great companies', companies: [], bars: [
{ title: 'Who makes the business economy', confidence: 'official', note: 'No comparable official split by firm size was found.', segments: [] },
], stats: [
{ label: 'Top 5 firms', value: 'No comparable figure', note: 'Published yearly revenues for the five largest firms could not be confirmed.', confidence: 'unavailable' },
{ label: 'Large firms', value: 'No comparable figure', note: 'No official share of output by firm size on a comparable basis was found.', confidence: 'unavailable' },
] },
];
