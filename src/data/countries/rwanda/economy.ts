import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const FB: Source = { name: 'CIA World Factbook: Rwanda', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/rw.json' };
const FX: Source = { name: 'exchange-rates.org: euro to Rwandan franc', url: 'https://www.exchange-rates.org/converter/eur-rwf' };

export const economy: StatSection[] = [
{ title: 'Treasury', stats: [
{ ...shared['GDP'], note: 'World Bank figure in euros.' },
{ ...shared['GDP per capita'], note: 'GDP divided by population, in euros.' },
{ ...shared['GDP growth'], note: 'Change in output after inflation. One of the faster rates in Africa.' },
{ ...shared['Unemployment'], note: 'International measure. Many people who farm mainly for their own use are not counted as employed.' },
{ ...shared['Inflation'], note: 'Consumer prices, annual average.' },
{ ...shared['Exports'], note: 'Goods and services. Gold, ores, coffee and tea lead the goods.' },
{ ...shared['Public debt'], note: 'Much of it is cheap long-term lending from development banks.' },
shared['Budget balance'],
{ label: 'Credit rating', value: 'B+', year: '2026', note: 'Fitch, affirmed in March 2026 with a stable outlook. Below investment grade.', confidence: 'official', source: { name: 'AllAfrica: Fitch affirms Rwanda', url: 'https://allafrica.com/stories/202603230019.html' } },
{ label: 'Currency', value: 'Rwandan franc', note: 'About 1,581 francs to the euro in late December 2026.', confidence: 'official', source: FX },
] },
{ title: 'Spending', stats: [
{ ...shared['Military spending'], note: 'Rwanda also sends troops and police on peace missions abroad.' },
{ ...shared['Education spending'], note: 'Public spending on schools and universities.' },
{ ...shared['Health spending'], note: 'Public and private together. Most people belong to a community health insurance scheme.' },
] },
{ title: 'Industry & trade', stats: [], bars: [
{ title: 'What it makes', pie: true, year: '2024', confidence: 'computed', source: FB, note: 'Shares of output by sector, rescaled to 100%. Industry includes mining, factories, energy and building.', segments: [
{ label: 'Farming & fishing', value: 26.4, color: '#6f7a5a' },
{ label: 'Industry & building', value: 22.5, color: '#8c3b2e' },
{ label: 'Services', value: 51.1, color: '#d8cdb0' },
] },
{ title: 'What it exports', confidence: 'official', source: FB, note: 'No comparable split by type of goods was found. The main goods are gold, rare earth ores, coffee, tea and tin ores.', segments: [] },
] },
{ title: 'Energy', stats: [
{ ...shared['Power produced'], note: 'Electricity generated.' },
{ ...shared['Power per capita'], note: 'Electricity generated divided by residents. Very low by world standards.' },
{ ...shared['Renewable electricity'], note: 'Mostly hydro, with a little solar.' },
{ ...shared['Energy use per capita'], note: 'Primary energy divided by residents. Home cooking with wood and charcoal is largely left out.' },
shared['CO2 per capita'],
{ label: 'Top power source', value: 'Hydro, 46%', year: '2024', note: 'Gas, much of it methane from Lake Kivu, is next.', confidence: 'official', source: { name: 'Our World in Data energy dataset (Ember, Energy Institute)', url: 'https://github.com/owid/energy-data' } },
{ label: 'Nuclear reactors', value: 'None', year: '2026', note: 'The government has announced plans to build small reactors.', confidence: 'official', source: { name: 'World Nuclear Association: emerging nuclear countries', url: 'https://world-nuclear.org/information-library/country-profiles/others/emerging-nuclear-energy-countries' } },
{ ...shared['Power imports'], note: 'Bought from neighbouring countries over shared lines.' },
], bars: [
{ ...sharedCharts['Where power comes from'], note: 'Share of electricity generated, by source.' },
] },
{ title: 'Great companies', companies: [], shareTitle: 'Their share of the economy', intro: 'Well-known firms include MTN Rwanda, BK Group and Bralirwa. Their published revenue could not be read, so no ranking is shown.', bars: [
{ title: 'Who makes the business economy', confidence: 'official', note: 'No comparable official split by firm size was found.', segments: [] },
], stats: [
{ label: 'Top 5 firms', value: 'No comparable figure', note: 'Revenue for the five largest firms could not be gathered on one basis.', confidence: 'unavailable' },
{ label: 'Large firms', value: 'No comparable figure', note: 'No official share of output by firm size on a comparable basis was found.', confidence: 'unavailable' },
] },
];
