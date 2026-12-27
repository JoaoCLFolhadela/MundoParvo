import type { StatSection, Source, Company } from '../../types';
import { shared, sharedCharts } from './shared';

const FX = 'Converted at 137.76 taka per euro, the 2025 average used across this atlas.';
const OWID: Source = { name: 'Our World in Data energy dataset (Ember, Energy Institute)', url: 'https://github.com/owid/energy-data' };
const WB_GVA: Source = { name: 'World Bank: value added by sector', url: 'https://data.worldbank.org/indicator/NV.IND.TOTL.ZS?locations=BD' };

const firm = (name: string, initials: string, color: string, sector: string, figure: string, figureLabel: string, detail: string, note: string, sourceName: string, url: string): Company =>
  ({ name, initials, color, sector, figure, figureLabel, detail, note: `${note} ${FX}`, confidence: 'computed', source: { name: sourceName, url }, sourceName });

export const economy: StatSection[] = [
{ title: 'Treasury', stats: [
{ ...shared['GDP'], note: 'World Bank figure in euros.' },
{ ...shared['GDP per capita'], note: 'GDP divided by population, in euros.' },
{ ...shared['GDP growth'], note: 'Change in output after inflation.' },
{ ...shared['Unemployment'], note: 'International measure. Most work is informal, and many have too few hours.' },
{ ...shared['Inflation'], note: 'Consumer prices, annual average. Food costs have weighed on households.' },
{ ...shared['Exports'], note: 'Goods and services. Clothing makes up most of it.' },
{ ...shared['Public debt'], note: 'Government debt, much of it owed to foreign lenders on easy terms and to local banks.' },
shared['Budget balance'],
{ label: 'Credit rating', value: 'B+', year: '2026', note: 'Several steps below investment grade. In July 2026 the outlook was lowered to negative.', confidence: 'official', source: { name: 'S&P Global Ratings, via bdnews24', url: 'https://bdnews24.com/economy/0d37f14cf9c8' } },
{ label: 'Currency', value: 'Taka', note: `One taka is 100 poisha. ${FX}`, confidence: 'official', source: { name: 'World Bank: official exchange rate', url: 'https://data.worldbank.org/indicator/PA.NUS.FCRF?locations=BD' } },
] },
{ title: 'Spending', stats: [
{ ...shared['Military spending'], note: 'Low by regional standards.' },
{ ...shared['Education spending'], note: 'Public spending.' },
{ ...shared['Health spending'], note: 'Public and private together. Families pay much of it themselves.' },
] },
{ title: 'Industry & trade', stats: [], bars: [
{ title: 'What it makes', pie: true, year: '2025', confidence: 'computed', source: WB_GVA, note: 'Shares of gross value added, rescaled from World Bank shares of GDP. Other industry is mining, gas, energy and building.', segments: [
{ label: 'Farming & fishing', value: 11.7, color: '#6f7a5a' },
{ label: 'Manufacturing', value: 23.0, color: '#8c3b2e' },
{ label: 'Mining, energy & building', value: 11.9, color: '#a8a27a' },
{ label: 'Services', value: 53.4, color: '#d8cdb0' },
] },
{ title: 'What it exports', pie: true, year: '2018', confidence: 'computed', source: { name: 'World Bank: shares of merchandise exports', url: 'https://data.worldbank.org/indicator/TX.VAL.MANF.ZS.UN?locations=BD' }, note: 'Goods only; 2018 is the latest World Bank split. Manufactured goods are mostly clothing.', segments: [
{ label: 'Manufactured goods', value: 94.5, color: '#4f6b7a' },
{ label: 'Food & drink', value: 3.4, color: '#6f7a5a' },
{ label: 'Oil, gas & fuels', value: 1.1, color: '#8c3b2e' },
{ label: 'Timber & raw farm goods', value: 0.8, color: '#c98b3a' },
{ label: 'Ores & metals', value: 0.3, color: '#a8a27a' },
] },
] },
{ title: 'Energy', stats: [
{ ...shared['Power produced'], note: 'Electricity generated.' },
{ ...shared['Power per capita'], note: 'Electricity generated divided by residents.' },
{ ...shared['Renewable electricity'], note: 'A little solar and hydro.' },
{ ...shared['Energy use per capita'], note: 'All primary energy (power, heating, transport and industry), divided by residents.' },
shared['CO2 per capita'],
{ label: 'Top power source', value: 'Gas, 64.3%', year: '2025', note: 'Coal is next, then oil.', confidence: 'official', source: OWID },
{ label: 'Nuclear reactors', value: 'None yet', year: '2026', note: 'Two Russian-built units are under construction at Rooppur; fuel loading of the first began in April 2026.', confidence: 'official', source: { name: 'Wikipedia: Rooppur Nuclear Power Plant', url: 'https://en.wikipedia.org/wiki/Rooppur_Nuclear_Power_Plant' } },
{ ...shared['Power imports'], note: 'Bought from India.' },
], bars: [
{ ...sharedCharts['Where power comes from'], note: 'Share of electricity generated, by source.' },
] },
{ title: 'Great companies', companies: [
firm('Power Development Board', 'PD', '#1f4e8c', 'Electricity', '€5.04 bn', 'power sales, year to June 2025', 'State body that buys and sells the country’s electricity', 'Sales of about 694 billion taka, with a heavy loss.', 'Bonik Barta', 'https://en.bonikbarta.com/business/WtGmnyfgQJe2I7sQ'),
firm('Grameenphone', 'GP', '#1a7fc1', 'Mobile telephony', '€1.15 bn', 'revenue 2025', 'The largest mobile operator, controlled by Norway’s Telenor', 'Revenue of 158 billion taka.', 'StockAnalysis', 'https://stockanalysis.com/quote/dse/GP/revenue/'),
firm('Robi Axiata', 'RB', '#c0392b', 'Mobile telephony', '€725 million', 'revenue 2025', 'Mobile operator controlled by Malaysia’s Axiata', 'Revenue of 99.9 billion taka.', 'StockAnalysis', 'https://stockanalysis.com/quote/dse/ROBI/revenue/'),
firm('Square Pharmaceuticals', 'SQ', '#2f7d4f', 'Medicines', '€625 million', 'revenue, year to June 2026', 'Leading drug maker, part of the Square group', 'Revenue of 86.1 billion taka.', 'StockAnalysis', 'https://stockanalysis.com/quote/dse/SQURPHARMA/financials'),
firm('BAT Bangladesh', 'BT', '#6b4a2a', 'Tobacco', '€606 million', 'revenue 2025', 'Cigarette maker controlled by British American Tobacco', 'Revenue of 83.4 billion taka.', 'StockAnalysis', 'https://stockanalysis.com/quote/dse/BATBC/financials/'),
], shareTitle: 'Their share of the economy', intro: 'Five large firms that publish sales. The state oil company and the big family groups, such as Meghna and PRAN-RFL, publish no comparable revenue.', bars: [
{ title: 'Who makes the business economy', confidence: 'official', note: 'No comparable official split by firm size was found.', segments: [] },
], stats: [
{ label: 'Top 5 firms', value: 'No comparable figure', note: 'Several of the biggest firms publish no revenue, so a top five cannot be ranked fairly.', confidence: 'official' },
{ label: 'Large firms', value: 'No comparable figure', note: 'No official share of output by firm size on a comparable basis was found.', confidence: 'official' },
] },
];
