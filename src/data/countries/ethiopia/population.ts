import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const UNHCR: Source = { name: 'UNHCR: Ethiopia', url: 'https://data.unhcr.org/en/country/eth' };

export const population: StatSection[] = [
{ title: 'Census', stats: [
{ ...shared['Population'], note: 'A projection: the last full census was in 2007. Second in Africa after Nigeria.' },
{ ...shared['Births minus deaths'], note: 'Births far outnumber deaths.' },
{ label: 'Net migration', value: 'No comparable figure', note: 'Flows of refugees and of workers abroad are poorly counted.', confidence: 'unavailable' },
{ ...shared['Median age'], note: 'Half the people are younger.' },
], bars: [
{ ...sharedCharts['Age structure'], note: 'World Bank figures from UN projections.' },
] },
{ title: 'Standard of living', livingTier: true, stats: [
shared['Human Development Index'],
{ ...shared['Life expectancy'], note: 'Average of men and women.' },
{ label: 'Minimum wage', value: 'No national minimum', year: '2025', note: 'Private employers have no legal floor. Federal civil servants have one of 6,000 birr a month, about €44.', confidence: 'official', source: { name: 'Wage.is: Ethiopia', url: 'https://wage.is/ethiopia/' } },
{ label: 'Monthly pay', value: 'No comparable figure', note: 'No recent official figure for average full-time pay was found.', confidence: 'unavailable' },
{ label: 'At risk of poverty', value: '16.4%', year: '2021', note: 'Share of people under 60% of the middle consumption, per person. It measures spread, so it is low even where most people are poor.', confidence: 'computed', source: { name: 'World Bank Poverty and Inequality Platform', url: 'https://pip.worldbank.org/' } },
] },
{ title: 'Safety & fairness', stats: [
{ ...shared['Murder rate'], note: 'No recent national count is published.' },
shared['Rich–poor gap'],
{ ...shared['House price rise'], note: 'No national house price index is published.' },
shared['Corruption'],
] },
{ title: 'Peoples', intro: 'A country of more than 80 peoples. The Oromo (about 36%) and Amhara (24%) are the largest, then Somali, Tigrayan, Sidama, Gurage, Welayta and Afar.', bars: [
{ title: 'Residents by citizenship', confidence: 'official', note: 'No recent national count of residents by citizenship.', segments: [] },
{ title: 'Religion', year: '2020', confidence: 'estimate', pie: true, source: { name: 'Pew Research Center, Religious Composition by Country 2010–2020', url: 'https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/' }, note: 'Pew figure. Most Christians are Ethiopian Orthodox, followed by Protestants.', segments: [
{ label: 'Christian', value: 61.6, color: '#8c3b2e', icon: 'christian' },
{ label: 'Muslim', value: 36.2, color: '#2f6b5a', icon: 'muslim' },
{ label: 'Other religions', value: 2.1, color: '#9a7f6a', icon: 'other' },
{ label: 'No religion', value: 0.1, color: '#c9b99a', icon: 'none' },
] },
], stats: [
{ label: 'Foreign residents', value: 'No comparable figure', note: 'Citizenship is not counted regularly. Refugees alone number about one million.', confidence: 'unavailable' },
{ label: 'Born abroad', value: '1.2 M (0.9%)', year: '2024', note: 'International migrant stock, including refugees.', confidence: 'computed', source: { name: 'World Bank: international migrant stock', url: 'https://data.worldbank.org/indicator/SM.POP.TOTL?locations=ET' } },
{ label: 'Largest foreign group', value: 'South Sudan, 468,777', year: '2026', note: 'Counts only refugees and asylum seekers, as of October 2026.', confidence: 'official', source: UNHCR },
], items: [
{ name: 'South Sudan', detail: '468,777 refugees (2026)' },
{ name: 'Somalia', detail: '368,165 refugees (2026)' },
{ name: 'Eritrea', detail: '117,472 refugees (2026)' },
{ name: 'Sudan', detail: '59,743 refugees (2026)' },
{ name: 'Yemen', detail: '1,365 refugees (2026)' },
] },
];
