import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const FX = 'Converted at 437 drams per euro, the 2025 average.';
const OWID: Source = { name: 'Our World in Data energy dataset (Ember, Energy Institute)', url: 'https://github.com/owid/energy-data' };

export const economy: StatSection[] = [
{ title: 'Treasury', stats: [
{ ...shared['GDP'], note: 'World Bank figure in euros.' },
{ ...shared['GDP per capita'], note: 'GDP divided by population, in euros. Yerevan is far richer than the provinces.' },
{ ...shared['GDP growth'], note: 'Change in output after inflation.' },
{ ...shared['Unemployment'], note: 'International measure.' },
{ ...shared['Inflation'], note: 'Consumer prices, annual average.' },
{ ...shared['Exports'], note: 'Goods and services. Gold and gems passing through swell the total.' },
{ ...shared['Public debt'], note: 'Government debt.' },
shared['Budget balance'],
{ label: 'Credit rating', value: 'BB−', year: '2026', note: 'S&P rating, kept with a positive outlook in August 2026. Below investment grade.', confidence: 'official', source: { name: 'S&P Global Ratings, via ArmBanks', url: 'https://armbanks.am/en/2026/08/24/278426/' } },
{ label: 'Currency', value: 'Dram', note: `In use since 1993. ${FX}`, confidence: 'official', source: { name: 'World Bank: official exchange rate', url: 'https://data.worldbank.org/indicator/PA.NUS.FCRF?locations=AM' } },
] },
{ title: 'Spending', stats: [
{ ...shared['Military spending'], note: 'High, in a region marked by conflict.' },
{ ...shared['Education spending'], note: 'Public spending.' },
{ ...shared['Health spending'], note: 'Public and private together. Households pay much of it directly.' },
] },
{ title: 'Industry & trade', stats: [], bars: [
{ title: 'What it makes', pie: true, year: '2025', confidence: 'computed', source: { name: 'World Bank: value added by sector', url: 'https://data.worldbank.org/indicator/NV.IND.TOTL.ZS?locations=AM' }, note: 'Shares of gross value added, rescaled from World Bank shares of GDP. Other industry is mining, energy and building.', segments: [
{ label: 'Farming & fishing', value: 8.3, color: '#6f7a5a' },
{ label: 'Manufacturing', value: 11.3, color: '#8c3b2e' },
{ label: 'Mining, energy & building', value: 13.2, color: '#a8a27a' },
{ label: 'Services', value: 67.2, color: '#d8cdb0' },
] },
{ title: 'What it exports', pie: true, year: '2025', confidence: 'computed', source: { name: 'World Bank: shares of merchandise exports', url: 'https://data.worldbank.org/indicator/TX.VAL.FOOD.ZS.UN?locations=AM' }, note: 'Goods only; services are left out. Gold is a large part of other goods.', segments: [
{ label: 'Manufactured goods', value: 44.6, color: '#4f6b7a' },
{ label: 'Food & drink', value: 18.4, color: '#6f7a5a' },
{ label: 'Ores & metals', value: 18.3, color: '#a8a27a' },
{ label: 'Oil, gas & fuels', value: 1.0, color: '#8c3b2e' },
{ label: 'Timber & raw farm goods', value: 0.8, color: '#c98b3a' },
{ label: 'Other goods', value: 16.9, color: '#d8cdb0' },
] },
] },
{ title: 'Energy', stats: [
{ ...shared['Power produced'], note: 'Electricity generated.' },
{ ...shared['Power per capita'], note: 'Electricity generated divided by residents.' },
{ ...shared['Renewable electricity'], note: 'Mostly hydro, with fast growth in solar.' },
{ ...shared['Energy use per capita'], note: 'All primary energy (power, heating, transport and industry), divided by residents.' },
shared['CO2 per capita'],
{ label: 'Top power source', value: 'Gas, 34.1%', year: '2025', note: 'Hydro and nuclear follow closely. The gas is imported.', confidence: 'official', source: OWID },
{ label: 'Nuclear reactors', value: '1 unit', year: '2026', note: 'One Soviet-built unit at Metsamor, west of Yerevan. Its twin was shut after the 1988 earthquake.', confidence: 'official', source: { name: 'Wikipedia: Armenian Nuclear Power Plant', url: 'https://en.wikipedia.org/wiki/Armenian_Nuclear_Power_Plant' } },
{ ...shared['Power imports'], note: 'Power is traded mainly with Iran, much of it in return for gas.' },
], bars: [
{ ...sharedCharts['Where power comes from'], note: 'Share of electricity generated, by source.' },
] },
{ title: 'Great companies', companies: [], shareTitle: 'Their share of the economy', intro: 'No yearly company revenue could be confirmed. Mining, banking and utilities hold the largest firms.', bars: [
{ title: 'Who makes the business economy', confidence: 'official', note: 'No comparable official split by firm size was found.', segments: [] },
], stats: [
{ label: 'Top 5 firms', value: 'No comparable figure', note: 'No confirmed company revenues were found.', confidence: 'unavailable' },
{ label: 'Large firms', value: 'No comparable figure', note: 'No official share of output by firm size on a comparable basis was found.', confidence: 'unavailable' },
] },
];
