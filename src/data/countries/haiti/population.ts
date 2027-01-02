import type { StatSection } from '../../types';
import { shared, sharedCharts } from './shared';

export const population: StatSection[] = [
{ title: 'Census', stats: [
shared['Population'],
{ ...shared['Births minus deaths'], note: 'Births far outnumber deaths.' },
{ label: 'Net migration', value: 'No comparable figure', note: 'No measured count. Many Haitians have left for the Dominican Republic, the United States and elsewhere.', confidence: 'unavailable' },
{ ...shared['Median age'], note: 'Half the people are younger.' },
], bars: [
{ ...sharedCharts['Age structure'], note: 'World Bank figures from UN projections.' },
] },
{ title: 'Standard of living', livingTier: true, stats: [
shared['Human Development Index'],
{ ...shared['Life expectancy'], note: 'Average of men and women. Women live longer.' },
{ label: 'Minimum wage', value: '€176 / month', year: '2026', note: 'The 1,000 gourdes a day set for export clothing work, over 26 days. Other sectors have their own, mostly lower, rates, and informal work is not covered. Converted at about 148 gourdes per euro (2025).', confidence: 'computed', source: { name: 'Le National: minimum wage of 1,000 gourdes', url: 'https://www.lenational.org/post_article.php?pol=7912' } },
{ label: 'Monthly pay', value: 'No comparable figure', note: 'No recent official figure for full-time pay.', confidence: 'unavailable' },
{ label: 'At risk of poverty', value: 'No comparable figure', note: 'No recent household survey allows a comparable figure.', confidence: 'unavailable' },
] },
{ title: 'Safety & fairness', stats: [
shared['Murder rate'],
{ ...shared['Rich–poor gap'], note: 'No recent household survey.' },
{ ...shared['House price rise'], note: 'No house price index is published.' },
shared['Corruption'],
] },
{ title: 'Peoples', intro: 'Most Haitians descend from Africans brought to the island in slavery. A small minority has mixed or European ancestry, or comes from families from the Levant.', bars: [
{ title: 'Residents by citizenship', confidence: 'official', note: 'No recent count of residents by citizenship was found.', segments: [] },
{ title: 'Religion', year: '2020', confidence: 'estimate', pie: true, source: { name: 'Pew Research Center, Religious Composition by Country 2010–2020', url: 'https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/' }, note: 'Pew figure. Many people also take part in Vodou alongside another faith.', segments: [
{ label: 'Christian', value: 88.8, color: '#8c3b2e', icon: 'christian' },
{ label: 'Other religions', value: 1.9, color: '#9a7f6a', icon: 'other' },
{ label: 'No religion', value: 9.4, color: '#c9b99a', icon: 'none' },
] },
], stats: [
{ label: 'Foreign residents', value: 'No comparable figure', note: 'No recent count.', confidence: 'unavailable' },
{ label: 'Born abroad', value: 'No comparable figure', note: 'No recent reliable count.', confidence: 'unavailable' },
{ label: 'Largest foreign group', value: 'No comparable figure', note: 'No count by nationality was found. The list shows communities known to be present.', confidence: 'unavailable' },
], items: [
{ name: 'Dominican Republic', detail: 'Traders and workers from next door' },
{ name: 'United States', detail: 'Many are of Haitian family' },
{ name: 'France', detail: 'A small community' },
{ name: 'Cuba', detail: 'Including medical staff' },
{ name: 'Canada', detail: 'Many are of Haitian family' },
] },
];
