import type { StatSection, Source } from '../../types';
import { shared } from './shared';

const CENSUS_CIT: Source = { name: 'Statistics Canada, 2021 Census: overview of Canadian citizenship', url: 'https://www150.statcan.gc.ca/n1/pub/11-627-m/11-627-m2022070-eng.htm' };
const CENSUS_BIRTH: Source = { name: 'Statistics Canada, 2021 Census, via Wikipedia: Canada immigration statistics', url: 'https://en.wikipedia.org/wiki/Canada_immigration_statistics' };
const WB_AGE: Source = { name: 'World Bank, population by age group', url: 'https://data.worldbank.org/indicator/SP.POP.65UP.TO.ZS?locations=CA' };

export const population: StatSection[] = [
{ title: 'Census', stats: [
{ ...shared['Population'], note: 'World Bank mid-year figure. Statistics Canada estimated 41.86 million on 1 October 2026.' },
{ label: 'Births minus deaths', value: '+41,650', year: '2024', note: 'Births of 8.9 and deaths of 7.9 per 1,000 people. The gap is close to closing: deaths outnumbered births in the last quarter of 2025.', confidence: 'computed', source: { name: 'World Bank birth and death rates', url: 'https://data.worldbank.org/indicator/SP.DYN.CBRT.IN?locations=CA' } },
{ label: 'Net migration', value: 'Net outflow', year: '2025', note: 'The population fell by about 102,000 in 2025 (preliminary) as temporary residents left, with births and deaths nearly level. This follows years of very large inflows. The World Bank still shows a net gain of 326,000, which predates this.', confidence: 'computed', source: { name: 'Statistics Canada, population estimates, fourth quarter 2025', url: 'https://www150.statcan.gc.ca/n1/daily-quotidien/260318/dq260318b-eng.htm' } },
{ label: 'Median age', value: '40.9 years', year: '2026', note: 'Half the people are older. Estimate for 1 July 2026.', confidence: 'official', source: { name: 'Statistics Canada, weekly review, September 2026', url: 'https://www.statcan.gc.ca/o1/en/plus/9334-weekly-review-september-21-25-2026' } },
], bars: [
{ title: 'Age structure', year: '2025', confidence: 'estimate', source: WB_AGE, note: 'World Bank estimates from UN projections.', segments: [
{ label: 'Under 15', value: 15.0, color: '#7da64a' },
{ label: '15–64', value: 64.7, color: '#c98b3a' },
{ label: '65+', value: 20.3, color: '#8c3b2e' },
] },
] },
{ title: 'Standard of living', livingTier: true, stats: [
shared['Human Development Index'],
{ ...shared['Life expectancy'], note: 'Average of men and women. The drug overdose crisis has held it back in recent years.' },
{ label: 'Minimum wage', value: '€1,991 / month', year: '2026', note: 'Federal minimum of 18.15 Canadian dollars an hour from April 2026, times 2,080 hours a year divided by 12. It covers only federally regulated work such as banks, airlines and post; each province and territory sets its own rate for everyone else. Converted at 1.58 Canadian dollars per euro.', confidence: 'computed', source: { name: 'Government of Canada: federal minimum wage, March 2026', url: 'https://www.canada.ca/en/employment-social-development/news/2026/03/government-of-canada-raises-the-federal-minimum-wage.html' } },
{ label: 'Monthly pay', value: '€4,874', year: '2025', note: 'OECD average gross wage of a full-time worker, 92,401 Canadian dollars a year, divided by 12. Before tax. Converted at 1.58 Canadian dollars per euro.', confidence: 'computed', source: { name: 'OECD, Taxing Wages 2026', url: 'https://www.oecd.org/en/publications/taxing-wages-2026_3a5169ef-en/full-report/overview_d93131c3.html' } },
{ label: 'At risk of poverty', value: '17.4%', year: '2022', note: 'Share of people under 60% of the middle income, per person, so a little different from EU figures. Canada’s official poverty line, based on the cost of a basket of goods, gave 11.0% in 2024.', confidence: 'computed', source: { name: 'World Bank Poverty and Inequality Platform', url: 'https://pip.worldbank.org/' } },
] },
{ title: 'Safety & fairness', stats: [
shared['Murder rate'],
shared['Rich–poor gap'],
shared['House price rise'],
shared['Clean government'],
] },
{ title: 'Peoples', intro: 'The First Nations, the Inuit and the Métis are the three Indigenous peoples recognised in the constitution, about 5% of the population in the 2021 census. Later arrivals came from France and Britain, then from all over the world.', bars: [
{ title: 'Residents by citizenship', year: '2021', confidence: 'official', source: CENSUS_CIT, note: 'Census 2021. Temporary residents have grown in number since then and began to fall in 2025.', segments: [
{ label: 'Canadian citizens', value: 91.2, color: '#2f6b5a' },
{ label: 'Foreign nationals', value: 8.8, color: '#d9b23d' },
] },
{ title: 'Religion', year: '2020', confidence: 'estimate', pie: true, source: { name: 'Pew Research Center, Religious Composition by Country 2010–2020', url: 'https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/' }, note: 'Pew estimate of what people say they belong to. There is no official church.', segments: [
{ label: 'Christian', value: 53.3, color: '#8c3b2e', icon: 'christian' },
{ label: 'Muslim', value: 4.9, color: '#2f6b5a', icon: 'muslim' },
{ label: 'Buddhist', value: 1.7, color: '#c98b3a', icon: 'buddhist' },
{ label: 'Hindu', value: 1.5, color: '#d9702a', icon: 'hindu' },
{ label: 'Jewish', value: 0.9, color: '#4f6b7a', icon: 'jewish' },
{ label: 'Other religions', value: 3.0, color: '#9a7f6a', icon: 'other' },
{ label: 'No religion', value: 34.6, color: '#c9b99a', icon: 'none' },
] },
], stats: [
{ label: 'Foreign residents', value: '8.8%', year: '2021', note: 'Share of residents without Canadian citizenship, about 3.2 million people. Temporary residents alone numbered 2.7 million in October 2026.', confidence: 'official', source: CENSUS_CIT },
{ label: 'Born abroad', value: '8.8 M (22.2%)', year: '2024', note: 'International estimate. The 2021 census counted 8.36 million immigrants, 23.0% of residents.', confidence: 'estimate', source: { name: 'World Bank / UN migrant stock', url: 'https://data.worldbank.org/indicator/SM.POP.TOTL.ZS?locations=CA' } },
{ label: 'Largest foreign group', value: 'India, 898,000', year: '2021', note: 'Residents born in India, whether or not they are now citizens.', confidence: 'official', source: CENSUS_BIRTH },
], items: [
{ name: 'India', detail: '898,000 born there (2021)' },
{ name: 'Philippines', detail: '720,000 born there (2021)' },
{ name: 'China', detail: '716,000 born there (2021)' },
{ name: 'United Kingdom', detail: '464,000 born there (2021)' },
{ name: 'United States', detail: '256,000 born there (2021)' },
] },
];
