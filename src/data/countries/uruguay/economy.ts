import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const FX = 'Converted at 46.54 pesos per euro, the 2025 average used across this atlas.';
const OWID: Source = { name: 'Our World in Data energy dataset (Ember, Energy Institute)', url: 'https://github.com/owid/energy-data' };

export const economy: StatSection[] = [
{ title: 'Treasury', stats: [
{ ...shared['GDP'], note: 'World Bank figure in euros.' },
{ ...shared['GDP per capita'], note: 'GDP divided by population, in euros. Among the highest in Latin America.' },
{ ...shared['GDP growth'], note: 'Change in output after inflation.' },
{ ...shared['Unemployment'], note: 'International measure, 2025 average.' },
{ ...shared['Inflation'], note: 'Consumer prices, annual average.' },
{ ...shared['Exports'], note: 'Goods and services. Beef, wood pulp and soybeans lead.' },
{ ...shared['Public debt'], note: 'Government debt as counted by the IMF.' },
shared['Budget balance'],
{ label: 'Credit rating', value: 'BBB+', year: '2026', note: 'Investment grade, as rated by S&P.', confidence: 'official', source: { name: 'S&P Global Ratings, via Real Estate in Uruguay', url: 'https://www.realestate-in-uruguay.com/?p=95911' } },
{ label: 'Currency', value: 'Peso', note: `Many savings and large purchases are still counted in US dollars. ${FX}`, confidence: 'official', source: { name: 'Wikipedia: Economy of Uruguay', url: 'https://en.wikipedia.org/wiki/Economy_of_Uruguay' } },
] },
{ title: 'Spending', stats: [
{ ...shared['Military spending'], note: 'Includes pay and pensions.' },
{ ...shared['Education spending'], note: 'Public spending. State schooling is free, university included.' },
shared['Health spending'],
] },
{ title: 'Industry & trade', stats: [], bars: [
{ title: 'What it makes', pie: true, year: '2025', confidence: 'computed', source: { name: 'World Bank: value added by sector', url: 'https://data.worldbank.org/indicator/NV.IND.TOTL.ZS?locations=UY' }, note: 'Shares of gross value added, rescaled from World Bank shares of GDP. Other industry is mining, energy, water and building.', segments: [
{ label: 'Farming & fishing', value: 7.2, color: '#6f7a5a' },
{ label: 'Manufacturing', value: 11.3, color: '#8c3b2e' },
{ label: 'Mining, energy & building', value: 7.8, color: '#a8a27a' },
{ label: 'Services', value: 73.7, color: '#d8cdb0' },
] },
{ title: 'What it exports', pie: true, year: '2025', confidence: 'computed', source: { name: 'World Bank: shares of merchandise exports', url: 'https://data.worldbank.org/indicator/TX.VAL.FOOD.ZS.UN?locations=UY' }, note: 'Goods only; services are left out. Food includes beef, soybeans, dairy and rice.', segments: [
{ label: 'Food & drink', value: 70.0, color: '#6f7a5a' },
{ label: 'Manufactured goods', value: 14.9, color: '#4f6b7a' },
{ label: 'Timber & raw farm goods', value: 13.9, color: '#c98b3a' },
{ label: 'Oil, gas & fuels', value: 0.6, color: '#8c3b2e' },
{ label: 'Ores & metals', value: 0.4, color: '#a8a27a' },
{ label: 'Other goods', value: 0.2, color: '#d8cdb0' },
] },
] },
{ title: 'Energy', stats: [
{ ...shared['Power produced'], note: 'Electricity generated.' },
{ ...shared['Power per capita'], note: 'Electricity generated divided by residents.' },
{ ...shared['Renewable electricity'], note: 'One of the highest shares in the world.' },
{ ...shared['Energy use per capita'], note: 'All primary energy (power, heating, transport and industry), divided by residents.' },
shared['CO2 per capita'],
{ label: 'Top power source', value: 'Wind, 40.6%', year: '2025', note: 'Hydro is next with 27.2%, then bioenergy with 24.9%.', confidence: 'official', source: OWID },
{ label: 'Nuclear reactors', value: 'None', year: '2026', note: 'A 1997 law bans nuclear power.', confidence: 'official', source: { name: 'IMPO: Law 16.832', url: 'https://www.impo.com.uy/bases/leyes/16832-1997' } },
{ ...shared['Power imports'], note: 'Electricity crosses the borders with Argentina and Brazil.' },
], bars: [
{ ...sharedCharts['Where power comes from'], note: 'Share of electricity generated, by source.' },
] },
{ title: 'Great companies', companies: [
{ name: 'Antel', initials: 'AN', color: '#1f5fa8', sector: 'Telecoms', figure: '€1.0 bn', figureLabel: 'revenue 2023', detail: 'The state telephone and internet company', note: 'Revenue 1.1 billion US dollars. Converted at 1.08 US dollars per euro.', confidence: 'computed', source: { name: 'Wikipedia: ANTEL', url: 'https://en.wikipedia.org/wiki/ANTEL' }, sourceName: 'Wikipedia: ANTEL' },
{ name: 'dLocal', initials: 'DL', color: '#00845a', sector: 'Payments', figure: '€964 m', figureLabel: 'revenue 2025', detail: 'Handles online payments in emerging markets', note: 'Revenue 1.09 billion US dollars, mostly earned abroad. Converted at 1.13 US dollars per euro.', confidence: 'computed', source: { name: 'Wikipedia: dLocal', url: 'https://en.wikipedia.org/wiki/DLocal' }, sourceName: 'dLocal annual report, via Wikipedia' },
], shareTitle: 'Their share of the economy', intro: 'The state fuel company ANCAP and power company UTE are among the biggest firms, but their revenue is not shown because no published total could be checked.', bars: [
{ title: 'Who makes the business economy', confidence: 'official', note: 'No comparable official split by firm size was found.', segments: [] },
], stats: [
{ label: 'Top 5 firms', value: 'No comparable figure', note: 'Revenue for some of the largest firms could not be checked, so no total is given.', confidence: 'unavailable' },
{ label: 'Large firms', value: 'No comparable figure', note: 'No official share of output by firm size on a comparable basis was found.', confidence: 'unavailable' },
] },
];
