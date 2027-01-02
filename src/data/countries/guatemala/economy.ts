import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const FX = 'Converted at 8.68 quetzales per euro, the 2025 average.';
const OWID: Source = { name: 'Our World in Data energy dataset (Ember, Energy Institute)', url: 'https://github.com/owid/energy-data' };

export const economy: StatSection[] = [
{ title: 'Treasury', stats: [
{ ...shared['GDP'], note: 'World Bank figure in euros. The largest economy in Central America.' },
{ ...shared['GDP per capita'], note: 'GDP divided by population, in euros. Incomes are far lower in the Indigenous highlands than in the capital.' },
{ ...shared['GDP growth'], note: 'Change in output after inflation.' },
{ ...shared['Unemployment'], note: 'Low because few can afford to be without work. Much work is informal.' },
{ ...shared['Inflation'], note: 'Consumer prices, annual average.' },
{ ...shared['Exports'], note: 'Goods and services. The United States is the largest buyer.' },
{ ...shared['Public debt'], note: 'One of the lighter debt loads in Latin America.' },
shared['Budget balance'],
{ label: 'Credit rating', value: 'BB+', year: '2026', note: 'One step below investment grade, with a stable outlook.', confidence: 'official', source: { name: 'S&P Global Ratings, via Infobae', url: 'https://www.infobae.com/guatemala/2026/05/11/el-informe-de-standard-poors-confirma-la-solidez-de-las-reservas-y-la-estabilidad-monetaria-en-guatemala/' } },
{ label: 'Currency', value: 'Quetzal', note: `Named after the national bird and in use since 1925. Money sent home by Guatemalans abroad is about a fifth of GDP. ${FX}`, confidence: 'official', source: { name: 'CIA World Factbook: Guatemala', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/gt.json' } },
] },
{ title: 'Spending', stats: [
{ ...shared['Military spending'], note: 'Among the lowest shares in the region.' },
{ ...shared['Education spending'], note: 'Public spending on schools and universities.' },
{ ...shared['Health spending'], note: 'Public and private together. Families pay much of it themselves.' },
] },
{ title: 'Industry & trade', stats: [], bars: [
{ title: 'What it makes', pie: true, year: '2025', confidence: 'computed', source: { name: 'World Bank: value added by sector', url: 'https://data.worldbank.org/indicator/NV.IND.TOTL.ZS?locations=GT' }, note: 'Shares of gross value added, rescaled from World Bank shares of GDP. Other industry is mining, energy and building.', segments: [
{ label: 'Farming & fishing', value: 10.2, color: '#6f7a5a' },
{ label: 'Manufacturing', value: 14.1, color: '#8c3b2e' },
{ label: 'Mining, energy & building', value: 9.2, color: '#a8a27a' },
{ label: 'Services', value: 66.5, color: '#d8cdb0' },
] },
{ title: 'What it exports', pie: true, year: '2025', confidence: 'computed', source: { name: 'World Bank: shares of merchandise exports', url: 'https://data.worldbank.org/indicator/TX.VAL.FOOD.ZS.UN?locations=GT' }, note: 'Goods only; services are left out. Food includes bananas, coffee, sugar, palm oil and cardamom. Clothing leads the manufactured goods.', segments: [
{ label: 'Food & drink', value: 46.8, color: '#6f7a5a' },
{ label: 'Manufactured goods', value: 45.2, color: '#4f6b7a' },
{ label: 'Oil, gas & fuels', value: 2.5, color: '#8c3b2e' },
{ label: 'Ores & metals', value: 1.0, color: '#a8a27a' },
{ label: 'Timber & raw farm goods', value: 2.7, color: '#c98b3a' },
{ label: 'Other goods', value: 1.8, color: '#d8cdb0' },
] },
] },
{ title: 'Energy', stats: [
{ ...shared['Power produced'], note: 'Electricity generated.' },
{ ...shared['Power per capita'], note: 'Electricity generated divided by residents.' },
{ ...shared['Renewable electricity'], note: 'Rivers, sugarcane waste and volcanic heat do much of the work.' },
{ ...shared['Energy use per capita'], note: 'All primary energy (power, heating, transport and industry), divided by residents.' },
shared['CO2 per capita'],
{ label: 'Top power source', value: 'Hydro, 39.9%', year: '2024', note: 'Bioenergy is next with 22.2%, mostly from sugar mills.', confidence: 'official', source: OWID },
{ label: 'Nuclear reactors', value: 'None', year: '2026', confidence: 'official', source: { name: 'IAEA Power Reactor Information System', url: 'https://pris.iaea.org/' } },
{ ...shared['Power imports'], note: 'Net figure. The grid is linked to Mexico and to the rest of Central America.' },
], bars: [
{ ...sharedCharts['Where power comes from'], note: 'Share of electricity generated, by source.' },
] },
{ title: 'Great companies', companies: [], shareTitle: 'Their share of the economy', intro: 'Large groups here are mostly family owned, and no comparable list of their yearly revenues was found.', bars: [
{ title: 'Who makes the business economy', confidence: 'official', note: 'No official split by firm size was found.', segments: [] },
], stats: [
{ label: 'Top 5 firms', value: 'No comparable figure', note: 'Too few large firms have a published revenue that could be checked.', confidence: 'unavailable' },
{ label: 'Large firms', value: 'No comparable figure', note: 'No official share of output by firm size was found.', confidence: 'unavailable' },
] },
];
