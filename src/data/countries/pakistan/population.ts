import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const FX = 'Converted at 317.68 rupees per euro, the 2025 average used across this atlas.';
const UN: Source = { name: 'UN International Migrant Stock 2024, via PopulationPyramid', url: 'https://www.populationpyramid.net/immigration-statistics/en/pakistan/2024/' };

export const population: StatSection[] = [
{ title: 'Census', stats: [
{ ...shared['Population'], note: 'World Bank figure. The 2023 census counted about 241 million in the four provinces and Islamabad, without Azad Kashmir and Gilgit-Baltistan.' },
{ ...shared['Births minus deaths'], note: 'Among the fastest natural growth of any large country.' },
{ label: 'Net migration', value: '−1.24 million', year: '2025', note: 'Far more people left than arrived, including Afghans returning and workers going abroad. A modelled international figure.', confidence: 'estimate', source: { name: 'World Bank / UN population figures', url: 'https://data.worldbank.org/indicator/SM.POP.NETM?locations=PK' } },
{ ...shared['Median age'], note: 'Half the people are older.' },
], bars: [
{ ...sharedCharts['Age structure'], note: 'World Bank figures from UN projections.' },
] },
{ title: 'Standard of living', livingTier: true, stats: [
shared['Human Development Index'],
{ ...shared['Life expectancy'], note: 'Average of men and women.' },
{ label: 'Minimum wage', value: '€128 / month', year: '2026', note: `40,700 rupees a month for unskilled work, set in the 2026–27 budget. Provinces set their own, and many workers are paid less. ${FX}`, confidence: 'computed', source: { name: 'Daily Pakistan: minimum wage, budget 2026–27', url: 'https://en.dailypakistan.com.pk/12-Jun-2026/pakistan-raises-minimum-wage-to-rs40700-in-budget-2026-27' } },
{ label: 'Monthly pay', value: '€123', year: '2025', note: `Mean pay of wage workers in the 2024–25 labour survey, 39,042 rupees. It includes part-time and informal jobs, so it is not a full-time wage and can sit below the legal minimum. ${FX}`, confidence: 'computed', source: { name: 'Pakistan Bureau of Statistics Labour Force Survey, via Profit', url: 'https://profit.pakistantoday.com.pk/2026/01/17/average-wages-in-pakistan-rise-62-to-rs39042-in-four-years-but-inflation-erodes-real-incomes' } },
{ label: 'At risk of poverty', value: '14.6%', year: '2024', note: 'Share of people under 60% of the middle level of spending, per person. It measures distance from the middle, not hardship, which is far more widespread.', confidence: 'computed', source: { name: 'World Bank Poverty and Inequality Platform', url: 'https://pip.worldbank.org/' } },
] },
{ title: 'Safety & fairness', stats: [
shared['Murder rate'],
shared['Rich–poor gap'],
shared['House price rise'],
shared['Corruption'],
] },
{ title: 'Peoples', intro: 'Punjabis are the largest group, followed by Pashtuns, Sindhis, Saraikis, Urdu-speaking Muhajirs and Baloch, with many smaller peoples in the mountains.', bars: [
{ title: 'Residents by citizenship', confidence: 'official', note: 'No recent official count of residents by citizenship was found.', segments: [] },
{ title: 'Religion', year: '2020', confidence: 'estimate', pie: true, source: { name: 'Pew Research Center, Religious Composition by Country 2010–2020', url: 'https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/' }, note: 'Pew figure. Most Muslims are Sunni, with a large Shia minority.', segments: [
{ label: 'Muslim', value: 96.5, color: '#2f6b5a', icon: 'muslim' },
{ label: 'Hindu', value: 2.1, color: '#c98b3a', icon: 'hindu' },
{ label: 'Christian', value: 1.3, color: '#8c3b2e', icon: 'christian' },
] },
], stats: [
{ label: 'Foreign residents', value: 'No comparable figure', note: 'No recent count of residents without Pakistani citizenship covers both registered and undocumented people.', confidence: 'unavailable' },
{ label: 'Born abroad', value: '3.5 M (1.4%)', year: '2024', note: 'UN estimate. It includes many born in India before or around the 1947 partition and their movement since.', confidence: 'estimate', source: UN },
{ label: 'Largest foreign group', value: 'Afghanistan, 1.9 M', year: '2024', note: 'People born in Afghanistan. Large numbers have been sent or gone back since late 2023.', confidence: 'estimate', source: UN },
], items: [
{ name: 'Afghanistan', detail: '1.9 million born there (2024)' },
{ name: 'India', detail: '1.6 million born there (2024)' },
{ name: 'China', detail: '3,600 (2024)' },
{ name: 'Myanmar', detail: '2,300 (2024)' },
{ name: 'Iran', detail: '2,100 (2024)' },
] },
];
