import type { StatSection } from '../../types';
import { shared, sharedCharts } from './shared';

export const population: StatSection[] = [
{ title: 'Census', stats: [
{ ...shared["Population"], note: "World Bank figure. Millions have emigrated since 2015." },
shared["Births minus deaths"],
{ label: "Net migration", value: "−100,000", year: "2025", note: "More people left than arrived. A modelled international figure; recent movements are hard to count.", confidence: 'estimate', source: { name: "World Bank / UN population figures", url: "https://data.worldbank.org/indicator/SM.POP.NETM?locations=VE" }, },
{ ...shared["Median age"], note: "Half the people are older." },
], bars: [
{ ...sharedCharts['Age structure'], note: 'World Bank figures from UN projections.' },
] },
{ title: 'Standard of living', livingTier: true, stats: [
shared['Human Development Index'],
{ ...shared["Life expectancy"], note: "Average of men and women." },
{ label: "Minimum wage", value: "No comparable figure", year: "2026", note: "The legal base has been 130 bolívares a month since 2022, worth well under one euro. Bonuses, raised in April 2026, bring the guaranteed income to about €212.", confidence: 'unavailable', source: { name: "El Tiempo: how Venezuela’s minimum income works", url: "https://www.eltiempo.com/mundo/venezuela/las-5-claves-para-entender-como-funciona-el-nuevo-ingreso-minimo-en-venezuela-salario-minimo-se-mantiene-en-27-centavos-de-dolar-3552991" }, },
{ label: "Monthly pay", value: "No comparable figure", note: "No current official average of full-time pay is published.", confidence: 'unavailable', },
{ label: "At risk of poverty", value: "No comparable figure", note: "The latest comparable survey dates from 2006, too old to describe the country today.", confidence: 'unavailable', },
] },
{ title: 'Safety & fairness', stats: [
shared['Murder rate'],
shared['Rich–poor gap'],
shared['House price rise'],
shared['Corruption'],
] },
{ title: 'Peoples', intro: 'Venezuelans descend from Indigenous peoples, Spaniards, Africans and later arrivals from Europe, the Middle East and neighbouring countries. In the 2011 census about half called themselves mixed and more than four in ten white.', bars: [
{ title: 'Residents by citizenship', confidence: 'official', note: 'No recent official count of residents by citizenship was found.', segments: [] },
{ title: 'Religion', year: '2020', confidence: 'estimate', pie: true, source: { name: "Pew Research Center, Religious Composition by Country 2010–2020", url: "https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/" }, note: 'Pew figure. Most Christians are Catholic, with a growing evangelical share.', segments: [
{ label: 'Christian', value: 88.1, color: '#8c3b2e', icon: 'christian' },
{ label: 'Other religions', value: 2.2, color: '#9a7f6a', icon: 'other' },
{ label: 'No religion', value: 9.7, color: '#c9b99a', icon: 'none' },
] },
], stats: [
{ label: "Foreign residents", value: "No comparable figure", note: "No recent official count by citizenship was found.", confidence: 'unavailable', },
{ label: "Born abroad", value: "1.3 M (4.4%)", year: "2024", note: "A modelled international figure. Many foreign-born residents have since left.", confidence: 'estimate', source: { name: "World Bank / UN migrant stock", url: "https://data.worldbank.org/indicator/SM.POP.TOTL.ZS?locations=VE" }, },
{ label: "Largest foreign group", value: "Colombians", year: "2011", note: "By country of birth, about 720,000 people at the last census. Many have since returned to Colombia.", confidence: 'estimate', source: { name: "Venezuela 2011 census, via Wikipedia: Immigration to Venezuela", url: "https://en.wikipedia.org/wiki/Immigration_to_Venezuela" }, },
], items: [
{ name: "Colombia", detail: "About 720,000 (2011)" },
{ name: "Spain", detail: "An older wave, many from the Canary Islands" },
{ name: "Portugal", detail: "Many from Madeira" },
{ name: "Italy", detail: "Arrived mostly after 1945" },
{ name: "Peru", detail: "Came chiefly in the oil boom years" },
] },
];
