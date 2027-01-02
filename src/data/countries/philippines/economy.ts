import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const FX = 'Converted at 64.98 pesos per euro, the 2025 average used across this atlas.';
const USD = 'Converted at 1.13 US dollars per euro.';
const FORTUNE: Source = { name: 'Manila Bulletin: Fortune Southeast Asia 500, 2026', url: 'https://mb.com.ph/2026/06/16/42-philippine-companies-landed-on-fortunes-elite-southeast-asia-500-list' };

export const economy: StatSection[] = [
{ title: 'Treasury', stats: [
{ ...shared['GDP'], note: 'World Bank figure in euros.' },
{ ...shared['GDP per capita'], note: 'GDP divided by population, in euros. The capital region is far richer than most provinces.' },
{ ...shared['GDP growth'], note: 'Change in output after inflation.' },
{ ...shared['Unemployment'], note: 'International measure. Many people work fewer hours than they would like, or informally.' },
{ ...shared['Inflation'], note: 'Consumer prices, annual average.' },
{ ...shared['Exports'], note: 'Goods and services. Electronic parts lead the goods, and call centres the services.' },
{ ...shared['Public debt'], note: 'IMF figure for all levels of government.' },
shared['Budget balance'],
{ label: 'Credit rating', value: 'BBB+', year: '2026', note: 'S&P Global, with a stable outlook from April 2026. Fitch and Moody’s rate it one step lower.', confidence: 'official', source: { name: 'Manila Bulletin: S&P outlook', url: 'https://mb.com.ph/2026/04/09/bsp-vows-vigilance-after-sp-trims-philippines-outlook-to-stable' } },
{ label: 'Currency', value: 'Philippine peso', note: `Issued by the Bangko Sentral ng Pilipinas. ${FX}`, confidence: 'official', source: { name: 'Bangko Sentral ng Pilipinas', url: 'https://www.bsp.gov.ph/' } },
] },
{ title: 'Spending', stats: [
{ ...shared['Military spending'], note: 'Rising with tension in the South China Sea.' },
{ ...shared['Education spending'], note: 'Public spending on schools and universities.' },
{ ...shared['Health spending'], note: 'Public and private together. Families pay a large part themselves.' },
] },
{ title: 'Industry & trade', stats: [], bars: [
{ title: 'What it makes', pie: true, year: '2025', confidence: 'computed', source: { name: 'World Bank: value added by sector', url: 'https://data.worldbank.org/indicator/NV.IND.TOTL.ZS?locations=PH' }, note: 'Shares of output by sector. Other industry is building, power and mining.', segments: [
{ label: 'Farming & fishing', value: 8.6, color: '#6f7a5a' },
{ label: 'Manufacturing', value: 15.3, color: '#8c3b2e' },
{ label: 'Mining, energy & building', value: 11.7, color: '#a8a27a' },
{ label: 'Services', value: 64.4, color: '#d8cdb0' },
] },
{ title: 'What it exports', pie: true, year: '2025', confidence: 'computed', source: { name: 'World Bank: shares of merchandise exports', url: 'https://data.worldbank.org/indicator/TX.VAL.MANF.ZS.UN?locations=PH' }, note: 'Goods only; services are left out.', segments: [
{ label: 'Manufactured goods', value: 76.5, color: '#4f6b7a' },
{ label: 'Food & drink', value: 10.8, color: '#6f7a5a' },
{ label: 'Ores & metals', value: 7.5, color: '#a8a27a' },
{ label: 'Oil, gas & fuels', value: 1.0, color: '#8c3b2e' },
{ label: 'Timber & raw farm goods', value: 1.0, color: '#c98b3a' },
{ label: 'Other goods', value: 3.2, color: '#d8cdb0' },
] },
] },
{ title: 'Energy', stats: [
{ ...shared['Power produced'], note: 'Electricity generated.' },
{ ...shared['Power per capita'], note: 'Electricity generated divided by residents.' },
{ ...shared['Renewable electricity'], note: 'Hydro and underground heat lead; solar and wind are growing.' },
{ ...shared['Energy use per capita'], note: 'All primary energy (power, heating, transport and industry), divided by residents.' },
shared['CO2 per capita'],
{ label: 'Top power source', value: 'Coal, 58.7%', year: '2025', note: 'Gas comes next, then hydro.', confidence: 'official', source: sharedCharts['Where power comes from'].source },
{ label: 'Nuclear reactors', value: 'None', year: '2026', note: 'A plant was built at Bataan in the 1980s but never switched on.', confidence: 'official', source: { name: 'Wikipedia: Bataan Nuclear Power Plant', url: 'https://en.wikipedia.org/wiki/Bataan_Nuclear_Power_Plant' } },
{ ...shared['Power imports'], note: 'The islands have no power lines to other countries.' },
], bars: [
{ ...sharedCharts['Where power comes from'], note: 'Share of electricity generated, by source.' },
] },
{ title: 'Great companies', companies: [
{ name: 'San Miguel', initials: 'SM', color: '#b23a2e', sector: 'Food, drink, power and roads', figure: '€22.9 bn', figureLabel: 'revenue 2025', detail: 'Began as a Manila brewery in 1890', note: `The list shows it under its parent, Top Frontier, with 25.89 billion US dollars. ${USD}`, confidence: 'computed', source: FORTUNE, sourceName: 'Fortune, via Manila Bulletin' },
{ name: 'SM Investments', initials: 'SI', color: '#1f4e8c', sector: 'Malls, shops and banking', figure: '€10.5 bn', figureLabel: 'revenue 2025', detail: 'Group founded by Henry Sy, who started with a shoe shop', note: `Revenue 11.85 billion US dollars. ${USD}`, confidence: 'computed', source: FORTUNE, sourceName: 'Fortune, via Manila Bulletin' },
{ name: 'Meralco', initials: 'ME', color: '#e86e25', sector: 'Electricity', figure: '€7.7 bn', figureLabel: 'revenue 2025', detail: 'Supplies power to Metro Manila and nearby provinces', note: `Revenue 8.65 billion US dollars. ${USD}`, confidence: 'computed', source: FORTUNE, sourceName: 'Fortune, via Manila Bulletin' },
{ name: 'Ayala Corporation', initials: 'AY', color: '#00736f', sector: 'Property, banking and telecoms', figure: '€5.9 bn', figureLabel: 'revenue 2025', detail: 'One of the oldest business houses, dating from 1834', note: `Revenue 6.67 billion US dollars. ${USD}`, confidence: 'computed', source: FORTUNE, sourceName: 'Fortune, via Manila Bulletin' },
{ name: 'BDO Unibank', initials: 'BD', color: '#254aa5', sector: 'Banking', figure: '€5.8 bn', figureLabel: 'revenue 2025', detail: 'The country’s largest bank by assets', note: `Revenue 6.6 billion US dollars. Bank revenue includes interest and is not like sales. ${USD}`, confidence: 'computed', source: FORTUNE, sourceName: 'Fortune, via Manila Bulletin' },
], shareTitle: 'Their share of the economy', intro: 'A few family-led groups reach into much of daily life. Sales are not value added.', bars: [
{ title: 'Who makes the business economy', confidence: 'official', note: 'No comparable official split by firm size was found.', segments: [] },
], stats: [
{ label: 'Top 5 firms', value: '12% of GDP', year: '2025', note: 'Revenue of San Miguel, SM, Meralco, Ayala and BDO, about €53 billion, set against GDP. Sales are not value added.', confidence: 'computed', source: FORTUNE },
{ label: 'Large firms', value: 'No comparable figure', note: 'No official share of output by firm size on a comparable basis was found.', confidence: 'unavailable' },
] },
];
