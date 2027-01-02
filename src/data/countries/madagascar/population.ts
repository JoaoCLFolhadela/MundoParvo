import type { StatSection } from '../../types';
import { shared, sharedCharts } from './shared';

const NONE_FOREIGN = 'No recent official count comparable with other countries was found.';

export const population: StatSection[] = [
{ title: 'Census', stats: [
shared['Population'],
{ ...shared['Births minus deaths'], note: 'Families are large and the population grows fast.' },
{ label: 'Net migration', value: 'No comparable figure', note: 'Movement in and out is small compared with the population.', confidence: 'unavailable' },
{ ...shared['Median age'], note: 'Half the people are younger. One of the youngest populations.' },
], bars: [
{ ...sharedCharts['Age structure'], note: 'World Bank figures from UN projections.' },
] },
{ title: 'Standard of living', livingTier: true, stats: [
shared['Human Development Index'],
{ ...shared['Life expectancy'], note: 'Average of men and women.' },
{ label: 'Minimum wage', value: '€62 / month', year: '2026', note: 'Private-sector hiring minimum of 315,000 ariary from October 2026. Press reports say it is not yet applied everywhere, and it does not reach informal work. Converted at about 5,120 ariary per euro.', confidence: 'computed', source: { name: 'News Mada: minimum wage from 1 October 2026', url: 'https://newsmada.com/?p=202922' } },
{ label: 'Monthly pay', value: 'No comparable figure', note: 'No official average full-time wage was found. Most people farm or work informally.', confidence: 'unavailable' },
{ label: 'At risk of poverty', value: 'No comparable figure', note: 'The share under 60% of the middle income was not available. Extreme poverty is very widespread.', confidence: 'unavailable' },
] },
{ title: 'Safety & fairness', stats: [
{ ...shared['Murder rate'], note: 'No recent comparable count.' },
shared['Rich–poor gap'],
{ ...shared['House price rise'], note: 'No official house price index was found.' },
shared['Corruption'],
] },
{ title: 'Peoples', intro: 'The Malagasy descend mainly from settlers from island Southeast Asia and East Africa and share one language. They are often described as some eighteen groups, among them the Merina, Betsimisaraka, Betsileo, Tsimihety and Sakalava.', bars: [
{ title: 'Residents by citizenship', confidence: 'official', note: NONE_FOREIGN, segments: [] },
{ title: 'Religion', year: '2020', confidence: 'estimate', pie: true, source: { name: 'Pew Research Center, Religious Composition by Country 2010–2020', url: 'https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/' }, note: 'Many people also keep ancestral customs alongside a church or mosque.', segments: [
{ label: 'Christian', value: 74.2, color: '#8c3b2e', icon: 'christian' },
{ label: 'Muslim', value: 1.2, color: '#2f6b5a', icon: 'muslim' },
{ label: 'Hindu', value: 0.1, color: '#c98b3a', icon: 'hindu' },
{ label: 'Other religions', value: 2.2, color: '#9a7f6a', icon: 'other' },
{ label: 'No religion', value: 22.3, color: '#c9b99a', icon: 'none' },
] },
], stats: [
{ label: 'Foreign residents', value: 'No comparable figure', note: NONE_FOREIGN, confidence: 'unavailable' },
{ label: 'Born abroad', value: 'No comparable figure', note: NONE_FOREIGN, confidence: 'unavailable' },
{ label: 'Largest foreign group', value: 'No comparable figure', note: 'The communities below are long established; some of their members are Malagasy citizens. They are not ranked.', confidence: 'unavailable' },
], items: [
{ name: 'French', detail: 'Residents and families with ties to the former colonial power.' },
{ name: 'Comorians', detail: 'Mostly in the northwest, around Mahajanga.' },
{ name: 'Indo-Pakistanis', detail: 'Known as Karana, active in trade for generations.' },
{ name: 'Chinese', detail: 'Old trading families and newer arrivals.' },
{ name: 'Creoles', detail: 'Families with roots in Réunion and Mauritius.' },
] },
];
