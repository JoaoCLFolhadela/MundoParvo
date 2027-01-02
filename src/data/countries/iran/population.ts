import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const CENSUS: Source = { name: '2016 Iranian census, via Wikipedia: Afghans in Iran', url: 'https://en.wikipedia.org/wiki/Afghans_in_Iran' };

export const population: StatSection[] = [
{ title: 'Census', stats: [
shared['Population'],
{ ...shared['Births minus deaths'], note: 'Families are far smaller than in the 1980s.' },
{ label: 'Net migration', value: '+117,000', year: '2025', note: 'A modelled international figure. It may not reflect the mass deportation of Afghans in 2025.', confidence: 'estimate', source: { name: 'World Bank / UN population figures', url: 'https://data.worldbank.org/indicator/SM.POP.NETM?locations=IR' } },
{ ...shared['Median age'], note: 'Half the people are older.' },
], bars: [
{ ...sharedCharts['Age structure'], note: 'World Bank figures from UN projections.' },
] },
{ title: 'Standard of living', livingTier: true, stats: [
shared['Human Development Index'],
{ ...shared['Life expectancy'], note: 'Average of men and women.' },
{ label: 'Minimum wage', value: '€49 / month', year: '2026', note: 'Set at 166 million rials a month from March 2026, without family and food allowances. Converted at about 3.4 million rials per euro, the late November open-market rate. In March it was worth about twice as much.', confidence: 'estimate', source: { name: 'Euronews: Iran raises the minimum wage', url: 'https://www.euronews.com/business/2026/03/17/iran-raises-minimum-wage-to-60-as-war-and-sanctions-decimate-household-budgets' } },
{ label: 'Monthly pay', value: 'No comparable figure', note: 'No official average full-time wage was found.', confidence: 'unavailable' },
{ label: 'At risk of poverty', value: '19.6%', year: '2023', note: 'Share of people under 60% of the middle consumption, per person, so a little different from EU figures. From before the 2026 war.', confidence: 'computed', source: { name: 'World Bank Poverty and Inequality Platform', url: 'https://pip.worldbank.org/' } },
] },
{ title: 'Safety & fairness', stats: [
shared['Murder rate'],
shared['Rich–poor gap'],
shared['House price rise'],
shared['Corruption'],
] },
{ title: 'Peoples', intro: 'Persians are the largest group, alongside Azerbaijanis, Kurds, Lurs, Gilaks, Mazandaranis, Arabs, Baloch, Turkmen and others. No official count by ethnic group is published.', bars: [
{ title: 'Residents by citizenship', confidence: 'official', note: 'No current, reliable split was found. Large numbers of Afghans have been sent back since the last census.', segments: [] },
{ title: 'Religion', year: '2020', confidence: 'estimate', pie: true, source: { name: 'Pew Research Center, Religious Composition by Country 2010–2020', url: 'https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/' }, note: 'Pew figure. Most Muslims are Shia, with a Sunni minority of roughly a tenth. Leaving Islam is dangerous, so non-belief is hard to count.', segments: [
{ label: 'Muslim', value: 99.8, color: '#3f7a5a', icon: 'muslim' },
{ label: 'Christian', value: 0.1, color: '#8c3b2e', icon: 'christian' },
{ label: 'Other religions', value: 0.1, color: '#9a7f6a', icon: 'other' },
] },
], stats: [
{ label: 'Foreign residents', value: 'No comparable figure', note: 'Numbers have changed sharply with deportations and returns since the last census.', confidence: 'unavailable' },
{ label: 'Born abroad', value: '3.8 M (4.2%)', year: '2024', note: 'International migrant figure, a modelled count.', confidence: 'estimate', source: { name: 'World Bank / UN international migrant stock', url: 'https://data.worldbank.org/indicator/SM.POP.TOTL?locations=IR' } },
{ label: 'Largest foreign group', value: 'Afghanistan, 1.6 M', year: '2016', note: 'Afghan citizens counted in the 2016 census. Many others lived without papers.', confidence: 'official', source: CENSUS },
], items: [
{ name: 'Afghanistan', detail: '1.6 million (2016)' },
{ name: 'Iraq', detail: 'The second large refugee group' },
{ name: 'Pakistan', detail: 'No recent count' },
{ name: 'Fourth place', detail: 'No reliable count' },
{ name: 'Fifth place', detail: 'No reliable count' },
] },
];
