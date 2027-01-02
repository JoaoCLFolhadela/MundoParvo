import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const FX = 'Converted at 1.4768 Singapore dollars per euro, the 2025 average used across this atlas.';
const POP: Source = { name: 'Population in Brief 2026, via Mothership', url: 'https://mothership.sg/2026/09/singapore-population-2026' };
const UN: Source = { name: 'UN International Migrant Stock 2024, via PopulationPyramid', url: 'https://www.populationpyramid.net/immigration-statistics/en/singapore/2024/' };

export const population: StatSection[] = [
{ title: 'Census', stats: [
shared['Population'],
{ ...shared['Births minus deaths'], note: 'Families are very small, among the smallest in the world.' },
{ label: 'Net migration', value: '+17,000', year: '2025', note: 'More people arrived than left. A modelled international figure.', confidence: 'estimate', source: { name: 'World Bank / UN population figures', url: 'https://data.worldbank.org/indicator/SM.POP.NETM?locations=SG' } },
{ ...shared['Median age'], note: 'Half the people are older. Counting citizens alone gives a much older figure.' },
], bars: [
{ ...sharedCharts['Age structure'], note: 'World Bank figures, including foreign workers.' },
] },
{ title: 'Standard of living', livingTier: true, stats: [
shared['Human Development Index'],
{ ...shared['Life expectancy'], note: 'Average of men and women. Among the longest lives in the world.' },
{ label: 'Minimum wage', value: 'No national minimum', year: '2026', note: 'Instead, set pay ladders apply to some jobs, such as cleaning and security.', confidence: 'official', source: { name: 'Ministry of Manpower', url: 'https://mom.gov.sg/newsroom/press-releases/2026/0528-report-on-wage-practices-2025' } },
{ label: 'Monthly pay', value: '€4,077', year: '2026', note: `Median, not average: 6,021 Singapore dollars for full-time employed citizens and permanent residents, before tax and including the employer’s pension payment. Foreign workers are not counted. ${FX}`, confidence: 'computed', source: { name: 'Ministry of Manpower, via The Independent Singapore', url: 'https://theindependent.sg/mom-singapore-median-monthly-income-rises-to-s-6-021-in-2026-from-s-5-775-last-year-but-real-income-growth-slows-as-non-pmet-unemployment-rises' } },
{ label: 'At risk of poverty', value: 'No comparable figure', note: 'Singapore has no official poverty line and does not publish this measure.', confidence: 'unavailable' },
] },
{ title: 'Safety & fairness', stats: [
shared['Murder rate'],
{ ...shared['Rich–poor gap'], note: 'Singapore publishes its own measure, based on work income, which cannot be compared fairly.' },
{ ...shared['House price rise'], note: 'Not in the international series used here. Most residents live in government-built flats.' },
shared['Corruption'],
] },
{ title: 'Peoples', intro: 'Among residents about three in four are Chinese, with large Malay and Indian communities and many smaller ones. A large foreign workforce lives alongside them.', bars: [
{ title: 'Residents by citizenship', year: '2026', confidence: 'computed', source: POP, note: 'June 2026, out of 6.21 million people. Non-residents are mostly on work or study passes.', segments: [
{ label: 'Citizens', value: 59.3, color: '#2f6b5a' },
{ label: 'Permanent residents', value: 8.9, color: '#8c6b2e' },
{ label: 'Other foreigners', value: 31.8, color: '#d9b23d' },
] },
{ title: 'Religion', year: '2020', confidence: 'estimate', pie: true, source: { name: 'Pew Research Center, Religious Composition by Country 2010–2020', url: 'https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/' }, note: 'Pew figure for everyone living in the country. Taoism and folk religion fall under other religions.', segments: [
{ label: 'Buddhist', value: 30.8, color: '#c98b3a', icon: 'buddhist' },
{ label: 'Christian', value: 18.7, color: '#8c3b2e', icon: 'christian' },
{ label: 'Muslim', value: 16.2, color: '#2f6b5a', icon: 'muslim' },
{ label: 'Hindu', value: 5.3, color: '#b5651d', icon: 'hindu' },
{ label: 'Other religions', value: 9.1, color: '#9a7f6a', icon: 'other' },
{ label: 'No religion', value: 19.9, color: '#c9b99a', icon: 'none' },
] },
], stats: [
{ label: 'Foreign residents', value: '40.7%', year: '2026', note: 'Everyone without citizenship: about 0.55 million permanent residents and 1.98 million others.', confidence: 'computed', source: POP },
{ label: 'Born abroad', value: '2.8 M (48.7%)', year: '2024', note: 'Includes people who have since become citizens.', confidence: 'estimate', source: { name: 'World Bank / UN migrant figures', url: 'https://data.worldbank.org/indicator/SM.POP.TOTL.ZS?locations=SG' } },
{ label: 'Largest foreign group', value: 'Malaysia, 1.55 M', year: '2024', note: 'By country of birth. A modelled United Nations figure.', confidence: 'estimate', source: UN },
], items: [
{ name: 'Malaysia', detail: '1,553,000 born there (2024)' },
{ name: 'China', detail: '534,000 (2024)' },
{ name: 'India', detail: '377,000 (2024)' },
{ name: 'Indonesia', detail: '180,000 (2024)' },
{ name: 'United States', detail: '27,000 (2024)' },
] },
];
