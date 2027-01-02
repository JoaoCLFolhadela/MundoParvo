import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const FX = 'Converted at 4,006 tugriks per euro, the 2025 average.';
const USD = 'Converted at 1.13 US dollars per euro.';
const OWID: Source = { name: 'Our World in Data energy dataset (Ember, Energy Institute)', url: 'https://github.com/owid/energy-data' };

export const economy: StatSection[] = [
{ title: 'Treasury', stats: [
{ ...shared['GDP'], note: 'World Bank figure in euros. Mining drives much of it.' },
{ ...shared['GDP per capita'], note: 'GDP divided by population, in euros.' },
{ ...shared['GDP growth'], note: 'Change in output after inflation.' },
{ ...shared['Unemployment'], note: 'International measure.' },
{ ...shared['Inflation'], note: 'Consumer prices, annual average.' },
{ ...shared['Exports'], note: 'Goods and services. Most goods go to China.' },
{ ...shared['Public debt'], note: 'Government debt, as the IMF counts it.' },
{ ...shared['Budget balance'], note: 'A positive figure means the government took in more than it spent.' },
{ label: 'Credit rating', value: 'BB−', year: '2025', note: 'S&P, raised from B+, with a stable outlook. Below investment grade.', confidence: 'official', source: { name: 'Investing.com: Mongolia upgraded by S&P', url: 'https://ng.investing.com/news/world-news/mongolia-upgraded-to-bb-by-sp-on-fiscal-strength-and-growth-93CH-2174906' } },
{ label: 'Currency', value: 'Tugrik', note: `Also written tögrög. ${FX}`, confidence: 'official', source: { name: 'World Bank: official exchange rate', url: 'https://data.worldbank.org/indicator/PA.NUS.FCRF?locations=MN' } },
] },
{ title: 'Spending', stats: [
{ ...shared['Military spending'], note: 'A small force for a very large land.' },
{ ...shared['Education spending'], note: 'Public spending on schools and universities.' },
{ ...shared['Health spending'], note: 'Public and private together.' },
] },
{ title: 'Industry & trade', stats: [], bars: [
{ title: 'What it makes', pie: true, year: '2025', confidence: 'computed', source: { name: 'World Bank: value added by sector', url: 'https://data.worldbank.org/indicator/NV.IND.TOTL.ZS?locations=MN' }, note: 'Shares of gross value added, rescaled from World Bank shares of GDP. Other industry is mostly mining, with energy and building.', segments: [
{ label: 'Farming & fishing', value: 9.9, color: '#6f7a5a' },
{ label: 'Manufacturing', value: 6.5, color: '#8c3b2e' },
{ label: 'Mining, energy & building', value: 34.6, color: '#a8a27a' },
{ label: 'Services', value: 49.0, color: '#d8cdb0' },
] },
{ title: 'What it exports', pie: true, year: '2023', confidence: 'computed', source: { name: 'World Bank: shares of merchandise exports', url: 'https://data.worldbank.org/indicator/TX.VAL.FUEL.ZS.UN?locations=MN' }, note: 'Goods only. Fuel is mostly coal; other goods include gold.', segments: [
{ label: 'Oil, gas & fuels', value: 61.1, color: '#8c3b2e' },
{ label: 'Ores & metals', value: 26.3, color: '#a8a27a' },
{ label: 'Food & drink', value: 3.3, color: '#6f7a5a' },
{ label: 'Timber & raw farm goods', value: 2.7, color: '#c98b3a' },
{ label: 'Manufactured goods', value: 1.7, color: '#4f6b7a' },
{ label: 'Other goods', value: 4.9, color: '#d8cdb0' },
] },
] },
{ title: 'Energy', stats: [
{ ...shared['Power produced'], note: 'Electricity generated.' },
{ ...shared['Power per capita'], note: 'Electricity generated divided by residents.' },
{ ...shared['Renewable electricity'], note: 'Mostly wind and sun.' },
{ ...shared['Energy use per capita'], note: 'All primary energy, divided by residents. Long, very cold winters push it up.' },
shared['CO2 per capita'],
{ label: 'Top power source', value: 'Coal, 85.8%', year: '2025', note: 'Oil is next with 5.9%, then wind with 5.6%.', confidence: 'official', source: OWID },
{ label: 'Nuclear reactors', value: 'None', year: '2026', confidence: 'official', source: OWID },
{ ...shared['Power imports'], note: 'Bought from neighbouring grids to cover peak demand.' },
], bars: [
{ ...sharedCharts['Where power comes from'], note: 'Share of electricity generated, by source.' },
] },
{ title: 'Great companies', companies: [
{ name: 'Oyu Tolgoi', initials: 'OT', color: '#b06a2c', sector: 'Copper and gold mining', figure: '€4.4 bn', figureLabel: 'revenue 2025', detail: 'Huge Gobi mine, 66% held through Rio Tinto and 34% by the state', note: `Revenue 4,992 million US dollars. ${USD}`, confidence: 'computed', source: { name: 'Rio Tinto: 2025 annual results', url: 'https://www.riotinto.com/-/media/content/documents/invest/financial-news-and-performance/results/2025/2025-annual-results.pdf' }, sourceName: 'Rio Tinto' },
{ name: 'Mongolian Mining Corporation', initials: 'MM', color: '#2f2b28', sector: 'Coking coal', figure: '€729 m', figureLabel: 'revenue 2025', detail: 'Private miner listed in Hong Kong', note: `Revenue 823.4 million US dollars. ${USD}`, confidence: 'computed', source: { name: 'Mongolian Mining Corporation: 2025 results', url: 'https://www.hkexnews.hk/listedco/listconews/sehk/2026/0317/2026031700348.pdf' }, sourceName: 'MMC results' },
], shareTitle: 'Their share of the economy', intro: 'Two large firms with published yearly revenue. State miners such as Erdenes Tavan Tolgoi are also big, but no full-year revenue was found.', bars: [
{ title: 'Who makes the business economy', confidence: 'official', note: 'No comparable official split by firm size was found.', segments: [] },
], stats: [
{ label: 'Top 5 firms', value: 'No comparable figure', note: 'Yearly revenue was not found for enough of the largest firms.', confidence: 'unavailable' },
{ label: 'Large firms', value: 'No comparable figure', note: 'No official share of output by firm size was found.', confidence: 'unavailable' },
] },
];
