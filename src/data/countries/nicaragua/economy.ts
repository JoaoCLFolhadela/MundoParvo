import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const FX = 'Converted at 41.4 córdobas per euro.';
const OWID: Source = { name: 'Our World in Data energy dataset (Ember, Energy Institute)', url: 'https://github.com/owid/energy-data' };
const WB_GVA: Source = { name: 'World Bank: value added by sector', url: 'https://data.worldbank.org/indicator/NV.IND.TOTL.ZS?locations=NI' };

export const economy: StatSection[] = [
{ title: 'Treasury', stats: [
{ ...shared['GDP'], note: 'World Bank figure in euros. Money sent home by Nicaraguans abroad is a large extra source of income.' },
{ ...shared['GDP per capita'], note: 'GDP divided by population, in euros. Among the lowest in the Americas.' },
{ ...shared['GDP growth'], note: 'Change in output after inflation.' },
{ ...shared['Unemployment'], note: 'International measure. Much work is informal.' },
{ ...shared['Inflation'], note: 'Consumer prices, annual average.' },
{ ...shared['Exports'], note: 'Goods and services. The United States is the largest buyer.' },
{ ...shared['Public debt'], note: 'IMF measure of government debt.' },
{ ...shared['Budget balance'], note: 'The government took in more than it spent.' },
{ label: 'Credit rating', value: 'BB−', year: '2026', note: 'S&P raised it in October 2026. Still below investment grade.', confidence: 'official', source: { name: 'S&P Global Ratings, via La Prensa', url: 'https://www.laprensani.com/2026/10/30/economia/3806162-sp-sube-calificacion-crediticia-nicaragua' } },
{ label: 'Currency', value: 'Córdoba', note: `Named after Francisco Hernández de Córdoba, the Spanish founder of the first towns. ${FX}`, confidence: 'official', source: { name: 'CIA World Factbook: Nicaragua', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/nu.json' } },
] },
{ title: 'Spending', stats: [
{ ...shared['Military spending'], note: 'Spending on the army.' },
{ ...shared['Education spending'], note: 'Public spending.' },
shared['Health spending'],
] },
{ title: 'Industry & trade', stats: [], bars: [
{ title: 'What it makes', pie: true, year: '2025', confidence: 'computed', source: WB_GVA, note: 'Shares of gross value added, rescaled from World Bank shares of GDP. Other industry is mining, energy and building.', segments: [
{ label: 'Farming & fishing', value: 16.3, color: '#6f7a5a' },
{ label: 'Manufacturing', value: 14.2, color: '#8c3b2e' },
{ label: 'Mining, energy & building', value: 18.7, color: '#a8a27a' },
{ label: 'Services', value: 50.8, color: '#d8cdb0' },
] },
{ title: 'What it exports', pie: true, year: '2025', confidence: 'computed', source: { name: 'World Bank: shares of merchandise exports', url: 'https://data.worldbank.org/indicator/TX.VAL.FOOD.ZS.UN?locations=NI' }, note: 'Goods only; services are left out. Food includes coffee and beef. Other goods are largely gold.', segments: [
{ label: 'Food & drink', value: 42.4, color: '#6f7a5a' },
{ label: 'Manufactured goods', value: 33.1, color: '#4f6b7a' },
{ label: 'Oil, gas & fuels', value: 0.7, color: '#8c3b2e' },
{ label: 'Ores & metals', value: 0.8, color: '#a8a27a' },
{ label: 'Timber & raw farm goods', value: 0.5, color: '#c98b3a' },
{ label: 'Other goods', value: 22.5, color: '#d8cdb0' },
] },
] },
{ title: 'Energy', stats: [
{ ...shared['Power produced'], note: 'Electricity generated.' },
{ ...shared['Power per capita'], note: 'Electricity generated divided by residents.' },
{ ...shared['Renewable electricity'], note: 'Plant waste, volcanic heat, hydro and wind.' },
{ ...shared['Energy use per capita'], note: 'All primary energy, divided by residents.' },
shared['CO2 per capita'],
{ label: 'Top power source', value: 'Oil, 37.6%', year: '2024', note: 'Plant matter and other fuels from living things come next.', confidence: 'official', source: OWID },
{ label: 'Nuclear reactors', value: 'None', year: '2026', note: 'The country has no nuclear power.', confidence: 'official', source: OWID },
{ ...shared['Power imports'], note: 'Bought over the Central American grid.' },
], bars: [
{ ...sharedCharts['Where power comes from'], note: 'Share of electricity generated, by source. Other is mostly geothermal.' },
] },
{ title: 'Great companies', companies: [], shareTitle: 'Their share of the economy', intro: 'The large private groups and state firms do not publish revenue that could be checked, so none are listed.', bars: [
{ title: 'Who makes the business economy', confidence: 'official', note: 'No comparable official split by firm size was found.', segments: [] },
], stats: [
{ label: 'Top 5 firms', value: 'No comparable figure', note: 'Too few firms publish their revenue.', confidence: 'unavailable' },
{ label: 'Large firms', value: 'No comparable figure', note: 'No official share of output by firm size was found.', confidence: 'unavailable' },
] },
];
