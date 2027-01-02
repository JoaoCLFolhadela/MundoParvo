import type { StatSection } from '../../types';
import { shared, sharedCharts } from './shared';

export const population: StatSection[] = [
{ title: "Census", stats: [
{ ...shared["Population"], note: "A modelled international figure. Cuba's own count is noticeably lower after heavy emigration." },
{ ...shared["Births minus deaths"], note: "Deaths have outnumbered births in recent years." },
{ label: "Net migration", value: "−22,244", year: "2025", note: "More people leave than arrive. A modelled figure that may miss much of the large exodus since 2021.", confidence: "estimate", source: { name: "World Bank / UN population figures", url: "https://data.worldbank.org/indicator/SM.POP.NETM?locations=CU" } },
{ ...shared["Median age"], note: "Half the people are older. One of the oldest populations in Latin America." },
], bars: [
{ ...sharedCharts["Age structure"], note: "World Bank figures from UN projections." },
] },
{ title: "Standard of living", livingTier: true, stats: [
shared['Human Development Index'],
{ ...shared["Life expectancy"], note: "Average of men and women." },
{ label: "Minimum wage", value: "€3 / month", year: "2026", note: "3,210 pesos a month in the state sector. Basic goods are partly rationed and subsidised, and many families rely on money from abroad. Converted at 999 pesos per euro, the central bank's floating rate on 27 December 2026.", confidence: "computed", source: { name: "Directorio Cubano: minimum wage after the 2026 reform", url: "https://www.directoriocubano.info/?p=155767" } },
{ label: "Monthly pay", value: "€7", year: "2026", note: "Mean of 7,354 pesos in August 2026, in state firms and public bodies only, before tax. Converted at 999 pesos per euro, the central bank's floating rate on 27 December 2026.", confidence: "computed", source: { name: "ONEI average wage, via Directorio Cubano", url: "https://www.directoriocubano.info/?p=155767" } },
{ label: "At risk of poverty", value: "No comparable figure", note: "Cuba publishes no poverty rate that can be compared.", confidence: "unavailable" },
] },
{ title: "Safety & fairness", stats: [
shared['Murder rate'],
shared['Rich–poor gap'],
shared['House price rise'],
shared['Corruption'],
] },
{ title: "Peoples", intro: "Cubans descend mainly from Spanish settlers and enslaved Africans, with Chinese, Haitian and other arrivals. In the 2012 census 64% called themselves white, 27% mixed and 9% Black.", bars: [
{ title: "Residents by citizenship", year: "2024", confidence: "official", note: "No recent official count of foreign citizens was found.", segments: [
] },
{ title: "Religion", year: "2020", confidence: "estimate", pie: true, source: { name: "Pew Research Center, Religious Composition by Country 2010–2020", url: "https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/" }, note: "Pew figure. Many people mix Catholic practice with Santería and other Afro-Cuban faiths.", segments: [
{ label: "Christian", value: 60.6, color: "#8c3b2e", icon: "christian" },
{ label: "Hindu", value: 0.2, color: "#c98b3a", icon: "hindu" },
{ label: "Other religions", value: 17.4, color: "#9a7f6a", icon: "other" },
{ label: "No religion", value: 21.6, color: "#c9b99a", icon: "none" },
] },
], stats: [
{ label: "Foreign residents", value: "No comparable figure", note: "No recent official count of foreign citizens was found.", confidence: "unavailable" },
{ label: "Born abroad", value: "No comparable figure", note: "Only a very small modelled count exists, not comparable with census figures.", confidence: "unavailable" },
{ label: "Largest foreign group", value: "Spain, 357", year: "2024", note: "People born in Spain. A small, modelled United Nations figure.", confidence: "estimate", source: { name: "UN International Migrant Stock 2024, via PopulationPyramid.net", url: "https://www.populationpyramid.net/immigration-statistics/en/cuba/2024/" } },
], items: [
{ name: "Spain", detail: "357 (2024)" },
{ name: "Italy", detail: "263 (2024)" },
{ name: "Russia", detail: "243 (2024)" },
{ name: "Venezuela", detail: "174 (2024)" },
{ name: "United States", detail: "125 (2024)" },
] },
];
