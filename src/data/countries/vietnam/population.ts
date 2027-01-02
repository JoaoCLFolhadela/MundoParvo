import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const FX = 'Converted at 27,305 dong per euro, the 2024 average.';
const WORKERS: Source = { name: 'Government news portal: foreign workers in 2015', url: 'https://en.baochinhphu.vn/chinese-accounts-for-over-30-of-foreign-workers-in-vn-11129494.htm' };

export const population: StatSection[] = [
{ title: 'Census', stats: [
{ ...shared['Population'] },
{ ...shared['Births minus deaths'], note: 'Families now have about two children or fewer.' },
{ label: 'Net migration', value: '−48,000', year: '2025', note: 'More people left than arrived. A modelled international figure.', confidence: 'estimate', source: { name: 'World Bank / UN population figures', url: 'https://data.worldbank.org/indicator/SM.POP.NETM?locations=VN' } },
{ ...shared['Median age'], note: 'Half the people are older.' },
], bars: [
{ ...sharedCharts['Age structure'], note: 'World Bank figures from UN projections.' },
] },
{ title: 'Standard of living', livingTier: true, stats: [
shared['Human Development Index'],
{ ...shared['Life expectancy'], note: 'Average of men and women. Women live several years longer.' },
{ label: 'Minimum wage', value: '€136–194 / month', year: '2026', note: `Four regional floors, from 3.70 to 5.31 million dong. The highest covers the big cities. ${FX}`, confidence: 'computed', source: { name: 'Baker McKenzie: regional minimum wage in 2026', url: 'https://www.bakermckenzie.com/en/insight/publications/2026/03/vietnam-change-to-the-regional-minimum-wage-in-2026' } },
{ label: 'Monthly pay', value: '€308', year: '2025', note: `Average monthly income of employees, 8.4 million dong. Not limited to full-time work. ${FX}`, confidence: 'computed', source: { name: 'National Statistics Office', url: 'https://www.nso.gov.vn/en/data-and-statistics/2026/01/press-release-social-economic-situation-in-the-fourth-quarter-and-2025/' } },
{ label: 'At risk of poverty', value: '19.9%', year: '2022', note: 'Share of people under 60% of the middle consumption, per person, so different from EU figures.', confidence: 'computed', source: { name: 'World Bank Poverty and Inequality Platform', url: 'https://pip.worldbank.org/' } },
] },
{ title: 'Safety & fairness', stats: [
{ ...shared['Murder rate'], note: 'The latest international figure is too old to compare.' },
shared['Rich–poor gap'],
{ ...shared['House price rise'], note: 'No official house price index is published.' },
shared['Corruption'],
] },
{ title: 'Peoples', intro: 'About 85% of people are Kinh, the ethnic Vietnamese. The government recognises 53 other groups, among them the Tay, Thai, Muong, Khmer and Hmong, many living in the mountains.', bars: [
{ title: 'Residents by citizenship', confidence: 'official', note: 'No count of residents by citizenship was found.', segments: [] },
{ title: 'Religion', year: '2020', confidence: 'estimate', pie: true, source: { name: 'Pew Research Center, Religious Composition by Country 2010–2020', url: 'https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/' }, note: 'Pew figure. Ancestor worship is very widespread, also among people who name no religion.', segments: [
{ label: 'Christian', value: 8.3, color: '#8c3b2e', icon: 'christian' },
{ label: 'Buddhist', value: 23.0, color: '#c98b3a', icon: 'buddhist' },
{ label: 'Muslim', value: 0.1, color: '#2f6b5a', icon: 'muslim' },
{ label: 'Other religions', value: 0.9, color: '#9a7f6a', icon: 'other' },
{ label: 'No religion', value: 67.7, color: '#c9b99a', icon: 'none' },
] },
], stats: [
{ label: 'Foreign residents', value: 'No comparable figure', note: 'No recent official count of all foreign residents was found.', confidence: 'unavailable' },
{ label: 'Born abroad', value: '326,000 (0.3%)', year: '2024', note: 'A modelled international figure.', confidence: 'estimate', source: { name: 'World Bank / UN migrant figures', url: 'https://data.worldbank.org/indicator/SM.POP.TOTL.ZS?locations=VN' } },
{ label: 'Largest foreign group', value: 'China, 25,700', year: '2015', note: 'Workers only, and an old count. No newer split by nationality was found.', confidence: 'estimate', source: WORKERS },
], items: [
{ name: 'China', detail: '25,700 workers (2015)' },
{ name: 'South Korea', detail: '15,300 workers (2015)' },
{ name: 'Taiwan', detail: '10,700 workers (2015)' },
{ name: 'Japan', detail: '7,900 workers (2015)' },
{ name: 'Fifth group', detail: 'No published count' },
] },
];
