import type { StatSection } from '../../types';
import { shared } from './shared';

export const population: StatSection[] = [
{ title: 'Census', stats: [
{ ...shared['Population'], note: 'World Bank mid-year figure. The population has started to shrink or stand still.' },
{ label: 'Births minus deaths', value: '−119,000', year: '2024', note: 'Births of 4.7 and deaths of 7.0 per 1,000 people. Korea has had more deaths than births since 2020.', confidence: 'computed', source: { name: 'World Bank birth and death rates', url: 'https://data.worldbank.org/indicator/SP.DYN.CBRT.IN?locations=KR' } },
{ label: 'Net migration', value: '+66,000', year: '2025', note: 'More people arrived than left. A modelled international estimate.', confidence: 'estimate', source: { name: 'World Bank / UN population estimates', url: 'https://data.worldbank.org/indicator/SM.POP.NETM?locations=KR' } },
{ label: 'Median age', value: '47 years', year: '2025', note: 'Half the people are older.', confidence: 'estimate', source: { name: 'CIA World Factbook: South Korea', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/ks.json' } },
], bars: [
{ title: 'Age structure', year: '2025', confidence: 'estimate', source: { name: 'World Bank, population by age group', url: 'https://data.worldbank.org/indicator/SP.POP.65UP.TO.ZS?locations=KR' }, note: 'World Bank estimates from UN projections.', segments: [
{ label: 'Under 15', value: 10.2, color: '#7da64a' },
{ label: '15–64', value: 69.5, color: '#c98b3a' },
{ label: '65+', value: 20.3, color: '#8c3b2e' },
] },
] },
{ title: 'Standard of living', livingTier: true, stats: [
shared['Human Development Index'],
{ ...shared['Life expectancy'], note: 'Average of men and women. Women live about six years longer.' },
{ label: 'Minimum wage', value: '€1,342 / month', year: '2026', note: 'National minimum of 2,156,880 won a month (10,320 won an hour) in 2026. It rises to 10,700 won an hour in 2027. Converted at 1,607 won per euro, the 2025 average used across this atlas.', confidence: 'computed', source: { name: 'WageIndicator: minimum wage in South Korea, 2026', url: 'https://wageindicator.org/work/minimum-wage/updates/2026/minimum-wage-updated-in-south-korea-from-01-january-2026-january-01-2026/' } },
{ label: 'Monthly pay', value: '€2,688', year: '2026', note: 'Mean total pay of regular workers, 4.32 million won, in the first half of 2026. Bonuses are included, overtime is not; temporary workers are left out. Converted at 1,607 won per euro, the 2025 average used across this atlas.', confidence: 'computed', source: { name: 'Herald Business: Korea Enterprises Federation analysis of labour ministry data', url: 'https://biz.heraldcorp.com/article/10879921' } },
{ label: 'At risk of poverty', value: '19.4%', year: '2021', note: 'Share of people under 60% of the middle income, per person, so a little different from EU figures.', confidence: 'computed', source: { name: 'World Bank Poverty and Inequality Platform', url: 'https://pip.worldbank.org/' } },
] },
{ title: 'Safety & fairness', stats: [
shared['Murder rate'],
shared['Rich–poor gap'],
shared['House price rise'],
shared['Corruption'],
] },
{ title: 'Peoples', intro: 'Most people are ethnic Koreans, one of the most uniform populations among large economies. Foreign residents, many of them ethnic Koreans from China, have grown quickly since the 1990s.', bars: [
{ title: 'Residents by citizenship', year: '2025', confidence: 'computed', source: { name: 'Korea Times: 2025 census foreign population', url: 'https://www.koreatimes.co.kr/economy/20260728/foreign-population-tops-4-as-korea-grapples-with-aging-workforce' }, note: '2025 census: 2.11 million foreigners among 51.82 million residents.', segments: [
{ label: 'Korean citizens', value: 95.9, color: '#2f6b5a' },
{ label: 'Foreign nationals', value: 4.1, color: '#d9b23d' },
] },
{ title: 'Religion', year: '2020', confidence: 'estimate', pie: true, source: { name: 'Pew Research Center, Religious Composition by Country 2010–2020', url: 'https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/' }, note: 'Pew estimate. Surveys differ, and many people without a religion still follow some Confucian customs.', segments: [
{ label: 'Christian', value: 32, color: '#8c3b2e', icon: 'christian' },
{ label: 'Buddhist', value: 19, color: '#c98b3a', icon: 'buddhist' },
{ label: 'Other religions', value: 0.7, color: '#9a7f6a', icon: 'other' },
{ label: 'No religion', value: 48.3, color: '#c9b99a', icon: 'none' },
] },
], stats: [
{ label: 'Foreign residents', value: '4.1%', year: '2025', note: 'About 2.11 million people in November 2025, the first time the share passed 4%.', confidence: 'official', source: { name: 'Korea Times: 2025 census foreign population', url: 'https://www.koreatimes.co.kr/economy/20260728/foreign-population-tops-4-as-korea-grapples-with-aging-workforce' } },
{ label: 'Born abroad', value: '1.8 M (3.5%)', year: '2024', note: 'International estimate of residents born outside the country.', confidence: 'estimate', source: { name: 'World Bank (SM.POP.TOTL.ZS)', url: 'https://data.worldbank.org/indicator/SM.POP.TOTL.ZS?locations=KR' } },
{ label: 'Largest foreign group', value: 'China, 995,562', year: '2026', note: 'All Chinese nationals staying in August 2026, many of them ethnic Koreans. This count includes short stays, so it is wider than the census.', confidence: 'official', source: { name: 'Korea Times: foreigners in Korea, August 2026', url: 'https://koreatimes.co.kr/southkorea/society/20260926/number-of-foreigners-in-korea-reaches-28-million-in-august' } },
], items: [
{ name: 'China', detail: '995,562 (Aug 2026)' },
{ name: 'Vietnam', detail: '383,244 (Aug 2026)' },
{ name: 'United States', detail: '181,325 (Aug 2026)' },
{ name: 'Thailand', detail: '4th largest (end of 2025)' },
{ name: 'Uzbekistan', detail: '5th largest (end of 2025)' },
] },
];
