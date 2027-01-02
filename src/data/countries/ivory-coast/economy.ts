import type { StatSection } from '../../types';
import { shared, sharedCharts } from './shared';

export const economy: StatSection[] = [
{ title: 'Treasury', stats: [
{ ...shared['GDP'], note: 'World Bank figure in euros. The largest economy in French-speaking West Africa.' },
{ ...shared['GDP per capita'], note: 'GDP divided by population, in euros. Abidjan is far richer than the rural north.' },
{ ...shared['GDP growth'], note: 'Change in output after inflation.' },
{ ...shared['Unemployment'], note: 'International measure. It looks low because most people work informally or on farms.' },
{ ...shared['Inflation'], note: 'Consumer prices, annual average.' },
{ ...shared['Exports'], note: 'Goods and services. Cocoa, gold, rubber and oil products lead.' },
{ ...shared['Public debt'], note: 'General government debt as counted by the IMF.' },
shared['Budget balance'],
{ label: 'Credit rating', value: 'BB', year: '2025', note: 'S&P, stable outlook, confirmed in November 2025. Moody’s rates it Ba2.', confidence: 'official', source: { name: 'Financial Afrik: S&P confirms BB', url: 'https://www.financialafrik.com/2025/11/14/breaking-news-cote-divoire-sp-confirme-la-note-bb-b-perspective-stable/' } },
{ label: 'Currency', value: 'CFA franc', note: 'The West African CFA franc, shared with seven other countries and fixed to the euro. Converted at 657.5 CFA francs per euro, the 2025 average used across this atlas.', confidence: 'official', source: { name: 'Wikipedia: West African CFA franc', url: 'https://en.wikipedia.org/wiki/West_African_CFA_franc' } },
] },
{ title: 'Spending', stats: [
{ ...shared['Military spending'], note: 'Share of GDP.' },
{ ...shared['Education spending'], note: 'Public spending on schools and universities.' },
{ ...shared['Health spending'], note: 'Public and private together.' },
] },
{ title: 'Industry & trade', stats: [
], bars: [
{ title: 'What it makes', pie: true, year: '2025', confidence: 'computed', source: { name: 'World Bank: value added by sector', url: 'https://data.worldbank.org/indicator/NV.IND.TOTL.ZS?locations=CI' }, note: 'Shares of gross value added, rescaled from World Bank shares of GDP. Other industry is mining, oil and gas, energy and building.', segments: [
{ label: 'Farming & fishing', value: 18.2, color: '#6f7a5a' },
{ label: 'Manufacturing', value: 13.4, color: '#8c3b2e' },
{ label: 'Mining, energy & building', value: 12.7, color: '#a8a27a' },
{ label: 'Services', value: 55.7, color: '#d8cdb0' },
] },
{ title: 'What it exports', pie: true, year: '2025', confidence: 'computed', source: { name: 'World Bank: shares of merchandise exports', url: 'https://data.worldbank.org/indicator/TX.VAL.FOOD.ZS.UN?locations=CI' }, note: 'Goods only. Food is mostly cocoa and cashews; timber and raw farm goods include rubber. Gold makes up much of the rest.', segments: [
{ label: 'Food & drink', value: 55.0, color: '#6f7a5a' },
{ label: 'Timber & raw farm goods', value: 13.6, color: '#c98b3a' },
{ label: 'Oil, gas & fuels', value: 8.8, color: '#8c3b2e' },
{ label: 'Manufactured goods', value: 5.0, color: '#4f6b7a' },
{ label: 'Ores & metals', value: 0.7, color: '#a8a27a' },
{ label: 'Other goods', value: 16.9, color: '#d8cdb0' },
] },
] },
{ title: 'Energy', stats: [
{ ...shared['Power produced'], note: 'Electricity generated.' },
{ ...shared['Power per capita'], note: 'Electricity generated divided by residents.' },
{ ...shared['Renewable electricity'], note: 'Almost all from dams.' },
{ ...shared['Energy use per capita'], note: 'All primary energy, divided by residents.' },
shared['CO2 per capita'],
{ label: 'Top power source', value: 'Gas, 70.9%', year: '2024', note: 'Hydro supplies most of the rest, 27.8%.', confidence: 'official', source: { name: 'Our World in Data energy dataset (Ember, Energy Institute)', url: 'https://github.com/owid/energy-data' } },
{ label: 'Nuclear reactors', value: 'None', year: '2026', note: 'No nuclear power station.', confidence: 'official', source: { name: 'Wikipedia: Energy in Ivory Coast', url: 'https://en.wikipedia.org/wiki/Energy_in_Ivory_Coast' } },
{ ...shared['Power imports'], note: 'Sells power to neighbouring countries.' },
], bars: [
{ ...sharedCharts['Where power comes from'], note: 'Share of electricity generated, by source.' },
] },
{ title: 'Great companies', companies: [
{ name: 'SIR', initials: 'SIR', color: '#8c3b2e', sector: 'Oil refining', figure: '€3.9 bn', figureLabel: 'turnover 2024', detail: 'State-controlled refinery in Abidjan', note: '2,532.7 billion CFA francs. Converted at 657.5 CFA francs per euro, the 2025 average used across this atlas.', confidence: 'computed', source: { name: 'Ministry of Finance: annex on state companies, 2024', url: 'https://www.dgbf.ci/wp-content/uploads/2025/11/Annexe9-SEF-2024.pdf' }, sourceName: 'Ministry of Finance' },
{ name: 'Orange Côte d’Ivoire', initials: 'OR', color: '#d96c0f', sector: 'Telecoms', figure: '€1.8 bn', figureLabel: 'revenue 2025', detail: 'Mobile, internet and mobile money group listed in Abidjan', note: 'Group revenue 1,197.1 billion CFA francs, including other countries. Converted at 657.5 CFA francs per euro, the 2025 average used across this atlas.', confidence: 'computed', source: { name: 'Financial Afrik: Orange Côte d’Ivoire 2025 results', url: 'https://www.financialafrik.com/en/2026/02/19/in-2025-orange-cote-divoire-group-records-double-digit-growth-thus-achieving-all-its-operational-and-financial-objectives/' }, sourceName: 'Financial Afrik' },
{ name: 'PETROCI', initials: 'PE', color: '#2f6b5a', sector: 'Oil and gas', figure: '€876 m', figureLabel: 'turnover 2024', detail: 'State oil company', note: '576.2 billion CFA francs. Converted at 657.5 CFA francs per euro, the 2025 average used across this atlas.', confidence: 'computed', source: { name: 'Ministry of Finance: annex on state companies, 2024', url: 'https://www.dgbf.ci/wp-content/uploads/2025/11/Annexe9-SEF-2024.pdf' }, sourceName: 'Ministry of Finance' },
{ name: 'CIE', initials: 'CIE', color: '#34698c', sector: 'Electricity', figure: '€460 m', figureLabel: 'turnover 2025', detail: 'Runs the power grid under a state concession', note: '302.3 billion CFA francs. Converted at 657.5 CFA francs per euro, the 2025 average used across this atlas.', confidence: 'computed', source: { name: 'AllAfrica: CIE results for 2025', url: 'https://fr.allafrica.com/stories/202605260710.html' }, sourceName: 'AllAfrica' },
], shareTitle: 'Their share of the economy', intro: 'Large firms that publish their sales. Some of the biggest, such as the cocoa processors, publish none.', bars: [
{ title: 'Who makes the business economy', confidence: 'official', note: 'No official split by firm size was found.', segments: [
] },
], stats: [
{ label: 'Top 5 firms', value: 'No comparable figure', note: 'Sales of several of the largest companies are not published, so the top five cannot be added up.', confidence: 'unavailable' },
{ label: 'Large firms', value: 'No comparable figure', note: 'No official share of output by firm size was found.', confidence: 'unavailable' },
] },
];
