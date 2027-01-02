import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const FB: Source = { name: 'CIA World Factbook: Guatemala', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/gt.json' };
const WBM: Source = { name: 'World Bank / UN migrant stock', url: 'https://data.worldbank.org/indicator/SM.POP.TOTL?locations=GT' };

export const population: StatSection[] = [
{ title: 'Census', stats: [
shared['Population'],
{ ...shared['Births minus deaths'], note: 'Still one of the faster natural rises in the Americas.' },
{ label: 'Net migration', value: '−8,000', year: '2025', note: 'More people left than arrived. A modelled international figure.', confidence: 'estimate', source: { name: 'World Bank / UN population figures', url: 'https://data.worldbank.org/indicator/SM.POP.NETM?locations=GT' } },
{ ...shared['Median age'], note: 'Half the people are younger. A very young country.' },
], bars: [
{ ...sharedCharts['Age structure'], note: 'World Bank figures from UN projections.' },
] },
{ title: 'Standard of living', livingTier: true, stats: [
shared['Human Development Index'],
{ ...shared['Life expectancy'], note: 'Average of men and women.' },
{ label: 'Minimum wage', value: '€490 / month', year: '2026', note: 'Non-farm rate for the Guatemala department, 4,252 quetzales with the fixed bonus. Farm, export-factory and other regional rates are lower. It rises to 4,592 quetzales in 2027. Converted at 8.68 quetzales per euro. Many informal workers earn less.', confidence: 'computed', source: { name: 'Infobae: minimum wage for 2027', url: 'https://infobae.com/guatemala/2026/12/22/el-gobierno-de-guatemala-eleva-entre-6-y-8-el-salario-minimo-para-2027' } },
{ label: 'Monthly pay', value: 'No comparable figure', note: 'No recent official mean full-time wage was found.', confidence: 'unavailable' },
{ label: 'At risk of poverty', value: 'No comparable figure', note: 'Measured against the national poverty line instead, 56% were poor in 2023.', confidence: 'unavailable' },
] },
{ title: 'Safety & fairness', stats: [
shared['Murder rate'],
shared['Rich–poor gap'],
shared['House price rise'],
shared['Corruption'],
] },
{ title: 'Peoples', intro: 'In the 2018 census about 56% called themselves Ladino (mixed or Spanish-speaking), 42% Maya and under 2% Xinca, with small Garifuna and African-descended communities.', bars: [
{ title: 'Residents by citizenship', year: '2018', confidence: 'estimate', source: FB, note: 'From the census question on peoples, where 0.2% were counted as foreigners.', segments: [
{ label: 'Guatemalans', value: 99.8, color: '#2f6b5a' },
{ label: 'Foreign nationals', value: 0.2, color: '#d9b23d' },
] },
{ title: 'Religion', year: '2020', confidence: 'estimate', pie: true, source: { name: 'Pew Research Center, Religious Composition by Country 2010–2020', url: 'https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/' }, note: 'Pew figure. Evangelicals and Catholics are now close to equal in number, and Maya rites are often part of both.', segments: [
{ label: 'Christian', value: 91.9, color: '#8c3b2e', icon: 'christian' },
{ label: 'Other religions', value: 2.0, color: '#9a7f6a', icon: 'other' },
{ label: 'No religion', value: 6.0, color: '#c9b99a', icon: 'none' },
] },
], stats: [
{ label: 'Foreign residents', value: '0.2%', year: '2018', note: 'People counted as foreigners in the census.', confidence: 'estimate', source: FB },
{ label: 'Born abroad', value: '93,000 (0.5%)', year: '2024', note: 'A modelled international figure.', confidence: 'estimate', source: WBM },
{ label: 'Largest foreign group', value: 'No comparable figure', note: 'No recent official count by nationality was found. Neighbouring Central Americans and Mexicans are prominent.', confidence: 'unavailable' },
], items: [
{ name: 'El Salvador', detail: 'Neighbours who came for work, trade or safety.' },
{ name: 'Mexico', detail: 'A long-settled community, many near the border and in the capital.' },
{ name: 'Honduras', detail: 'Neighbours, some on their way north.' },
{ name: 'Nicaragua', detail: 'Arrivals for work and, lately, for safety.' },
{ name: 'United States', detail: 'Includes children of returning Guatemalans.' },
] },
];
