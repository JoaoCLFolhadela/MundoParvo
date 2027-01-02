import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const FX = 'Converted at 29.32 lempiras per euro, the 2025 average.';
const OWID: Source = { name: 'Our World in Data energy dataset (Ember, Energy Institute)', url: 'https://github.com/owid/energy-data' };

export const economy: StatSection[] = [
{ title: 'Treasury', stats: [
{ ...shared['GDP'], note: 'World Bank figure in euros.' },
{ ...shared['GDP per capita'], note: 'GDP divided by population. Among the lowest in Latin America.' },
{ ...shared['GDP growth'], note: 'Change in output after inflation.' },
{ ...shared['Unemployment'], note: 'International measure. Informal and part-time work is far more common.' },
{ ...shared['Inflation'], note: 'Consumer prices, annual average.' },
{ ...shared['Exports'], note: 'Goods and services. The United States is the largest buyer.' },
{ ...shared['Public debt'], note: 'IMF figure for general government debt.' },
shared['Budget balance'],
{ label: 'Credit rating', value: 'BB−', year: '2026', note: 'S&P Global; the outlook was raised to stable in March 2026. Moody’s rates it B1.', confidence: 'official', source: { name: 'S&P Global Ratings, via Diario El Mundo', url: 'https://diario.elmundo.sv/economia/standard-poors-mejora-la-perspectiva-de-honduras-a-estable-y-confirma-notas-bb-b' } },
{ label: 'Currency', value: 'Lempira', note: `Named after a Lenca leader who resisted the Spanish. ${FX}`, confidence: 'official', source: { name: 'World Bank: official exchange rate', url: 'https://data.worldbank.org/indicator/PA.NUS.FCRF?locations=HN' } },
] },
{ title: 'Spending', stats: [
{ ...shared['Military spending'], note: 'Public spending on the armed forces.' },
{ ...shared['Education spending'], note: 'Public spending on schools and universities.' },
{ ...shared['Health spending'], note: 'Public and private together. Families pay a large part themselves.' },
] },
{ title: 'Industry & trade', stats: [], bars: [
{ title: 'What it makes', pie: true, year: '2025', confidence: 'computed', source: { name: 'World Bank: value added by sector', url: 'https://data.worldbank.org/indicator/NV.IND.TOTL.ZS?locations=HN' }, note: 'Shares of gross value added, rescaled from World Bank shares of GDP. Other industry is mining, energy and building.', segments: [
{ label: 'Farming & fishing', value: 13.8, color: '#6f7a5a' },
{ label: 'Manufacturing', value: 15.6, color: '#8c3b2e' },
{ label: 'Mining, energy & building', value: 10.8, color: '#a8a27a' },
{ label: 'Services', value: 59.8, color: '#d8cdb0' },
] },
{ title: 'What it exports', pie: true, year: '2024', confidence: 'computed', source: { name: 'World Bank: shares of merchandise exports', url: 'https://data.worldbank.org/indicator/TX.VAL.FOOD.ZS.UN?locations=HN' }, note: 'Goods only; services are left out. Food includes coffee, bananas, palm oil and shrimp.', segments: [
{ label: 'Food & drink', value: 53.5, color: '#6f7a5a' },
{ label: 'Manufactured goods', value: 39.1, color: '#4f6b7a' },
{ label: 'Ores & metals', value: 3.2, color: '#a8a27a' },
{ label: 'Timber & raw farm goods', value: 0.7, color: '#c98b3a' },
{ label: 'Other goods', value: 3.5, color: '#d8cdb0' },
] },
] },
{ title: 'Energy', stats: [
{ ...shared['Power produced'], note: 'Electricity generated.' },
{ ...shared['Power per capita'], note: 'Electricity generated divided by residents.' },
{ ...shared['Renewable electricity'], note: 'Dams, sun, plant waste, wind and earth heat.' },
{ ...shared['Energy use per capita'], note: 'All primary energy, divided by residents.' },
shared['CO2 per capita'],
{ label: 'Top power source', value: 'Oil, 44.1%', year: '2024', note: 'Hydro dams come next with 30.4%.', confidence: 'official', source: OWID },
{ label: 'Nuclear reactors', value: 'None', year: '2026', confidence: 'official', source: OWID },
{ ...shared['Power imports'], note: 'Traded over the Central American grid.' },
], bars: [
{ ...sharedCharts['Where power comes from'], note: 'Share of electricity generated, by source.' },
] },
{ title: 'Great companies', companies: [
{ name: 'ENEE', initials: 'EN', color: '#1f5f8c', sector: 'Electricity', figure: '€1.3 bn', figureLabel: 'revenue from power sales 2025', detail: 'The state electricity company', note: `Sales of 39.4 billion lempiras. It has run large losses for years. ${FX}`, confidence: 'computed', source: { name: 'El Heraldo: ENEE power sales 2022–2025', url: 'https://www.elheraldo.hn/economia/cuanto-recaudo-enee-venta-energia-periodo-2022-2025-DK29542753' }, sourceName: 'El Heraldo' },
], shareTitle: 'Their share of the economy', intro: 'Few Honduran firms publish their yearly revenue.', bars: [
{ title: 'Who makes the business economy', confidence: 'official', note: 'No official split of output by firm size was found.', segments: [] },
], stats: [
{ label: 'Top 5 firms', value: 'No comparable figure', note: 'Too few large firms publish their revenue to add up five.', confidence: 'unavailable' },
{ label: 'Large firms', value: 'No comparable figure', note: 'No official share of output by firm size was found.', confidence: 'unavailable' },
] },
];
