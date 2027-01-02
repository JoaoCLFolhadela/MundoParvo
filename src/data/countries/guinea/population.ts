import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const PIP: Source = { name: 'World Bank Poverty and Inequality Platform', url: 'https://pip.worldbank.org/' };

export const population: StatSection[] = [
{ title: 'Census', stats: [
shared['Population'],
{ ...shared['Births minus deaths'], note: 'Families are large and the population is very young.' },
{ label: 'Net migration', value: '−16,000', year: '2025', note: 'More people left than arrived. A modelled international figure.', confidence: 'estimate', source: { name: 'World Bank / UN population figures', url: 'https://data.worldbank.org/indicator/SM.POP.NETM?locations=GN' } },
{ ...shared['Median age'], note: 'Half the people are older.' },
], bars: [
{ ...sharedCharts['Age structure'], note: 'World Bank figures from UN projections.' },
] },
{ title: 'Standard of living', livingTier: true, stats: [
shared['Human Development Index'],
{ ...shared['Life expectancy'], note: 'Average of men and women.' },
{ label: 'Minimum wage', value: '€56 / month', year: '2022', note: 'National minimum of 550,000 francs a month, set by decree in 2022. Converted at 9,761 francs per euro. Much work is informal and not covered.', confidence: 'computed', source: { name: 'Guineenews: minimum wage decree', url: 'https://guineenews.org/2022/06/01/guinee-le-smig-passe-de-440-a-550-mille-gnf-decret/' } },
{ label: 'Monthly pay', value: 'No comparable figure', note: 'No recent official average wage was found.', confidence: 'unavailable' },
{ label: 'At risk of poverty', value: '16.1%', year: '2018', note: 'Share of people under 60% of the middle consumption, per person. It measures gaps, not hardship: far more live below the national poverty line.', confidence: 'computed', source: PIP },
] },
{ title: 'Safety & fairness', stats: [
{ ...shared['Murder rate'], note: 'No reliable recent count of homicides is published.' },
shared['Rich–poor gap'],
{ ...shared['House price rise'], note: 'No official house price index is published.' },
shared['Corruption'],
] },
{ title: 'Peoples', intro: 'The largest peoples are the Fulani (about a third), the Malinke (nearly three in ten) and the Susu (about a fifth), with the Kissi, Kpelle, Toma and many others, above all in the forest south-east.', bars: [
{ title: 'Residents by citizenship', confidence: 'official', note: 'No recent official count of residents by citizenship was found.', segments: [] },
{ title: 'Religion', year: '2020', confidence: 'estimate', pie: true, source: { name: 'Pew Research Center, Religious Composition by Country 2010–2020', url: 'https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/' }, note: 'Pew figure. Many people also keep older local customs.', segments: [
{ label: 'Muslim', value: 86.8, color: '#2f6b5a', icon: 'muslim' },
{ label: 'Christian', value: 11.7, color: '#8c3b2e', icon: 'christian' },
{ label: 'Buddhist', value: 0.1, color: '#c98b3a', icon: 'buddhist' },
{ label: 'Other religions', value: 0.1, color: '#9a7f6a', icon: 'other' },
{ label: 'No religion', value: 1.3, color: '#c9b99a', icon: 'none' },
] },
], stats: [
{ label: 'Foreign residents', value: 'No comparable figure', note: 'No recent official count by citizenship. Guinea sheltered hundreds of thousands of refugees from Liberia and Sierra Leone around 2000; most have gone home.', confidence: 'unavailable' },
{ label: 'Born abroad', value: 'No comparable figure', note: 'Only modelled international figures exist, and they are small.', confidence: 'unavailable' },
{ label: 'Largest foreign group', value: 'No comparable figure', note: 'No recent count by origin. The names below are neighbours with long-standing ties, in no ranked order.', confidence: 'unavailable' },
], items: [
{ name: 'Liberia', detail: 'No recent count' },
{ name: 'Sierra Leone', detail: 'No recent count' },
{ name: 'Mali', detail: 'No recent count' },
{ name: 'Ivory Coast', detail: 'No recent count' },
{ name: 'Guinea-Bissau', detail: 'No recent count' },
] },
];
