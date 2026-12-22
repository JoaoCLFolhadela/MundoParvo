import type { StatSection } from '../../types';
import { shared } from './shared';

export const population: StatSection[] = [
{ title: 'Census', stats: [
{ ...shared['Population'], note: 'World Bank mid-year figure, all residents. The population peaked around 2008–2010 and has been shrinking since.' },
{ label: 'Births minus deaths', value: '−938,000', year: '2024', note: 'Computed from 2024 birth and death rates for all residents. Births of Japanese nationals fell to a record low of about 671,000 in 2025.', confidence: 'computed', source: { name: 'World Bank birth and death rates', url: 'https://data.worldbank.org/indicator/SP.DYN.CDRT.IN' } },
{ label: 'Net migration', value: '+141,000', year: '2025', note: 'Arrivals minus departures (World Bank / UN estimate). Far too few to offset the natural decrease.', confidence: 'estimate', source: { name: 'World Bank, net migration (SM.POP.NETM)', url: 'https://data.worldbank.org/indicator/SM.POP.NETM' } },
{ label: 'Median age', value: '50.2 years', year: '2026', note: 'Half the people are older (UN projection). One of the oldest populations in the world.', confidence: 'estimate', source: { name: 'UN World Population Prospects, via Our World in Data', url: 'https://ourworldindata.org/grapher/median-age' } },
], bars: [
{ title: 'Age structure', year: '2025', confidence: 'estimate', source: { name: 'World Bank, population by age group', url: 'https://data.worldbank.org/indicator/SP.POP.65UP.TO.ZS' }, note: 'World Bank estimates from UN projections.', segments: [
{ label: 'Under 15', value: 11.2, color: '#7da64a' },
{ label: '15–64', value: 58.8, color: '#c98b3a' },
{ label: '65+', value: 30.0, color: '#8c3b2e' },
] },
] },
{ title: 'Standard of living', livingTier: true, stats: [
shared['Human Development Index'],
{ ...shared['Life expectancy'], note: 'Average of men and women. Japan is among the longest-lived countries in the world; women outlive men by about six years.' },
{ label: 'Minimum wage', value: '€1,206 / month', year: '2026', note: 'Japan sets hourly minimums by prefecture. This takes the 2026 weighted national average of ¥1,177 an hour times 2,080 hours a year, divided by 12. Prefectures range from ¥1,085 (Miyazaki) to ¥1,280 (Tokyo), phased in from October 2026. Converted at 169.11 yen per euro, the 2025 average used across this atlas.', confidence: 'computed', source: { name: 'Japan Institute for Labour Policy and Training: fiscal 2026 regional minimum wages (weighted average 1,177 yen)', url: 'https://www.jil.go.jp/kokunai/blt/backnumber/2026/10/special_03.html' } },
{ label: 'Monthly pay', value: '€2,755', year: '2025', note: 'Average gross monthly cash earnings of full-time (“general”) workers in firms with 5 or more staff, including overtime and bonuses spread over the year: ¥465,923. Converted at 169.11 yen per euro, the 2025 average used across this atlas.', confidence: 'computed', source: { name: 'Ministry of Health, Labour and Welfare, Monthly Labour Survey 2025', url: 'https://www.mhlw.go.jp/toukei/itiran/roudou/monthly/r07/25cr/dl/pdf25cr.pdf' } },
{ label: 'At risk of poverty', value: '20%', year: '2020', note: 'Share of people under 60% of the middle income, per person, so a little different from EU figures. Japan’s own relative poverty rate, with a 50% line, was 15.4% in 2021.', confidence: 'computed', source: { name: 'World Bank Poverty and Inequality Platform', url: 'https://pip.worldbank.org/' } },
] },
{ title: 'Safety & fairness', stats: [
shared['Murder rate'],
shared['Rich–poor gap'],
shared['House price rise'],
shared['Clean government'],
] },
{ title: 'Peoples', intro: 'Japan’s census records nationality, not ethnicity, so there is no official count of ethnic groups. The Ainu of Hokkaido are recognised in law as an indigenous people (2019); Ryukyuans in Okinawa have their own history and languages.', bars: [
{ title: 'Residents by citizenship', year: '2026', confidence: 'computed', source: { name: 'Immigration Services Agency, foreign residents at end of June 2026, via Nippon.com (Jiji)', url: 'https://www.nippon.com/en/news/yjj2026101600225/' }, note: '4.28 million foreign residents (end of June 2026) divided by the 2025 population of 123.4 million; the rest are taken as Japanese citizens.', segments: [
{ label: 'Japanese citizens', value: 96.5, color: '#2f6b5a' },
{ label: 'Foreign nationals', value: 3.5, color: '#d9b23d' },
] },
{ title: 'Religion', year: '2020', confidence: 'estimate', pie: true, source: { name: 'Pew Research Center, Religious Composition by Country 2010–2020', url: 'https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/' }, note: 'Pew estimate of what people say they belong to. Many Japanese take part in both Shinto and Buddhist rites without calling themselves believers, so shrine and temple membership counts are far higher.', segments: [
{ label: 'Buddhist', value: 37.2, color: '#c98b3a', icon: 'buddhist' },
{ label: 'Christian', value: 2.2, color: '#a8a27a', icon: 'christian' },
{ label: 'Muslim', value: 0.2, color: '#2f6b5a', icon: 'muslim' },
{ label: 'Other religions', value: 2.9, color: '#9a7f6a', icon: 'other' },
{ label: 'No religion', value: 57.5, color: '#c9b99a', icon: 'none' },
] },
], stats: [
{ label: 'Foreign residents', value: '4.28 M (3.5%)', year: '2026', note: 'Foreign nationals living in Japan at the end of June 2026, a record. The share is computed on the 2025 population.', confidence: 'computed', source: { name: 'Immigration Services Agency, foreign residents at end of June 2026, via Nippon.com (Jiji)', url: 'https://www.nippon.com/en/news/yjj2026101600225/' } },
{ label: 'Born abroad', value: '3.4 M (2.8%)', year: '2024', note: 'UN and World Bank estimate of residents born in another country.', confidence: 'estimate', source: { name: 'World Bank, international migrant stock (SM.POP.TOTL.ZS)', url: 'https://data.worldbank.org/indicator/SM.POP.TOTL.ZS' } },
{ label: 'Largest foreign group', value: 'China, 941,000', year: '2026', note: 'Chinese nationals at the end of June 2026.', confidence: 'official', source: { name: 'Immigration Services Agency, foreign residents at end of June 2026, via Nippon.com (Jiji)', url: 'https://www.nippon.com/en/news/yjj2026101600225/' } },
], items: [
{ name: 'China', detail: '941,031 residents (June 2026)' },
{ name: 'Vietnam', detail: '681,100 (end of 2025)' },
{ name: 'South Korea', detail: '407,341 (end of 2025), including long-settled families' },
{ name: 'Philippines', detail: '356,579 (end of 2025)' },
{ name: 'Nepal', detail: '300,992 (end of 2025)' },
] },
];
