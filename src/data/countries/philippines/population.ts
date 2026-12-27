import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const FX = 'Converted at 64.98 pesos per euro, the 2025 average used across this atlas.';
const CENSUS: Source = { name: '2020 Census of Population and Housing, via Wikipedia', url: 'https://en.wikipedia.org/wiki/Immigration_to_the_Philippines' };

export const population: StatSection[] = [
{ title: 'Census', stats: [
shared['Population'],
{ ...shared['Births minus deaths'], note: 'Births have been falling quickly.' },
{ label: 'Net migration', value: '−149,000', year: '2025', note: 'More people left than arrived. A modelled international figure.', confidence: 'estimate', source: { name: 'World Bank / UN population figures', url: 'https://data.worldbank.org/indicator/SM.POP.NETM?locations=PH' } },
{ ...shared['Median age'], note: 'Half the people are older.' },
], bars: [
{ ...sharedCharts['Age structure'], note: 'World Bank figures from UN projections.' },
] },
{ title: 'Standard of living', livingTier: true, stats: [
shared['Human Development Index'],
{ ...shared['Life expectancy'], note: 'Average of men and women. Women live several years longer.' },
{ label: 'Minimum wage', value: 'No national minimum', year: '2026', note: `Each region sets its own daily rate. Metro Manila’s is the best known: 755 pesos a day (about €12) for non-farm work. ${FX}`, confidence: 'official', source: { name: 'Philstar: Metro Manila wage order', url: 'https://www.philstar.com/metro/2026/09/27/2559226/p60-ncr-wage-hike-takes-effect' } },
{ label: 'Monthly pay', value: '€332', year: '2024', note: `Average basic pay of full-time, time-rated workers in firms with 10 or more staff, 21,544 pesos. Informal work is left out. ${FX}`, confidence: 'computed', source: { name: 'PSA Occupational Wages Survey, via BusinessWorld', url: 'https://www.bworldonline.com/labor-and-management/2025/11/28/715107/phl-monthly-full-time-wage-averages-p21544/' } },
{ label: 'At risk of poverty', value: '17.1%', year: '2023', note: 'Share of people under 60% of the middle consumption, per person, so different from EU figures.', confidence: 'computed', source: { name: 'World Bank Poverty and Inequality Platform', url: 'https://pip.worldbank.org/' } },
] },
{ title: 'Safety & fairness', stats: [
shared['Murder rate'],
shared['Rich–poor gap'],
shared['House price rise'],
shared['Corruption'],
] },
{ title: 'Peoples', intro: 'Most Filipinos descend from Austronesian peoples, with Chinese, Spanish and other strands. In the 2020 census the largest groups were Tagalog (26%) and Bisaya (14%), followed by Ilocano, Cebuano and Ilonggo (about 8% each).', bars: [
{ title: 'Residents by citizenship', year: '2020', confidence: 'computed', source: CENSUS, note: 'Census 2020: about 78,000 foreign citizens among some 109 million residents.', segments: [
{ label: 'Philippine citizens', value: 99.9, color: '#2f6b5a' },
{ label: 'Foreign nationals', value: 0.1, color: '#d9b23d' },
] },
{ title: 'Religion', year: '2020', confidence: 'estimate', pie: true, source: { name: 'Pew Research Center, Religious Composition by Country 2010–2020', url: 'https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/' }, note: 'Pew figure. Most Christians are Catholic; Muslims live mainly in the south.', segments: [
{ label: 'Christian', value: 91.5, color: '#8c3b2e', icon: 'christian' },
{ label: 'Muslim', value: 6.5, color: '#2f6b5a', icon: 'muslim' },
{ label: 'Other religions', value: 2.0, color: '#9a7f6a', icon: 'other' },
] },
], stats: [
{ label: 'Foreign residents', value: '0.1%', year: '2020', note: 'Residents with foreign citizenship, 78,396 people.', confidence: 'computed', source: CENSUS },
{ label: 'Born abroad', value: '87,000 (0.1%)', year: '2024', note: 'A modelled international figure.', confidence: 'estimate', source: { name: 'World Bank / UN migrant figures', url: 'https://data.worldbank.org/indicator/SM.POP.TOTL?locations=PH' } },
{ label: 'Largest foreign group', value: 'China, 22,494', year: '2020', note: 'By citizenship, in the census.', confidence: 'official', source: CENSUS },
], items: [
{ name: 'China', detail: '22,494 (2020)' },
{ name: 'India', detail: '18,959 (2020)' },
{ name: 'United States', detail: '6,306 (2020)' },
{ name: 'Japan', detail: '4,397 (2020)' },
{ name: 'South Korea', detail: '4,372 (2020)' },
] },
];
