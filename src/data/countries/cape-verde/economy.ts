import type { StatSection, Source, Company } from '../../types';
import { shared, sharedCharts } from './shared';

const FX = 'Converted at 110.6 escudos per euro, the 2025 average used across this atlas.';
const OWID: Source = { name: 'Our World in Data energy dataset (Ember, Energy Institute)', url: 'https://github.com/owid/energy-data' };
const ENAPOR: Source = { name: 'Expresso das Ilhas: Enapor results for 2025', url: 'https://expressodasilhas.cv/pais/2026/05/31/enapor-bate-recordes-operacionais-em-2025/102953' };

const firm = (name: string, initials: string, color: string, sector: string, detail: string, url: string): Company => ({
  name, initials, color, sector, detail, figure: 'No figure', figureLabel: 'revenue', note: 'No recent revenue figure was found.', confidence: 'official', source: { name: `${name}`, url },
});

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
firm('Enacol', 'EN', '#1f7a4d', 'Fuel', 'Sells fuel across the islands; its shares trade in Praia', 'https://www.enacol.cv/'),
firm('Electra', 'EL', '#c9a400', 'Power and water', 'The public utility for electricity and water', 'https://en.wikipedia.org/wiki/Electra_(company)'),
firm('Cabo Verde Telecom', 'CV', '#1f4e8c', 'Telecoms', 'The historic phone and internet group', 'https://en.wikipedia.org/wiki/List_of_companies_of_Cape_Verde'),
firm('Banco Comercial do Atlântico', 'BC', '#8c3b2e', 'Banking', 'One of the largest banks in the country', 'https://en.wikipedia.org/wiki/List_of_companies_of_Cape_Verde'),
{ name: 'Enapor', initials: 'EP', color: '#00736f', sector: 'Ports', figure: '€3.1 m', figureLabel: 'net profit 2025', detail: 'Runs the ports that tie the islands together', note: `Net profit of about 338 million escudos, not revenue. ${FX}`, confidence: 'computed', source: ENAPOR, sourceName: 'Expresso das Ilhas' },
], shareTitle: 'Their share of the economy', intro: 'Some of the best-known firms. Full revenue figures were not found.', bars: [
{ title: 'Who makes the business economy', confidence: 'official', note: 'No comparable official split by firm size was found.', segments: [] },
], stats: [
{ label: 'Top 5 firms', value: 'No comparable figure', note: 'Recent revenues of the largest firms could not be gathered.', confidence: 'official' },
{ label: 'Large firms', value: 'No comparable figure', note: 'No official share of output by firm size was found.', confidence: 'official' },
] },
];
