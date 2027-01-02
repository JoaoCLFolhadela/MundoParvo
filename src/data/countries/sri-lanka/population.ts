import type { StatSection } from '../../types';
import { shared, sharedCharts } from './shared';

export const population: StatSection[] = [
{ title: "Census", stats: [
shared["Population"],
{ ...shared["Births minus deaths"], note: "The gap is narrowing as families get smaller." },
{ label: "Net migration", value: "−30,700", year: "2025", note: "More people left than arrived, many for work abroad. A modelled international figure.", confidence: "estimate", source: { name: "World Bank / UN population figures", url: "https://data.worldbank.org/indicator/SM.POP.NETM?locations=LK" } },
{ ...shared["Median age"], note: "Half the people are older." },
], bars: [
{ ...sharedCharts['Age structure'], note: 'World Bank figures from UN projections.' },
] },
{ title: "Standard of living", livingTier: true, stats: [
shared["Human Development Index"],
{ ...shared["Life expectancy"], note: "Average of men and women. Women live several years longer." },
{ label: "Minimum wage", value: "€88 / month", year: "2026", note: "National minimum of 30,000 rupees a month from January 2026. Converted at 339.95 rupees per euro, the 2025 average used across this atlas.", confidence: "computed", source: { name: "Daily FT: private sector minimum wage raised to Rs 30,000", url: "https://www.ft.lk/front-page/Private-sector-minimum-wage-raised-to-Rs-30-000-from-Jan/44-787193" } },
{ label: "Monthly pay", value: "No comparable figure", note: "No recent official mean monthly pay for full-time employees was found.", confidence: "unavailable" },
{ label: "At risk of poverty", value: "17.2%", year: "2019", note: "Share under 60% of the middle consumption, per person. Measured before the 2022 crisis, which made poverty much worse.", confidence: "computed", source: { name: "World Bank Poverty and Inequality Platform", url: "https://pip.worldbank.org/" } },
] },
{ title: "Safety & fairness", stats: [
shared["Murder rate"],
shared["Rich–poor gap"],
shared["House price rise"],
shared["Corruption"],
] },
{ title: "Peoples", intro: "Sinhalese are about three quarters of the people. Sri Lankan Tamils, Moors and Tamils of Indian origin make up most of the rest, with small Burgher, Malay and Vedda communities.", bars: [
{ title: "Residents by citizenship", year: "2024", confidence: "official", note: "No recent count of residents by citizenship was found.", segments: [
] },
{ title: 'Religion', year: '2020', confidence: 'estimate', pie: true, source: { name: 'Pew Research Center, Religious Composition by Country 2010–2020', url: 'https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/' }, note: 'Pew figure.', segments: [
{ label: 'Buddhist', value: 69.6, color: '#c98b3a', icon: 'buddhist' },
{ label: 'Hindu', value: 14.5, color: '#d9772e', icon: 'hindu' },
{ label: 'Muslim', value: 10.2, color: '#2f6b5a', icon: 'muslim' },
{ label: 'Christian', value: 5.6, color: '#8c3b2e', icon: 'christian' },
{ label: 'No religion', value: 0.1, color: '#c9b99a', icon: 'none' },
] },
], stats: [
{ label: "Foreign residents", value: "No comparable figure", note: "No recent share of non-citizens was found.", confidence: "unavailable" },
{ label: "Born abroad", value: "40,700 (0.2%)", year: "2024", note: "People living in Sri Lanka who were born in another country. An international figure.", confidence: "estimate", source: { name: "World Bank: international migrant stock", url: "https://data.worldbank.org/indicator/SM.POP.TOTL.ZS?locations=LK" } },
{ label: "Largest foreign group", value: "No comparable figure", note: "No recent count of foreigners by country was found.", confidence: "unavailable" },
], items: [
{ name: "India", detail: "No published count" },
{ name: "China", detail: "No published count" },
{ name: "Pakistan", detail: "No published count" },
{ name: "Maldives", detail: "No published count" },
{ name: "United Kingdom", detail: "No published count" },
] },
];
