import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const FX = 'Converted at 1.9435 New Zealand dollars per euro, the 2025 average.';
const OWID: Source = { name: 'Our World in Data energy dataset (Ember, Energy Institute)', url: 'https://github.com/owid/energy-data' };
const AIR: Source = { name: 'Air New Zealand: 2026 annual results', url: 'https://www.airnewzealandnewsroom.com/press-release-2026-air-new-zealand-announces-2026-annual-results' };

export const economy: StatSection[] = [
{ title: 'Treasury', stats: [
{ ...shared['GDP'], note: 'World Bank figure in euros.' },
{ ...shared['GDP per capita'], note: 'GDP divided by population, in euros.' },
{ ...shared['GDP growth'], note: 'Change in output after inflation. A weak year after a recession.' },
{ ...shared['Unemployment'], note: 'International measure, 2025 average.' },
{ ...shared['Inflation'], note: 'Consumer prices, annual average.' },
{ ...shared['Exports'], note: 'Goods and services. Dairy, meat and tourism are big earners.' },
{ ...shared['Public debt'], note: 'IMF measure of gross debt. The government’s own net debt figure is lower.' },
{ ...shared['Budget balance'], note: 'A minus sign means the government spent more than it took in.' },
{ label: 'Credit rating', value: 'AA+', year: '2025', note: 'S&P grade for debt in foreign currency. Debt in New Zealand dollars is rated AAA.', confidence: 'official', source: { name: 'S&P Global Ratings, via investingLive', url: 'https://investinglive.com/news/sp-affirm-new-zealand-ratings-20251015/amp/' } },
{ label: 'Currency', value: 'NZ dollar', note: `Often called the Kiwi. ${FX}`, confidence: 'official', source: { name: 'Reserve Bank of New Zealand', url: 'https://www.rbnz.govt.nz/' } },
] },
{ title: 'Spending', stats: [
{ ...shared['Military spending'], note: 'A small force, often serving with Australia and in peacekeeping.' },
{ ...shared['Education spending'], note: 'Public spending.' },
{ ...shared['Health spending'], note: 'Public and private together. Most hospital care is publicly funded.' },
] },
{ title: 'Industry & trade', stats: [], bars: [
{ title: 'What it makes', pie: true, year: '2023', confidence: 'computed', source: { name: 'World Bank: value added by sector', url: 'https://data.worldbank.org/indicator/NV.IND.TOTL.ZS?locations=NZ' }, note: 'Shares of gross value added, rescaled from World Bank shares of GDP. Other industry is mining, energy and building.', segments: [
{ label: 'Farming & fishing', value: 4.4, color: '#6f7a5a' },
{ label: 'Manufacturing', value: 9.0, color: '#8c3b2e' },
{ label: 'Mining, energy & building', value: 12.2, color: '#a8a27a' },
{ label: 'Services', value: 74.4, color: '#d8cdb0' },
] },
{ title: 'What it exports', pie: true, year: '2025', confidence: 'computed', source: { name: 'World Bank: shares of merchandise exports', url: 'https://data.worldbank.org/indicator/TX.VAL.FOOD.ZS.UN?locations=NZ' }, note: 'Goods only; services are left out. Food is mostly dairy, meat, fruit and wine.', segments: [
{ label: 'Food & drink', value: 68.8, color: '#6f7a5a' },
{ label: 'Manufactured goods', value: 14.0, color: '#4f6b7a' },
{ label: 'Oil, gas & fuels', value: 0.9, color: '#8c3b2e' },
{ label: 'Ores & metals', value: 3.3, color: '#a8a27a' },
{ label: 'Timber & raw farm goods', value: 9.2, color: '#c98b3a' },
{ label: 'Other goods', value: 3.8, color: '#d8cdb0' },
] },
] },
{ title: 'Energy', stats: [
{ ...shared['Power produced'], note: 'Electricity generated.' },
{ ...shared['Power per capita'], note: 'Electricity generated divided by residents.' },
{ ...shared['Renewable electricity'], note: 'Rivers, underground heat and wind supply most of it.' },
{ ...shared['Energy use per capita'], note: 'All primary energy (power, heating, transport and industry), divided by residents.' },
shared['CO2 per capita'],
{ label: 'Top power source', value: 'Hydro, 54.8%', year: '2025', note: 'Geothermal and other sources come next.', confidence: 'official', source: OWID },
{ label: 'Nuclear reactors', value: 'None', year: '2026', note: 'No nuclear power station has been built.', confidence: 'official', source: { name: 'Wikipedia: Nuclear power in New Zealand', url: 'https://en.wikipedia.org/wiki/Nuclear_power_in_New_Zealand' } },
{ ...shared['Power imports'], note: 'No cables to other countries.' },
], bars: [
{ ...sharedCharts['Where power comes from'], note: 'Share of electricity generated, by source.' },
] },
{ title: 'Great companies', companies: [
{ name: 'Fonterra', initials: 'FO', color: '#1f6f4a', sector: 'Dairy', figure: '€13.1 bn', figureLabel: 'revenue, year to July 2026', detail: 'Dairy co-operative owned by its farmers', note: `Revenue 25.4 billion New Zealand dollars. ${FX}`, confidence: 'computed', source: { name: 'Fonterra income statement, via Stock Analysis', url: 'https://stockanalysis.com/quote/nze/FCG/financials/income-statement/' }, sourceName: 'Stock Analysis' },
{ name: 'EBOS Group', initials: 'EB', color: '#2f5d8a', sector: 'Healthcare and pet care supplies', figure: '€7.7 bn', figureLabel: 'revenue, year to June 2026', detail: 'Distributor of medicines, much of its business in Australia', note: 'Revenue 13.5 billion Australian dollars. Converted at 1.7538 Australian dollars per euro.', confidence: 'computed', source: { name: 'The Motley Fool Australia: EBOS 2026 results', url: 'https://www.fool.com.au/2026/08/19/ebos-fy26-earnings-profit-edges-higher-dividend-steady/' }, sourceName: 'Motley Fool' },
{ name: 'Foodstuffs North Island', initials: 'FS', color: '#b23a2e', sector: 'Supermarkets', figure: '€4.7 bn', figureLabel: 'revenue 2024', detail: 'Co-operative behind New World and Pak’nSave stores', note: `Revenue 9.2 billion New Zealand dollars. ${FX}`, confidence: 'computed', source: { name: 'interest.co.nz', url: 'https://www.interest.co.nz/business/128685/food-inflation-helps-foodstuffs-north-island-hit-record-revenue-92-billion-annual' }, sourceName: 'interest.co.nz' },
{ name: 'Woolworths New Zealand', initials: 'WW', color: '#3d8b37', sector: 'Supermarkets', figure: '€4.4 bn', figureLabel: 'sales, year to June 2026', detail: 'Supermarket arm of Australia’s Woolworths Group', note: `Sales of 8.49 billion New Zealand dollars. ${FX}`, confidence: 'computed', source: { name: 'BusinessDesk', url: 'https://www.businessdesk.co.nz/companies/retail/woolworths-nz-sales-rise-to-849b-as-second-half-trading-proves-challenging/B2L6GLDLUZIAPHNCR6YZSAZ74I/' }, sourceName: 'BusinessDesk' },
{ name: 'Air New Zealand', initials: 'AN', color: '#2b2b2b', sector: 'Airline', figure: '€3.6 bn', figureLabel: 'revenue, year to June 2026', detail: 'National airline, majority owned by the state', note: `Revenue about 7.0 billion New Zealand dollars, with a loss in the year. ${FX}`, confidence: 'computed', source: AIR, sourceName: 'Air New Zealand' },
], shareTitle: 'Their share of the economy', intro: 'How much of the economy the biggest firms account for. Sales are not value added, and some of it is earned abroad.', bars: [
{ title: 'Who makes the business economy', confidence: 'official', note: 'No comparable official split by firm size was found.', segments: [] },
], stats: [
{ label: 'Top 5 firms', value: '14% of GDP', year: '2025', note: 'Revenue of Fonterra, EBOS, Foodstuffs North Island, Woolworths New Zealand and Air New Zealand, about €33 billion, divided by 2025 GDP of €234 billion. Company years differ. Sales are not value added.', confidence: 'computed', source: { name: 'Company results (see each card); GDP from World Bank', url: 'https://data.worldbank.org/indicator/NY.GDP.MKTP.CD' } },
{ label: 'Large firms', value: 'No comparable figure', note: 'No official share of output by firm size on a comparable basis was found.', confidence: 'unavailable' },
] },
];
