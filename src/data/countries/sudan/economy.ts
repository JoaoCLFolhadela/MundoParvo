import type { StatSection } from '../../types';
import { shared, sharedCharts } from './shared';

export const economy: StatSection[] = [
{ title: 'Treasury', stats: [
{ ...shared['GDP'], note: "World Bank figure in euros. War and a fast-changing exchange rate make it very uncertain." },
{ ...shared['GDP per capita'], note: "GDP divided by population, in euros. Among the lowest in Africa." },
{ ...shared['GDP growth'], note: "Change in output after inflation. It follows the deep falls of the first war years." },
{ ...shared['Unemployment'], note: "Modelled international measure, from before the war." },
{ ...shared['Inflation'], note: "Consumer prices, annual average. The latest figure the World Bank publishes." },
{ ...shared['Exports'], note: "Goods and services. The share is distorted by the exchange rate." },
{ ...shared['Public debt'], note: "Includes large unpaid debts built up over decades." },
shared['Budget balance'],
{"label": "Credit rating", "value": "Not rated", "note": "None of the three large agencies was found to rate Sudan.", "confidence": "estimate", "source": {"name": "Trading Economics: Sudan rating", "url": "https://tradingeconomics.com/sudan/rating"}},
{"label": "Currency", "value": "Sudanese pound", "note": "It has lost most of its value. About 643 pounds bought one euro in late December 2026; street rates differ widely.", "confidence": "computed", "source": {"name": "CurrencyConvert: euro to Sudanese pound", "url": "https://currencyconvert.online/eur/sdg"}}
] },
{ title: 'Spending', stats: [
{ ...shared['Military spending'], note: "The last published figure, from before the war." },
{ ...shared['Education spending'], note: "No recent public figure was found." },
shared['Health spending']
] },
{ title: 'Industry & trade', stats: [], bars: [
{ title: 'What it makes', pie: true, year: '2024', confidence: 'estimate', source: {"name": "CIA World Factbook: Sudan", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/africa/su.json"}, note: 'Shares of output by sector. Industry includes manufacturing, oil, mining and building, which are not split.', segments: [
{ label: 'Farming & fishing', value: 22.1, color: '#6f7a5a' },
{ label: 'Industry & building', value: 23.0, color: '#a8a27a' },
{ label: 'Services', value: 54.9, color: '#d8cdb0' },
] },
{ title: 'What it exports', confidence: 'official', note: 'No recent split by value was found. The main exports are gold, crude oil, sesame and other oilseeds, sheep and goats, and groundnuts.', segments: [] },
] },
{ title: 'Energy', stats: [
{ ...shared['Power produced'], note: "Electricity generated. Attacks on power stations have caused long blackouts." },
{ ...shared['Power per capita'], note: "Electricity generated divided by residents." },
{ ...shared['Renewable electricity'], note: "Almost all from dams on the Nile and its tributaries." },
{ ...shared['Energy use per capita'], note: "All primary energy, divided by residents. Household firewood is largely left out." },
shared['CO2 per capita'],
{"label": "Top power source", "value": "Hydro, 77.9%", "year": "2024", "note": "Oil is next with 20.3%.", "confidence": "official", "source": {"name": "Our World in Data energy dataset (Ember, Energy Institute)", "url": "https://github.com/owid/energy-data"}},
{"label": "Nuclear reactors", "value": "None", "year": "2026", "confidence": "official", "source": {"name": "Wikipedia: Nuclear power by country", "url": "https://en.wikipedia.org/wiki/Nuclear_power_by_country"}},
{ ...shared['Power imports'], note: "Bought mainly from neighbouring Egypt and Ethiopia." }
], bars: [
{ ...sharedCharts['Where power comes from'], note: 'Share of electricity generated, by source.' },
] },
{ title: 'Great companies', companies: [
{ name: 'Sudatel', initials: 'SD', color: '#1f6f8b', sector: 'Telecoms', figure: '€400 m', figureLabel: 'revenue 2025', detail: 'Telecom group partly owned by the state', note: 'Initial results: 452 million US dollars, including business outside Sudan. Converted at 1.13 US dollars per euro.', confidence: 'computed', source: { name: 'Decypha: Sudatel initial results for 2025', url: 'https://www.decypha.com/en/news/details/Sudatel-Telecom-announces--452m-revenue-in-2025-initial-results/21534574?L=EN' }, sourceName: 'Decypha' },
], shareTitle: 'Their share of the economy', intro: 'Few large firms in Sudan publish their accounts, so only one can be listed.', bars: [
{ title: 'Who makes the business economy', confidence: 'official', note: 'No official split by firm size was found.', segments: [] },
], stats: [
{"label": "Top 5 firms", "value": "No comparable figure", "note": "Published revenue was found for only one large firm.", "confidence": "unavailable"},
{"label": "Large firms", "value": "No comparable figure", "note": "No official share of output by firm size was found.", "confidence": "unavailable"}
] },
];
