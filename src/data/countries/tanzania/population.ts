import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const FX = 'Converted at 2,935 shillings per euro, the 2024 average.';
const CENSUS: Source = { name: 'National Bureau of Statistics: Migration and Urbanization in Tanzania (2022 census)', url: 'https://www.nbs.go.tz/uploads/statistics/documents/en-1769966854-Migration%20and%20Urbanization%20in%20Tanzania.pdf' };
const DESA: Source = { name: 'UN migrant stock 2020, via Migrants & Refugees Section country profile', url: 'https://migrants-refugees.va/it/wp-content/uploads/sites/3/2023/01/2022-CP-Tanzania.pdf' };

export const population: StatSection[] = [
{ title: 'Census', stats: [
{ ...shared['Population'], note: 'World Bank figure. The 2022 census counted 61.7 million.' },
{ ...shared['Births minus deaths'], note: 'One of the fastest-growing populations in the world.' },
{ label: 'Net migration', value: '−13,000', year: '2025', note: 'Slightly more people left than arrived. A modelled international figure.', confidence: 'estimate', source: { name: 'World Bank / UN population figures', url: 'https://data.worldbank.org/indicator/SM.POP.NETM?locations=TZ' } },
{ ...shared['Median age'], note: 'Half the people are younger than this.' },
], bars: [
{ ...sharedCharts['Age structure'], note: 'World Bank figures from UN projections.' },
] },
{ title: 'Standard of living', livingTier: true, stats: [
shared['Human Development Index'],
{ ...shared['Life expectancy'], note: 'Average of men and women.' },
{ label: 'Minimum wage', value: 'No national minimum', year: '2026', note: `Private employers follow rates set by sector, from 1 January 2026: €27 a month for some domestic workers up to €261 in energy at international firms. ${FX}`, confidence: 'official', source: { name: 'Clyde & Co: the new wage order', url: 'https://www.clydeco.com/en/insights/2026/02/introduction-of-a-new-wage-order-in-tanzania' } },
{ label: 'Monthly pay', value: '€208', year: '2024', note: `Average cash earnings in formal jobs, 609,354 shillings (2023/24 survey), before tax. Most workers are outside formal jobs. ${FX}`, confidence: 'computed', source: { name: 'The Citizen: NBS employment and earnings survey', url: 'https://thecitizen.co.tz/tanzania/business/widening-wage-gap-raises-questions-about-tanzania-s-economic-inclusivity-5284054' } },
{ label: 'At risk of poverty', value: '17.7%', year: '2018', note: 'Share of people under 60% of the middle consumption, per person, so not the same as EU figures.', confidence: 'computed', source: { name: 'World Bank Poverty and Inequality Platform', url: 'https://pip.worldbank.org/' } },
] },
{ title: 'Safety & fairness', stats: [
shared['Murder rate'],
shared['Rich–poor gap'],
{ ...shared['House price rise'], note: 'No national house price index was found.' },
shared['Corruption'],
] },
{ title: 'Peoples', intro: 'More than 120 peoples live here, most speaking Bantu languages; the Sukuma are the largest. Arab, Indian and European communities are small, and Zanzibar’s people mix African and Arab roots.', bars: [
{ title: 'Residents by citizenship', year: '2022', confidence: 'computed', source: CENSUS, note: 'Census 2022: about 283,000 non-Tanzanians among 61.7 million residents.', segments: [
{ label: 'Tanzanian citizens', value: 99.5, color: '#2f6b5a' },
{ label: 'Foreign nationals', value: 0.5, color: '#d9b23d' },
] },
{ title: 'Religion', year: '2020', confidence: 'estimate', pie: true, source: { name: 'Pew Research Center, Religious Composition by Country 2010–2020', url: 'https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/' }, note: 'Pew figure; the census does not ask about religion. Zanzibar is almost entirely Muslim.', segments: [
{ label: 'Christian', value: 64.7, color: '#8c3b2e', icon: 'christian' },
{ label: 'Muslim', value: 29.9, color: '#2f6b5a', icon: 'muslim' },
{ label: 'Other religions', value: 2.0, color: '#9a7f6a', icon: 'other' },
{ label: 'No religion', value: 3.5, color: '#c9b99a', icon: 'none' },
] },
], stats: [
{ label: 'Foreign residents', value: '0.5%', year: '2022', note: 'People without Tanzanian citizenship counted in the census, about 283,000.', confidence: 'computed', source: CENSUS },
{ label: 'Born abroad', value: '462,000 (0.7%)', year: '2024', note: 'A modelled international figure.', confidence: 'estimate', source: { name: 'World Bank: international migrant stock', url: 'https://data.worldbank.org/indicator/SM.POP.TOTL?locations=TZ' } },
{ label: 'Largest foreign group', value: 'Burundi, 222,000', year: '2020', note: 'International migrants by origin, many of them refugees.', confidence: 'computed', source: DESA },
], items: [
{ name: 'Burundi', detail: '222,000 (2020)' },
{ name: 'DR Congo', detail: '70,700 (2020)' },
{ name: 'Kenya', detail: '24,300 (2020)' },
{ name: 'Congo', detail: '22,300 (2020)' },
{ name: 'Mozambique', detail: '13,000 (2020)' },
] },
];
