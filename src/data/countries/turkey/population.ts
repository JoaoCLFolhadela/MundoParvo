import type { StatSection } from '../../types';
import { shared } from './shared';

export const population: StatSection[] = [
{ title: 'Census', stats: [
{ ...shared['Population'], note: 'World Bank mid-year figure. Syrians under temporary protection are not counted in the official register.' },
{ label: 'Births minus deaths', value: '+455,000', year: '2024', note: 'Births of 11.0 and deaths of 5.7 per 1,000 people. Births have fallen quickly.', confidence: 'computed', source: { name: 'World Bank (SP.DYN.CBRT.IN)', url: 'https://data.worldbank.org/indicator/SP.DYN.CBRT.IN?locations=TR' } },
{ label: 'Net migration', value: '−9,400', year: '2025', note: '393,829 people arrived and 403,216 left. International models show a much larger outflow, about 258,000.', confidence: 'computed', source: { name: 'TurkStat migration statistics, via Nordic Monitor', url: 'https://nordicmonitor.com/2026/06/official-data-shows-more-people-left-than-entered-turkey-as-population-declines-significantly-in-2025/' } },
{ label: 'Median age', value: '34.9 years', year: '2025', note: 'Half the people are older. From TurkStat.', confidence: 'official', source: { name: 'Wikipedia: Demographics of Turkey', url: 'https://en.wikipedia.org/wiki/Demographics_of_Turkey' } }
], bars: [
{ title: 'Age structure', year: '2025', confidence: 'estimate', source: { name: 'World Bank (SP.POP.65UP.TO.ZS)', url: 'https://data.worldbank.org/indicator/SP.POP.65UP.TO.ZS?locations=TR' }, note: 'World Bank estimates from UN projections.', segments: [
{ label: 'Under 15', value: 21.0, color: '#7da64a' },
{ label: '15–64', value: 68.4, color: '#c98b3a' },
{ label: '65+', value: 10.6, color: '#8c3b2e' }
] }
] },
{ title: 'Standard of living', livingTier: true, stats: [
shared['Human Development Index'],
{ ...shared['Life expectancy'], note: 'Average of men and women. Women live about five years longer.' },
{ label: 'Minimum wage', value: '€741 / month', year: '2026', note: 'National gross minimum of 33,030 lira a month from January 2026. Converted at 44.58 lira per euro, the 2025 average used across this atlas; the lira has weakened since. At 2026 rates it is worth considerably less in euros.', confidence: 'computed', source: { name: 'Bianet: 2026 minimum wage', url: 'https://bianet.org/haber/turkey-announces-27-minimum-wage-hike-for-2026-314866' } },
{ label: 'Monthly pay', value: 'No comparable figure', note: 'No recent official figure for average gross full-time pay was found that compares fairly with other countries.', confidence: 'official' },
{ label: 'At risk of poverty', value: '23.7%', year: '2023', note: 'Share of people under 60% of the middle income, per person, so a little different from EU figures.', confidence: 'computed', source: { name: 'World Bank Poverty and Inequality Platform', url: 'https://pip.worldbank.org/' } }
] },
{ title: 'Safety & fairness', stats: [
shared['Murder rate'],
shared['Rich–poor gap'],
shared['House price rise'],
shared['Corruption']
] },
{ title: 'Peoples', intro: 'Most people are Turks. Kurds are by far the largest minority, often put at about a fifth, though no census counts ethnicity. There are also Arabs, Circassians, Laz and small Armenian, Greek and Jewish communities.', bars: [
{ title: 'Residents by citizenship', year: '2024', confidence: 'computed', source: { name: 'TurkStat foreign residents, via Türkiye Today', url: 'https://www.turkiyetoday.com/turkiye/turkiyes-population-reaches-85-7m-foreign-residents-in-decline-116056' }, note: '1.48 million registered foreigners (2024) plus 2.26 million Syrians under temporary protection (June 2026), who are outside the 85.7 million register. The two dates differ.', segments: [
{ label: 'Turkish citizens', value: 95.7, color: '#2f6b5a' },
{ label: 'Syrians under protection', value: 2.6, color: '#c98b3a' },
{ label: 'Other foreigners', value: 1.7, color: '#d9b23d' }
] },
{ title: 'Religion', year: '2020', confidence: 'estimate', pie: true, source: { name: 'Pew Research Center, Religious Composition by Country 2010–2020', url: 'https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/' }, note: 'Pew estimate. Most Muslims are Sunni; a large minority are Alevi.', segments: [
{ label: 'Muslim', value: 97.1, color: '#2f6b5a', icon: 'muslim' },
{ label: 'Christian', value: 0.1, color: '#8c3b2e', icon: 'christian' },
{ label: 'Buddhist', value: 0.1, color: '#c98b3a', icon: 'buddhist' },
{ label: 'Other religions', value: 0.1, color: '#9a7f6a', icon: 'other' },
{ label: 'No religion', value: 2.5, color: '#c9b99a', icon: 'none' }
] }
], stats: [
{ label: 'Foreign residents', value: '4.3%', year: '2024', note: '1.48 million registered foreigners (2024) and 2.26 million Syrians under temporary protection (2026), out of about 88 million people.', confidence: 'computed', source: { name: 'TurkStat foreign residents, via Türkiye Today', url: 'https://www.turkiyetoday.com/turkiye/turkiyes-population-reaches-85-7m-foreign-residents-in-decline-116056' } },
{ label: 'Born abroad', value: '7.1 M (8.1%)', year: '2024', note: 'International estimate, which includes refugees.', confidence: 'estimate', source: { name: 'World Bank (SM.POP.TOTL.ZS)', url: 'https://data.worldbank.org/indicator/SM.POP.TOTL.ZS?locations=TR' } },
{ label: 'Largest foreign group', value: 'Syria, 2.26 M', year: '2026', note: 'Syrians under temporary protection, June 2026. The number was 3.7 million in 2021.', confidence: 'official', source: { name: 'Wikipedia: Syrians in Turkey', url: 'https://en.wikipedia.org/wiki/Syrians_in_Turkey' } }
], items: [
{ name: 'Syria', detail: '2.26 M under protection (2026)' },
{ name: 'Iraq', detail: '178,000 registered (2024)' },
{ name: 'Afghanistan', detail: '139,000 registered (2024)' },
{ name: 'Germany', detail: '116,000 registered (2024)' },
{ name: 'Turkmenistan', detail: '114,000 registered (2024)' }
] }
];
