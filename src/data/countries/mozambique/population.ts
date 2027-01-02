import type { StatSection } from '../../types';
import { shared, sharedCharts } from './shared';

export const population: StatSection[] = [
{ title: 'Census', stats: [
{ ...shared['Population'], note: 'One of the youngest and fastest-growing populations in the world.' },
{ ...shared['Births minus deaths'], note: 'Families are large: more than four children per woman.' },
{ label: 'Net migration', value: '−65,573', year: '2025', note: 'More people left than arrived. A modelled international figure.', confidence: 'estimate', source: { name: 'World Bank / UN population figures', url: 'https://data.worldbank.org/indicator/SM.POP.NETM?locations=MZ' } },
{ ...shared['Median age'], note: 'Half the people are older.' },
], bars: [
{ ...sharedCharts['Age structure'], note: 'World Bank figures from UN projections.' },
] },
{ title: 'Standard of living', livingTier: true, stats: [
shared['Human Development Index'],
{ ...shared['Life expectancy'], note: 'Average of men and women.' },
{ label: 'Minimum wage', value: 'From €98 / month', year: '2026', note: 'There is no single national rate: each sector has its own. Farming is 7,072 meticais a month and industry 10,622.50, from April 2026. Much work is informal. Converted at 72.2 meticais per euro, the 2024 average.', confidence: 'computed', source: { name: 'WageIndicator: minimum wage in Mozambique, April 2026', url: 'https://wageindicator.org/work/minimum-wage/updates/2026/minimum-wage-updated-in-mozambique-from-01-april-2026-may-01-2026' } },
{ label: 'Monthly pay', value: 'No comparable figure', note: 'Most work is informal and no official average full-time wage was found.', confidence: 'unavailable' },
{ label: 'At risk of poverty', value: '23.7%', year: '2022', note: 'Share under 60% of the middle consumption, per person. It measures distance from the middle: far more people are poor in absolute terms.', confidence: 'computed', source: { name: 'World Bank Poverty and Inequality Platform', url: 'https://pip.worldbank.org/' } },
] },
{ title: 'Safety & fairness', stats: [
{ ...shared['Murder rate'], note: 'No recent reliable count was found.' },
shared['Rich–poor gap'],
{ ...shared['House price rise'], note: 'No official house price index was found.' },
shared['Corruption'],
] },
{ title: 'Peoples', intro: 'Almost all Mozambicans are of Bantu-speaking peoples. The Makhuwa of the north are the largest, with the Tsonga, Lomwe, Sena and many others; small communities have Portuguese, Indian and Chinese roots.', bars: [
{ title: 'Residents by citizenship', confidence: 'official', note: 'No comparable recent split by citizenship was found.', segments: [] },
{ title: 'Religion', year: '2020', confidence: 'estimate', pie: true, source: { name: 'Pew Research Center, Religious Composition by Country 2010–2020', url: 'https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/' }, note: 'Pew figure. The 2017 census also counted Zion churches as a large group of their own.', segments: [
{ label: 'Christian', value: 61.3, color: '#8c3b2e', icon: 'christian' },
{ label: 'Muslim', value: 19.4, color: '#3d7a52', icon: 'muslim' },
{ label: 'Other religions', value: 4.9, color: '#9a7f6a', icon: 'other' },
{ label: 'No religion', value: 14.3, color: '#c9b99a', icon: 'none' },
] },
], stats: [
{ label: 'Foreign residents', value: 'No comparable figure', note: 'No recent official count by citizenship was found.', confidence: 'unavailable' },
{ label: 'Born abroad', value: '353,000 (1.0%)', year: '2024', note: 'A modelled international figure.', confidence: 'estimate', source: { name: 'World Bank: international migrant stock', url: 'https://data.worldbank.org/indicator/SM.POP.TOTL?locations=MZ' } },
{ label: 'Largest foreign group', value: 'Zimbabwe, 101,000', year: '2024', note: 'By country of origin, not citizenship. A modelled UN figure.', confidence: 'estimate', source: { name: 'UN International Migrant Stock 2024, via PopulationPyramid.net', url: 'https://www.populationpyramid.net/immigration-statistics/en/mozambique/2024/' } },
], items: [
{ name: 'Zimbabwe', detail: '101,500 (2024)' },
{ name: 'Malawi', detail: '65,300 (2024)' },
{ name: 'Angola', detail: '40,700 (2024)' },
{ name: 'Kenya', detail: '25,800 (2024)' },
{ name: 'South Africa', detail: '21,000 (2024)' },
] },
];
