import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const FX = 'Converted at 110.6 escudos per euro, the 2025 average used across this atlas.';
const OWID: Source = { name: 'Our World in Data energy dataset (Ember, Energy Institute)', url: 'https://github.com/owid/energy-data' };

export const economy: StatSection[] = [
{ title: 'Treasury', stats: [
{ ...shared['GDP'], note: 'Tourism drives much of the economy.' },
{ ...shared['GDP per capita'], note: 'GDP divided by population, in euros.' },
{ ...shared['GDP growth'], note: 'Change in output after inflation.' },
{ ...shared['Unemployment'], note: 'International measure. Young people are much harder hit.' },
{ ...shared['Inflation'], note: 'Consumer prices, annual average.' },
{ ...shared['Exports'], note: 'Goods and services. Spending by visitors counts here.' },
{ ...shared['Public debt'], note: 'Much of it is owed to foreign lenders on easy terms.' },
{ ...shared['Budget balance'], note: 'A plus means the state took in more than it spent.' },
{ label: 'Credit rating', value: 'B+', year: '2026', note: 'S&P raised it in February 2026, with a positive outlook. Fitch rates it one step lower, at B.', confidence: 'official', source: { name: 'S&P Global Ratings, via Forbes África Lusófona', url: 'https://forbesafricalusofona.com/sp-global-ratings-eleva-para-b-classificacao-de-credito-soberano-de-longo-prazo-de-cabo-verde/' } },
{ label: 'Currency', value: 'Cape Verdean escudo', note: `Tied to the euro at a fixed rate. ${FX}`, confidence: 'official', source: { name: 'Banco de Cabo Verde', url: 'https://www.bcv.cv/' } },
] },
{ title: 'Spending', stats: [
{ ...shared['Military spending'], note: 'The armed forces are small and watch over a wide stretch of sea.' },
{ ...shared['Education spending'], note: 'Public spending on schools and universities.' },
shared['Health spending'],
] },
{ title: 'Industry & trade', stats: [], bars: [
{ title: 'What it makes', pie: true, year: '2025', confidence: 'computed', source: { name: 'World Bank: value added by sector', url: 'https://data.worldbank.org/indicator/NV.IND.TOTL.ZS?locations=CV' }, note: 'Shares of gross value added, rescaled from World Bank shares of GDP.', segments: [
{ label: 'Farming & fishing', value: 6.0, color: '#6f7a5a' },
{ label: 'Manufacturing', value: 6.2, color: '#8c3b2e' },
{ label: 'Mining, energy & building', value: 6.6, color: '#a8a27a' },
{ label: 'Services', value: 81.2, color: '#d8cdb0' },
] },
{ title: 'What it exports', pie: true, year: '2025', confidence: 'computed', source: { name: 'World Bank: shares of merchandise exports', url: 'https://data.worldbank.org/indicator/TX.VAL.FOOD.ZS.UN?locations=CV' }, note: 'Goods only, mostly fish. Tourism, the main earner, is a service and is left out.', segments: [
{ label: 'Food & drink', value: 88.6, color: '#6f7a5a' },
{ label: 'Manufactured goods', value: 11.4, color: '#4f6b7a' },
] },
] },
{ title: 'Energy', stats: [
{ ...shared['Power produced'], note: 'Electricity generated.' },
{ ...shared['Power per capita'], note: 'Electricity generated divided by residents.' },
{ ...shared['Renewable electricity'], note: 'Wind and sun. Each island has its own grid.' },
{ ...shared['Energy use per capita'], note: 'All primary energy, divided by residents.' },
shared['CO2 per capita'],
{ label: 'Top power source', value: 'Oil, 69.2%', year: '2024', note: 'Wind and solar make the rest in equal parts.', confidence: 'official', source: OWID },
{ label: 'Nuclear reactors', value: 'None', year: '2026', confidence: 'official', source: OWID },
{ ...shared['Power imports'], note: 'No power lines link the islands to any other country.' },
], bars: [
{ ...sharedCharts['Where power comes from'], note: 'Share of electricity generated, by source.' },
] },
{ title: 'Great companies', companies: [
{ name: 'Enacol', initials: 'EN', color: '#1f7a4d', sector: 'Fuel', figure: '€114 m', figureLabel: 'revenue 2021', detail: 'Sells fuel across the islands; its shares trade in Praia', note: 'Revenue of more than 113.7 million euros, the latest figure found.', confidence: 'official', source: { name: 'Forbes África Lusófona', url: 'https://forbesafricalusofona.com/?p=35259' } },
{ name: 'Electra', initials: 'EL', color: '#c9a400', sector: 'Power and water', figure: '€77 m', figureLabel: 'turnover 2020', detail: 'The public utility for electricity and water', note: 'Turnover of 8,492 million escudos, the latest figure found.', confidence: 'official', source: { name: 'Forbes África Lusófona', url: 'https://forbesafricalusofona.com/?p=20493' } },
{ name: 'Cabo Verde Telecom', initials: 'CV', color: '#1f4e8c', sector: 'Telecoms', figure: '€46 m', figureLabel: 'revenue 2021', detail: 'The historic phone and internet group', note: 'Consolidated revenue of 45.9 million euros, the latest figure found.', confidence: 'official', source: { name: 'Forbes África Lusófona', url: 'https://forbesafricalusofona.com/?p=39977' } },
], shareTitle: 'Their share of the economy', bars: [
{ title: 'Who makes the business economy', confidence: 'official', note: 'No comparable official split by firm size was found.', segments: [] },
], stats: [
{ label: 'Top 5 firms', value: 'No comparable figure', note: 'Revenue figures were found for only three large firms.', confidence: 'unavailable' },
{ label: 'Large firms', value: 'No comparable figure', note: 'No official share of output by firm size was found.', confidence: 'unavailable' },
] },
];
