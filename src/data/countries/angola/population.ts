import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const FX = 'Converted at 1,030.5 kwanzas per euro, the 2025 average used across this atlas.';
const WB_MIG: Source = { name: 'World Bank / UN migrant figures', url: 'https://data.worldbank.org/indicator/SM.POP.TOTL.ZS?locations=AO' };
const WIKI: Source = { name: 'Wikipedia: Angola', url: 'https://en.wikipedia.org/wiki/Angola' };

export const population: StatSection[] = [
{ title: 'Census', stats: [
shared['Population'],
{ ...shared['Births minus deaths'], note: 'One of the fastest-growing populations in the world.' },
{ label: 'Net migration', value: '−3,524', year: '2025', note: 'Slightly more people left than arrived. A modelled international figure.', confidence: 'estimate', source: { name: 'World Bank / UN population figures', url: 'https://data.worldbank.org/indicator/SM.POP.NETM?locations=AO' } },
{ ...shared['Median age'], note: 'Half the people are younger than this.' },
], bars: [
{ ...sharedCharts['Age structure'], note: 'World Bank figures from UN projections.' },
] },
{ title: 'Standard of living', livingTier: true, stats: [
shared['Human Development Index'],
{ ...shared['Life expectancy'], note: 'Average of men and women.' },
{ label: 'Minimum wage', value: '€97 / month', year: '2025', note: `National minimum of 100,000 kwanzas, in force from September 2025. ${FX}`, confidence: 'computed', source: { name: 'AllAfrica: minimum wage rises to 100,000 kwanzas', url: 'https://allafrica.com/stories/202508270066.html' } },
{ label: 'Monthly pay', value: 'No comparable figure', note: 'Most work is informal and no official average full-time wage was found.', confidence: 'unavailable' },
{ label: 'At risk of poverty', value: '29.2%', year: '2018', note: 'Share under 60% of the middle consumption, per person. Far more live below international poverty lines.', confidence: 'computed', source: { name: 'World Bank Poverty and Inequality Platform', url: 'https://pip.worldbank.org/' } },
] },
{ title: 'Safety & fairness', stats: [
shared['Murder rate'],
shared['Rich–poor gap'],
shared['House price rise'],
shared['Corruption'],
] },
{ title: 'Peoples', intro: 'Mostly Bantu-speaking peoples: Ovimbundu (37%), Ambundu (25%) and Bakongo (13%) are the largest, beside Chokwe, Ganguela, Ovambo and others, with small mixed and European communities and Khoisan groups in the south.', bars: [
{ title: 'Residents by citizenship', confidence: 'official', note: 'No recent official split by citizenship was found.', segments: [] },
{ title: 'Religion', year: '2020', confidence: 'estimate', pie: true, source: { name: 'Pew Research Center, Religious Composition by Country 2010–2020', url: 'https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/' }, note: 'Pew figure. Catholics and Protestants are close in number; many also keep older beliefs.', segments: [
{ label: 'Christian', value: 93, color: '#8c3b2e', icon: 'christian' },
{ label: 'Muslim', value: 0.3, color: '#3d7a4a', icon: 'muslim' },
{ label: 'Other religions', value: 0.6, color: '#9a7f6a', icon: 'other' },
{ label: 'No religion', value: 6.1, color: '#c9b99a', icon: 'none' },
] },
], stats: [
{ label: 'Foreign residents', value: 'No comparable figure', note: 'No recent official count by citizenship was found.', confidence: 'unavailable' },
{ label: 'Born abroad', value: '677,000 (1.8%)', year: '2024', note: 'A modelled international figure.', confidence: 'estimate', source: WB_MIG },
{ label: 'Largest foreign group', value: 'DR Congo', year: '2008', note: 'Mostly migrant workers. An old figure; newer counts were not found.', confidence: 'estimate', source: WIKI },
], items: [
{ name: 'DR Congo', detail: 'About 400,000 (2008)' },
{ name: 'China', detail: 'About 259,000' },
{ name: 'Portugal', detail: 'About 220,000' },
{ name: 'Vietnam', detail: 'About 40,000' },
{ name: 'Brazil', detail: 'About 5,000' },
] },
];
