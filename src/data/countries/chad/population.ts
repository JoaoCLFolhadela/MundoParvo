import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const UNHCR: Source = { name: 'UNHCR data portal: Chad', url: 'https://data.unhcr.org/en/country/tcd' };
const FB: Source = { name: 'CIA World Factbook: Chad', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/cd.json' };

export const population: StatSection[] = [
{ title: 'Census', stats: [
{ ...shared['Population'], note: 'World Bank figure. Growing very fast.' },
{ ...shared['Births minus deaths'], note: 'Women have about six children on average.' },
{ label: 'Net migration', value: 'No comparable figure', note: 'Refugee arrivals from Sudan since 2023 make published figures unreliable.', confidence: 'unavailable' },
{ ...shared['Median age'], note: 'Half the people are younger than this.' },
], bars: [
{ ...sharedCharts['Age structure'], note: 'World Bank figures from UN projections.' },
] },
{ title: 'Standard of living', livingTier: true, stats: [
{ ...shared['Human Development Index'], note: 'Near the bottom of the world table.' },
{ ...shared['Life expectancy'], note: 'Average of men and women. Among the shortest in the world.' },
{ label: 'Minimum wage', value: '€91 / month', year: '2011', note: '59,995 CFA francs a month. It covers few people, as most work informally. Converted at 655.957 CFA francs per euro.', confidence: 'computed', source: { name: 'Wikipedia: List of countries by minimum wage', url: 'https://en.wikipedia.org/wiki/List_of_countries_by_minimum_wage' } },
{ label: 'Monthly pay', value: 'No comparable figure', note: 'No official average full-time wage is published.', confidence: 'unavailable' },
{ label: 'At risk of poverty', value: 'No comparable figure', note: 'Under the national poverty line: 44.8% of people in 2022, a different measure.', confidence: 'unavailable', source: FB },
] },
{ title: 'Safety & fairness', stats: [
{ ...shared['Murder rate'], note: 'No reliable national count is published.' },
shared['Rich–poor gap'],
{ ...shared['House price rise'], note: 'No house price index is published.' },
shared['Corruption'],
] },
{ title: 'Peoples', intro: 'Well over a hundred peoples live here. The Sara of the south are the largest group, about three in ten; Arabs, Kanembu, Wadai and the Toubou of the north are others.', bars: [
{ title: 'Residents by citizenship', confidence: 'official', note: 'No recent count of residents by citizenship was found.', segments: [] },
{ title: 'Religion', year: '2020', confidence: 'estimate', pie: true, source: { name: 'Pew Research Center, Religious Composition by Country 2010–2020', url: 'https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/' }, note: 'Pew figure. Muslims live mainly in the north and east, Christians in the south.', segments: [
{ label: 'Muslim', value: 56.4, color: '#2f6b5a', icon: 'muslim' },
{ label: 'Christian', value: 38.9, color: '#8c3b2e', icon: 'christian' },
{ label: 'Other religions', value: 1.6, color: '#9a7f6a', icon: 'other' },
{ label: 'No religion', value: 3.1, color: '#c9b99a', icon: 'none' },
] },
], stats: [
{ label: 'Foreign residents', value: 'No comparable figure', note: 'Chad hosts well over a million refugees, but residents are not counted by citizenship.', confidence: 'unavailable', source: UNHCR },
{ label: 'Born abroad', value: 'No comparable figure', note: 'No recent reliable count.', confidence: 'unavailable' },
{ label: 'Largest foreign group', value: 'Sudan', year: '2025', note: 'Mostly refugees, arriving in two waves: from Darfur after 2003 and since war broke out in 2023.', confidence: 'estimate', source: UNHCR },
], items: [
{ name: 'Sudan', detail: 'By far the most, mostly refugees in the east' },
{ name: 'Central African Republic', detail: 'Refugees in the south' },
{ name: 'Cameroon', detail: 'Some fled clashes in 2021' },
{ name: 'Nigeria', detail: 'Refugees around Lake Chad' },
{ name: 'Niger', detail: 'Mainly around Lake Chad' },
] },
];
