import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const UN: Source = { name: 'UN DESA: International Migrant Stock', url: 'https://www.un.org/development/desa/pd/content/international-migrant-stock' };

export const population: StatSection[] = [
{ title: 'Census', stats: [
shared['Population'],
{ ...shared['Births minus deaths'], note: 'Many young people keep the population growing.' },
{ label: 'Net migration', value: 'No comparable figure', note: 'Many people leave, above all for South Africa and Britain, but the flows are poorly counted.', confidence: 'unavailable' },
{ ...shared['Median age'], note: 'Half the people are younger.' },
], bars: [
{ ...sharedCharts['Age structure'], note: 'World Bank figures from UN projections.' },
] },
{ title: 'Standard of living', livingTier: true, stats: [
shared['Human Development Index'],
{ ...shared['Life expectancy'], note: 'Average of men and women. It has recovered strongly since the worst years of HIV.' },
{ label: 'Minimum wage', value: '€239 / month', year: '2026', note: 'Set in June 2026 at 270 US dollars for workers without a sector agreement, paid in ZiG. Domestic workers have a lower floor. Converted at 1.13 US dollars per euro.', confidence: 'estimate', source: { name: 'Equity Axis: Zimbabwe raises minimum wage', url: 'https://equityaxis.net/post/19159/2026/6/zimbabwe-raises-minimum-wage-by-80-as-zig-delivers-first-credible-local-currency-wage-floor-since-dollarisation' } },
{ label: 'Monthly pay', value: 'No comparable figure', note: 'No recent average full-time pay is published on a comparable basis.', confidence: 'unavailable' },
{ label: 'At risk of poverty', value: 'No comparable figure', note: 'Only a national poverty line is published, which is measured differently.', confidence: 'unavailable' },
] },
{ title: 'Safety & fairness', stats: [
shared['Murder rate'],
shared['Rich–poor gap'],
shared['House price rise'],
shared['Corruption'],
] },
{ title: 'Peoples', intro: 'Nearly everyone is African. The Shona are by far the largest group and the Ndebele, mostly in the southwest, the second, with smaller peoples such as the Tonga, Kalanga, Venda and Shangani.', bars: [
{ title: 'Residents by citizenship', confidence: 'official', note: 'No current official count of foreign citizens was found.', segments: [] },
{ title: 'Religion', year: '2020', confidence: 'estimate', pie: true, source: { name: 'Pew Research Center, Religious Composition by Country 2010–2020', url: 'https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/' }, note: 'Pew figure. Apostolic churches are very large, and many people also keep ancestral beliefs.', segments: [
{ label: 'Christian', value: 87.2, color: '#8c3b2e', icon: 'christian' },
{ label: 'Muslim', value: 0.5, color: '#2f6b5a', icon: 'muslim' },
{ label: 'Other religions', value: 1.7, color: '#9a7f6a', icon: 'other' },
{ label: 'No religion', value: 10.6, color: '#c9b99a', icon: 'none' },
] },
], stats: [
{ label: 'Foreign residents', value: 'No comparable figure', note: 'No current official count of residents without Zimbabwean citizenship was found.', confidence: 'unavailable' },
{ label: 'Born abroad', value: 'No comparable figure', note: 'International figures for residents born abroad are modelled and not charted for this country.', confidence: 'unavailable' },
{ label: 'Largest foreign group', value: 'Mozambique', note: 'Based on UN migrant figures by country of origin.', confidence: 'estimate', source: UN },
], items: [
{ name: 'Mozambique', detail: 'The eastern neighbour' },
{ name: 'Malawi', detail: 'Many families of farm and mine workers' },
{ name: 'Zambia', detail: 'Across the Zambezi' },
{ name: 'South Africa', detail: 'The southern neighbour' },
{ name: 'United Kingdom', detail: 'The former colonial power' },
] },
];
