import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const UNHCR: Source = { name: 'UNHCR: Uganda data', url: 'https://data.unhcr.org/en/country/uga' };

export const population: StatSection[] = [
{ title: 'Census', stats: [
shared['Population'],
{ ...shared['Births minus deaths'], note: 'One of the fastest-growing populations in the world.' },
{ label: 'Net migration', value: '−119,000', year: '2025', note: 'More people left than arrived. A modelled international figure.', confidence: 'estimate', source: { name: 'World Bank / UN population figures', url: 'https://data.worldbank.org/indicator/SM.POP.NETM?locations=UG' } },
{ ...shared['Median age'], note: 'Half the people are younger. One of the youngest countries anywhere.' },
], bars: [
{ ...sharedCharts['Age structure'], note: 'World Bank figures from UN projections.' },
] },
{ title: 'Standard of living', livingTier: true, stats: [
shared['Human Development Index'],
{ ...shared['Life expectancy'], note: 'Average of men and women.' },
{ label: 'Minimum wage', value: 'No national minimum', note: 'A legal floor of 6,000 shillings a month set in 1984 was never updated and means nothing today. Attempts to set a new one have not become law.', confidence: 'official', source: { name: 'Wikipedia: List of countries by minimum wage', url: 'https://en.wikipedia.org/wiki/List_of_countries_by_minimum_wage' } },
{ label: 'Monthly pay', value: 'No comparable figure', note: 'No recent official average of full-time gross pay was found.', confidence: 'unavailable' },
{ label: 'At risk of poverty', value: 'No comparable figure', note: 'No figure on the 60%-of-middle-income measure was found. About 20% lived below the national poverty line in 2019.', confidence: 'unavailable', source: { name: 'CIA World Factbook: Uganda', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/ug.json' } },
] },
{ title: 'Safety & fairness', stats: [
shared['Murder rate'],
shared['Rich–poor gap'],
{ ...shared['House price rise'], note: 'No comparable national house price index was found.' },
shared['Corruption'],
] },
{ title: 'Peoples', intro: 'Dozens of peoples: Bantu-speaking groups such as the Baganda, Banyankole and Basoga in the south and west, and Nilotic and Sudanic speakers such as the Acholi, Langi, Iteso and Lugbara in the north and east.', bars: [
{ title: 'Residents by citizenship', confidence: 'official', note: 'No comparable official count of residents by citizenship was found.', segments: [] },
{ title: 'Religion', year: '2020', confidence: 'estimate', pie: true, source: { name: 'Pew Research Center, Religious Composition by Country 2010–2020', url: 'https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/' }, note: 'Pew figure. Christians are mostly Catholic, Anglican and Pentecostal.', segments: [
{ label: 'Christian', value: 87.7, color: '#8c3b2e', icon: 'christian' },
{ label: 'Muslim', value: 11.4, color: '#2f6b5a', icon: 'muslim' },
{ label: 'Other religions', value: 0.7, color: '#9a7f6a', icon: 'other' },
{ label: 'No religion', value: 0.1, color: '#c9b99a', icon: 'none' },
] },
], stats: [
{ label: 'Foreign residents', value: 'No comparable figure', note: 'No official count by citizenship was found. About 2.1 million refugees and asylum seekers were registered in November 2026, the most of any African country.', confidence: 'unavailable', source: UNHCR },
{ label: 'Born abroad', value: '2.1 M (4.1%)', year: '2024', note: 'A modelled international figure.', confidence: 'estimate', source: { name: 'World Bank / UN migrant stock', url: 'https://data.worldbank.org/indicator/SM.POP.TOTL.ZS?locations=UG' } },
{ label: 'Largest foreign group', value: 'South Sudan', note: 'Mostly refugees, settled largely in the northwest.', confidence: 'estimate', source: UNHCR },
], items: [
{ name: 'South Sudan', detail: 'The largest refugee group, mainly in the northwest' },
{ name: 'DR Congo', detail: 'The second largest, mainly in the southwest' },
{ name: 'Sudan', detail: 'Many arrived after war broke out in 2023' },
{ name: 'Eritrea', detail: 'Many live in Kampala' },
{ name: 'Somalia', detail: 'A long-settled community, much of it in Kampala' },
] },
];
