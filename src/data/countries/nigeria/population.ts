import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const DESA: Source = { name: 'UN DESA International Migrant Stock 2024, via Our World in Data', url: 'https://ourworldindata.org/grapher/migration-origin-destination' };

export const population: StatSection[] = [
{ title: 'Census', stats: [
{ ...shared['Population'], note: 'A projection: the last census was held in 2006.' },
{ ...shared['Births minus deaths'], note: 'Families are large.' },
{ label: 'Net migration', value: '−15,000', year: '2025', note: 'Slightly more people left than arrived. A modelled international figure.', confidence: 'estimate', source: { name: 'World Bank / UN population figures', url: 'https://data.worldbank.org/indicator/SM.POP.NETM?locations=NG' } },
{ ...shared['Median age'], note: 'One of the youngest large countries.' },
], bars: [
{ ...sharedCharts['Age structure'], note: 'World Bank figures from UN projections.' },
] },
{ title: 'Standard of living', livingTier: true, stats: [
shared['Human Development Index'],
{ ...shared['Life expectancy'], note: 'Average of men and women. Among the lowest in the world.' },
{ label: 'Minimum wage', value: '€41 / month', year: '2024', note: 'National minimum of 70,000 naira a month, set in July 2024. Converted at 1,715.68 naira per euro, the 2025 average.', confidence: 'computed', source: { name: 'Trading Economics: Nigeria minimum wage', url: 'https://tradingeconomics.com/nigeria/minimum-wages' } },
{ label: 'Monthly pay', value: 'No comparable figure', note: 'The statistics office publishes no average pay of full-time employees.', confidence: 'unavailable' },
{ label: 'At risk of poverty', value: '18.3%', year: '2022', note: 'Share under 60% of the middle consumption, per person. A line set by the middle, so it does not show how many are very poor.', confidence: 'computed', source: { name: 'World Bank Poverty and Inequality Platform', url: 'https://pip.worldbank.org/' } },
] },
{ title: 'Safety & fairness', stats: [
shared['Murder rate'],
shared['Rich–poor gap'],
shared['House price rise'],
shared['Corruption'],
] },
{ title: 'Peoples', intro: 'The largest peoples are the Hausa, Yoruba and Igbo, then the Fulani, among more than 250 groups.', bars: [
{ title: 'Residents by citizenship', confidence: 'official', note: 'No recent count of residents by citizenship was found.', segments: [] },
{ title: 'Religion', year: '2020', confidence: 'estimate', pie: true, source: { name: 'Pew Research Center, Religious Composition by Country 2010–2020', url: 'https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/' }, note: 'Muslims are the majority in most of the north, Christians in most of the south. Many also keep older customs.', segments: [
{ label: 'Muslim', value: 56.1, color: '#2f6b5a', icon: 'muslim' },
{ label: 'Christian', value: 43.4, color: '#8c3b2e', icon: 'christian' },
{ label: 'Other religions', value: 0.2, color: '#9a7f6a', icon: 'other' },
{ label: 'No religion', value: 0.4, color: '#c9b99a', icon: 'none' },
] },
], stats: [
{ label: 'Foreign residents', value: 'No comparable figure', note: 'No recent count by citizenship was found; see those born abroad.', confidence: 'unavailable' },
{ label: 'Born abroad', value: '1.4 M (0.6%)', year: '2024', note: 'A modelled international figure.', confidence: 'estimate', source: DESA },
{ label: 'Largest foreign group', value: 'Benin, 404,500', year: '2024', note: 'By country of birth.', confidence: 'estimate', source: DESA },
], items: [
{ name: 'Benin', detail: '404,500 (2024)' },
{ name: 'Ghana', detail: '255,500 (2024)' },
{ name: 'Mali', detail: '185,000 (2024)' },
{ name: 'Togo', detail: '169,700 (2024)' },
{ name: 'Niger', detail: '129,500 (2024)' },
] },
];
