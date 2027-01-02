import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const UNHCR: Source = { name: 'UNHCR: Cameroon', url: 'https://www.unhcr.org/uk/cameroon.html' };

export const population: StatSection[] = [
{ title: 'Census', stats: [
shared['Population'],
{ ...shared['Births minus deaths'], note: 'One of the fastest growing populations in the world.' },
{ label: 'Net migration', value: '−15,379', year: '2025', note: 'More people left than arrived. A modelled international figure.', confidence: 'estimate', source: { name: 'World Bank / UN population figures', url: 'https://data.worldbank.org/indicator/SM.POP.NETM?locations=CM' } },
{ ...shared['Median age'], note: 'Half the people are younger.' },
], bars: [
{ ...sharedCharts['Age structure'], note: 'World Bank figures from UN projections.' },
] },
{ title: 'Standard of living', livingTier: true, stats: [
shared['Human Development Index'],
{ ...shared['Life expectancy'], note: 'Average of men and women.' },
{ label: 'Minimum wage', value: '€67 / month', year: '2024', note: 'National minimum of 43,969 CFA francs a month since February 2024, with higher floors in some sectors. A new rise was announced in May 2026. Converted at 655.96 CFA francs per euro.', confidence: 'computed', source: { name: 'Wage.is: Cameroon', url: 'https://wage.is/cameroon/' } },
{ label: 'Monthly pay', value: 'No comparable figure', note: 'No recent official average for full-time employees was found.', confidence: 'unavailable' },
{ label: 'At risk of poverty', value: 'No comparable figure', note: 'No figure measured against the middle income was found. National surveys use their own poverty line.', confidence: 'unavailable' },
] },
{ title: 'Safety & fairness', stats: [
shared['Murder rate'],
shared['Rich–poor gap'],
{ ...shared['House price rise'], note: 'No official house price index was found.' },
shared['Corruption'],
] },
{ title: 'Peoples', intro: 'A very mixed country of some 250 peoples, among them the Bamileke in the west, the Beti around Yaoundé, the Duala on the coast and the Fulani in the north.', bars: [
{ title: 'Residents by citizenship', confidence: 'official', note: 'No recent census count of residents by citizenship was found.', segments: [] },
{ title: 'Religion', year: '2020', confidence: 'estimate', pie: true, source: { name: 'Pew Research Center, Religious Composition by Country 2010–2020', url: 'https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/' }, note: 'Pew figure. Traditional beliefs are often mixed with both faiths.', segments: [
{ label: 'Christian', value: 69.8, color: '#8c3b2e', icon: 'christian' },
{ label: 'Muslim', value: 25.1, color: '#3f6b4f', icon: 'muslim' },
{ label: 'Other religions', value: 2.9, color: '#9a7f6a', icon: 'other' },
{ label: 'No religion', value: 2.1, color: '#c9b99a', icon: 'none' },
] },
], stats: [
{ label: 'Foreign residents', value: 'No comparable figure', note: 'No recent census count of foreign citizens was found.', confidence: 'unavailable' },
{ label: 'Born abroad', value: '0.64 M (2.2%)', year: '2024', note: 'People living in Cameroon who were born in another country, refugees included. An international figure.', confidence: 'estimate', source: { name: 'World Bank: international migrant stock', url: 'https://data.worldbank.org/indicator/SM.POP.TOTL.ZS?locations=CM' } },
{ label: 'Largest foreign group', value: 'Central Africans', note: 'Mostly refugees from the Central African Republic, followed by Nigerians.', confidence: 'estimate', source: UNHCR },
], items: [
{ name: 'Central African Republic', detail: 'Refugees, mainly in the east' },
{ name: 'Nigeria', detail: 'Refugees in the far north, and traders' },
{ name: 'Chad', detail: 'Neighbours and refugees in the north' },
{ name: 'Equatorial Guinea', detail: 'Families along the southern border' },
{ name: 'France', detail: 'A small business community' },
] },
];
