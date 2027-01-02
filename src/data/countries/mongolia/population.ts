import type { StatSection } from '../../types';
import { shared, sharedCharts } from './shared';

export const population: StatSection[] = [
{ title: 'Census', stats: [
shared['Population'],
{ ...shared['Births minus deaths'], note: 'Births far outnumber deaths.' },
{ label: 'Net migration', value: '+79', year: '2025', note: 'Arrivals and departures nearly cancel out. A modelled international figure.', confidence: 'estimate', source: { name: 'World Bank / UN population figures', url: 'https://data.worldbank.org/indicator/SM.POP.NETM?locations=MN' } },
{ ...shared['Median age'], note: 'Half the people are older.' },
], bars: [
{ ...sharedCharts['Age structure'], note: 'World Bank figures from UN projections.' },
] },
{ title: 'Standard of living', livingTier: true, stats: [
shared['Human Development Index'],
{ ...shared['Life expectancy'], note: 'Average of men and women. Women live several years longer.' },
{ label: 'Minimum wage', value: '€198 / month', year: '2026', note: 'National minimum of 792,000 tugriks a month. It rises to 1,000,000 tugriks on 1 January 2027. Converted at 4,006 tugriks per euro.', confidence: 'computed', source: { name: 'Asia News Network: Mongolia to raise minimum wage', url: 'https://asianews.network/?p=295316' } },
{ label: 'Monthly pay', value: '€762', year: '2026', note: 'Average monthly wage of 3,051,100 tugriks, July to September. Before tax. Converted at 4,006 tugriks per euro.', confidence: 'computed', source: { name: 'National Statistics Office, via Trading Economics', url: 'https://tradingeconomics.com/mongolia/wages' } },
{ label: 'At risk of poverty', value: 'No comparable figure', note: 'No share under 60% of the middle income was found. Under the national poverty line it was 27.1% in 2022.', confidence: 'unavailable', source: { name: 'CIA World Factbook: Mongolia', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/mg.json' } },
] },
{ title: 'Safety & fairness', stats: [
shared['Murder rate'],
shared['Rich–poor gap'],
{ ...shared['House price rise'], note: 'No internationally comparable house price index.' },
shared['Corruption'],
] },
{ title: 'Peoples', intro: 'Most people are Mongols, above all the Khalkha, who were 83.8% in 2020. Kazakhs, the largest minority at 3.8%, live mainly in the far west.', bars: [
{ title: 'Residents by citizenship', year: '2024', confidence: 'estimate', source: { name: 'World Bank: international migrant stock', url: 'https://data.worldbank.org/indicator/SM.POP.TOTL.ZS?locations=MN' }, note: 'Stands in for citizenship: it counts people born abroad.', segments: [
{ label: 'Born in Mongolia', value: 99.4, color: '#2f6b5a' },
{ label: 'Born abroad', value: 0.6, color: '#d9b23d' },
] },
{ title: 'Religion', year: '2020', confidence: 'estimate', pie: true, source: { name: 'Pew Research Center, Religious Composition by Country 2010–2020', url: 'https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/' }, note: 'Pew figures. Shamanic practice often sits alongside Buddhism.', segments: [
{ label: 'Buddhist', value: 51.1, color: '#c98b3a', icon: 'buddhist' },
{ label: 'No religion', value: 40.7, color: '#c9b99a', icon: 'none' },
{ label: 'Muslim', value: 3.6, color: '#2f6b5a', icon: 'muslim' },
{ label: 'Other religions', value: 3.0, color: '#9a7f6a', icon: 'other' },
{ label: 'Christian', value: 1.2, color: '#8c3b2e', icon: 'christian' },
] },
], stats: [
{ label: 'Foreign residents', value: 'No comparable figure', note: 'No recent count by citizenship was checked.', confidence: 'unavailable' },
{ label: 'Born abroad', value: '23,000 (0.6%)', year: '2024', note: 'A United Nations figure.', confidence: 'estimate', source: { name: 'World Bank / UN migrant stock', url: 'https://data.worldbank.org/indicator/SM.POP.TOTL?locations=MN' } },
{ label: 'Largest foreign group', value: 'No comparable figure', note: 'No recent count by nationality was checked.', confidence: 'unavailable' },
], items: [
{ name: 'China', detail: 'Workers in building and mining' },
{ name: 'Russia', detail: 'A long-standing community' },
{ name: 'South Korea', detail: 'Business and church ties' },
{ name: 'United States', detail: 'Teachers, miners and aid workers' },
{ name: 'Japan', detail: 'Business and development work' },
] },
];
