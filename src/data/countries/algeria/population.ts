import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const UNHCR: Source = { name: 'UNHCR Algeria factsheet, January 2024', url: 'https://www.unhcr.org/sites/default/files/2024-03/UNHCR%20Algeria%20Country%20Factsheet%20-%20January%202024.pdf' };
const WB_MIG: Source = { name: 'World Bank: international migrant stock (UN)', url: 'https://data.worldbank.org/indicator/SM.POP.TOTL.ZS?locations=DZ' };
const NONE = 'No comparable figure';

export const population: StatSection[] = [
{ title: 'Census', stats: [
shared['Population'],
{ ...shared['Births minus deaths'], note: 'A young country that is still growing fast.' },
{ label: 'Net migration', value: NONE, note: 'Departures and arrivals are not counted well enough to compare.', confidence: 'unavailable' },
{ ...shared['Median age'], note: 'Half the people are older.' },
], bars: [
{ ...sharedCharts['Age structure'], note: 'World Bank figures from UN projections.' },
] },
{ title: 'Standard of living', livingTier: true, stats: [
shared['Human Development Index'],
{ ...shared['Life expectancy'], note: 'Average of men and women.' },
{ label: 'Minimum wage', value: '€161 / month', year: '2026', note: 'National minimum of 24,000 dinars a month from January 2026. Converted at 148.7 dinars per euro, the 2025 average.', confidence: 'computed', source: { name: 'Radio Algérienne: minimum wage of 24,000 dinars', url: 'https://news.radioalgerie.dz/en/node/75102' } },
{ label: 'Monthly pay', value: NONE, note: 'No recent mean full-time wage from the statistics office was found.', confidence: 'unavailable' },
{ label: 'At risk of poverty', value: NONE, note: 'The last international household survey figure dates from 2011.', confidence: 'unavailable' },
] },
{ title: 'Safety & fairness', stats: [
shared['Murder rate'],
shared['Rich–poor gap'],
shared['House price rise'],
shared['Corruption'],
] },
{ title: 'Peoples', intro: 'Most Algerians are of mixed Arab and Amazigh (Berber) descent. Many speak an Amazigh language, among them Kabyles, Chaouis, Mozabites and Tuareg.', bars: [
{ title: 'Residents by citizenship', year: '2024', confidence: 'computed', source: WB_MIG, note: 'Based on the share of residents born abroad or foreign, as estimated by the United Nations.', segments: [
{ label: 'Algerian citizens', value: 99.4, color: '#2f6b5a' },
{ label: 'Foreign nationals', value: 0.6, color: '#d9b23d' },
] },
{ title: 'Religion', year: '2020', confidence: 'estimate', pie: true, source: { name: 'Pew Research Center, Religious Composition by Country 2010–2020', url: 'https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/' }, note: 'Islam is the state religion, and most Muslims are Sunni, with an Ibadi community in the M’Zab.', segments: [
{ label: 'Muslim', value: 98.4, color: '#2f6b5a', icon: 'muslim' },
{ label: 'Christian', value: 0.3, color: '#8c3b2e', icon: 'christian' },
{ label: 'No religion', value: 1.3, color: '#c9b99a', icon: 'none' },
] },
], stats: [
{ label: 'Foreign residents', value: '0.6%', year: '2024', note: 'A United Nations figure for international migrants, refugees among them.', confidence: 'estimate', source: WB_MIG },
{ label: 'Born abroad', value: NONE, note: 'No recent census count of people born abroad was found.', confidence: 'unavailable' },
{ label: 'Largest foreign group', value: 'Sahrawis, 173,600', year: '2024', note: 'Refugees from Western Sahara in camps near Tindouf. Their number is disputed.', confidence: 'estimate', source: UNHCR },
], items: [
{ name: 'Western Sahara', detail: '173,600 refugees (2024)' },
{ name: 'Syria', detail: '7,866 refugees (2024)' },
{ name: 'Mali', detail: '1,051 refugees (2024)' },
{ name: 'Guinea', detail: '781 refugees (2024)' },
{ name: 'Cameroon', detail: '533 refugees (2024)' },
] },
];
