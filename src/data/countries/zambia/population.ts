import type { StatSection } from '../../types';
import { shared, sharedCharts } from './shared';

export const population: StatSection[] = [
{ title: 'Census', stats: [
shared['Population'],
{ ...shared['Births minus deaths'], note: 'One of the fastest-growing populations in the world.' },
{ label: 'Net migration', value: '+6,600', year: '2025', note: 'Slightly more people arrived than left. A modelled international figure.', confidence: 'estimate', source: { name: 'World Bank / UN population figures', url: 'https://data.worldbank.org/indicator/SM.POP.NETM?locations=ZM' } },
{ ...shared['Median age'], note: 'Half the people are younger.' },
], bars: [
{ ...sharedCharts['Age structure'], note: 'World Bank figures from UN projections.' },
] },
{ title: 'Standard of living', livingTier: true, stats: [
shared['Human Development Index'],
{ ...shared['Life expectancy'], note: 'Average of men and women. Women live a few years longer.' },
{ label: 'Minimum wage', value: 'No comparable figure', note: 'Legal minimums are set separately for jobs such as domestic, shop and general work, with no single national rate.', confidence: 'unavailable' },
{ label: 'Monthly pay', value: 'No comparable figure', note: 'No recent official average for full-time employees was found.', confidence: 'unavailable' },
{ label: 'At risk of poverty', value: 'No comparable figure', note: 'The national measure differs: about 60% lived below Zambia’s own poverty line in 2022.', confidence: 'unavailable' },
] },
{ title: 'Safety & fairness', stats: [
shared['Murder rate'],
shared['Rich–poor gap'],
shared['House price rise'],
shared['Corruption'],
] },
{ title: 'Peoples', intro: 'More than 70 groups, nearly all speaking Bantu languages. The Bemba are the largest, followed by the Tonga, Chewa and Lozi.', bars: [
{ title: 'Residents by citizenship', year: '2024', confidence: 'computed', source: { name: 'World Bank / UN migrant stock', url: 'https://data.worldbank.org/indicator/SM.POP.TOTL.ZS?locations=ZM' }, note: 'Based on people born abroad, used here because no count by citizenship was found.', segments: [
{ label: 'Born in Zambia', value: 98.8, color: '#2f6b5a' },
{ label: 'Born abroad', value: 1.2, color: '#d9b23d' },
] },
{ title: 'Religion', year: '2020', confidence: 'estimate', pie: true, source: { name: 'Pew Research Center, Religious Composition by Country 2010–2020', url: 'https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/' }, note: 'Pew figure. Protestant churches outnumber the Catholic one. The constitution declares a Christian nation.', segments: [
{ label: 'Christian', value: 98.3, color: '#8c3b2e', icon: 'christian' },
{ label: 'Muslim', value: 0.5, color: '#2f6b5a', icon: 'muslim' },
{ label: 'Other religions', value: 1.1, color: '#9a7f6a', icon: 'other' },
{ label: 'No religion', value: 0.1, color: '#c9b99a', icon: 'none' },
] },
], stats: [
{ label: 'Foreign residents', value: 'No comparable figure', note: 'No recent count by citizenship was found.', confidence: 'unavailable' },
{ label: 'Born abroad', value: '249,000 (1.2%)', year: '2024', note: 'A modelled international figure, refugees included.', confidence: 'estimate', source: { name: 'World Bank / UN migrant stock', url: 'https://data.worldbank.org/indicator/SM.POP.TOTL?locations=ZM' } },
{ label: 'Largest foreign group', value: 'No comparable figure', note: 'Among refugees, people from DR Congo are the largest group.', confidence: 'unavailable' },
], items: [
{ name: 'DR Congo', detail: 'The main source of refugees' },
{ name: 'Angola', detail: 'Many came during its long civil war' },
{ name: 'Burundi', detail: 'Refugees from unrest at home' },
{ name: 'Rwanda', detail: 'Many arrived after 1994' },
{ name: 'Somalia', detail: 'A smaller refugee community' },
] },
];
