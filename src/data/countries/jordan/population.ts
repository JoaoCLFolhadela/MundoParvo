import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const CENSUS: Source = { name: 'Jordan Department of Statistics, 2015 census', url: 'https://en.wikipedia.org/wiki/Demographics_of_Jordan' };

export const population: StatSection[] = [
{ title: 'Census', stats: [
shared['Population'],
{ ...shared['Births minus deaths'], note: 'A young population with many births and few deaths.' },
{ label: 'Net migration', value: 'No comparable figure', note: 'Movements of refugees make yearly figures swing widely; many Syrians have been going home.', confidence: 'unavailable' },
{ ...shared['Median age'], note: 'Half the people are older.' },
], bars: [
{ ...sharedCharts['Age structure'], note: 'World Bank figures from UN projections.' },
] },
{ title: 'Standard of living', livingTier: true, stats: [
shared['Human Development Index'],
{ ...shared['Life expectancy'], note: 'Average of men and women.' },
{ label: 'Minimum wage', value: '€361 / month', year: '2025', note: 'National minimum of 290 dinars a month for the private sector. Some trades and foreign workers have other rates. Converted at 0.8023 dinars per euro.', confidence: 'computed', source: { name: 'Jordan Times: minimum wage raised to 290 dinars', url: 'https://jordantimes.com/news/local/jordan-boost-private-sector-minimum-wage-jd290-2025' } },
{ label: 'Monthly pay', value: 'No comparable figure', note: 'No recent official average for full-time employees was found.', confidence: 'unavailable' },
{ label: 'At risk of poverty', value: '14.9%', year: '2010', note: 'Share of people under 60% of the middle level of consumption, per person. The survey is old.', confidence: 'computed', source: { name: 'World Bank Poverty and Inequality Platform', url: 'https://pip.worldbank.org/' } },
] },
{ title: 'Safety & fairness', stats: [
shared['Murder rate'],
shared['Rich–poor gap'],
shared['House price rise'],
shared['Corruption'],
] },
{ title: 'Peoples', intro: 'Arabs make up almost everyone, many of them of Palestinian origin. Small Circassian, Chechen and Armenian communities have lived here for generations.', bars: [
{ title: 'Residents by citizenship', year: '2015', confidence: 'computed', source: CENSUS, note: 'Census 2015: about 2.9 million non-Jordanians among 9.5 million residents, refugees included.', segments: [
{ label: 'Jordanian citizens', value: 69.4, color: '#2f6b5a' },
{ label: 'Foreign nationals', value: 30.6, color: '#d9b23d' },
] },
{ title: 'Religion', year: '2020', confidence: 'estimate', pie: true, source: { name: 'Pew Research Center, Religious Composition by Country 2010–2020', url: 'https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/' }, note: 'Pew figure. Most Muslims are Sunni; most Christians are Greek Orthodox.', segments: [
{ label: 'Muslim', value: 97.1, color: '#2f6b5a', icon: 'muslim' },
{ label: 'Christian', value: 2.9, color: '#8c3b2e', icon: 'christian' },
] },
], stats: [
{ label: 'Foreign residents', value: '30.6%', year: '2015', note: 'Residents without Jordanian citizenship, about 2.9 million people.', confidence: 'computed', source: CENSUS },
{ label: 'Born abroad', value: 'No comparable figure', note: 'International counts mix in registered refugees born in Jordan.', confidence: 'unavailable' },
{ label: 'Largest foreign group', value: 'Syria, 1.27 million', year: '2015', note: 'Counted at the height of the war; many have since returned.', confidence: 'official', source: CENSUS },
], items: [
{ name: 'Syria', detail: '1,265,500 (2015)' },
{ name: 'Egypt', detail: '636,300 (2015)' },
{ name: 'Palestine', detail: '634,200 without citizenship (2015)' },
{ name: 'Iraq', detail: '130,900 (2015)' },
{ name: 'Yemen', detail: '31,200 (2015)' },
] },
];
