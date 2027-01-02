import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const FB: Source = { name: 'CIA World Factbook: Syria', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/sy.json' };
const OWID: Source = { name: 'Our World in Data energy dataset (Ember, Energy Institute)', url: 'https://github.com/owid/energy-data' };

export const economy: StatSection[] = [
{ title: 'Treasury', stats: [
{ ...shared['GDP'], note: 'World Bank figure in euros. War and sanctions shrank the economy to a fraction of its size in 2010.' },
{ ...shared['GDP per capita'], note: 'GDP divided by population, in euros.' },
{ ...shared['GDP growth'], note: 'Change in output after inflation. The newest measured year.' },
{ ...shared['Unemployment'], note: 'International measure, modelled.' },
{ ...shared['Inflation'], note: 'The newest World Bank figure. Prices rose far faster in the years after.' },
{ ...shared['Exports'], note: 'Goods and services. Turkey was the largest buyer of goods in 2023.' },
{ ...shared['Public debt'], note: 'The last figure reported before the war.' },
{ ...shared['Budget balance'], note: 'The last figure reported before the war.' },
{ label: 'Credit rating', value: 'Not rated', year: '2026', note: 'S&P publishes no rating for Syria.', confidence: 'estimate', source: { name: 'S&P Global Ratings', url: 'https://www.spglobal.com/ratings/' } },
{ label: 'Currency', value: 'Syrian pound', note: 'A new pound, worth 100 old ones, came in during 2026. About 152 new pounds to the euro at the official rate; the street rate was weaker in December 2026.', confidence: 'computed', source: { name: 'Euronews: a year after Syria cut two zeros', url: 'https://euronews.com/2026/12/24/year-after-syria-cuts-two-zeros-new-pound-weakens-as-inflation-hits-38' } },
] },
{ title: 'Spending', stats: [
shared['Military spending'],
shared['Education spending'],
shared['Health spending'],
] },
{ title: 'Industry & trade', stats: [], bars: [
{ title: 'What it makes', pie: true, year: '2022', confidence: 'estimate', source: FB, note: 'Shares of output by sector.', segments: [
{ label: 'Farming & fishing', value: 43.1, color: '#6f7a5a' },
{ label: 'Industry & building', value: 12.0, color: '#8c3b2e' },
{ label: 'Services', value: 44.9, color: '#d8cdb0' },
] },
{ title: 'What it exports', confidence: 'official', note: 'No recent reliable split of goods exports was found. Farm produce, olive oil, phosphates and textiles are among the main goods.', segments: [] },
] },
{ title: 'Energy', stats: [
{ ...shared['Power produced'], note: 'Electricity generated. War damage and fuel shortages left long daily cuts.' },
{ ...shared['Power per capita'], note: 'Electricity generated divided by residents.' },
{ ...shared['Renewable electricity'], note: 'Mostly hydro from dams on the Euphrates.' },
{ ...shared['Energy use per capita'], note: 'All primary energy (power, heating, transport and industry), divided by residents.' },
shared['CO2 per capita'],
{ label: 'Top power source', value: 'Gas, 52.3%', year: '2024', note: 'Oil is next with 44.2%.', confidence: 'official', source: OWID },
{ label: 'Nuclear reactors', value: 'None', year: '2026', note: 'Syria has no power reactor.', confidence: 'official', source: FB },
{ ...shared['Power imports'] },
], bars: [
{ ...sharedCharts['Where power comes from'], note: 'Share of electricity generated, by source.' },
] },
{ title: 'Great companies', companies: [], shareTitle: 'Their share of the economy', intro: 'No large Syrian firm with a recent, comparable published revenue was found.', bars: [
{ title: 'Who makes the business economy', confidence: 'official', note: 'No official split by firm size was found.', segments: [] },
], stats: [
{ label: 'Top 5 firms', value: 'No comparable figure', note: 'Recent company revenues are not published in a comparable form.', confidence: 'unavailable' },
{ label: 'Large firms', value: 'No comparable figure', note: 'No official share of output by firm size was found.', confidence: 'unavailable' },
] },
];
