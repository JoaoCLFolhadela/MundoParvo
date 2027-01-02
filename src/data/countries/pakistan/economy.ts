import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const FX = 'Converted at 317.68 rupees per euro, the 2025 average used across this atlas.';
const OWID: Source = { name: 'Our World in Data energy dataset (Ember, Energy Institute)', url: 'https://github.com/owid/energy-data' };
const TV: Source = { name: 'TradingView: Pakistani companies by revenue', url: 'https://www.tradingview.com/markets/stocks-pakistan/market-movers-highest-revenue/' };

export const economy: StatSection[] = [
{ title: 'Treasury', stats: [
{ ...shared['GDP'], note: 'World Bank figure in euros. A large informal economy is only partly counted.' },
{ ...shared['GDP per capita'], note: 'GDP divided by population, in euros.' },
{ ...shared['GDP growth'], note: 'Change in output after inflation.' },
{ ...shared['Unemployment'], note: 'International measure. It hides much poorly paid and part-time work.' },
{ ...shared['Inflation'], note: 'Consumer prices, annual average. It had run far higher in the two years before.' },
{ ...shared['Exports'], note: 'Goods and services. Money sent home by workers abroad is a larger source of foreign currency than many export industries.' },
{ ...shared['Public debt'], note: 'Government debt as the IMF counts it. Interest takes a large part of the budget.' },
shared['Budget balance'],
{ label: 'Credit rating', value: 'B', year: '2026', note: 'Well below investment grade. S&P raised it from B− in July 2026, with a stable outlook.', confidence: 'official', source: { name: 'S&P Global Ratings, via Dawn', url: 'https://www.dawn.com/news/2017652' } },
{ label: 'Currency', value: 'Pakistani rupee', note: `Key rate 12% (December 2026). ${FX}`, confidence: 'official', source: { name: 'State Bank of Pakistan', url: 'https://www.sbp.org.pk/assets/documents/press-release/PR-14-December-2026.pdf' } },
] },
{ title: 'Spending', stats: [
{ ...shared['Military spending'], note: 'The army is also a large economic player through its own foundations and firms.' },
{ ...shared['Education spending'], note: 'Public spending, low by regional standards.' },
{ ...shared['Health spending'], note: 'Public and private together. Families pay much of it out of pocket.' },
] },
{ title: 'Industry & trade', stats: [], bars: [
{ title: 'What it makes', pie: true, year: '2025', confidence: 'computed', source: { name: 'World Bank: value added by sector', url: 'https://data.worldbank.org/indicator/NV.IND.TOTL.ZS?locations=PK' }, note: 'Shares of gross value added, rescaled from World Bank shares of GDP. Other industry is mining, energy and building.', segments: [
{ label: 'Farming & fishing', value: 24.4, color: '#6f7a5a' },
{ label: 'Manufacturing', value: 13.8, color: '#8c3b2e' },
{ label: 'Mining, energy & building', value: 7.5, color: '#a8a27a' },
{ label: 'Services', value: 54.3, color: '#d8cdb0' },
] },
{ title: 'What it exports', pie: true, year: '2025', confidence: 'computed', source: { name: 'World Bank: shares of merchandise exports', url: 'https://data.worldbank.org/indicator/TX.VAL.FOOD.ZS.UN?locations=PK' }, note: 'Goods only; services are left out. Textiles and clothing make up much of the manufactured share; rice leads the food.', segments: [
{ label: 'Manufactured goods', value: 73.2, color: '#4f6b7a' },
{ label: 'Food & drink', value: 18.2, color: '#6f7a5a' },
{ label: 'Ores & metals', value: 4.6, color: '#a8a27a' },
{ label: 'Oil, gas & fuels', value: 2.4, color: '#8c3b2e' },
{ label: 'Timber & raw farm goods', value: 1.6, color: '#c98b3a' },
] },
] },
{ title: 'Energy', stats: [
{ ...shared['Power produced'], note: 'Electricity generated. Rooftop solar has grown very fast.' },
{ ...shared['Power per capita'], note: 'Electricity generated divided by residents.' },
{ ...shared['Renewable electricity'], note: 'Mostly hydro and solar.' },
{ ...shared['Energy use per capita'], note: 'All primary energy (power, heating, transport and industry), divided by residents.' },
shared['CO2 per capita'],
{ label: 'Top power source', value: 'Gas, 21%', year: '2025', note: 'Hydro is close behind with 20.2%.', confidence: 'official', source: OWID },
{ label: 'Nuclear reactors', value: '6 units', year: '2026', note: 'Four at Chashma in Punjab and two near Karachi. Another is being built at Chashma.', confidence: 'estimate', source: { name: 'Wikipedia: Nuclear power in Pakistan', url: 'https://en.wikipedia.org/wiki/Nuclear_power_in_Pakistan' } },
{ ...shared['Power imports'], note: 'A little power comes from Iran to Balochistan.' },
], bars: [
{ ...sharedCharts['Where power comes from'], note: 'Share of electricity generated, by source.' },
] },
{ title: 'Great companies', companies: [
{ name: 'Pakistan State Oil', initials: 'PS', color: '#00703c', sector: 'Fuel', figure: '€10.1 bn', figureLabel: 'revenue, year to June 2026', detail: 'State-controlled seller of fuel, the largest in the country', note: `Revenue 3,212 billion rupees; net profit 25 billion. ${FX}`, confidence: 'computed', source: { name: 'StockAnalysis: PSO income statement', url: 'https://stockanalysis.com/quote/psx/PSO/financials/income-statement/' }, sourceName: 'StockAnalysis' },
{ name: 'United Bank', initials: 'UB', color: '#1d4f91', sector: 'Banking', figure: '€3.9 bn', figureLabel: 'revenue, latest year', detail: 'One of the biggest private banks', note: `Revenue about 1,250 billion rupees. Bank revenue is mostly interest and is not like sales. ${FX}`, confidence: 'estimate', source: TV, sourceName: 'TradingView' },
{ name: 'Sui Northern Gas', initials: 'SN', color: '#c2571a', sector: 'Gas supply', figure: '€3.5 bn', figureLabel: 'revenue, year to June 2026', detail: 'Pipes gas across Punjab and Khyber Pakhtunkhwa', note: `Revenue about 1,110 billion rupees. ${FX}`, confidence: 'estimate', source: TV, sourceName: 'TradingView' },
{ name: 'Pak-Arab Refinery', initials: 'PA', color: '#7a2e3a', sector: 'Oil refining', figure: '€3.0 bn', figureLabel: 'sales, year to June 2025', detail: 'Refiner owned jointly with Abu Dhabi', note: `Sales 965 billion rupees. Not listed on the stock market. ${FX}`, confidence: 'computed', source: { name: 'PACRA rating report', url: 'https://pacra.com/finalPr/MTUxODY=' }, sourceName: 'PACRA' },
{ name: 'National Bank of Pakistan', initials: 'NB', color: '#2e6b4f', sector: 'Banking', figure: '€2.7 bn', figureLabel: 'revenue, latest year', detail: 'State-owned bank founded in 1949', note: `Revenue about 850 billion rupees, mostly interest. ${FX}`, confidence: 'estimate', source: TV, sourceName: 'TradingView' },
], shareTitle: 'Their share of the economy', intro: 'How much of the economy the biggest firms account for. Sales are not value added.', bars: [
{ title: 'Who makes the business economy', confidence: 'official', note: 'No comparable official split by firm size was found.', segments: [] },
], stats: [
{ label: 'Top 5 firms', value: '6% of GDP', year: '2025', note: 'Revenue of the five firms shown, about €23 billion, divided by 2025 GDP. Their accounting years differ. Sales are not value added.', confidence: 'computed', source: { name: 'Company results (see each card); GDP from World Bank', url: 'https://data.worldbank.org/indicator/NY.GDP.MKTP.CD' } },
{ label: 'Large firms', value: 'No comparable figure', note: 'No official share of output by firm size on a comparable basis was found.', confidence: 'unavailable' },
] },
];
