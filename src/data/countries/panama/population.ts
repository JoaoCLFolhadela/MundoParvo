import type { StatSection } from '../../types';
import { shared, sharedCharts } from './shared';

export const population: StatSection[] = [
{ title: 'Census', stats: [
shared['Population'],
{ ...shared['Births minus deaths'], note: 'Births far outnumber deaths, though families are getting smaller.' },
{ label: 'Net migration', value: '+6,200', year: '2025', note: 'More people arrived than left. A modelled international figure.', confidence: 'estimate', source: { name: 'World Bank / UN population figures', url: 'https://data.worldbank.org/indicator/SM.POP.NETM?locations=PA' } },
{ ...shared['Median age'], note: 'Half the people are older.' },
], bars: [
{ ...sharedCharts['Age structure'], note: 'World Bank figures from UN projections.' },
] },
{ title: 'Standard of living', livingTier: true, stats: [
shared['Human Development Index'],
{ ...shared['Life expectancy'], note: 'Average of men and women.' },
{ label: 'Minimum wage', value: 'No comparable figure', year: '2026', note: 'There is a legal minimum, but it is set by the hour for each activity, region and firm size, so there is no single monthly figure.', confidence: 'unavailable', source: { name: 'La Prensa: minimum wages for 2026', url: 'https://www.prensa.com/economia/salario-minimo-2026-en-panama-estas-son-las-nuevas-tarifas-por-actividad-y-region/' } },
{ label: 'Monthly pay', value: 'No comparable figure', note: 'No current average gross pay per full-time employee could be checked.', confidence: 'unavailable' },
{ label: 'At risk of poverty', value: '29.0%', year: '2024', note: 'Share of people under 60% of the middle income, per person, so a little different from EU figures.', confidence: 'computed', source: { name: 'World Bank Poverty and Inequality Platform', url: 'https://pip.worldbank.org/' } },
] },
{ title: 'Safety & fairness', stats: [
shared['Murder rate'],
shared['Rich–poor gap'],
shared['House price rise'],
shared['Corruption'],
] },
{ title: 'Peoples', intro: 'Most Panamanians are of mixed Indigenous, European and African descent. There are also large Afro-Panamanian communities and Indigenous peoples such as the Ngäbe, Guna and Emberá, several with self-governing territories.', bars: [
{ title: 'Residents by citizenship', confidence: 'official', note: 'No comparable current figure by citizenship was found.', segments: [
] },
{ title: 'Religion', year: '2020', confidence: 'estimate', pie: true, source: { name: 'Pew Research Center, Religious Composition by Country 2010–2020', url: 'https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/' }, note: 'Pew figure. Catholics and a large number of evangelicals are counted together.', segments: [
{ label: 'Christian', value: 91.1, color: '#8c3b2e', icon: 'christian' },
{ label: 'Other religions', value: 2.1, color: '#9a7f6a', icon: 'other' },
{ label: 'No religion', value: 6.3, color: '#c9b99a', icon: 'none' },
] },
], stats: [
{ label: 'Foreign residents', value: 'No comparable figure', note: 'No current count of residents without Panamanian citizenship could be checked.', confidence: 'unavailable' },
{ label: 'Born abroad', value: '478,000 (10.6%)', year: '2024', note: 'A modelled international figure.', confidence: 'estimate', source: { name: 'World Bank / UN population figures', url: 'https://data.worldbank.org/indicator/SM.POP.TOTL?locations=PA' } },
{ label: 'Largest foreign group', value: 'Colombia', note: 'Colombians are generally counted as the largest group, ahead of or close to Venezuelans.', confidence: 'estimate', source: { name: 'Wikipedia: Immigration to Panama', url: 'https://en.wikipedia.org/wiki/Demographics_of_Panama' } },
], items: [
{ name: 'Colombia', detail: 'Neighbour, long-standing community' },
{ name: 'Venezuela', detail: 'Grew quickly in the 2010s' },
{ name: 'Nicaragua', detail: 'Many work in building and services' },
{ name: 'China', detail: 'One of the oldest communities' },
{ name: 'Dominican Republic', detail: 'A well-established community' },
] },
];
