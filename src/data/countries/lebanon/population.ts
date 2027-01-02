import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const LFS: Source = { name: 'Central Administration of Statistics and ILO: Labour Force and Household Living Conditions Survey 2018–2019', url: 'http://www.cas.gov.lb/' };
const UNHCR: Source = { name: 'UNHCR Lebanon factsheet, February 2026', url: 'https://www.unhcr.org/sites/default/files/2026-03/UNHCR%20Lebanon%20Factsheet%20February%202026.pdf' };

export const population: StatSection[] = [
{ title: 'Census', stats: [
{ ...shared['Population'], note: 'There has been no full census since 1932, so this is a modelled figure.' },
{ ...shared['Births minus deaths'], note: 'Births still outnumber deaths.' },
{ label: 'Net migration', value: 'No comparable figure', note: 'Large flows of refugees and emigrants are poorly counted and swing from year to year.', confidence: 'unavailable' },
{ ...shared['Median age'], note: 'Half the people are older.' },
], bars: [
{ ...sharedCharts['Age structure'], note: 'World Bank figures from UN projections.' },
] },
{ title: 'Standard of living', livingTier: true, stats: [
shared['Human Development Index'],
{ ...shared['Life expectancy'], note: 'Average of men and women.' },
{ label: 'Minimum wage', value: '€277 / month', year: '2025', note: '28 million pounds a month in the private sector from July 2025. Converted at about 101,000 pounds per euro.', confidence: 'computed', source: { name: 'LBCI: minimum wage raised to 28 million pounds', url: 'https://www.lbcgroup.tv/news/economy/864189/lebanon-raises-minimum-wage-to-lbp-28-million/en' } },
{ label: 'Monthly pay', value: 'No comparable figure', note: 'No recent official average wage is published.', confidence: 'unavailable' },
{ label: 'At risk of poverty', value: 'No comparable figure', note: 'Surveys use a fixed poverty line, not a share of the middle income.', confidence: 'unavailable' },
] },
{ title: 'Safety & fairness', stats: [
shared['Murder rate'],
shared['Rich–poor gap'],
shared['House price rise'],
shared['Corruption'],
] },
{ title: 'Peoples', intro: 'Most Lebanese are Arabic speakers of many religious communities, with an Armenian minority. Large numbers of Syrians and Palestinians also live in the country.', bars: [
{ title: 'Residents by citizenship', year: '2019', confidence: 'official', source: LFS, note: 'Household survey. It left out refugee camps and informal settlements, so the foreign share is higher in reality.', segments: [
{ label: 'Lebanese citizens', value: 80, color: '#2f6b5a' },
{ label: 'Foreign nationals', value: 20, color: '#d9b23d' },
] },
{ title: 'Religion', year: '2020', confidence: 'estimate', pie: true, source: { name: 'Pew Research Center, Religious Composition by Country 2010–2020', url: 'https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/' }, note: 'Pew figure for all residents. No census has asked since 1932.', segments: [
{ label: 'Muslim', value: 67.9, color: '#4f7a4a', icon: 'muslim' },
{ label: 'Christian', value: 27.9, color: '#8c3b2e', icon: 'christian' },
{ label: 'Other religions', value: 4.2, color: '#9a7f6a', icon: 'other' },
] },
], stats: [
{ label: 'Foreign residents', value: '20%', year: '2019', note: 'Residents without Lebanese citizenship, in households surveyed. Camps were not covered.', confidence: 'official', source: LFS },
{ label: 'Born abroad', value: 'No comparable figure', note: 'Refugee numbers are too uncertain for a reliable count.', confidence: 'unavailable' },
{ label: 'Largest foreign group', value: 'Syria, 1.12 million', year: '2026', note: 'Displaced Syrians as planned for by the aid response; about 508,000 were registered with the UN.', confidence: 'estimate', source: UNHCR },
], items: [
{ name: 'Syria', detail: '1.12 million (2026)' },
{ name: 'Palestine', detail: 'Refugees, many living in camps since 1948' },
{ name: 'Ethiopia', detail: 'Many are domestic workers' },
{ name: 'Bangladesh', detail: 'Many work in cleaning and services' },
{ name: 'Sudan', detail: 'Workers and refugees' },
] },
];
