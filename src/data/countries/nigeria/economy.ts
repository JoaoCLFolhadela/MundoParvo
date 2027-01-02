import type { StatSection, Source, Company } from '../../types';
import { shared, sharedCharts } from './shared';

const FX = 'Converted at 1,715.68 naira per euro, the 2025 average.';
const OWID: Source = { name: 'Our World in Data energy dataset (Ember, Energy Institute)', url: 'https://github.com/owid/energy-data' };
const NMX: Source = { name: 'Nairametrics: largest companies by revenue', url: 'https://nairametrics.com/2025/11/18/nmx-100-see-nigerias-top-10-largest-companies-by-revenue/' };

const firm = (name: string, initials: string, color: string, sector: string, figure: string, year: string, detail: string, naira: string, source: Source, sourceName: string): Company => ({
  name, initials, color, sector, figure, figureLabel: `revenue ${year}`, detail, note: `Revenue ${naira} naira. ${FX}`, confidence: 'computed', source, sourceName,
});

export const economy: StatSection[] = [
{ title: 'Treasury', stats: [
{ ...shared['GDP'], note: 'World Bank figure in euros. The size of the economy was recalculated in 2025 with a newer base year.' },
{ ...shared['GDP per capita'], note: 'GDP divided by population. The fall of the naira cut the figure in euros.' },
{ ...shared['GDP growth'], note: 'Change in output after inflation.' },
{ ...shared['Unemployment'], note: 'International measure. It is low because most people work in informal or small jobs.' },
{ ...shared['Inflation'], note: 'Consumer prices, annual average.' },
{ label: 'Exports', value: 'No comparable figure', note: 'No recent figure for goods and services as a share of GDP.', confidence: 'unavailable', source: { name: 'World Bank', url: 'https://data.worldbank.org/indicator/NE.EXP.GNFS.ZS?locations=NG' }, year: '2025' },
{ ...shared['Public debt'], note: 'Interest takes a large share of government revenue.' },
shared['Budget balance'],
{ label: 'Credit rating', value: 'B', year: '2026', note: 'Below investment grade. S&P raised it from B− in May 2026.', confidence: 'official', source: { name: 'S&P Global Ratings, via Nairametrics', url: 'https://nairametrics.com/2026/05/16/sp-upgrades-nigerias-credit-rating-to-b-on-tinubu-reforms-fx-gains/' } },
{ label: 'Currency', value: 'Naira', note: `Divided into 100 kobo, it replaced the pound in 1973. It lost much of its value after being freed in 2023. ${FX}`, confidence: 'official', source: { name: 'Wikipedia: Nigerian naira', url: 'https://en.wikipedia.org/wiki/Nigerian_naira' } },
] },
{ title: 'Spending', stats: [
{ ...shared['Military spending'], note: 'The army is fighting armed groups in several regions.' },
{ ...shared['Education spending'], note: 'Public spending as reported to the series; state budgets may be only partly counted.' },
{ ...shared['Health spending'], note: 'Public and private together. Most is paid by patients out of pocket.' },
] },
{ title: 'Industry & trade', stats: [], bars: [
{ title: 'What it makes', pie: true, year: '2025', confidence: 'computed', source: { name: 'World Bank: value added by sector', url: 'https://data.worldbank.org/indicator/NV.IND.TOTL.ZS?locations=NG' }, note: 'Shares of gross value added, rescaled from World Bank shares of GDP. Other industry is mining, oil and gas, energy and building.', segments: [
{ label: 'Farming & fishing', value: 23.5, color: '#6f7a5a' },
{ label: 'Manufacturing', value: 8.5, color: '#8c3b2e' },
{ label: 'Mining, energy & building', value: 8.4, color: '#a8a27a' },
{ label: 'Services', value: 59.6, color: '#d8cdb0' },
] },
{ title: 'What it exports', pie: true, year: '2025', confidence: 'computed', source: { name: 'World Bank: shares of merchandise exports', url: 'https://data.worldbank.org/indicator/TX.VAL.FUEL.ZS.UN?locations=NG' }, note: 'Goods only; services are left out.', segments: [
{ label: 'Oil, gas & fuels', value: 85.9, color: '#8c3b2e' },
{ label: 'Food & drink', value: 6.4, color: '#6f7a5a' },
{ label: 'Manufactured goods', value: 6.1, color: '#4f6b7a' },
{ label: 'Ores & metals', value: 0.9, color: '#a8a27a' },
{ label: 'Timber & raw farm goods', value: 0.3, color: '#c98b3a' },
{ label: 'Other goods', value: 0.4, color: '#d8cdb0' },
] },
] },
{ title: 'Energy', stats: [
{ ...shared['Power produced'], note: 'Grid electricity. Many homes and firms also run their own generators.' },
{ ...shared['Power per capita'], note: 'Among the lowest in the world for a country of its size.' },
{ ...shared['Renewable electricity'], note: 'Almost all of it from dams.' },
{ ...shared['Energy use per capita'], note: 'All primary energy, divided by residents.' },
shared['CO2 per capita'],
{ label: 'Top power source', value: 'Gas, 68.7%', year: '2025', note: 'Hydro supplies nearly all the rest.', confidence: 'official', source: OWID },
{ label: 'Nuclear reactors', value: 'None', year: '2026', note: 'No power reactor is operating.', confidence: 'official', source: OWID },
{ ...shared['Power imports'], note: 'Power is sold to neighbours such as Niger, Benin and Togo.' },
], bars: [
{ ...sharedCharts['Where power comes from'], note: 'Share of electricity generated, by source.' },
] },
{ title: 'Great companies', companies: [
firm('NNPC', 'NN', '#1f7a4d', 'Oil and gas', '€20.1 bn', '2025', 'State-owned oil company', '34.5 trillion', { name: 'Nairametrics: NNPC revenue in 2025', url: 'https://nairametrics.com/2026/10/01/crude-oil-generated-74-of-nnpcs-n34-5-trillion-revenue-in-2025/' }, 'Nairametrics'),
firm('Nigeria LNG', 'LNG', '#00736f', 'Liquefied gas', '€3.1 bn', '2023', 'Gas exporter part-owned by the state', '5.29 trillion', NMX, 'Nairametrics'),
firm('MTN Nigeria', 'MTN', '#c9a400', 'Telecoms', '€3.0 bn', '2025', 'The largest mobile network', '5.2 trillion', { name: 'ThisDay: MTN Nigeria 2025 results', url: 'https://www.thisdaylive.com/2026/02/28/mtn-posts-n5-2trn-revenue-in-2025-full-year-reaffirms-position-as-nigerias-biggest-non-oil-taxpayer' }, 'ThisDay'),
firm('Access Holdings', 'AH', '#e86e25', 'Banking', '€2.8 bn', '2024', 'Banking group active across Africa', '4.88 trillion', NMX, 'Nairametrics'),
firm('Dangote Cement', 'DC', '#b23a2e', 'Building materials', '€2.1 bn', '2024', 'Africa’s largest cement maker', '3.58 trillion', { name: 'Wikipedia: Dangote Cement', url: 'https://en.wikipedia.org/wiki/Dangote_Cement' }, 'Wikipedia: Dangote Cement'),
], shareTitle: 'Their share of the economy', intro: 'How much of the economy the biggest firms account for. Sales are not value added.', bars: [
{ title: 'Who makes the business economy', confidence: 'official', note: 'No comparable official split by firm size was found.', segments: [] },
], stats: [
{ label: 'Top 5 firms', value: '12% of GDP', year: '2025', note: 'Revenue of NNPC, Nigeria LNG, MTN Nigeria, Access Holdings and Dangote Cement, about €31 billion, divided by 2025 GDP. The newest year differs by firm. Private firms that publish no accounts are left out.', confidence: 'computed', source: { name: 'Company results (see each card); GDP from World Bank', url: 'https://data.worldbank.org/indicator/NY.GDP.MKTP.CD' } },
{ label: 'Large firms', value: 'No comparable figure', note: 'No official share of output by firm size on a comparable basis was found.', confidence: 'unavailable' },
] },
];
