import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const FB: Source = { name: 'CIA World Factbook: Yemen', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/ym.json' };
const OWID: Source = { name: 'Our World in Data energy dataset (Ember, Energy Institute)', url: 'https://github.com/owid/energy-data' };

export const economy: StatSection[] = [
{ title: 'Treasury', stats: [
{ ...shared['GDP'], note: 'The last World Bank figure. War has disrupted the national accounts since.' },
{ ...shared['GDP per capita'], note: 'GDP divided by population. Among the lowest in the Middle East.' },
{ ...shared['GDP growth'], note: 'After years of steep falls at the start of the war.' },
{ ...shared['Unemployment'], note: 'A modelled international figure.' },
{ ...shared['Inflation'], note: 'The last World Bank figure, from before the war. Prices have risen sharply since.' },
{ ...shared['Exports'], note: 'Oil exports have largely stopped during the war.' },
{ label: 'Public debt', value: 'No comparable figure', note: 'No recent figure. The last one, for 2016, was about two thirds of GDP.', confidence: 'unavailable' },
shared['Budget balance'],
{ label: 'Credit rating', value: 'Not rated', note: 'The major agencies give the country no rating.', confidence: 'official' },
{ label: 'Currency', value: 'Yemeni rial', note: 'War split the rial in two. Government and Houthi areas have their own central banks and very different exchange rates. In April 2026 a US dollar bought about 1,560 rials in government areas.', confidence: 'estimate', source: { name: 'Al Jazeera, April 2026', url: 'https://aljazeera.com/features/2026/4/8/yemens-teachers-pushed-to-the-brink-as-salaries-collapse' } },
] },
{ title: 'Spending', stats: [
{ ...shared['Military spending'], note: 'No recent figure; the last one dates from 2014.' },
{ ...shared['Education spending'], note: 'No recent figure; the last one dates from 2008.' },
{ ...shared['Health spending'], note: 'Public and private together. Much care depends on foreign aid.' },
] },
{ title: 'Industry & trade', stats: [], bars: [
{ title: 'What it makes', pie: true, year: '2018', confidence: 'computed', source: FB, note: 'Shares of output by sector, rescaled to add up to the whole. Industry includes oil.', segments: [
{ label: 'Farming & fishing', value: 29.9, color: '#6f7a5a' },
{ label: 'Industry', value: 26.5, color: '#a8a27a' },
{ label: 'Services', value: 43.6, color: '#d8cdb0' },
] },
{ title: 'What it exports', year: '2023', confidence: 'official', source: FB, note: 'No recent breakdown by group. The main goods were gold, fish, scrap iron, shellfish and industrial chemicals.', segments: [] },
] },
{ title: 'Energy', stats: [
{ ...shared['Power produced'], note: 'Electricity generated. War has badly damaged the grid.' },
{ ...shared['Power per capita'], note: 'Electricity generated divided by residents.' },
{ ...shared['Renewable electricity'], note: 'Almost all solar, much of it on homes, farms and clinics.' },
{ ...shared['Energy use per capita'], note: 'All primary energy, divided by residents.' },
shared['CO2 per capita'],
{ label: 'Top power source', value: 'Oil, 87.6%', year: '2024', note: 'Solar is next with 11.2%.', confidence: 'official', source: OWID },
{ label: 'Nuclear reactors', value: 'None', year: '2026', confidence: 'official', source: { name: 'World Nuclear Association', url: 'https://world-nuclear.org/' } },
{ ...shared['Power imports'], note: 'The grid is not linked to its neighbours.' },
], bars: [
{ ...sharedCharts['Where power comes from'], note: 'Share of electricity generated, by source.' },
] },
{ title: 'Great companies', companies: [], shareTitle: 'Their share of the economy', intro: 'Large family groups, such as Hayel Saeed Anam, and telecom firms lead business, but none has a published yearly revenue that can be ranked.', bars: [
{ title: 'Who makes the business economy', confidence: 'official', note: 'No official split by firm size was found.', segments: [] },
], stats: [
{ label: 'Top 5 firms', value: 'No comparable figure', note: 'The biggest firms do not publish their revenue.', confidence: 'unavailable' },
{ label: 'Large firms', value: 'No comparable figure', note: 'No official share of output by firm size was found.', confidence: 'unavailable' },
] },
];
