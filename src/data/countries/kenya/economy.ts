import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const FX = 'Converted at 146.1 shillings per euro, the 2025 average.';
const WB_GVA: Source = { name: 'World Bank: value added by sector', url: 'https://data.worldbank.org/indicator/NV.IND.TOTL.ZS?locations=KE' };

export const economy: StatSection[] = [
{ title: 'Treasury', stats: [
{ ...shared['GDP'], note: 'World Bank figure in euros. The largest economy in East Africa.' },
{ ...shared['GDP per capita'], note: 'GDP divided by population, in euros. Nairobi is far richer than the dry north.' },
{ ...shared['GDP growth'], note: 'Change in output after inflation.' },
{ ...shared['Unemployment'], note: 'International measure. Most working people are in informal jobs.' },
{ ...shared['Inflation'], note: 'Consumer prices, annual average.' },
{ ...shared['Exports'], note: 'Goods and services. Tea, cut flowers and tourism lead.' },
{ ...shared['Public debt'], note: 'Interest payments take a large share of taxes.' },
shared['Budget balance'],
{ label: 'Credit rating', value: 'B', year: '2026', note: 'Well below investment grade. S&P raised it from B− in August 2025 and kept it in August 2026.', confidence: 'official', source: { name: 'S&P Global Ratings, via Kenyans.co.ke', url: 'https://www.kenyans.co.ke/news/126405-sp-retains-kenyas-b-credit-rating-warns-rising-debt-costs-and-fiscal-risks' } },
{ label: 'Currency', value: 'Kenyan shilling', note: `Central bank rate 8.75% (December 2026). ${FX}`, confidence: 'official', source: { name: 'Central Bank of Kenya', url: 'https://centralbank.go.ke/mpc-retains-the-cbr-at-8-75-percent/' } },
] },
{ title: 'Spending', stats: [
{ ...shared['Military spending'], note: 'Kenyan troops have served in Somalia since 2011.' },
{ ...shared['Education spending'], note: 'Public spending. Primary schooling has been free since 2003.' },
{ ...shared['Health spending'], note: 'Public and private together.' },
] },
{ title: 'Industry & trade', stats: [], bars: [
{ title: 'What it makes', pie: true, year: '2025', confidence: 'computed', source: WB_GVA, note: 'Shares of gross value added, rescaled from World Bank shares of GDP. Other industry is mining, energy, water and building.', segments: [
{ label: 'Farming & fishing', value: 24.5, color: '#6f7a5a' },
{ label: 'Manufacturing', value: 7.5, color: '#8c3b2e' },
{ label: 'Mining, energy & building', value: 9.7, color: '#a8a27a' },
{ label: 'Services', value: 58.3, color: '#d8cdb0' },
] },
{ title: 'What it exports', pie: true, year: '2025', confidence: 'computed', source: { name: 'World Bank: shares of merchandise exports', url: 'https://data.worldbank.org/indicator/TX.VAL.FOOD.ZS.UN?locations=KE' }, note: 'Goods only; services are left out. Food includes tea, coffee and fruit; cut flowers count as raw farm goods.', segments: [
{ label: 'Food & drink', value: 50.8, color: '#6f7a5a' },
{ label: 'Manufactured goods', value: 29.7, color: '#4f6b7a' },
{ label: 'Oil, gas & fuels', value: 1.8, color: '#8c3b2e' },
{ label: 'Ores & metals', value: 3.3, color: '#a8a27a' },
{ label: 'Timber & raw farm goods', value: 13.0, color: '#c98b3a' },
{ label: 'Other goods', value: 1.4, color: '#d8cdb0' },
] },
] },
{ title: 'Energy', stats: [
{ ...shared['Power produced'], note: 'Electricity generated.' },
{ ...shared['Power per capita'], note: 'Electricity generated divided by residents.' },
{ ...shared['Renewable electricity'], note: 'Steam from the Rift Valley, dams, wind and sun.' },
{ ...shared['Energy use per capita'], note: 'All primary energy (power, heating, transport and industry), divided by residents.' },
shared['CO2 per capita'],
{ label: 'Top power source', value: 'Geothermal, 45.9%', year: '2025', note: 'Underground heat, mostly at Olkaria. The share includes a few minor sources.', confidence: 'computed', source: { name: 'Our World in Data energy dataset (Ember, Energy Institute)', url: 'https://github.com/owid/energy-data' } },
{ label: 'Nuclear reactors', value: 'None', year: '2026', note: 'A first nuclear plant is planned but not built.', confidence: 'official', source: { name: 'Wikipedia: Nuclear power in Kenya', url: 'https://en.wikipedia.org/wiki/Nuclear_energy_in_Kenya' } },
{ ...shared['Power imports'], note: 'Much of it hydropower bought from Ethiopia.' },
], bars: [
{ ...sharedCharts['Where power comes from'], note: 'Share of electricity generated, by source. Other is mainly geothermal.' },
] },
{ title: 'Great companies', companies: [
{ name: 'Safaricom', initials: 'SF', color: '#3a8f3a', sector: 'Telecoms and mobile money', figure: '€2.8 bn', figureLabel: 'revenue, year to March 2026', detail: 'The mobile network that runs M-Pesa', note: `Revenue 414.1 billion shillings, including its Ethiopian business. ${FX}`, confidence: 'computed', source: { name: 'People Daily: Safaricom 2026 results', url: 'https://peopledaily.digital/business/safaricom-posts-ksh99-7b-profit-as-fy2026-revenue-hits-ksh414-1b' }, sourceName: 'People Daily' },
{ name: 'Kenya Power', initials: 'KP', color: '#1f4e8c', sector: 'Electricity', figure: '€1.6 bn', figureLabel: 'revenue, year to June 2026', detail: 'Delivers electricity across the country', note: `Revenue 238 billion shillings. Majority owned by the state. ${FX}`, confidence: 'computed', source: { name: 'Kenyans.co.ke: Kenya Power 2025/26 results', url: 'https://www.kenyans.co.ke/news/129143-kenya-power-records-ksh36-billion-profit-revenue-hits-ksh-238b-fy20252026' }, sourceName: 'Kenyans.co.ke' },
{ name: 'Equity Group', initials: 'EQ', color: '#8c3b2e', sector: 'Banking', figure: '€1.5 bn', figureLabel: 'total income 2025', detail: 'A bank built on small savers, now across the region', note: `Total income 217.7 billion shillings. Bank income is not like sales. ${FX}`, confidence: 'computed', source: { name: 'The Star: Equity 2025 results', url: 'https://www.the-star.co.ke/business/2026-03-19-windfall-for-equity-shareholders-after-record-sh755-billion-profit' }, sourceName: 'The Star' },
{ name: 'KCB Group', initials: 'KC', color: '#00736f', sector: 'Banking', figure: '€1.5 bn', figureLabel: 'revenue 2025', detail: 'One of the oldest and largest banks in East Africa', note: `Total revenue 214 billion shillings. Bank revenue is not like sales. ${FX}`, confidence: 'computed', source: { name: 'Citizen Digital: KCB 2025 results', url: 'https://www.citizen.digital/business/kcb-group-records-ksh68b-in-profit-in-2025-n378891' }, sourceName: 'Citizen Digital' },
{ name: 'Kenya Airways', initials: 'KQ', color: '#b23a2e', sector: 'Airline', figure: '€1.1 bn', figureLabel: 'revenue 2025', detail: 'The national airline, flying from Nairobi', note: `Total revenue 161.5 billion shillings, with a loss in the year. ${FX}`, confidence: 'computed', source: { name: 'AllAfrica: Kenya Airways 2025 results', url: 'https://allafrica.com/stories/202603310058.html' }, sourceName: 'AllAfrica' },
], shareTitle: 'Their share of the economy', intro: 'How much of the economy the biggest firms account for. Sales are not value added, and some is earned abroad.', bars: [
{ title: 'Who makes the business economy', confidence: 'official', note: 'No comparable official split by firm size was found.', segments: [] },
], stats: [
{ label: 'Top 5 firms', value: '7% of GDP', year: '2025', note: 'Revenue of Safaricom, Kenya Power, Equity, KCB and Kenya Airways, about €8.5 billion, divided by 2025 GDP. Their financial years differ. Private firms that publish no accounts are not counted.', confidence: 'computed', source: { name: 'Company results (see each card); GDP from World Bank', url: 'https://data.worldbank.org/indicator/NY.GDP.MKTP.CD' } },
{ label: 'Large firms', value: 'No comparable figure', note: 'No official share of output by firm size on a comparable basis was found.', confidence: 'unavailable' },
] },
];
