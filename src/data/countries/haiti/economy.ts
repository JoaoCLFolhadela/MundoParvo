import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const FB: Source = { name: 'CIA World Factbook: Haiti', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/ha.json' };

export const economy: StatSection[] = [
{ title: 'Treasury', stats: [
{ ...shared['GDP'], note: 'World Bank figure in euros.' },
{ ...shared['GDP per capita'], note: 'GDP divided by population. The lowest in Latin America and the Caribbean.' },
{ ...shared['GDP growth'], note: 'Change in output after inflation. Gang violence has disrupted business.' },
{ ...shared['Unemployment'], note: 'International modelled measure. Much work is informal.' },
{ ...shared['Inflation'], note: 'Consumer prices, annual average.' },
{ ...shared['Exports'], note: 'Goods and services. The United States is by far the largest buyer.' },
{ ...shared['Public debt'], note: 'IMF figure.' },
shared['Budget balance'],
{ label: 'Credit rating', value: 'Not rated', year: '2026', note: 'The three large rating agencies publish no grade for Haiti.', confidence: 'official' },
{ label: 'Currency', value: 'Gourde', note: 'Prices are often quoted in “Haitian dollars”, an old unit of five gourdes. Converted at about 148 gourdes per euro (2025).', confidence: 'official', source: FB },
] },
{ title: 'Spending', stats: [
{ ...shared['Military spending'], note: 'The army was disbanded in 1995 and has been rebuilt on a small scale since 2017.' },
{ ...shared['Education spending'], note: 'Public spending. Most pupils attend private schools.' },
{ ...shared['Health spending'], note: 'Public and private together.' },
] },
{ title: 'Industry & trade', stats: [], bars: [
{ title: 'What it makes', pie: true, year: '2024', confidence: 'computed', source: FB, note: 'CIA World Factbook sector shares, rescaled to add to 100. Industry includes manufacturing and building.', segments: [
{ label: 'Farming & fishing', value: 16.3, color: '#6f7a5a' },
{ label: 'Industry & building', value: 34.2, color: '#8c3b2e' },
{ label: 'Services', value: 49.5, color: '#d8cdb0' },
] },
{ title: 'What it exports', confidence: 'official', note: 'No comparable breakdown by kind of goods was found. Clothing leads by a wide margin, then essential oils and scrap metal.', segments: [] },
] },
{ title: 'Energy', stats: [
{ ...shared['Power produced'], note: 'Electricity generated.' },
{ ...shared['Power per capita'], note: 'Electricity generated divided by residents. Many homes have no steady supply.' },
{ ...shared['Renewable electricity'], note: 'Hydropower, mainly the Péligre dam.' },
{ ...shared['Energy use per capita'], note: 'All primary energy counted by the dataset. Wood and charcoal, widely used for cooking, may be undercounted.' },
shared['CO2 per capita'],
{ label: 'Top power source', value: 'Oil, 81.4%', year: '2024', note: 'The rest is hydro.', confidence: 'official', source: { name: 'Our World in Data energy dataset (Ember, Energy Institute)', url: 'https://github.com/owid/energy-data' } },
{ label: 'Nuclear reactors', value: 'None', year: '2026', note: 'Haiti has no nuclear power station.', confidence: 'official', source: { name: 'Wikipedia: Nuclear power by country', url: 'https://en.wikipedia.org/wiki/Nuclear_power_by_country' } },
{ ...shared['Power imports'], note: 'The power grid is not linked to the Dominican Republic’s.' },
], bars: [
{ ...sharedCharts['Where power comes from'], note: 'Share of electricity generated, by source.' },
] },
{ title: 'Great companies', companies: [], shareTitle: 'Their share of the economy', intro: 'The large firms, mostly family-owned groups and banks, publish no yearly revenue that could be confirmed.', bars: [
{ title: 'Who makes the business economy', confidence: 'official', note: 'No official split by firm size was found.', segments: [] },
], stats: [
{ label: 'Top 5 firms', value: 'No comparable figure', note: 'No published yearly revenues were found.', confidence: 'unavailable' },
{ label: 'Large firms', value: 'No comparable figure', note: 'No official share of output by firm size was found.', confidence: 'unavailable' },
] },
];
