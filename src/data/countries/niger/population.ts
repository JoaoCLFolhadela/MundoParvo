import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const FX = 'Converted at 655.957 CFA francs per euro, a fixed rate.';
const FB: Source = { name: 'CIA World Factbook: Niger', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/ng.json' };
const UNHCR: Source = { name: 'UNHCR: Niger', url: 'https://data.unhcr.org/en/country/ner' };

export const population: StatSection[] = [
{ title: 'Census', stats: [
shared['Population'],
{ ...shared['Births minus deaths'], note: 'One of the fastest-growing populations in the world.' },
{ label: 'Net migration', value: '−16,000', year: '2025', note: 'More people left than arrived. A modelled figure from the yearly rate.', confidence: 'estimate', source: FB },
{ ...shared['Median age'], note: 'Half the people are younger than this.' },
], bars: [
{ ...sharedCharts['Age structure'], note: 'World Bank figures from UN projections.' },
] },
{ title: 'Standard of living', livingTier: true, stats: [
shared['Human Development Index'],
{ ...shared['Life expectancy'], note: 'Average of men and women.' },
{ label: 'Minimum wage', value: '€64 / month', year: '2025', note: `42,000 CFA francs, raised by about 40% in October 2025. It does not reach most informal and farm work. ${FX}`, confidence: 'computed', source: { name: 'Tchadinfos: Niger raises the minimum wage', url: 'https://tchadinfos.com/2025/10/23/niger-le-gouvernement-augmente-le-smig-de-3978/' } },
{ label: 'Monthly pay', value: 'No comparable figure', note: 'No official average full-time wage is published.', confidence: 'unavailable' },
{ label: 'At risk of poverty', value: 'No comparable figure', note: 'No figure on the same basis was found.', confidence: 'unavailable' },
] },
{ title: 'Safety & fairness', stats: [
{ ...shared['Murder rate'], note: 'No recent reliable count is published.' },
shared['Rich–poor gap'],
{ ...shared['House price rise'], note: 'No house price index is published.' },
shared['Corruption'],
] },
{ title: 'Peoples', intro: 'Hausa are a little over half the people, followed by Zarma and Songhai, Tuareg, Fulani and Kanuri, with smaller Tubu, Arab and Gurma communities.', bars: [
{ title: 'Residents by citizenship', confidence: 'official', note: 'No recent official split by citizenship was found.', segments: [] },
{ title: 'Religion', year: '2020', confidence: 'estimate', pie: true, source: { name: 'Pew Research Center, Religious Composition by Country 2010–2020', url: 'https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/' }, note: 'Pew figure. Most Muslims are Sunni.', segments: [
{ label: 'Muslim', value: 98.1, color: '#2f6b5a', icon: 'muslim' },
{ label: 'Christian', value: 0.5, color: '#8c3b2e', icon: 'christian' },
{ label: 'Other religions', value: 0.2, color: '#9a7f6a', icon: 'other' },
{ label: 'No religion', value: 1.2, color: '#c9b99a', icon: 'none' },
] },
], stats: [
{ label: 'Foreign residents', value: 'No comparable figure', note: 'No recent official count of residents by citizenship.', confidence: 'unavailable' },
{ label: 'Born abroad', value: 'No comparable figure', note: 'No recent official count. Many people have fled here from neighbouring wars.', confidence: 'unavailable' },
{ label: 'Largest foreign group', value: 'Nigeria', note: 'The largest group of refugees. There is no full count of all foreigners by nationality.', confidence: 'estimate', source: UNHCR },
], items: [
{ name: 'Nigeria', detail: 'Refugees from Boko Haram and bandit violence, mostly in Diffa and Maradi' },
{ name: 'Mali', detail: 'Refugees, mostly in Tillabéri and Tahoua' },
{ name: 'Burkina Faso', detail: 'Refugees near the western border' },
{ name: 'Benin', detail: 'Neighbours who come to work and trade' },
{ name: 'Chad', detail: 'Families and traders around Lake Chad' },
] },
];
