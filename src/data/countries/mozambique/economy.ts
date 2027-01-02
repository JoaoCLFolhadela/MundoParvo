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
{ name: 'Vulcan', initials: 'VM', color: '#3b3b3b', sector: 'Coal mining', figure: '€1.32 bn', figureLabel: 'turnover 2025', detail: 'Digs coal at Moatize, in Tete province', note: 'Turnover of 1,487.6 million US dollars in KPMG’s ranking of the 100 largest companies. Converted at 1.13 dollars per euro.', confidence: 'computed', source: { name: 'O.Económico: KPMG 100 largest companies in Mozambique, 2025', url: 'https://www.oeconomico.com/100-maiores-empresas-de-mocambique-facturam-us-962-mil-milhoes-mas-prejuizos-agravam-se-em-1795/' } },
{ name: 'Electricidade de Moçambique', initials: 'ED', color: '#d08a3e', sector: 'Electricity', figure: '€813 m', figureLabel: 'turnover 2025', detail: 'The state power company', note: 'Turnover of 918.9 million US dollars in KPMG’s ranking of the 100 largest companies. Converted at 1.13 dollars per euro.', confidence: 'computed', source: { name: 'O.Económico: KPMG 100 largest companies in Mozambique, 2025', url: 'https://www.oeconomico.com/100-maiores-empresas-de-mocambique-facturam-us-962-mil-milhoes-mas-prejuizos-agravam-se-em-1795/' } },
{ name: 'CFM', initials: 'CF', color: '#2f6b5a', sector: 'Ports and railways', figure: '€405 m', figureLabel: 'turnover 2025', detail: 'State ports and railways', note: 'Turnover of 458.1 million US dollars in KPMG’s ranking of the 100 largest companies. Converted at 1.13 dollars per euro.', confidence: 'computed', source: { name: 'O.Económico: KPMG 100 largest companies in Mozambique, 2025', url: 'https://www.oeconomico.com/100-maiores-empresas-de-mocambique-facturam-us-962-mil-milhoes-mas-prejuizos-agravam-se-em-1795/' } },
{ name: 'Cervejas de Moçambique', initials: 'CM', color: '#b23a2e', sector: 'Brewing', figure: '€369 m', figureLabel: 'turnover 2025', detail: 'The main brewer', note: 'Turnover of 417.3 million US dollars in KPMG’s ranking of the 100 largest companies. Converted at 1.13 dollars per euro.', confidence: 'computed', source: { name: 'O.Económico: KPMG 100 largest companies in Mozambique, 2025', url: 'https://www.oeconomico.com/100-maiores-empresas-de-mocambique-facturam-us-962-mil-milhoes-mas-prejuizos-agravam-se-em-1795/' } },
{ name: 'Petromoc', initials: 'PM', color: '#34698c', sector: 'Fuel distribution', figure: '€361 m', figureLabel: 'turnover 2025', detail: 'State fuel supplier', note: 'Turnover of 408.1 million US dollars in KPMG’s ranking of the 100 largest companies. Converted at 1.13 dollars per euro.', confidence: 'computed', source: { name: 'O.Económico: KPMG 100 largest companies in Mozambique, 2025', url: 'https://www.oeconomico.com/100-maiores-empresas-de-mocambique-facturam-us-962-mil-milhoes-mas-prejuizos-agravam-se-em-1795/' } },
], shareTitle: 'Their share of the economy', intro: 'The five largest by turnover. The big gas and aluminium projects are largely foreign-owned.', bars: [
{ title: 'Who makes the business economy', confidence: 'official', note: 'No comparable official split by firm size was found.', segments: [] },
], stats: [
{ label: 'Top 5 firms', value: '16% of GDP', year: '2025', note: '(€1.32 + 0.81 + 0.41 + 0.37 + 0.36 bn) = €3.27 bn of turnover ÷ GDP of €21 bn.', confidence: 'computed', source: { name: 'O.Económico: KPMG 100 largest companies in Mozambique, 2025', url: 'https://www.oeconomico.com/100-maiores-empresas-de-mocambique-facturam-us-962-mil-milhoes-mas-prejuizos-agravam-se-em-1795/' } },
{ label: 'Large firms', value: 'No comparable figure', note: 'No official share of output by firm size on a comparable basis was found.', confidence: 'unavailable' },
] },
];
