import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const OWID: Source = { name: 'Our World in Data energy dataset (Ember, Energy Institute)', url: 'https://github.com/owid/energy-data' };

export const economy: StatSection[] = [
{ title: 'Treasury', stats: [
{ ...shared['GDP'], note: 'World Bank figure in euros. Copper mining is at the heart of the economy.' },
{ ...shared['GDP per capita'], note: 'GDP divided by population, in euros. Rural areas are far poorer than the cities.' },
{ ...shared['GDP growth'], note: 'Change in output after inflation.' },
{ ...shared['Unemployment'], note: 'International measure. Much work is informal or on small farms.' },
{ ...shared['Inflation'], note: 'Consumer prices, annual average.' },
{ ...shared['Exports'], note: 'Goods and services. Copper is by far the largest.' },
{ ...shared['Public debt'], note: 'Zambia stopped paying some foreign debts in 2020 and has since renegotiated most of them.' },
shared['Budget balance'],
{ label: 'Credit rating', value: 'CCC+', year: '2025', note: 'S&P, November 2025. Fitch puts it one step higher, at B−. Both are well below investment grade.', confidence: 'official', source: { name: 'Trading Economics: Zambia credit rating', url: 'https://tradingeconomics.com/zambia/rating' } },
{ label: 'Currency', value: 'Kwacha', note: 'Introduced in 1968; three zeros were removed in 2013. The name means dawn.', confidence: 'official', source: { name: 'Wikipedia: Zambian kwacha', url: 'https://en.wikipedia.org/wiki/Zambian_kwacha' } },
] },
{ title: 'Spending', stats: [
{ ...shared['Military spending'], note: 'A small army by world standards.' },
{ ...shared['Education spending'], note: 'Public spending. A 2026 law made free schooling a permanent right.' },
{ ...shared['Health spending'], note: 'Public and private together.' },
] },
{ title: 'Industry & trade', stats: [], bars: [
{ title: 'What it makes', pie: true, year: '2025', confidence: 'computed', source: { name: 'World Bank: value added by sector', url: 'https://data.worldbank.org/indicator/NV.IND.TOTL.ZS?locations=ZM' }, note: 'Shares of gross value added, rescaled from World Bank shares of GDP. Other industry is mostly mining, building and power.', segments: [
{ label: 'Farming & fishing', value: 4.8, color: '#6f7a5a' },
{ label: 'Manufacturing', value: 9.2, color: '#8c3b2e' },
{ label: 'Mining, energy & building', value: 27.1, color: '#a8a27a' },
{ label: 'Services', value: 58.9, color: '#d8cdb0' },
] },
{ title: 'What it exports', pie: true, year: '2025', confidence: 'computed', source: { name: 'World Bank: shares of merchandise exports', url: 'https://data.worldbank.org/indicator/TX.VAL.MMTL.ZS.UN?locations=ZM' }, note: 'Goods only; services are left out. Ores and metals are mainly copper.', segments: [
{ label: 'Ores & metals', value: 74.7, color: '#a8a27a' },
{ label: 'Manufactured goods', value: 12.6, color: '#4f6b7a' },
{ label: 'Food & drink', value: 8.9, color: '#6f7a5a' },
{ label: 'Oil, gas & fuels', value: 2.5, color: '#8c3b2e' },
{ label: 'Timber & raw farm goods', value: 0.3, color: '#c98b3a' },
{ label: 'Other goods', value: 1.0, color: '#d8cdb0' },
] },
] },
{ title: 'Energy', stats: [
{ ...shared['Power produced'], note: 'Electricity generated. Output swings with the rains.' },
{ ...shared['Power per capita'], note: 'Electricity generated divided by residents.' },
{ ...shared['Renewable electricity'], note: 'Almost all of it from dams.' },
{ ...shared['Energy use per capita'], note: 'All primary energy, divided by residents.' },
shared['CO2 per capita'],
{ label: 'Top power source', value: 'Hydro, 86.2%', year: '2024', note: 'Coal is next with 10.8%. Drought in 2024 caused long power cuts.', confidence: 'official', source: OWID },
{ label: 'Nuclear reactors', value: 'None', year: '2026', note: 'No nuclear power station operates.', confidence: 'official', source: OWID },
{ ...shared['Power imports'], note: 'Over the year more electricity was sold abroad than bought.' },
], bars: [
{ ...sharedCharts['Where power comes from'], note: 'Share of electricity generated, by source.' },
] },
{ title: 'Great companies', companies: [
{ name: 'ZESCO', initials: 'ZE', color: '#c9a400', sector: 'Electricity', figure: '€362 m', figureLabel: 'revenue 2017', detail: 'The state power company', note: 'Revenue 409 million US dollars, converted at 1.13 dollars per euro. An older figure.', confidence: 'estimate', source: { name: 'Wikipedia: ZESCO', url: 'https://en.wikipedia.org/wiki/ZESCO' }, sourceName: 'Wikipedia: ZESCO' },
{ name: 'Copperbelt Energy', initials: 'CE', color: '#b8651f', sector: 'Power supply', figure: '€353 m', figureLabel: 'revenue 2023', detail: 'Supplies electricity to the mines', note: 'Revenue 382 million US dollars, converted at 1.08 dollars per euro.', confidence: 'computed', source: { name: 'Wikipedia: Copperbelt Energy Corporation', url: 'https://en.wikipedia.org/wiki/Copperbelt_Energy_Corporation' }, sourceName: 'Wikipedia: Copperbelt Energy' },
{ name: 'Zambia Sugar', initials: 'ZS', color: '#2f6b5a', sector: 'Sugar', figure: '€211 m', figureLabel: 'revenue, year to August 2021', detail: 'Grows and mills sugar cane at Nakambala', note: 'Revenue 4.99 billion kwacha, converted at 23.7 kwacha per euro.', confidence: 'computed', source: { name: 'Zambia Sugar: results for 2021', url: 'https://www.illovosugarafrica.com/media/announcement/Zambia-Sugar-Plc-Final-Results-31-Aug-2021.pdf' }, sourceName: 'Zambia Sugar results' },
{ name: 'Zambian Breweries', initials: 'ZB', color: '#8c3b2e', sector: 'Drinks', figure: '€130 m', figureLabel: 'revenue 2021', detail: 'Brewer of Mosi lager', note: 'Revenue 3.07 billion kwacha, converted at 23.7 kwacha per euro.', confidence: 'computed', source: { name: 'Zambian Breweries: results for 2021', url: 'https://luse.co.zm/wp-content/uploads/2022/03/Zambrew-Abridged-Results-31-December-2021-SENS-07032022.pdf' }, sourceName: 'Company results' },
], shareTitle: 'Their share of the economy', intro: 'Firms with a published revenue that could be read, from different years. The big copper mines and banks are not included.', bars: [
{ title: 'Who makes the business economy', confidence: 'official', note: 'No comparable official split by firm size was found.', segments: [] },
], stats: [
{ label: 'Top 5 firms', value: 'No comparable figure', note: 'Revenues could not be gathered for the largest firms in one recent year.', confidence: 'unavailable' },
{ label: 'Large firms', value: 'No comparable figure', note: 'No official share of output by firm size was found.', confidence: 'unavailable' },
] },
];
