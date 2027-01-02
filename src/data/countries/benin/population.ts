import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const FB: Source = { name: 'CIA World Factbook: Benin', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/bn.json' };

export const population: StatSection[] = [
{ title: 'Census', stats: [
shared['Population'],
{ ...shared['Births minus deaths'], note: 'Families are large: about five children per woman at recent rates.' },
{ label: 'Net migration', value: 'No comparable figure', note: 'Movement across land borders is poorly recorded.', confidence: 'unavailable' },
{ ...shared['Median age'], note: 'Half the people are younger than this.' },
], bars: [
{ ...sharedCharts['Age structure'], note: 'World Bank figures from UN projections.' },
] },
{ title: 'Standard of living', livingTier: true, stats: [
{ ...shared['Human Development Index'] },
{ ...shared['Life expectancy'], note: 'Average of men and women.' },
{ label: 'Minimum wage', value: '€79 / month', year: '2023', note: 'National minimum of 52,000 CFA francs a month, set from January 2023. Converted at 655.957 per euro. Much informal work falls outside it.', confidence: 'computed', source: { name: 'WageIndicator: minimum wage revised in Benin', url: 'https://wageindicator.org/ai/work/minimum-wage/updates/2023/minimum-wage-revised-in-benin-from-01-january-2023-june-23-2023/' } },
{ label: 'Monthly pay', value: 'No comparable figure', note: 'No recent official average for full-time employees was found. Most work is informal.', confidence: 'unavailable' },
{ label: 'At risk of poverty', value: '17.4%', year: '2021', note: 'Share of people under 60% of the middle level of consumption, per person, so not like EU figures. By the national poverty line it was 36.2%.', confidence: 'computed', source: { name: 'World Bank Poverty and Inequality Platform', url: 'https://pip.worldbank.org/country-profiles/BEN' } },
] },
{ title: 'Safety & fairness', stats: [
shared['Murder rate'],
shared['Rich–poor gap'],
shared['House price rise'],
shared['Corruption'],
] },
{ title: 'Peoples', intro: 'Dozens of peoples live here. The largest groups are the Fon (about 38%), Adja (15%), Yoruba (12%) and Bariba (10%), followed by the Fulani, the Ottamari and others.', bars: [
{ title: 'Residents by citizenship', year: '2013', confidence: 'official', source: FB, note: '2013 census.', segments: [
{ label: 'Beninese', value: 98.1, color: '#2f6b5a' },
{ label: 'Foreign nationals', value: 1.9, color: '#d9b23d' },
] },
{ title: 'Religion', year: '2020', confidence: 'estimate', pie: true, source: { name: 'Pew Research Center, Religious Composition by Country 2010–2020', url: 'https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/' }, note: 'Pew figure. Other religions include Vodun, which many people also practise alongside another faith.', segments: [
{ label: 'Christian', value: 53.3, color: '#8c3b2e', icon: 'christian' },
{ label: 'Muslim', value: 31.4, color: '#3f6b4f', icon: 'muslim' },
{ label: 'Other religions', value: 10.5, color: '#9a7f6a', icon: 'other' },
{ label: 'No religion', value: 4.9, color: '#c9b99a', icon: 'none' },
] },
], stats: [
{ label: 'Foreign residents', value: '1.9%', year: '2013', note: 'Share of residents without Beninese citizenship, from the census.', confidence: 'official', source: FB },
{ label: 'Born abroad', value: 'No comparable figure', note: 'No figure on the same basis as other countries is charted here.', confidence: 'unavailable' },
{ label: 'Largest foreign group', value: 'No comparable figure', note: 'No recent official count by nationality was found. Most foreigners come from nearby West African countries.', confidence: 'unavailable' },
], items: [
{ name: 'Niger', detail: 'Northern neighbour' },
{ name: 'Togo', detail: 'Western neighbour' },
{ name: 'Nigeria', detail: 'Eastern neighbour' },
{ name: 'Burkina Faso', detail: 'North-western neighbour' },
{ name: 'Ghana', detail: 'Coastal traders and workers' },
] },
];
