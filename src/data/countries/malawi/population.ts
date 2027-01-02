import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const none = 'No comparable figure';
const FB: Source = { name: 'CIA World Factbook: Malawi', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/mi.json' };

export const population: StatSection[] = [
{ title: 'Census', stats: [
shared['Population'],
{ ...shared['Births minus deaths'], note: 'Births far outnumber deaths, so the country grows fast.' },
{ label: 'Net migration', value: '−5,600', year: '2025', note: 'A few more people left than arrived. A modelled international figure.', confidence: 'estimate', source: { name: 'World Bank / UN population figures', url: 'https://data.worldbank.org/indicator/SM.POP.NETM?locations=MW' } },
{ ...shared['Median age'], note: 'Half the people are younger. One of the youngest countries.' },
], bars: [
{ ...sharedCharts['Age structure'], note: 'World Bank figures from UN projections.' },
] },
{ title: 'Standard of living', livingTier: true, stats: [
shared['Human Development Index'],
{ ...shared['Life expectancy'], note: 'Average of men and women. It has risen strongly since the worst years of HIV.' },
{ label: 'Minimum wage', value: 'From €43 / month', year: '2026', note: 'Set by sector from June 2026. Domestic workers have the lowest floor, 83,720 kwacha; commercial workers get at least 157,500. Converted at 1,959 kwacha per euro.', confidence: 'computed', source: { name: 'The Nation: government gazettes new minimum wage', url: 'https://mwnation.com/govt-gazettes-new-minimum-wage-2/' } },
{ label: 'Monthly pay', value: none, note: 'Most people farm or work informally, and no recent average full-time wage was found.', confidence: 'unavailable' },
{ label: 'At risk of poverty', value: '18.5%', year: '2019', note: 'Share of people under 60% of the middle consumption, per person. This measures the gap to others: about half are under the national poverty line.', confidence: 'computed', source: { name: 'World Bank Poverty and Inequality Platform', url: 'https://pip.worldbank.org/country-profiles/MWI' } },
] },
{ title: 'Safety & fairness', stats: [
{ ...shared['Murder rate'], note: 'The international figures are too old to compare.' },
shared['Rich–poor gap'],
{ ...shared['House price rise'], note: 'No official house price index.' },
shared['Corruption'],
] },
{ title: 'Peoples', intro: 'The Chewa are the largest group, about a third, followed by the Lomwe, Yao, Ngoni and Tumbuka.', bars: [
{ title: 'Residents by citizenship', year: '2018', confidence: 'official', source: FB, note: '2018 figures: very few residents are foreigners.', segments: [
{ label: 'Malawians', value: 99.7, color: '#2f6b5a' },
{ label: 'Foreigners', value: 0.3, color: '#d9b23d' },
] },
{ title: 'Religion', year: '2020', confidence: 'estimate', pie: true, source: { name: 'Pew Research Center, Religious Composition by Country 2010–2020', url: 'https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/' }, note: 'Pew figure.', segments: [
{ label: 'Christian', value: 87.4, color: '#8c3b2e', icon: 'christian' },
{ label: 'Muslim', value: 11.6, color: '#2f6b5a', icon: 'muslim' },
{ label: 'Other religions', value: 0.2, color: '#9a7f6a', icon: 'other' },
{ label: 'No religion', value: 0.9, color: '#c9b99a', icon: 'none' },
] },
], stats: [
{ label: 'Foreign residents', value: '0.3%', year: '2018', note: 'Share of people counted as foreign.', confidence: 'official', source: FB },
{ label: 'Born abroad', value: '187,000 (0.9%)', year: '2024', note: 'United Nations estimate of residents born in another country.', confidence: 'estimate', source: { name: 'World Bank / UN migrant stock', url: 'https://data.worldbank.org/indicator/SM.POP.TOTL?locations=MW' } },
{ label: 'Largest foreign group', value: none, note: 'No recent count by country of origin was found.', confidence: 'unavailable' },
], items: [
{ name: 'Mozambique', detail: 'Neighbours with family ties across a long border.' },
{ name: 'DR Congo', detail: 'Most residents of Dzaleka refugee camp.' },
{ name: 'Burundi', detail: 'Refugees, many at Dzaleka.' },
{ name: 'Rwanda', detail: 'Refugees, many at Dzaleka.' },
{ name: 'Zambia', detail: 'Cross-border families and traders.' },
] },
];
