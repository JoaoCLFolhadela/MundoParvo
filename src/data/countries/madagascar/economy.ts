import type { StatSection } from '../../types';
import { shared, sharedCharts } from './shared';

const FX = 'Converted at about 5,120 ariary per euro, the 2025 average.';

export const economy: StatSection[] = [
{ title: 'Treasury', stats: [
{ ...shared['GDP'], note: 'World Bank figure in euros.' },
{ ...shared['GDP per capita'], note: 'GDP divided by population. One of the lowest in the world.' },
{ ...shared['GDP growth'], note: 'Change in output after inflation.' },
{ ...shared['Unemployment'], note: 'International measure. It is low because most people must work, often on small farms or informally.' },
{ ...shared['Inflation'], note: 'Consumer prices, annual average.' },
{ ...shared['Exports'], note: 'Goods and services. Clothing, nickel, vanilla and cloves are among the main earners.' },
shared['Public debt'],
shared['Budget balance'],
{ label: 'Credit rating', value: 'B−', year: '2026', note: 'S&P Global Ratings, well below investment grade. It put the rating on watch after the October 2025 takeover and lifted the watch in February 2026.', confidence: 'official', source: { name: 'S&P Global Ratings, via AllAfrica', url: 'https://fr.allafrica.com/stories/202602090652.html' } },
{ label: 'Currency', value: 'Ariary', note: `One of the few currencies not divided into hundredths: an ariary is five iraimbilanja. ${FX}`, confidence: 'computed', source: { name: 'World Bank: official exchange rate', url: 'https://data.worldbank.org/indicator/PA.NUS.FCRF?locations=MG' } },
] },
{ title: 'Spending', stats: [
{ ...shared['Military spending'], note: 'Spending on the armed forces.' },
{ ...shared['Education spending'], note: 'Public spending on schools and universities.' },
{ ...shared['Health spending'], note: 'Public and private together.' },
] },
{ title: 'Industry & trade', stats: [], bars: [
{ title: 'What it makes', pie: true, year: '2024', confidence: 'computed', source: { name: 'World Bank: value added by sector', url: 'https://data.worldbank.org/indicator/NV.IND.TOTL.ZS?locations=MG' }, note: 'Shares of value added, rescaled from World Bank shares of GDP.', segments: [
{ label: 'Farming & fishing', value: 23.3, color: '#6f7a5a' },
{ label: 'Manufacturing', value: 13.9, color: '#8c3b2e' },
{ label: 'Mining, energy & building', value: 10.4, color: '#a8a27a' },
{ label: 'Services', value: 52.4, color: '#d8cdb0' },
] },
{ title: 'What it exports', pie: true, year: '2025', confidence: 'computed', source: { name: 'World Bank: shares of merchandise exports', url: 'https://data.worldbank.org/indicator/TX.VAL.FOOD.ZS.UN?locations=MG' }, note: 'Goods only; services are left out. Food includes vanilla and cloves.', segments: [
{ label: 'Manufactured goods', value: 35.2, color: '#4f6b7a' },
{ label: 'Ores & metals', value: 31.4, color: '#a8a27a' },
{ label: 'Food & drink', value: 28.8, color: '#6f7a5a' },
{ label: 'Oil, gas & fuels', value: 2.7, color: '#8c3b2e' },
{ label: 'Timber & raw farm goods', value: 1.5, color: '#c98b3a' },
{ label: 'Other goods', value: 0.4, color: '#d8cdb0' },
] },
] },
{ title: 'Energy', stats: [
{ ...shared['Power produced'], note: 'Electricity generated. Many homes have no connection and power cuts are common.' },
{ ...shared['Power per capita'], note: 'Electricity generated divided by residents.' },
{ ...shared['Renewable electricity'], note: 'Mostly hydro.' },
{ ...shared['Energy use per capita'], note: 'All primary energy counted in international data. Much household cooking uses wood and charcoal.' },
shared['CO2 per capita'],
{ label: 'Top power source', value: 'Hydro and oil', year: '2024', note: 'Level with each other, well ahead of coal.', confidence: 'official', source: { name: 'Our World in Data energy dataset (Ember, Energy Institute)', url: 'https://github.com/owid/energy-data' } },
{ label: 'Nuclear reactors', value: 'None', year: '2026', confidence: 'official', source: { name: 'IAEA Power Reactor Information System', url: 'https://pris.iaea.org/' } },
{ ...shared['Power imports'], note: 'An island with no power links to other countries.' },
], bars: [
{ ...sharedCharts['Where power comes from'], note: 'Share of electricity generated, by source.' },
] },
{ title: 'Great companies', companies: [], shareTitle: 'Their share of the economy', intro: 'Large names include the state power and water company Jirama and the Ambatovy nickel mine, but no recent published revenue was found to rank them.', bars: [
{ title: 'Who makes the business economy', confidence: 'official', note: 'No official split by firm size was found.', segments: [] },
], stats: [
{ label: 'Top 5 firms', value: 'No comparable figure', note: 'Recent published revenues were not found.', confidence: 'unavailable' },
{ label: 'Large firms', value: 'No comparable figure', note: 'No official share of output by firm size was found.', confidence: 'unavailable' },
] },
];
