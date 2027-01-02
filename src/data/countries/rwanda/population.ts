import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const FB: Source = { name: 'CIA World Factbook: Rwanda', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/rw.json' };
const UNHCR: Source = { name: 'UNHCR: Rwanda', url: 'https://data.unhcr.org/en/country/rwa' };

export const population: StatSection[] = [
{ title: 'Census', stats: [
shared['Population'],
{ ...shared['Births minus deaths'], note: 'Births far outnumber deaths, though families are getting smaller.' },
{ label: 'Net migration', value: '−1,800', year: '2025', note: 'Slightly more people left than arrived. A modelled figure, worked out from a rate per resident.', confidence: 'estimate', source: FB },
{ ...shared['Median age'], note: 'Half the people are younger.' },
], bars: [
{ ...sharedCharts['Age structure'], note: 'World Bank figures from UN projections.' },
] },
{ title: 'Standard of living', livingTier: true, stats: [
shared['Human Development Index'],
{ ...shared['Life expectancy'], note: 'Average of men and women. It has risen greatly since the 1990s.' },
{ label: 'Minimum wage', value: 'No comparable figure', note: 'The legal figure is still 100 francs a day, set decades ago and far below what is actually paid.', confidence: 'unavailable', source: { name: 'WageIndicator: minimum wage in Rwanda', url: 'https://wageindicator.org/en-rw/work-in-rwanda/minimum-wage' } },
{ label: 'Monthly pay', value: 'No comparable figure', note: 'No average gross pay for full-time employees was found.', confidence: 'unavailable' },
{ label: 'At risk of poverty', value: 'No comparable figure', note: 'Rwanda measures poverty against its own national line: 27.4% of people were under it in the 2023/24 household survey.', confidence: 'unavailable', source: { name: 'National Institute of Statistics of Rwanda', url: 'https://www.statistics.gov.rw/' } },
] },
{ title: 'Safety & fairness', stats: [
shared['Murder rate'],
shared['Rich–poor gap'],
shared['House price rise'],
shared['Corruption'],
] },
{ title: 'Peoples', intro: 'Rwandans share one language and culture. The old labels Hutu, Tutsi and Twa were hardened by colonial rule, and since the genocide the state stresses a single Rwandan identity and records no ethnic figures.', bars: [
{ title: 'Residents by citizenship', confidence: 'official', note: 'No comparable split was found.', segments: [] },
{ title: 'Religion', year: '2020', confidence: 'estimate', pie: true, source: { name: 'Pew Research Center, Religious Composition by Country 2010–2020', url: 'https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/' }, note: 'Pew figure. Catholics are the largest church, followed by Pentecostal, other Protestant and Adventist churches.', segments: [
{ label: 'Christian', value: 97, color: '#8c3b2e', icon: 'christian' },
{ label: 'Muslim', value: 1.8, color: '#2f6b5a', icon: 'muslim' },
{ label: 'Other religions', value: 0.2, color: '#9a7f6a', icon: 'other' },
{ label: 'No religion', value: 1, color: '#c9b99a', icon: 'none' },
] },
], stats: [
{ label: 'Foreign residents', value: 'No comparable figure', note: 'No recent share of residents without Rwandan citizenship was found.', confidence: 'unavailable' },
{ label: 'Born abroad', value: 'No comparable figure', note: 'No recent comparable count was found. Many Rwandans born in exile have returned since 1994.', confidence: 'unavailable' },
{ label: 'Largest foreign group', value: 'DR Congo', note: 'Mostly refugees, many of whom have lived in camps for years.', confidence: 'estimate', source: UNHCR },
], items: [
{ name: 'DR Congo', detail: 'The largest refugee community.' },
{ name: 'Burundi', detail: 'Many arrived after the unrest of 2015.' },
{ name: 'Uganda', detail: 'Close family and trade ties across the northern border.' },
{ name: 'Tanzania', detail: 'Neighbours to the east.' },
{ name: 'Kenya', detail: 'Many work in business and services.' },
] },
];
