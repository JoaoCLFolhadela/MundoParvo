import type { StatSection } from '../../types';
import { shared, sharedCharts } from './shared';

export const economy: StatSection[] = [
{ title: 'Treasury', stats: [
{ ...shared['GDP'], note: 'World Bank figure in euros. The most industrial large economy in Africa.' },
{ ...shared['GDP per capita'], note: 'GDP divided by population, in euros. It hides very large gaps.' },
{ ...shared['GDP growth'], note: 'Change in output after inflation. Growth has been slow for more than a decade.' },
{ ...shared['Unemployment'], note: 'International measure. One of the highest rates in the world; the wider local measure, which counts people who stopped looking, is higher still.' },
{ ...shared['Inflation'], note: 'Consumer prices, annual average.' },
{ ...shared['Exports'], note: 'Goods and services. China is the largest single buyer.' },
{ ...shared['Public debt'], note: 'Gross general government debt as measured by the IMF.' },
shared['Budget balance'],
{ label: 'Credit rating', value: 'BB+', year: '2026', note: 'S&P foreign-currency rating, one step below investment grade, after an upgrade in November 2026. The rand rating is investment grade.', confidence: 'official', source: { name: 'South African government: response to S&P rating action', url: 'https://www.gov.za/news/media-statements/government%E2%80%99s-response-rating-action-sp-global-ratings-28-nov-2026' } },
{ label: 'Currency', value: 'Rand', note: 'Introduced in 1961. Also used in Lesotho, Eswatini and Namibia alongside their own money. Converted at 20.21 rand per euro, the 2025 average used across this atlas.', confidence: 'official', source: { name: 'Wikipedia: South African rand', url: 'https://en.wikipedia.org/wiki/South_African_rand' } },
] },
{ title: 'Spending', stats: [
{ ...shared['Military spending'], note: 'Low by world standards.' },
{ ...shared['Education spending'], note: 'Public spending on schools and universities.' },
{ ...shared['Health spending'], note: 'Public and private together. Private care takes a large share while serving a minority.' },
] },
{ title: 'Industry & trade', stats: [
], bars: [
{ title: 'What it makes', pie: true, year: '2025', confidence: 'computed', source: { name: 'World Bank: value added by sector (NV.IND.TOTL.ZS)', url: 'https://data.worldbank.org/indicator/NV.IND.TOTL.ZS?locations=ZA' }, note: 'Shares of gross value added, rescaled from World Bank shares of GDP. Other industry is mining, energy, water and building.', segments: [
{ label: 'Farming & fishing', value: 3.1, color: '#6f7a5a' },
{ label: 'Manufacturing', value: 12.7, color: '#8c3b2e' },
{ label: 'Mining, energy & building', value: 13.6, color: '#a8a27a' },
{ label: 'Services', value: 70.6, color: '#d8cdb0' },
] },
{ title: 'What it exports', pie: true, year: '2025', confidence: 'computed', source: { name: 'World Bank: shares of merchandise exports (TX.VAL.FOOD.ZS.UN)', url: 'https://data.worldbank.org/indicator/TX.VAL.FOOD.ZS.UN?locations=ZA' }, note: 'Goods only; services are left out. Other goods includes items the classification does not place, such as much of the gold.', segments: [
{ label: 'Manufactured goods', value: 38.4, color: '#4f6b7a' },
{ label: 'Ores & metals', value: 30.1, color: '#a8a27a' },
{ label: 'Food & drink', value: 12.8, color: '#6f7a5a' },
{ label: 'Oil, gas & fuels', value: 8.0, color: '#8c3b2e' },
{ label: 'Timber & raw farm goods', value: 2.0, color: '#c98b3a' },
{ label: 'Other goods', value: 8.7, color: '#d8cdb0' },
] },
] },
{ title: 'Energy', stats: [
{ ...shared['Power produced'], note: 'Electricity generated.' },
{ ...shared['Power per capita'], note: 'Electricity generated divided by residents.' },
{ ...shared['Renewable electricity'], note: 'Mostly solar and wind.' },
{ ...shared['Energy use per capita'], note: 'All primary energy (power, heating, transport and industry), divided by residents.' },
shared['CO2 per capita'],
{ label: 'Top power source', value: 'Coal, 81.4%', year: '2025', note: 'Solar is next with 8.0%, then wind with 4.7%.', confidence: 'official', source: { name: 'Our World in Data energy dataset (Ember, Energy Institute)', url: 'https://github.com/owid/energy-data' } },
{ label: 'Nuclear reactors', value: '2 units', year: '2026', note: 'Koeberg, near Cape Town, with two units.', confidence: 'official', source: { name: 'Wikipedia: Koeberg Nuclear Power Station', url: 'https://en.wikipedia.org/wiki/Koeberg_Nuclear_Power_Station' } },
{ ...shared['Power imports'], note: 'Sells more power to its neighbours than it buys.' },
], bars: [
{ ...sharedCharts['Where power comes from'], note: 'Share of electricity generated, by source.' },
] },
{ title: 'Great companies', companies: [
{ name: 'Eskom', initials: 'ES', color: '#1d4f91', sector: 'Electricity', figure: '€17.5 bn', figureLabel: 'revenue, year to March 2026', detail: 'State-owned utility that produces most of the country’s power', note: 'Revenue 354.7 billion rand. Converted at 20.21 rand per euro, the 2025 average used across this atlas.', confidence: 'computed', source: { name: 'Wikipedia: Eskom', url: 'https://en.wikipedia.org/wiki/Eskom' }, sourceName: 'Wikipedia: Eskom' },
{ name: 'Shoprite', initials: 'SH', color: '#c8102e', sector: 'Supermarkets', figure: '€13.6 bn', figureLabel: 'revenue, year to June 2026', detail: 'The largest supermarket group in Africa', note: 'Revenue 274.8 billion rand. Converted at 20.21 rand per euro, the 2025 average used across this atlas.', confidence: 'computed', source: { name: 'Wikipedia: Shoprite Holdings', url: 'https://en.wikipedia.org/wiki/Shoprite_Holdings' }, sourceName: 'Wikipedia: Shoprite Holdings' },
{ name: 'Sasol', initials: 'SA', color: '#00736f', sector: 'Fuels and chemicals', figure: '€12.3 bn', figureLabel: 'revenue 2025', detail: 'Known for making liquid fuel from coal', note: 'Revenue 249.1 billion rand. Converted at 20.21 rand per euro, the 2025 average used across this atlas.', confidence: 'computed', source: { name: 'Wikipedia: Sasol', url: 'https://en.wikipedia.org/wiki/Sasol' }, sourceName: 'Wikipedia: Sasol' },
{ name: 'MTN', initials: 'MT', color: '#c9a400', sector: 'Telecoms', figure: '€11.2 bn', figureLabel: 'revenue 2025', detail: 'Mobile network operating across Africa and the Middle East', note: 'Revenue 226.7 billion rand, much of it earned abroad. Converted at 20.21 rand per euro, the 2025 average used across this atlas.', confidence: 'computed', source: { name: 'Wikipedia: MTN Group', url: 'https://en.wikipedia.org/wiki/MTN_Group' }, sourceName: 'Wikipedia: MTN Group' },
{ name: 'Bidvest', initials: 'BV', color: '#4b3f72', sector: 'Services and trading', figure: '€6.3 bn', figureLabel: 'revenue 2025', detail: 'Services, trading and distribution group', note: 'Revenue 126.6 billion rand. Some firms not checked, such as the food distributor Bidcorp and the large banks, may be bigger. Converted at 20.21 rand per euro, the 2025 average used across this atlas.', confidence: 'estimate', source: { name: 'Wikipedia: Bidvest Group', url: 'https://en.wikipedia.org/wiki/Bidvest_Group' }, sourceName: 'Wikipedia: Bidvest Group' },
], shareTitle: 'Their share of the economy', intro: 'How much of the economy the biggest firms account for. Sales are not value added, and much of it is earned abroad.', bars: [
{ title: 'Who makes the business economy', confidence: 'official', note: 'No comparable official split by firm size was found.', segments: [
] },
], stats: [
{ label: 'Top 5 firms', value: '15% of GDP', year: '2025', note: 'Revenue of Eskom, Shoprite, Sasol, MTN and Bidvest, about €61 billion, divided by GDP of €398 billion. The true top five may be somewhat higher. Sales are not value added.', confidence: 'estimate', source: { name: 'Company results (see each card); GDP from World Bank', url: 'https://data.worldbank.org/indicator/NY.GDP.MKTP.CD' } },
{ label: 'Large firms', value: 'No comparable figure', note: 'No official share of output by firm size on a comparable basis was found.', confidence: 'unavailable' },
] },
];
