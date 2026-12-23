import type { StatSection } from '../../types';
import { shared } from './shared';

export const population: StatSection[] = [
{ title: 'Census', stats: [
{ ...shared['Population'], note: 'World Bank mid-year figure. The Census Bureau counted about 342 million on 1 July 2026.' },
{ label: 'Births minus deaths', value: '+556,000', year: '2024', note: '3.63 million births minus 3.07 million deaths.', confidence: 'official', source: { name: 'CDC National Center for Health Statistics, via Wikipedia: Demographics of the United States', url: 'https://en.wikipedia.org/wiki/Demographics_of_the_United_States' } },
{ label: 'Net migration', value: '−28,000', year: '2026', note: 'Arrivals minus departures in the year to 1 July 2026 (Census Bureau estimate): slightly more people left than came, after +1.3 million the year before.', confidence: 'estimate', source: { name: 'US Census Bureau population estimates, December 2026, via Anadolu', url: 'https://aa.com.tr/en/americas/us-population-growth-slows-to-015-as-net-international-migration-turns-negative/4163208' } },
{ label: 'Median age', value: '39.4 years', year: '2025', note: 'Half the people are older. Young for a rich country.', confidence: 'official', source: { name: 'US Census Bureau estimates, via Wikipedia: Demographics of the United States', url: 'https://en.wikipedia.org/wiki/Demographics_of_the_United_States' } },
], bars: [
{ title: 'Age structure', year: '2025', confidence: 'estimate', source: { name: 'World Bank, population by age group', url: 'https://data.worldbank.org/indicator/SP.POP.65UP.TO.ZS' }, note: 'World Bank estimates from UN projections.', segments: [
{ label: 'Under 15', value: 17.1, color: '#7da64a' },
{ label: '15–64', value: 64.5, color: '#c98b3a' },
{ label: '65+', value: 18.4, color: '#8c3b2e' },
] },
] },
{ title: 'Standard of living', livingTier: true, stats: [
shared['Human Development Index'],
{ ...shared['Life expectancy'], note: 'Average of men and women. Lower than in most rich countries, partly because of drug overdoses, obesity, road deaths and guns.' },
{ label: 'Minimum wage', value: '€1,112 / month', year: '2026', note: 'Federal minimum of $7.25 an hour, unchanged since 2009, times 2,080 hours a year divided by 12. Many states and cities set much higher minimums, some above $16. Converted at 1.13 dollars per euro, the 2025 average used across this atlas.', confidence: 'computed', source: { name: 'US Department of Labor: minimum wage', url: 'https://www.dol.gov/general/topic/wages/minimumwage' } },
{ label: 'Monthly pay', value: '€5,421', year: '2025', note: 'Average gross pay of a full-time worker, before tax: $6,126 a month. Converted at 1.13 dollars per euro, the 2025 average used across this atlas.', confidence: 'computed', source: { name: 'OECD, Taxing Wages 2026 (United States)', url: 'https://www.oecd.org/en/publications/taxing-wages-2026_3a5169ef-en/full-report/united-states_4899032e.html' } },
{ label: 'At risk of poverty', value: '25.9%', year: '2024', note: 'Share of people under 60% of the middle income, per person, so a little different from EU figures. The official US poverty rate, on a fixed income line, was 10.2% in 2025.', confidence: 'computed', source: { name: 'World Bank Poverty and Inequality Platform', url: 'https://pip.worldbank.org/' } },
] },
{ title: 'Safety & fairness', stats: [
shared['Murder rate'],
shared['Rich–poor gap'],
shared['House price rise'],
shared['Corruption'],
] },
{ title: 'Peoples', intro: 'The census asks about race and, separately, Hispanic origin. In 2020: White 61.6%, Black 12.4%, Asian 6%, Native American and Alaska Native 1.1%, two or more races 10.2%; 19% were Hispanic of any race. 574 tribal nations are recognised.', bars: [
{ title: 'Residents by citizenship', year: '2024', confidence: 'computed', source: { name: 'Congressional Research Service IF11806 (ACS 2024)', url: 'https://www.everycrsreport.com/files/2026-09-22_IF11806_2b429d2e6a40f9f4a4127028843cbe681dc04dc1.html' }, note: '50.2 million born abroad, of whom 25.8 million are US citizens; the remaining 24.4 million are counted as non-citizens, against about 340 million residents.', segments: [
{ label: 'US citizens', value: 92.8, color: '#2f6b5a' },
{ label: 'Foreign nationals', value: 7.2, color: '#d9b23d' },
] },
{ title: 'Religion', year: '2020', confidence: 'estimate', pie: true, source: { name: 'Pew Research Center, Religious Composition by Country 2010–2020', url: 'https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/' }, note: 'Pew estimate of what people say they belong to. The Constitution forbids an official church.', segments: [
{ label: 'Christian', value: 64.0, color: '#8c3b2e', icon: 'christian' },
{ label: 'Jewish', value: 1.7, color: '#4f6b7a', icon: 'jewish' },
{ label: 'Buddhist', value: 1.3, color: '#c98b3a', icon: 'buddhist' },
{ label: 'Muslim', value: 1.2, color: '#2f6b5a', icon: 'muslim' },
{ label: 'Hindu', value: 0.9, color: '#d9702a', icon: 'hindu' },
{ label: 'Other religions', value: 1.2, color: '#9a7f6a', icon: 'other' },
{ label: 'No religion', value: 29.7, color: '#c9b99a', icon: 'none' },
] },
], stats: [
{ label: 'Foreign residents', value: '24.4 M (7.2%)', year: '2024', note: 'People born abroad who are not US citizens, including those without legal status who answered the survey.', confidence: 'computed', source: { name: 'Congressional Research Service IF11806 (ACS 2024)', url: 'https://www.everycrsreport.com/files/2026-09-22_IF11806_2b429d2e6a40f9f4a4127028843cbe681dc04dc1.html' } },
{ label: 'Born abroad', value: '50.2 M (14.8%)', year: '2024', note: 'Residents born in another country, naturalised citizens included. The largest number in the world.', confidence: 'official', source: { name: 'US Census Bureau, American Community Survey 2024, via Wikipedia: Demographics of the United States', url: 'https://en.wikipedia.org/wiki/Demographics_of_the_United_States' } },
{ label: 'Largest foreign group', value: 'Mexico, 11.1 million', year: '2024', note: 'Residents born in Mexico, whether or not they are now citizens.', confidence: 'official', source: { name: 'US Census Bureau, American Community Survey 2024, via Wikipedia: Demographics of the United States', url: 'https://en.wikipedia.org/wiki/Demographics_of_the_United_States' } },
], items: [
{ name: 'Mexico', detail: '11.1 million born there (2024)' },
{ name: 'India', detail: '3.2 million born there (2024)' },
{ name: 'China', detail: '3.0 million, counting Hong Kong and Taiwan (2024)' },
{ name: 'Philippines', detail: '2.2 million born there (2024)' },
{ name: 'Cuba', detail: '1.7 million born there (2024)' },
] },
];
