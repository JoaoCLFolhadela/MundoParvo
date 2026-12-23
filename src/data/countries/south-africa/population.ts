import type { StatSection } from '../../types';
import { shared } from './shared';

export const population: StatSection[] = [
{ title: 'Census', stats: [
{ ...shared['Population'], note: 'World Bank mid-year figure. The 2022 census counted 62 million.' },
{ label: 'Births minus deaths', value: '+598,000', year: '2024', note: 'Births of 18.5 and deaths of 9.2 per 1,000 people.', confidence: 'computed', source: { name: 'World Bank: birth and death rates (SP.DYN.CBRT.IN)', url: 'https://data.worldbank.org/indicator/SP.DYN.CBRT.IN?locations=ZA' } },
{ label: 'Net migration', value: '+146,000', year: '2025', note: 'More people arrived than left. A modelled international estimate.', confidence: 'estimate', source: { name: 'World Bank: net migration (SM.POP.NETM)', url: 'https://data.worldbank.org/indicator/SM.POP.NETM?locations=ZA' } },
{ label: 'Median age', value: '30.7 years', year: '2025', note: 'Half the people are older.', confidence: 'estimate', source: { name: 'CIA World Factbook: South Africa', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/sf.json' } },
], bars: [
{ title: 'Age structure', year: '2025', confidence: 'estimate', source: { name: 'World Bank: population by age group (SP.POP.65UP.TO.ZS)', url: 'https://data.worldbank.org/indicator/SP.POP.65UP.TO.ZS?locations=ZA' }, note: 'World Bank estimates from UN projections.', segments: [
{ label: 'Under 15', value: 25.7, color: '#7da64a' },
{ label: '15–64', value: 67.4, color: '#c98b3a' },
{ label: '65+', value: 6.9, color: '#8c3b2e' },
] },
] },
{ title: 'Standard of living', livingTier: true, stats: [
shared['Human Development Index'],
{ ...shared['Life expectancy'], note: 'Average of men and women. It fell sharply during the HIV epidemic and has since recovered.' },
{ label: 'Minimum wage', value: '€259 / month', year: '2026', note: 'National minimum of 30.23 rand an hour from March 2026, worked out for a 40-hour week. Some public works programmes pay less. Converted at 20.21 rand per euro, the 2025 average used across this atlas.', confidence: 'computed', source: { name: 'South African government: National Minimum Wage rises to R30.23 per hour', url: 'https://www.gov.za/news/media-statements/minister-nomakhosazana-meth-increases-statutory-national-minimum-wage-r3023' } },
{ label: 'Monthly pay', value: '€1,459', year: '2025', note: 'Average gross pay of 29,490 rand in formal jobs outside farming. It leaves out informal work, so typical incomes are much lower. Read at second hand. Converted at 20.21 rand per euro, the 2025 average used across this atlas.', confidence: 'estimate', source: { name: 'Wikipedia: Economy of South Africa', url: 'https://en.wikipedia.org/wiki/Economy_of_South_Africa' } },
{ label: 'At risk of poverty', value: '27.4%', year: '2022', note: 'Share of people under 60% of the middle level of consumption, per person, so a little different from EU figures. Far more live below national poverty lines.', confidence: 'computed', source: { name: 'World Bank Poverty and Inequality Platform', url: 'https://pip.worldbank.org/' } },
] },
{ title: 'Safety & fairness', stats: [
shared['Murder rate'],
shared['Rich–poor gap'],
shared['House price rise'],
shared['Corruption'],
] },
{ title: 'Peoples', intro: 'By the 2021 estimate about 81% of people are Black African, 9% Coloured (the census term for a distinct community of mixed ancestry), 8% white and 3% Indian or Asian. There are twelve official languages.', bars: [
{ title: 'Residents by citizenship', confidence: 'official', note: 'No comparable figure by citizenship was found.', segments: [
] },
{ title: 'Religion', year: '2020', confidence: 'estimate', pie: true, source: { name: 'Pew Research Center, Religious Composition by Country 2010–2020', url: 'https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/' }, note: 'Pew estimate. Many Christians also keep traditional African practices.', segments: [
{ label: 'Christian', value: 85.3, color: '#8c3b2e', icon: 'christian' },
{ label: 'Muslim', value: 1.6, color: '#2f6b5a', icon: 'muslim' },
{ label: 'Hindu', value: 1.1, color: '#d9b23d', icon: 'hindu' },
{ label: 'Jewish', value: 0.1, color: '#4f6b7a', icon: 'jewish' },
{ label: 'Other religions', value: 8.8, color: '#9a7f6a', icon: 'other' },
{ label: 'No religion', value: 3.1, color: '#c9b99a', icon: 'none' },
] },
], stats: [
{ label: 'Foreign residents', value: 'No comparable figure', note: 'The census figure commonly cited counts people born abroad, not foreign citizens.', confidence: 'official' },
{ label: 'Born abroad', value: '2.6 M (4.1%)', year: '2024', note: 'International estimate. The 2022 census counted fewer, about 2.4 million.', confidence: 'estimate', source: { name: 'World Bank: international migrant stock (SM.POP.TOTL.ZS)', url: 'https://data.worldbank.org/indicator/SM.POP.TOTL.ZS?locations=ZA' } },
{ label: 'Largest foreign group', value: 'Zimbabwe, 1,012,000', year: '2022', note: 'People born in Zimbabwe.', confidence: 'official', source: { name: 'Wikipedia: 2022 South African census', url: 'https://en.wikipedia.org/wiki/2022_South_African_census' } },
], items: [
{ name: 'Zimbabwe', detail: '1,012,100 (2022)' },
{ name: 'Mozambique', detail: '416,600 (2022)' },
{ name: 'Lesotho', detail: '227,800 (2022)' },
{ name: 'Malawi', detail: '198,800 (2022)' },
{ name: 'United Kingdom', detail: '61,300 (2022)' },
] },
];
