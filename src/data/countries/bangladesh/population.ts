import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const UN: Source = { name: 'UN International Migrant Stock 2024, via Wikipedia: Demographics of Bangladesh', url: 'https://en.wikipedia.org/wiki/Demographics_of_Bangladesh#Immigration' };

export const population: StatSection[] = [
{ title: 'Census', stats: [
shared['Population'],
{ ...shared['Births minus deaths'], note: 'Families have shrunk quickly, to about two children each.' },
{ label: 'Net migration', value: '−402,000', year: '2025', note: 'More people left than arrived, many to work abroad. A modelled international figure.', confidence: 'estimate', source: { name: 'World Bank / UN population figures', url: 'https://data.worldbank.org/indicator/SM.POP.NETM?locations=BD' } },
{ ...shared['Median age'], note: 'Half the people are older.' },
], bars: [
{ ...sharedCharts['Age structure'], note: 'World Bank figures from UN projections.' },
] },
{ title: 'Standard of living', livingTier: true, stats: [
shared['Human Development Index'],
{ ...shared['Life expectancy'], note: 'Average of men and women.' },
{ label: 'Minimum wage', value: 'No national minimum', year: '2026', note: 'Wages are set by industry. In clothing factories the floor is 12,500 taka a month, about €91; a rise has been proposed.', confidence: 'official', source: { name: 'Trading Economics: Bangladesh minimum wages', url: 'https://tradingeconomics.com/bangladesh/minimum-wages' } },
{ label: 'Monthly pay', value: 'No comparable figure', note: 'No recent official average full-time wage was found. Most work is informal.', confidence: 'unavailable' },
{ label: 'At risk of poverty', value: '13.4%', year: '2022', note: 'Share of people under 60% of the middle consumption, per person, so a little different from EU figures.', confidence: 'computed', source: { name: 'World Bank Poverty and Inequality Platform', url: 'https://pip.worldbank.org/' } },
] },
{ title: 'Safety & fairness', stats: [
shared['Murder rate'],
shared['Rich–poor gap'],
{ ...shared['House price rise'], note: 'No official national house price index was found.' },
shared['Corruption'],
] },
{ title: 'Peoples', intro: 'Almost everyone is Bengali. Smaller peoples such as the Chakma, Marma, Santal and Garo live mainly in the southeastern hills and the north.', bars: [
{ title: 'Residents by citizenship', confidence: 'official', note: 'No official count of residents by citizenship was found.', segments: [] },
{ title: 'Religion', year: '2020', confidence: 'estimate', pie: true, source: { name: 'Pew Research Center, Religious Composition by Country 2010–2020', url: 'https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/' }, note: 'Pew figure.', segments: [
{ label: 'Muslim', value: 91.1, color: '#2f6b5a', icon: 'muslim' },
{ label: 'Hindu', value: 7.9, color: '#d08a3e', icon: 'hindu' },
{ label: 'Buddhist', value: 0.6, color: '#c98b3a', icon: 'buddhist' },
{ label: 'Christian', value: 0.3, color: '#8c3b2e', icon: 'christian' },
{ label: 'Other religions', value: 0.1, color: '#9a7f6a', icon: 'other' },
] },
], stats: [
{ label: 'Foreign residents', value: 'No comparable figure', note: 'No official count was found. Refugees from Myanmar are by far the largest group.', confidence: 'unavailable' },
{ label: 'Born abroad', value: '2.9 M (1.7%)', year: '2024', note: 'International migrants as modelled by the UN, refugees included.', confidence: 'estimate', source: UN },
{ label: 'Largest foreign group', value: 'Myanmar, over 1 M', year: '2024', note: 'Mostly Rohingya refugees in camps around Cox’s Bazar.', confidence: 'estimate', source: UN },
], items: [
{ name: 'Myanmar', detail: 'Over 1 million (2024)' },
{ name: 'Malaysia', detail: 'Over 210,000 (2024)' },
{ name: 'China', detail: 'Over 170,000 (2024)' },
{ name: 'Afghanistan', detail: 'Over 160,000 (2024)' },
{ name: 'India', detail: 'Over 40,000 (2024)' },
] },
];
