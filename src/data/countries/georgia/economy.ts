import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const FX = 'Converted at 3.10 lari per euro, the 2025 average.';
const WB_GVA: Source = { name: 'World Bank: value added by sector', url: 'https://data.worldbank.org/indicator/NV.IND.TOTL.ZS?locations=GE' };
const LION: Source = { name: 'Wikipedia: Lion Finance Group', url: 'https://en.wikipedia.org/wiki/Lion_Finance_Group' };
const TBC: Source = { name: 'Wikipedia: TBC Bank', url: 'https://en.wikipedia.org/wiki/TBC_Bank' };

export const economy: StatSection[] = [
{ title: 'Treasury', stats: [
{ ...shared['GDP'], note: 'World Bank figure in euros.' },
{ ...shared['GDP per capita'], note: 'GDP divided by population. Tbilisi is well ahead of the countryside.' },
{ ...shared['GDP growth'], note: 'Change in output after inflation. Growth has been unusually fast since 2021.' },
{ ...shared['Unemployment'], note: 'International measure. Much rural work is small family farming.' },
{ ...shared['Inflation'], note: 'Consumer prices, annual average.' },
{ ...shared['Exports'], note: 'Goods and services. Tourism and the resale of used cars count heavily.' },
{ ...shared['Public debt'], note: 'Government debt, IMF measure.' },
shared['Budget balance'],
{ label: 'Credit rating', value: 'BB', year: '2026', note: 'S&P, two steps below investment grade. The outlook was raised to positive in August 2026.', confidence: 'official', source: { name: 'S&P Global Ratings, via The Star', url: 'https://www.thestar.com.my/news/world/2026/08/09/sp-raises-outlook-on-georgia039s-sovereign-rating-to-positive' } },
{ label: 'Currency', value: 'Lari', note: `Introduced in 1995. ${FX}`, confidence: 'official', source: { name: 'National Bank of Georgia', url: 'https://nbg.gov.ge/en' } },
] },
{ title: 'Spending', stats: [
{ ...shared['Military spending'], note: 'The army is small and made up of professionals and conscripts.' },
{ ...shared['Education spending'], note: 'Public spending on schools and universities.' },
{ ...shared['Health spending'], note: 'Public and private together. A state health programme began in 2013.' },
] },
{ title: 'Industry & trade', stats: [], bars: [
{ title: 'What it makes', pie: true, year: '2025', confidence: 'computed', source: WB_GVA, note: 'Shares of gross value added, rescaled from World Bank shares of GDP. Other industry is mining, energy and building.', segments: [
{ label: 'Farming & fishing', value: 5.7, color: '#6f7a5a' },
{ label: 'Manufacturing', value: 9.3, color: '#8c3b2e' },
{ label: 'Mining, energy & building', value: 12.9, color: '#a8a27a' },
{ label: 'Services', value: 72.1, color: '#d8cdb0' },
] },
{ title: 'What it exports', pie: true, year: '2025', confidence: 'computed', source: { name: 'World Bank: shares of merchandise exports', url: 'https://data.worldbank.org/indicator/TX.VAL.FOOD.ZS.UN?locations=GE' }, note: 'Goods only; services are left out. Wine, nuts and mineral water count as food and drink.', segments: [
{ label: 'Food & drink', value: 45.4, color: '#6f7a5a' },
{ label: 'Manufactured goods', value: 29.9, color: '#4f6b7a' },
{ label: 'Ores & metals', value: 16.8, color: '#a8a27a' },
{ label: 'Oil, gas & fuels', value: 3.1, color: '#8c3b2e' },
{ label: 'Timber & raw farm goods', value: 0.7, color: '#c98b3a' },
{ label: 'Other goods', value: 4.1, color: '#d8cdb0' },
] },
] },
{ title: 'Energy', stats: [
{ ...shared['Power produced'], note: 'Electricity generated.' },
{ ...shared['Power per capita'], note: 'Electricity generated divided by residents.' },
{ ...shared['Renewable electricity'], note: 'Almost all of it from rivers.' },
{ ...shared['Energy use per capita'], note: 'All primary energy (power, heating, transport and industry), divided by residents.' },
shared['CO2 per capita'],
{ label: 'Top power source', value: 'Hydro, 78.8%', year: '2025', note: 'Gas supplies most of the rest.', confidence: 'official', source: { name: 'Our World in Data energy dataset (Ember, Energy Institute)', url: 'https://github.com/owid/energy-data' } },
{ label: 'Nuclear reactors', value: 'None', year: '2026', note: 'No nuclear power station has been built.', confidence: 'official', source: { name: 'Wikipedia: Energy in Georgia', url: 'https://en.wikipedia.org/wiki/Energy_in_Georgia_(country)' } },
{ ...shared['Power imports'], note: 'Imports peak in winter, when rivers run low.' },
], bars: [
{ ...sharedCharts['Where power comes from'], note: 'Share of electricity generated, by source.' },
] },
{ title: 'Great companies', companies: [
{ name: 'Lion Finance Group', initials: 'LF', color: '#e8622c', sector: 'Banking', figure: '€1.4 bn', figureLabel: 'revenue 2025', detail: 'Owner of Bank of Georgia and of Ameriabank in Armenia', note: `Revenue 4.3 billion lari, partly earned in Armenia. Bank revenue includes interest and is not like sales. ${FX}`, confidence: 'computed', source: LION, sourceName: 'Wikipedia: Lion Finance Group' },
{ name: 'TBC Bank Group', initials: 'TB', color: '#00a3e0', sector: 'Banking', figure: '€1.1 bn', figureLabel: 'revenue 2025', detail: 'One of the two large Georgian banks, also active in Uzbekistan', note: `Revenue 3.4 billion lari. Bank revenue includes interest and is not like sales. ${FX}`, confidence: 'computed', source: TBC, sourceName: 'Wikipedia: TBC Bank' },
], shareTitle: 'Their share of the economy', intro: 'Only firms with a checked yearly revenue are shown; large fuel and retail groups are missing.', bars: [
{ title: 'Who makes the business economy', confidence: 'official', note: 'No comparable official split by firm size was found.', segments: [] },
], stats: [
{ label: 'Top 5 firms', value: 'No comparable figure', note: 'Checked revenues for five firms were not found.', confidence: 'unavailable' },
{ label: 'Large firms', value: 'No comparable figure', note: 'No official share of output by firm size on a comparable basis was found.', confidence: 'unavailable' },
] },
];
