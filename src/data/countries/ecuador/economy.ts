import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const FX = 'Converted at 1.13 US dollars per euro, the 2025 average used across this atlas.';
const OWID: Source = { name: 'Our World in Data energy dataset (Ember, Energy Institute)', url: 'https://github.com/owid/energy-data' };
const FORBES: Source = { name: 'Forbes Ecuador: the ten firms with most revenue in 2025 (company regulator data)', url: 'https://www.forbes.com.ec/rankings/las-10-empresas-mas-ingresos-2025-n90779' };
const firm = (name: string, initials: string, color: string, sector: string, figure: string, detail: string, usd: string) => ({
name, initials, color, sector, figure, figureLabel: 'revenue 2025', detail, note: `Revenue ${usd} US dollars. ${FX}`, confidence: 'computed' as const, source: FORBES, sourceName: 'Forbes Ecuador' });

export const economy: StatSection[] = [
{ title: 'Treasury', stats: [
{ ...shared['GDP'], note: 'World Bank figure in euros.' },
{ ...shared['GDP per capita'], note: 'GDP divided by population, in euros.' },
{ ...shared['GDP growth'], note: 'Change in output after inflation, a recovery after a fall in 2024.' },
{ ...shared['Unemployment'], note: 'International measure. Many more work informally or too few hours.' },
{ ...shared['Inflation'], note: 'Consumer prices, annual average. The dollar keeps inflation low.' },
{ ...shared['Exports'], note: 'Goods and services.' },
{ ...shared['Public debt'], note: 'General government, as counted by the IMF.' },
shared['Budget balance'],
{ label: 'Credit rating', value: 'B', year: '2026', note: 'S&P raised it from B− in August 2026. Fitch also rates it B. Both are well below investment grade.', confidence: 'official', source: { name: 'Primicias: S&P Global Ratings', url: 'https://www.primicias.ec/economia/calificacion-crediticia-ecuador-spglobal-dolarizacion-inversion-daniel-noboa-130254/' } },
{ label: 'Currency', value: 'US dollar', note: `Adopted in 2000 after a banking crisis destroyed the sucre. ${FX}`, confidence: 'official', source: { name: 'CIA World Factbook: Ecuador', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/south-america/ec.json' } },
] },
{ title: 'Spending', stats: [
{ ...shared['Military spending'], note: 'The army also supports the police against criminal gangs.' },
{ ...shared['Education spending'], note: 'Public spending.' },
{ ...shared['Health spending'], note: 'Public and private together.' },
] },
{ title: 'Industry & trade', stats: [], bars: [
{ title: 'What it makes', pie: true, year: '2025', confidence: 'computed', source: { name: 'World Bank: value added by sector', url: 'https://data.worldbank.org/indicator/NV.IND.TOTL.ZS?locations=EC' }, note: 'Shares of gross value added, rescaled from World Bank shares of GDP. Other industry is oil, mining, energy and building.', segments: [
{ label: 'Farming & fishing', value: 10.5, color: '#6f7a5a' },
{ label: 'Manufacturing', value: 14.3, color: '#8c3b2e' },
{ label: 'Mining, energy & building', value: 13.5, color: '#a8a27a' },
{ label: 'Services', value: 61.7, color: '#d8cdb0' },
] },
{ title: 'What it exports', pie: true, year: '2025', confidence: 'computed', source: { name: 'World Bank: shares of merchandise exports', url: 'https://data.worldbank.org/indicator/TX.VAL.FOOD.ZS.UN?locations=EC' }, note: 'Goods only; services are left out. Food includes shrimp, bananas, cocoa and tuna.', segments: [
{ label: 'Food & drink', value: 58.7, color: '#6f7a5a' },
{ label: 'Oil, gas & fuels', value: 20.9, color: '#8c3b2e' },
{ label: 'Ores & metals', value: 8.9, color: '#a8a27a' },
{ label: 'Manufactured goods', value: 4.6, color: '#4f6b7a' },
{ label: 'Timber & raw farm goods', value: 3.6, color: '#c98b3a' },
{ label: 'Other goods', value: 3.3, color: '#d8cdb0' },
] },
] },
{ title: 'Energy', stats: [
{ ...shared['Power produced'], note: 'Electricity generated.' },
{ ...shared['Power per capita'], note: 'Electricity generated divided by residents.' },
{ ...shared['Renewable electricity'], note: 'Almost all hydro. Drought brought long blackouts in 2024.' },
{ ...shared['Energy use per capita'], note: 'All primary energy (power, heating, transport and industry), divided by residents.' },
shared['CO2 per capita'],
{ label: 'Top power source', value: 'Hydro, 77.9%', year: '2025', note: 'Oil comes next with 17.9%.', confidence: 'official', source: OWID },
{ label: 'Nuclear reactors', value: 'None', year: '2026', note: 'No nuclear power station has been built.', confidence: 'official', source: OWID },
{ ...shared['Power imports'], note: 'Bought mainly from Colombia in dry spells.' },
], bars: [
{ ...sharedCharts['Where power comes from'], note: 'Share of electricity generated, by source.' },
] },
{ title: 'Great companies', companies: [
firm('Corporación Favorita', 'CF', '#c0392b', 'Retail', '€2.38 bn', 'Runs the Supermaxi supermarkets', '2,690 million'),
firm('Aurelian Ecuador', 'AE', '#b8860b', 'Gold mining', '€1.54 bn', 'Works the Fruta del Norte gold mine', '1,745 million'),
firm('Ecuacorriente', 'EC', '#8a5a2b', 'Copper mining', '€1.47 bn', 'Chinese-owned company at the Mirador copper mine', '1,664 million'),
firm('Corporación El Rosado', 'ER', '#2e6b9e', 'Retail', '€1.47 bn', 'Guayaquil chain behind Mi Comisariato stores', '1,658 million'),
firm('Santa Priscila', 'SP', '#00736f', 'Shrimp farming', '€1.46 bn', 'A very large shrimp farmer and exporter', '1,648 million'),
], shareTitle: 'Their share of the economy', intro: 'The largest companies by revenue, leaving out banks and the state oil company, Petroecuador, which is bigger than any of them. Sales are not value added.', bars: [
{ title: 'Who makes the business economy', confidence: 'official', note: 'No comparable official split by firm size was found.', segments: [] },
], stats: [
{ label: 'Top 5 firms', value: '7.2% of GDP', year: '2025', note: 'Revenue of the five companies shown, about €8.3 billion, divided by 2025 GDP. Banks and state companies are left out.', confidence: 'computed', source: FORBES },
{ label: 'Large firms', value: 'No comparable figure', note: 'No official share of output by firm size on a comparable basis was found.', confidence: 'unavailable' },
] },
];
