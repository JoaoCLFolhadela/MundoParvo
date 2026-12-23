import type { StatSection } from '../../types';
import { shared } from './shared';

export const population: StatSection[] = [
{ title: "Census", stats: [
{ ...shared["Population"], note: "World Bank mid-year estimate. The 2022 census counted 32.2 million." },
{ label: "Births minus deaths", value: "+523,000", year: "2024", note: "Births of 16.5 and deaths of 2.3 per 1,000 people. The population is young, so deaths are few.", confidence: "computed", source: { name: "World Bank birth and death rates", url: "https://data.worldbank.org/indicator/SP.DYN.CBRT.IN?locations=SA" } },
{ label: "Net migration", value: "+120,000", year: "2025", note: "More people arrived than left. A modelled international estimate; arrivals and departures of workers swing widely.", confidence: "estimate", source: { name: "World Bank / UN population estimates", url: "https://data.worldbank.org/indicator/SM.POP.NETM?locations=SA" } },
{ label: "Median age", value: "32.8 years", year: "2025", note: "Half the people are older. All residents, citizens and foreigners.", confidence: "estimate", source: { name: "CIA World Factbook: Saudi Arabia", url: "https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/sa.json" } },
], bars: [
{ title: "Age structure", year: "2025", confidence: "estimate", source: { name: "World Bank, population by age group", url: "https://data.worldbank.org/indicator/SP.POP.65UP.TO.ZS?locations=SA" }, note: "World Bank estimates from UN projections.", segments: [
{ label: "Under 15", value: 23.6, color: "#7da64a" },
{ label: "15–64", value: 73.3, color: "#c98b3a" },
{ label: "65+", value: 3.1, color: "#8c3b2e" },
] },
] },
{ title: "Standard of living", livingTier: true, stats: [
shared['Human Development Index'],
{ ...shared["Life expectancy"], note: "Average of men and women. Women live a few years longer." },
{ label: "Minimum wage", value: "No national minimum", year: "2026", note: "There is no general minimum for private workers. A Saudi citizen must be paid at least 4,000 riyals (€944) a month to count fully toward a firm’s quota of national staff. This threshold rises to 5,000 riyals in April 2027. Foreign workers have no such floor.", confidence: "official", source: { name: "Wikipedia: List of countries by minimum wage", url: "https://en.wikipedia.org/wiki/List_of_countries_by_minimum_wage" } },
{ label: "Monthly pay", value: "No comparable figure", note: "Official wage figures are split between citizens and foreign workers, whose pay differs widely, and no current mean for all full-time employees was found.", confidence: "official" },
{ label: "At risk of poverty", value: "No comparable figure", note: "No international poverty estimate is published for Saudi Arabia, and there is no official national poverty line figure.", confidence: "official" },
] },
{ title: "Safety & fairness", stats: [
shared['Murder rate'],
shared['Rich–poor gap'],
shared['House price rise'],
{ ...shared["Corruption"], note: "How free of corruption the public sector is seen to be by experts and business people. 100 is the cleanest. The government runs its own anti-corruption authority; its 2017 campaign was praised by officials and criticised abroad for lacking open trials." },
] },
{ title: "Peoples", intro: "Saudis are mostly Arabs, with old tribal and regional identities. About four residents in ten are foreigners, most of them workers from South Asia and Arab countries.", bars: [
{ title: "Residents by citizenship", year: "2022", confidence: "computed", source: { name: "2022 census (GASTAT), via Gulf Labour Markets and Migration", url: "https://gulfmigration.grc.net/?p=9655" }, note: "Census 2022: 13.4 million foreigners among 32.2 million residents.", segments: [
{ label: "Saudi citizens", value: 58.4, color: "#2f6b5a" },
{ label: "Foreign nationals", value: 41.6, color: "#d9b23d" },
] },
{ title: "Religion", pie: true, year: "2020", confidence: "estimate", source: { name: "Pew Research Center, Religious Composition by Country 2010–2020", url: "https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/" }, note: "Pew estimate, mostly reflecting foreign workers. Officially all citizens are Muslim, mostly Sunni, with a Shia minority of roughly one in ten. Public worship by other faiths is not allowed.", segments: [
{ label: "Muslim", value: 92.7, color: "#2f6b5a", icon: "muslim" },
{ label: "Christian", value: 4.4, color: "#8c3b2e", icon: "christian" },
{ label: "Hindu", value: 2.6, color: "#d08a3e", icon: "hindu" },
{ label: "Buddhist", value: 0.1, color: "#c98b3a", icon: "buddhist" },
{ label: "Other religions", value: 0.1, color: "#9a7f6a", icon: "other" },
{ label: "No religion", value: 0.1, color: "#c9b99a", icon: "none" },
] },
], stats: [
{ label: "Foreign residents", value: "41.6%", year: "2022", note: "Residents without Saudi citizenship, about 13.4 million people.", confidence: "computed", source: { name: "2022 census (GASTAT), via Gulf Labour Markets and Migration", url: "https://gulfmigration.grc.net/?p=9655" } },
{ label: "Born abroad", value: "13.7 M (40.3%)", year: "2024", note: "People born in another country. A UN estimate.", confidence: "estimate", source: { name: "World Bank / UN migrant stock", url: "https://data.worldbank.org/indicator/SM.POP.TOTL.ZS?locations=SA" } },
{ label: "Largest foreign group", value: "Bangladesh, 2.1 M", year: "2022", note: "Citizens of Bangladesh, just ahead of India.", confidence: "official", source: { name: "2022 census (GASTAT), via Gulf Labour Markets and Migration", url: "https://gulfmigration.grc.net/?p=9655" } },
], items: [
{ name: "Bangladesh", detail: "2,116,000 (2022)" },
{ name: "India", detail: "1,884,000 (2022)" },
{ name: "Pakistan", detail: "1,815,000 (2022)" },
{ name: "Yemen", detail: "1,803,000 (2022)" },
{ name: "Egypt", detail: "1,471,000 (2022)" },
] },
];
