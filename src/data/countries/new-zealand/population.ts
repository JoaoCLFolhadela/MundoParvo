import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const FX = 'Converted at 1.9435 New Zealand dollars per euro, the 2025 average.';
const CENSUS: Source = { name: 'Stats NZ 2023 Census, via Figure.NZ', url: 'https://figure.nz/chart/B8tFaZbHUE2jDkTJ' };

export const population: StatSection[] = [
{ title: 'Census', stats: [
shared['Population'],
{ ...shared['Births minus deaths'], note: 'Births still clearly outnumber deaths.' },
{ label: 'Net migration', value: '+17,400', year: '2025', note: 'More people arrived than left, far fewer than in 2023. A modelled international figure.', confidence: 'estimate', source: { name: 'World Bank / UN population figures', url: 'https://data.worldbank.org/indicator/SM.POP.NETM?locations=NZ' } },
{ ...shared['Median age'], note: 'Half the people are older.' },
], bars: [
{ ...sharedCharts['Age structure'], note: 'World Bank figures from UN projections.' },
] },
{ title: 'Standard of living', livingTier: true, stats: [
shared['Human Development Index'],
{ ...shared['Life expectancy'], note: 'Average of men and women.' },
{ label: 'Minimum wage', value: '€2,136 / month', year: '2026', note: `The law sets 23.95 New Zealand dollars an hour from April 2026; this is 40 hours a week. ${FX}`, confidence: 'computed', source: { name: 'Ministry of Business, Innovation and Employment: minimum wage for 2026', url: 'https://www.mbie.govt.nz/about/news/minimum-wage-set-for-2026' } },
{ label: 'Monthly pay', value: '€3,831', year: '2026', note: `Average hourly pay of 44.86 New Zealand dollars in the September 2026 quarter, times 38.3 paid hours a week for a full-time job. Before tax; farming is left out. ${FX}`, confidence: 'computed', source: { name: 'MBIE: labour market statistics, September 2026', url: 'https://www.mbie.govt.nz/dmsdocument/32742-labour-market-statistics-snapshot-september-2026-pdf' } },
{ label: 'At risk of poverty', value: 'No comparable figure', note: 'National figures use other measures than the one in this atlas.', confidence: 'unavailable' },
] },
{ title: 'Safety & fairness', stats: [
shared['Murder rate'],
shared['Rich–poor gap'],
shared['House price rise'],
shared['Corruption'],
] },
{ title: 'Peoples', intro: 'Māori, the first people of the land, live alongside descendants of British and Irish settlers and later arrivals from the Pacific and Asia. In the 2023 census 67.8% said they were European, 17.8% Māori, 17.3% Asian and 8.9% Pacific; people could choose more than one.', bars: [
{ title: 'Residents by citizenship', confidence: 'official', note: 'The census does not ask about citizenship, so there is no official split.', segments: [] },
{ title: 'Religion', year: '2020', confidence: 'estimate', pie: true, source: { name: 'Pew Research Center, Religious Composition by Country 2010–2020', url: 'https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/' }, note: 'Pew figure.', segments: [
{ label: 'Christian', value: 40.2, color: '#8c3b2e', icon: 'christian' },
{ label: 'Muslim', value: 1.4, color: '#2f6b5a', icon: 'muslim' },
{ label: 'Hindu', value: 2.8, color: '#d9822b', icon: 'hindu' },
{ label: 'Buddhist', value: 1.2, color: '#c98b3a', icon: 'buddhist' },
{ label: 'Other religions', value: 3.0, color: '#9a7f6a', icon: 'other' },
{ label: 'No religion', value: 51.3, color: '#c9b99a', icon: 'none' },
] },
], stats: [
{ label: 'Foreign residents', value: 'No comparable figure', note: 'The census does not ask about citizenship.', confidence: 'unavailable' },
{ label: 'Born abroad', value: '1.4 M (28.8%)', year: '2023', note: 'Residents born in another country, many of them now citizens.', confidence: 'official', source: CENSUS },
{ label: 'Largest foreign group', value: 'England, 208,400', year: '2023', note: 'By country of birth.', confidence: 'official', source: { name: 'Stats NZ 2023 Census, via Figure.NZ', url: 'https://figure.nz/chart/PLlDDA1MEex4PYPw' } },
], items: [
{ name: 'England', detail: '208,400 born there (2023)' },
{ name: 'China', detail: '145,400 born there (2023)' },
{ name: 'India', detail: '142,900 born there (2023)' },
{ name: 'Philippines', detail: '99,300 born there (2023)' },
{ name: 'South Africa', detail: '95,600 born there (2023)' },
] },
];
