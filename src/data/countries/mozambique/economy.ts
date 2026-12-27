import type { StatSection } from '../../types';
import { shared, sharedCharts } from './shared';

export const economy: StatSection[] = [
{ title: 'Treasury', stats: [
{ ...shared['GDP'], note: 'Gas, coal and aluminium projects weigh heavily in the total.' },
{ ...shared['GDP per capita'], note: 'Among the lowest in the world.' },
{ ...shared['GDP growth'], note: 'Change in output after inflation. Unrest after the 2024 election hit trade and transport.' },
{ ...shared['Unemployment'], note: 'Modelled international measure. Much work is informal farming.' },
{ ...shared['Inflation'], note: 'Consumer prices, annual average.' },
{ ...shared['Exports'], note: 'Goods and services, much of it from large mining and energy projects.' },
{ ...shared['Public debt'], note: 'A scandal over hidden loans, revealed in 2016, still weighs on the public finances.' },
shared['Budget balance'],
{ label: 'Credit rating', value: 'CC', year: '2026', note: 'Fitch cut it in April 2026 and kept it in December: a default of some kind looks probable. S&P had it at CCC+ in 2025.', confidence: 'official', source: { name: 'Club of Mozambique: Fitch maintains Mozambique at CC', url: 'https://clubofmozambique.com/news/fitch-maintains-mozambique-at-cc-and-forecasts-imf-deal-in-early-2027/' } },
{ label: 'Currency', value: 'Metical', note: 'The new metical replaced the old at 1,000 to 1 in 2006. Key rate 9.25% (November 2026). Converted at 72.2 meticais per euro, the 2024 average.', confidence: 'official', source: { name: 'Financial Afrik: central bank keeps its rate at 9.25%', url: 'https://www.financialafrik.com/2026/12/02/mozambique-la-banque-centrale-maintient-son-taux-directeur-a-925/' } },
] },
{ title: 'Spending', stats: [
{ ...shared['Military spending'], note: 'Raised by the fight against insurgents in the north.' },
{ ...shared['Education spending'], note: 'Public spending on schools and universities.' },
{ ...shared['Health spending'], note: 'Public and private together, with much foreign aid.' },
] },
{ title: 'Industry & trade', stats: [], bars: [
{ title: 'What it makes', pie: true, year: '2025', confidence: 'computed', source: { name: 'World Bank: value added by sector', url: 'https://data.worldbank.org/indicator/NV.IND.TOTL.ZS?locations=MZ' }, note: 'Shares of gross value added, rescaled from World Bank shares of GDP. Other industry is mining, gas, energy and building.', segments: [
{ label: 'Farming & fishing', value: 29.3, color: '#6f7a5a' },
{ label: 'Manufacturing', value: 7.1, color: '#8c3b2e' },
{ label: 'Mining, energy & building', value: 17.5, color: '#a8a27a' },
{ label: 'Services', value: 46.1, color: '#d8cdb0' },
] },
{ title: 'What it exports', pie: true, year: '2025', confidence: 'computed', source: { name: 'World Bank: shares of merchandise exports', url: 'https://data.worldbank.org/indicator/TX.VAL.FUEL.ZS.UN?locations=MZ' }, note: 'Goods only; services are left out. Fuels are mostly coal and natural gas; metals include aluminium.', segments: [
{ label: 'Oil, gas & fuels', value: 54.2, color: '#8c3b2e' },
{ label: 'Ores & metals', value: 27.5, color: '#a8a27a' },
{ label: 'Food & drink', value: 12.4, color: '#6f7a5a' },
{ label: 'Manufactured goods', value: 4.9, color: '#4f6b7a' },
{ label: 'Timber & raw farm goods', value: 0.3, color: '#c98b3a' },
{ label: 'Other goods', value: 0.7, color: '#d8cdb0' },
] },
] },
{ title: 'Energy', stats: [
{ ...shared['Power produced'], note: 'Electricity generated, mostly at the Cahora Bassa dam.' },
{ ...shared['Power per capita'], note: 'Electricity generated divided by residents, including what is sold abroad.' },
{ ...shared['Renewable electricity'], note: 'Almost all of it from water.' },
{ ...shared['Energy use per capita'], note: 'All primary energy divided by residents. Most homes still cook with wood and charcoal.' },
shared['CO2 per capita'],
{ label: 'Top power source', value: 'Hydro, 82.4%', year: '2024', note: 'Gas is next with 15.8%.', confidence: 'official', source: { name: 'Our World in Data energy dataset (Ember, Energy Institute)', url: 'https://github.com/owid/energy-data' } },
{ label: 'Nuclear reactors', value: 'None', year: '2026', confidence: 'official', source: { name: 'Our World in Data energy dataset', url: 'https://github.com/owid/energy-data' } },
{ ...shared['Power imports'], note: 'Cahora Bassa sends much of its power to South Africa and neighbouring countries.' },
], bars: [
{ ...sharedCharts['Where power comes from'], note: 'Share of electricity generated, by source.' },
] },
{ title: 'Great companies', companies: [
{ name: 'Vulcan', initials: 'VM', color: '#3b3b3b', sector: 'Coal mining', figure: 'Not published', figureLabel: 'revenue 2025', detail: 'Digs coal at Moatize, in Tete province', note: 'Ranked the largest company in the country for 2025 by KPMG, and the top exporter. No revenue of its own was found.', confidence: 'official', source: { name: 'Club of Mozambique: 100 largest companies in 2025', url: 'https://clubofmozambique.com/news/mozambique-100-largest-companies-recorded-615-billion-metical-turnover-in-2025/' }, sourceName: 'Club of Mozambique: 100 largest companies in 2025' },
{ name: 'Electricidade de Moçambique', initials: 'ED', color: '#d08a3e', sector: 'Electricity', figure: '€813 m', figureLabel: 'sales and services 2025', detail: 'The state power company', note: 'Sales of 58,726 million meticais; net profit 7,230 million. Converted at 72.2 meticais per euro, the 2024 average.', confidence: 'computed', source: { name: 'Forbes África Lusófona: EDM results 2025', url: 'https://forbesafricalusofona.com/?p=173644' }, sourceName: 'Forbes África Lusófona: EDM results 2025' },
{ name: 'Hidroeléctrica de Cahora Bassa', initials: 'HC', color: '#34698c', sector: 'Hydropower', figure: '€304 m', figureLabel: 'revenue 2025', detail: 'Runs the great dam on the Zambezi', note: 'Revenue of about 344 million US dollars, converted at 1.13 dollars per euro; a drought cut output.', confidence: 'computed', source: { name: 'Forbes África Lusófona: HCB results 2025', url: 'https://forbesafricalusofona.com/?p=171771' }, sourceName: 'Forbes África Lusófona: HCB results 2025' },
{ name: 'CFM', initials: 'CF', color: '#2f6b5a', sector: 'Ports and railways', figure: '€296 m', figureLabel: 'sales and services 2025', detail: 'State ports and railways, the largest employer among big firms', note: 'Sales of 21,387 million meticais; net profit 1,994 million. Converted at 72.2 meticais per euro, the 2024 average.', confidence: 'computed', source: { name: 'Club of Mozambique: CFM results 2025', url: 'https://clubofmozambique.com/news/mozambique-cfms-2025-profits-fall-22-7/' }, sourceName: 'Club of Mozambique: CFM results 2025' },
{ name: 'Vodacom Moçambique', initials: 'VD', color: '#b23a2e', sector: 'Mobile phones and money', figure: '€282 m', figureLabel: 'revenue, year to March 2026', detail: 'Mobile network with a popular phone wallet', note: 'Revenue of 20,359 million meticais. Part of the South African Vodacom group. Converted at 72.2 meticais per euro, the 2024 average.', confidence: 'computed', source: { name: 'Executive Digest: Vodacom in Mozambique', url: 'https://executivedigest.sapo.pt/?p=801201' }, sourceName: 'Executive Digest: Vodacom in Mozambique' },
], shareTitle: 'Their share of the economy', intro: 'Some of the best-known large firms. The big gas and aluminium projects are largely foreign-owned, and not all publish local revenue.', bars: [
{ title: 'Who makes the business economy', confidence: 'official', note: 'No comparable official split by firm size was found.', segments: [] },
], stats: [
{ label: 'Top 5 firms', value: 'No comparable figure', note: 'The largest firm in the 2025 ranking has no published revenue here, so a top-five total would mislead.', confidence: 'official' },
{ label: 'Large firms', value: 'No comparable figure', note: 'No official share of output by firm size on a comparable basis was found.', confidence: 'official' },
] },
];
