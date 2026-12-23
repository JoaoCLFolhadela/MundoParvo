import type { StatSection } from '../../types';
import { shared } from './shared';

export const population: StatSection[] = [
{ title: "Census", stats: [
{ ...shared['Population'], note: "World Bank mid-year figure. The 2022 census counted about 46 million." },
{ label: "Births minus deaths", value: "+154,000", year: "2024", note: "Births of 11.1 and deaths of 7.7 per 1,000 people. Births have fallen very fast in the last decade.", confidence: "computed", source: { name: "World Bank (SP.DYN.CBRT.IN): birth and death rates", url: "https://data.worldbank.org/indicator/SP.DYN.CBRT.IN?locations=AR" } },
{ label: "Net migration", value: "+3,000", year: "2025", note: "Arrivals minus departures. A modelled international estimate.", confidence: "estimate", source: { name: "World Bank (SM.POP.NETM): net migration", url: "https://data.worldbank.org/indicator/SM.POP.NETM?locations=AR" } },
{ label: "Median age", value: "34.6 years", year: "2025", note: "Half the people are older.", confidence: "estimate", source: { name: "CIA World Factbook: Argentina", url: "https://raw.githubusercontent.com/factbook/factbook.json/master/south-america/ar.json" } },
], bars: [
{ title: "Age structure", year: "2025", confidence: "estimate", source: { name: "World Bank (SP.POP.65UP.TO.ZS): population by age group", url: "https://data.worldbank.org/indicator/SP.POP.65UP.TO.ZS?locations=AR" }, note: "World Bank estimates from UN projections.", segments: [
{ label: "Under 15", value: 21.0, color: "#7da64a" },
{ label: "15–64", value: 66.4, color: "#c98b3a" },
{ label: "65+", value: 12.6, color: "#8c3b2e" },
] },
] },
{ title: "Standard of living", livingTier: true, stats: [
shared['Human Development Index'],
{ ...shared['Life expectancy'], note: "Average of men and women." },
{ label: "Minimum wage", value: "€290 / month", year: "2026", note: "National minimum of 406,400 pesos a month in December 2026, plus a thirteenth salary each year (not included). Because of inflation, converting at the 2025 rate overstates it. Converted at 1,402 pesos per euro, the 2025 average used across this atlas.", confidence: "computed", source: { name: "Canal 26: minimum wage set by Resolution 4/2026", url: "https://www.canal26.com/economia/2026/11/30/confirmado-por-la-resolucion-42026-el-salario-minimo-vital-y-movil-aumenta-7600-en-diciembre-de-2026-y-supera-los-400000/" } },
{ label: "Monthly pay", value: "€1,165", year: "2025", note: "Average taxable pay of stable registered employees in December 2025, 1,633,547 pesos, before tax. Informal workers earn much less and are not counted. Converted at 1,402 pesos per euro, the 2025 average used across this atlas.", confidence: "computed", source: { name: "iProfesional: RIPTE, Labour Secretariat", url: "https://www.iprofesional.com/economia/466583-salarios-el-promedio-rozo-los-2-millones-pero-perdio-poder-de-compra" } },
{ label: "At risk of poverty", value: "No comparable figure", note: "No figure on the 60% of middle income basis. By the national poverty line, 32.3% of people were poor in the first half of 2026.", confidence: "official", source: { name: "Chequeado: INDEC poverty, first half of 2026", url: "https://chequeado.com/ultimas-noticias/la-pobreza-aumento-al-323-en-el-primer-semestre-de-2026-y-alcanza-a-15-millones-de-personas-en-todo-el-pais/" } },
] },
{ title: "Safety & fairness", stats: [
shared['Murder rate'],
shared['Rich–poor gap'],
shared['House price rise'],
shared['Corruption'],
] },
{ title: "Peoples", intro: "Most Argentines descend from Spanish and Italian immigrants, Indigenous peoples and others who arrived over five centuries. Indigenous and Afro-Argentine communities were long overlooked.", bars: [
{ title: "Residents by citizenship", confidence: "official", note: "The census figures used here count place of birth, not citizenship.", segments: [
] },
{ title: "Religion", year: "2020", confidence: "estimate", pie: true, source: { name: "Pew Research Center, Religious Composition by Country 2010–2020", url: "https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/" }, note: "Pew estimate. Most Christians are Catholic, with a growing evangelical minority.", segments: [
{ label: "Christian", value: 88.4, color: "#8c3b2e", icon: "christian" },
{ label: "Muslim", value: 0.9, color: "#2f6b5a", icon: "muslim" },
{ label: "Jewish", value: 0.4, color: "#4f6b7a", icon: "jewish" },
{ label: "Other religions", value: 1.0, color: "#9a7f6a", icon: "other" },
{ label: "No religion", value: 9.2, color: "#c9b99a", icon: "none" },
] },
], stats: [
{ label: "Foreign residents", value: "No comparable figure", note: "No recent count by citizenship was checked. See born abroad.", confidence: "official", source: { name: "INDEC 2022 census, via Wikipedia: Immigration to Argentina", url: "https://en.wikipedia.org/wiki/Immigration_to_Argentina" } },
{ label: "Born abroad", value: "1.9 M (4.2%)", year: "2022", note: "Residents born in another country, 2022 census.", confidence: "official", source: { name: "INDEC 2022 census, via Wikipedia: Immigration to Argentina", url: "https://en.wikipedia.org/wiki/Immigration_to_Argentina" } },
{ label: "Largest foreign group", value: "Paraguay, 522,598", year: "2022", note: "People born in Paraguay.", confidence: "official", source: { name: "INDEC 2022 census, via Wikipedia: Immigration to Argentina", url: "https://en.wikipedia.org/wiki/Immigration_to_Argentina" } },
], items: [
{ name: "Paraguay", detail: "522,598 (2022)" },
{ name: "Bolivia", detail: "338,299 (2022)" },
{ name: "Venezuela", detail: "161,495 (2022)" },
{ name: "Peru", detail: "156,251 (2022)" },
{ name: "Italy", detail: "68,169 (2022)" },
] },
];
