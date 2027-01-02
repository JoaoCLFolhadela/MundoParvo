import type { StatSection } from '../../types';
import { shared, sharedCharts } from './shared';

export const economy: StatSection[] = [
{ title: 'Treasury', stats: [
{ ...shared['GDP'], note: 'World Bank figure in euros. The second largest economy in Southeast Asia, after Indonesia.' },
{ ...shared['GDP per capita'], note: 'GDP divided by population, in euros. Bangkok is far richer than the northeast.' },
{ ...shared['GDP growth'], note: 'Change in output after inflation.' },
{ ...shared['Unemployment'], note: 'Very low, partly because many people without formal jobs farm or trade on their own.' },
{ ...shared['Inflation'], note: 'Consumer prices, annual average. Prices fell slightly.' },
{ ...shared['Exports'], note: 'Goods and services. Electronics, cars and tourism bring in much of it.' },
{ ...shared['Public debt'], note: 'The government’s own measure differs a little.' },
shared['Budget balance'],
{ label: 'Credit rating', value: 'BBB+', year: '2025', note: 'Investment grade, with a stable outlook. S&P kept it unchanged in November 2025.', confidence: 'official', source: { name: 'S&P Global Ratings, via The Nation Thailand', url: 'https://www.nationthailand.com/business/economy/40058232' } },
{ label: 'Currency', value: 'Baht', year: '2026', note: 'Divided into 100 satang. Key rate 1.00% (December 2026). Converted at 37.16 baht per euro, the 2025 average used across this atlas.', confidence: 'official', source: { name: 'Bank of Thailand: monetary policy decision 6/2026', url: 'https://www.bot.or.th/en/news-and-media/news/mpc/news-20261223-cFdhSu6i.html' } },
] },
{ title: 'Spending', stats: [
{ ...shared['Military spending'], note: 'The armed forces also have a large role in public life.' },
{ ...shared['Education spending'], note: 'Public spending.' },
{ ...shared['Health spending'], note: 'Public and private together. Public schemes cover nearly everyone.' },
] },
{ title: 'Industry & trade', stats: [], bars: [
{ title: 'What it makes', pie: true, year: '2025', confidence: 'computed', source: { name: 'World Bank: value added by sector', url: 'https://data.worldbank.org/indicator/NV.IND.TOTL.ZS?locations=TH' }, note: 'Shares of gross value added, from World Bank shares of GDP. Other industry is mining, energy and building.', segments: [
{ label: 'Farming & fishing', value: 8.8, color: '#6f7a5a' },
{ label: 'Manufacturing', value: 23.8, color: '#8c3b2e' },
{ label: 'Mining, energy & building', value: 7.3, color: '#a8a27a' },
{ label: 'Services', value: 60.1, color: '#d8cdb0' },
] },
{ title: 'What it exports', pie: true, year: '2025', confidence: 'computed', source: { name: 'World Bank: shares of merchandise exports', url: 'https://data.worldbank.org/indicator/TX.VAL.FOOD.ZS.UN?locations=TH' }, note: 'Goods only; services such as tourism are left out. Food includes rice, fruit, sugar and seafood.', segments: [
{ label: 'Manufactured goods', value: 73.1, color: '#4f6b7a' },
{ label: 'Food & drink', value: 13.3, color: '#6f7a5a' },
{ label: 'Timber & raw farm goods', value: 3.8, color: '#c98b3a' },
{ label: 'Ores & metals', value: 3.6, color: '#a8a27a' },
{ label: 'Oil, gas & fuels', value: 2.4, color: '#8c3b2e' },
{ label: 'Other goods', value: 3.8, color: '#d8cdb0' },
] },
] },
{ title: 'Energy', stats: [
{ ...shared['Power produced'], note: 'Electricity generated.' },
{ ...shared['Power per capita'], note: 'Electricity generated divided by residents.' },
{ ...shared['Renewable electricity'], note: 'Mainly bioenergy, solar and hydro.' },
{ ...shared['Energy use per capita'], note: 'All primary energy (power, heating, transport and industry), divided by residents.' },
shared['CO2 per capita'],
{ label: 'Top power source', value: 'Gas, 65.5%', year: '2025', note: 'Coal is next, then bioenergy and solar.', confidence: 'official', source: { name: 'Our World in Data energy dataset (Ember, Energy Institute)', url: 'https://github.com/owid/energy-data' } },
{ label: 'Nuclear reactors', value: 'None', year: '2026', note: 'Thailand has studied small reactors but has not built any for power.', confidence: 'official', source: { name: 'Wikipedia: Nuclear power in Thailand', url: 'https://en.wikipedia.org/wiki/Nuclear_power_in_Thailand' } },
{ ...shared['Power imports'], note: 'Much of it is hydropower from dams in Laos.' },
], bars: [
{ ...sharedCharts['Where power comes from'], note: 'Share of electricity generated, by source.' },
] },
{ title: 'Great companies', companies: [
{ name: 'PTT', initials: 'PT', color: '#1f4e8c', sector: 'Oil and gas', figure: '€71.6 bn', figureLabel: 'sales 2025', detail: 'Energy group controlled by the state, from gas fields to filling stations', note: 'Sales of 2,662 billion baht. Converted at 37.16 baht per euro.', confidence: 'computed', source: { name: 'Kaohoon International', url: 'https://www.kaohooninternational.com/markets/577396' }, sourceName: 'Kaohoon International' },
{ name: 'CP All', initials: 'CA', color: '#1f7a4d', sector: 'Retail', figure: '€27.5 bn', figureLabel: 'revenue 2025', detail: 'Runs the 7-Eleven shops of Thailand, part of the CP group', note: 'Total revenue of 1,022 billion baht. Converted at 37.16 baht per euro.', confidence: 'computed', source: { name: 'Kaohoon International', url: 'https://www.kaohooninternational.com/markets/577899' }, sourceName: 'Kaohoon International' },
{ name: 'Charoen Pokphand Foods', initials: 'CP', color: '#b23a2e', sector: 'Food and farming', figure: '€15.4 bn', figureLabel: 'sales 2025', detail: 'Animal feed, meat and prepared food, part of the CP group', note: 'Sales of 571 billion baht, much of it earned abroad. Converted at 37.16 baht per euro.', confidence: 'computed', source: { name: 'Kaohoon International', url: 'https://www.kaohooninternational.com/markets/578007' }, sourceName: 'Kaohoon International' },
{ name: 'SCG', initials: 'SC', color: '#8c3b2e', sector: 'Cement, chemicals and packaging', figure: '€13.4 bn', figureLabel: 'sales 2025', detail: 'Industrial group founded as Siam Cement in 1913', note: 'Revenue from sales of 497 billion baht. Converted at 37.16 baht per euro.', confidence: 'computed', source: { name: 'The Nation Thailand', url: 'https://www.nationthailand.com/business/corporate/40061821' }, sourceName: 'The Nation Thailand' },
{ name: 'ThaiBev', initials: 'TB', color: '#00736f', sector: 'Drinks', figure: '€8.9 bn', figureLabel: 'sales, year to September 2026', detail: 'Maker of Chang beer and many spirits', note: 'Sales of 331 billion baht. Converted at 37.16 baht per euro.', confidence: 'computed', source: { name: 'The Nation Thailand', url: 'https://www.nationthailand.com/business/40074035' }, sourceName: 'The Nation Thailand' },
], shareTitle: 'Their share of the economy', intro: 'How much of the economy the biggest firms account for. Sales are not value added, and much of it is earned abroad.', bars: [
{ title: 'Who makes the business economy', confidence: 'official', note: 'No comparable official split by firm size was found.', segments: [] },
], stats: [
{ label: 'Top 5 firms', value: '27% of GDP', year: '2025', note: 'Sales of PTT, CP All, CP Foods, SCG and ThaiBev, about €137 billion, divided by 2025 GDP. ThaiBev’s year ends in September 2026. Companies owned by these groups are not counted again.', confidence: 'computed', source: { name: 'Company results (see each card); GDP from World Bank', url: 'https://data.worldbank.org/indicator/NY.GDP.MKTP.CD' } },
{ label: 'Large firms', value: 'No comparable figure', note: 'No official share of output by firm size on a comparable basis was found.', confidence: 'unavailable' },
] },
];
