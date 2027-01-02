import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const FX = 'Converted at 1,075 pesos per euro, the 2025 average used across this atlas.';
const OWID: Source = { name: 'Our World in Data energy dataset (Ember, Energy Institute)', url: 'https://github.com/owid/energy-data' };
const RANKING: Source = { name: 'Cumplo1000 ranking of 2025 sales, via Chócale', url: 'https://chocale.cl/2026/12/copec-lidera-el-ranking-de-las-empresas-que-mas-facturaron-en-2025/' };

export const economy: StatSection[] = [
{ title: 'Treasury', stats: [
{ ...shared['GDP'], note: 'World Bank figure in euros. Mining, above all copper, carries much of the economy.' },
{ ...shared['GDP per capita'], note: 'GDP divided by population, in euros. Among the highest in South America.' },
{ ...shared['GDP growth'], note: 'Change in output after inflation.' },
{ ...shared['Unemployment'], note: 'International measure, 2025 average.' },
{ ...shared['Inflation'], note: 'Consumer prices, annual average.' },
{ ...shared['Exports'], note: 'Goods and services. Copper is the biggest earner and China the main buyer.' },
{ ...shared['Public debt'], note: 'Low by world standards, though it has grown over the past fifteen years.' },
shared['Budget balance'],
{ label: 'Credit rating', value: 'A', year: '2026', note: 'S&P, stable outlook. Moody’s gives A2 and Fitch A−.', confidence: 'official', source: { name: 'Emol: rating agencies on Chile', url: 'https://www.emol.com/noticias/Economia/2026/10/23/1215044/moodys-clasificacion-riesgo-economia-chile.html' } },
{ label: 'Currency', value: 'Chilean peso', note: `The peso returned in 1975, replacing the escudo. ${FX}`, confidence: 'official', source: { name: 'Banco Central de Chile', url: 'https://www.bcentral.cl/' } },
] },
{ title: 'Spending', stats: [
{ ...shared['Military spending'], note: 'Defence budget as a share of the economy.' },
{ ...shared['Education spending'], note: 'Public spending on schools and universities.' },
{ ...shared['Health spending'], note: 'Public and private together. A public fund and private insurers exist side by side.' },
] },
{ title: 'Industry & trade', stats: [], bars: [
{ title: 'What it makes', pie: true, year: '2025', confidence: 'computed', source: { name: 'World Bank: value added by sector', url: 'https://data.worldbank.org/indicator/NV.IND.TOTL.ZS?locations=CL' }, note: 'Shares of gross value added, rescaled from World Bank shares of GDP. Other industry is mostly mining, plus energy and building.', segments: [
{ label: 'Farming & fishing', value: 3.8, color: '#6f7a5a' },
{ label: 'Manufacturing', value: 9.9, color: '#8c3b2e' },
{ label: 'Mining, energy & building', value: 24.8, color: '#a8a27a' },
{ label: 'Services', value: 61.5, color: '#d8cdb0' },
] },
{ title: 'What it exports', pie: true, year: '2025', confidence: 'computed', source: { name: 'World Bank: shares of merchandise exports', url: 'https://data.worldbank.org/indicator/TX.VAL.MMTL.ZS.UN?locations=CL' }, note: 'Goods only; services are left out. Food includes fruit, salmon and wine.', segments: [
{ label: 'Ores & metals', value: 58.6, color: '#a8a27a' },
{ label: 'Food & drink', value: 21.9, color: '#6f7a5a' },
{ label: 'Manufactured goods', value: 11.3, color: '#4f6b7a' },
{ label: 'Timber & raw farm goods', value: 4.6, color: '#c98b3a' },
{ label: 'Oil, gas & fuels', value: 0.9, color: '#8c3b2e' },
{ label: 'Other goods', value: 2.7, color: '#d8cdb0' },
] },
] },
{ title: 'Energy', stats: [
{ ...shared['Power produced'], note: 'Electricity generated.' },
{ ...shared['Power per capita'], note: 'Electricity generated divided by residents. Mines use a large part.' },
{ ...shared['Renewable electricity'], note: 'Sun in the northern desert has grown fast.' },
{ ...shared['Energy use per capita'], note: 'All primary energy (power, heating, transport and industry), divided by residents.' },
shared['CO2 per capita'],
{ label: 'Top power source', value: 'Solar, 25.1%', year: '2025', note: 'Water power is next, then coal.', confidence: 'official', source: OWID },
{ label: 'Nuclear reactors', value: 'None', year: '2025', note: 'No nuclear power stations; only small research use.', confidence: 'official', source: OWID },
{ ...shared['Power imports'], note: 'The grid trades very little with its neighbours.' },
], bars: [
{ ...sharedCharts['Where power comes from'], note: 'Share of electricity generated, by source.' },
] },
{ title: 'Great companies', companies: [
{ name: 'Copec', initials: 'CP', color: '#b23a2e', sector: 'Fuel', figure: '€18.0 bn', figureLabel: 'sales 2025', detail: 'The country’s main chain of fuel stations', note: `Sales of 19.4 trillion pesos. ${FX}`, confidence: 'computed', source: RANKING, sourceName: 'Cumplo1000' },
{ name: 'Codelco', initials: 'CD', color: '#b8651f', sector: 'Mining', figure: '€16.7 bn', figureLabel: 'sales 2025', detail: 'State-owned copper miner, among the largest in the world', note: `Sales of 18.0 trillion pesos. ${FX}`, confidence: 'computed', source: RANKING, sourceName: 'Cumplo1000' },
{ name: 'Minera Escondida', initials: 'ME', color: '#8b6f47', sector: 'Mining', figure: '€13.0 bn', figureLabel: 'sales 2025', detail: 'A giant copper mine in the Atacama, run by BHP', note: `Sales of 14.0 trillion pesos. Mostly foreign-owned. ${FX}`, confidence: 'computed', source: RANKING, sourceName: 'Cumplo1000' },
{ name: 'LATAM Airlines', initials: 'LA', color: '#3a2a78', sector: 'Aviation', figure: '€12.2 bn', figureLabel: 'sales 2025', detail: 'The largest airline group in Latin America', note: `Sales of 13.1 trillion pesos, much of it earned abroad. ${FX}`, confidence: 'computed', source: RANKING, sourceName: 'Cumplo1000' },
{ name: 'ENAP', initials: 'EN', color: '#1f4e8c', sector: 'Oil refining', figure: '€7.5 bn', figureLabel: 'sales 2025', detail: 'State oil company that runs the refineries', note: `Sales of 8.0 trillion pesos. ${FX}`, confidence: 'computed', source: RANKING, sourceName: 'Cumplo1000' },
], shareTitle: 'Their share of the economy', intro: 'How much of the economy the biggest firms account for. Sales are not value added, and part of it is earned abroad.', bars: [
{ title: 'Who makes the business economy', confidence: 'official', note: 'No comparable official split by firm size was found.', segments: [] },
], stats: [
{ label: 'Top 5 firms', value: '21% of GDP', year: '2025', note: 'Sales of Copec, Codelco, Escondida, LATAM and ENAP, about €67 billion, divided by 2025 GDP. Sales are not value added.', confidence: 'computed', source: RANKING },
{ label: 'Large firms', value: 'No comparable figure', note: 'No official share of output by firm size on a comparable basis was found.', confidence: 'unavailable' },
] },
];
