import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const DOSM: Source = { name: 'Department of Statistics Malaysia, 2026 population, via Malay Mail', url: 'https://www.malaymail.com/news/malaysia/2026/07/31/malaysia-hits-344-million-population-selangor-largest-terengganu-fastest-growing-as-12-states-enter-ageing-status-says-stats-dept/229693' };
const WORKERS: Source = { name: 'Ministry of Human Resources, via The Sun', url: 'https://thesun.my/news/malaysia-news/m-sia-home-to-over-two-million-foreign-workers-mainly-bangladeshi-pk14785280/' };
const FX = 'Converted at 4.84 ringgit per euro, the 2025 average used across this atlas.';

export const population: StatSection[] = [
{ title: 'Census', stats: [
shared['Population'],
{ ...shared['Births minus deaths'], note: 'Families are getting smaller.' },
{ label: 'Net migration', value: '+167,000', year: '2025', note: 'More people arrived than left. A modelled international figure.', confidence: 'estimate', source: { name: 'World Bank / UN population figures', url: 'https://data.worldbank.org/indicator/SM.POP.NETM?locations=MY' } },
{ ...shared['Median age'], note: 'Half the people are older.' },
], bars: [
{ ...sharedCharts['Age structure'], note: 'World Bank figures from UN projections.' },
] },
{ title: 'Standard of living', livingTier: true, stats: [
shared['Human Development Index'],
{ ...shared['Life expectancy'], note: 'Average of men and women. Women live longer.' },
{ label: 'Minimum wage', value: '€351 / month', year: '2026', note: `1,700 ringgit a month. A rise to 2,000 is planned from June 2027, with small firms exempt. ${FX}`, confidence: 'computed', source: { name: 'The Vibes: minimum wage rise announced', url: 'https://www.thevibes.com/articles/news/128195/minimum-wage-hike-to-rm2000-from-june-2027-to-benefit-4-million-workers' } },
{ label: 'Monthly pay', value: '€786', year: '2025', note: `Mean monthly salary of employees, 3,803 ringgit, before tax. The middle salary is lower, 2,940 ringgit. ${FX}`, confidence: 'computed', source: { name: 'DOSM Salaries and Wages Survey, via New Straits Times', url: 'https://www.nst.com.my/amp/news/nation/2026/09/1537508/average-monthly-salary-wage-malaysians-41pct-rm3803-2025' } },
{ label: 'At risk of poverty', value: '24.1%', year: '2021', note: 'Share of people under 60% of the middle income, per person, so a little different from EU figures.', confidence: 'computed', source: { name: 'World Bank Poverty and Inequality Platform', url: 'https://pip.worldbank.org/' } },
] },
{ title: 'Safety & fairness', stats: [
shared['Murder rate'],
shared['Rich–poor gap'],
{ ...shared['House price rise'], note: 'The international series used for this comparison does not cover Malaysia here.' },
shared['Corruption'],
] },
{ title: 'Peoples', intro: 'Malays and the native peoples of Borneo and the peninsula, together called Bumiputera, make up about 70% of citizens; Chinese about 22% and Indians under 7%.', bars: [
{ title: 'Residents by citizenship', year: '2026', confidence: 'official', source: DOSM, segments: [
{ label: 'Malaysian citizens', value: 90.2, color: '#2f6b5a' },
{ label: 'Foreign nationals', value: 9.8, color: '#d9b23d' },
] },
{ title: 'Religion', year: '2020', confidence: 'estimate', pie: true, source: { name: 'Pew Research Center, Religious Composition by Country 2010–2020', url: 'https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/' }, segments: [
{ label: 'Muslim', value: 64.1, color: '#2f6b5a', icon: 'muslim' },
{ label: 'Buddhist', value: 18.9, color: '#c98b3a', icon: 'buddhist' },
{ label: 'Christian', value: 9.1, color: '#8c3b2e', icon: 'christian' },
{ label: 'Hindu', value: 6.1, color: '#b5651d', icon: 'hindu' },
{ label: 'Other religions', value: 0.9, color: '#9a7f6a', icon: 'other' },
{ label: 'No religion', value: 0.9, color: '#c9b99a', icon: 'none' },
] },
], stats: [
{ label: 'Foreign residents', value: '9.8%', year: '2026', note: 'Residents without Malaysian citizenship.', confidence: 'official', source: DOSM },
{ label: 'Born abroad', value: '3.8 M (10.7%)', year: '2024', note: 'A modelled international figure of residents born in another country.', confidence: 'estimate', source: { name: 'World Bank: international migrant stock', url: 'https://data.worldbank.org/indicator/SM.POP.TOTL.ZS?locations=MY' } },
{ label: 'Largest foreign group', value: 'Bangladesh, 803,000', year: '2025', note: 'Registered foreign workers in June 2025, not all residents.', confidence: 'official', source: WORKERS },
], items: [
{ name: 'Bangladesh', detail: '803,300 workers (2025)' },
{ name: 'Indonesia', detail: '543,500 workers (2025)' },
{ name: 'Nepal', detail: '332,700 workers (2025)' },
{ name: 'Myanmar', detail: '173,600 workers (2025)' },
{ name: 'India', detail: '106,900 workers (2025)' },
] },
];
