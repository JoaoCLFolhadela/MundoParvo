import type { StatSection } from '../../types';
import { shared, sharedCharts } from './shared';

export const economy: StatSection[] = [
{ title: "Treasury", stats: [
{ ...shared["GDP"], note: "The latest World Bank figure. It converts state accounts at an old official peso rate, which makes the economy look far larger than market rates would." },
{ ...shared["GDP per capita"], note: "At the old official peso rate, so living standards are much lower than this suggests." },
{ ...shared["GDP growth"], note: "Change in output after inflation." },
{ ...shared["Unemployment"], note: "Official measure. Many people work for very low state pay or outside the books." },
{ ...shared["Inflation"], note: "Consumer prices, annual average, after a currency reform in 2021." },
{ ...shared["Exports"], note: "Goods and services. Medical services abroad and tourism have been large earners." },
{ label: "Public debt", value: "No comparable figure", note: "No recent official figure on a comparable basis. Cuba publishes little about its debts.", confidence: "official" },
{ label: "Budget balance", value: "No comparable figure", note: "No recent comparable figure is published.", confidence: "official" },
{ label: "Credit rating", value: "CC", year: "2021", note: "Moody's rates Cuba Ca, the second lowest step on its scale, equal to CC elsewhere. It was lowered in 2021.", confidence: "official", source: { name: "Moody's rating action, November 2021", url: "https://www.moodys.com/credit-ratings/Cuba-Government-of-credit-rating-216150" } },
{ label: "Currency", value: "Cuban peso", note: "Since 2021 there is one peso. The central bank now lets one of its rates float, close to the street rate. Converted at 999 pesos per euro, the central bank's floating rate on 27 December 2026.", confidence: "official", source: { name: "Banco Central de Cuba rate, via CiberCuba", url: "https://www.cibercuba.com/noticias/2026-12-27-u1-e135253-s27061-nid349268-amanecen-divisas-cuba-pocos-dias-terminar-ano" } },
] },
{ title: "Spending", stats: [
{ ...shared["Military spending"], note: "The latest comparable figure." },
{ ...shared["Education spending"], note: "Schooling and university are free and state run." },
{ ...shared["Health spending"], note: "The health system is state run and free, but short of medicines." },
] },
{ title: "Industry & trade", stats: [
], bars: [
{ title: "What it makes", pie: true, year: "2024", confidence: "computed", source: { name: "World Bank: value added by sector", url: "https://data.worldbank.org/indicator/NV.IND.TOTL.ZS?locations=CU" }, note: "Shares of gross value added, rescaled from World Bank shares of GDP. Other industry is mining, energy and building.", segments: [
{ label: "Farming & fishing", value: 1.3, color: "#6f7a5a" },
{ label: "Manufacturing", value: 10.8, color: "#8c3b2e" },
{ label: "Mining, energy & building", value: 13.4, color: "#a8a27a" },
{ label: "Services", value: 74.5, color: "#d8cdb0" },
] },
{ title: "What it exports", pie: true, year: "2022", confidence: "computed", source: { name: "World Bank: shares of merchandise exports", url: "https://data.worldbank.org/indicator/TX.VAL.MMTL.ZS.UN?locations=CU" }, note: "Goods only; services are left out. The fuel share is from 2021. Ores and metals are mainly nickel; food includes sugar and rum.", segments: [
{ label: "Ores & metals", value: 53.4, color: "#a8a27a" },
{ label: "Food & drink", value: 30.7, color: "#6f7a5a" },
{ label: "Manufactured goods", value: 7.8, color: "#4f6b7a" },
{ label: "Oil, gas & fuels", value: 5.7, color: "#8c3b2e" },
{ label: "Timber & raw farm goods", value: 1.5, color: "#c98b3a" },
{ label: "Other goods", value: 0.9, color: "#d8cdb0" },
] },
] },
{ title: "Energy", stats: [
{ ...shared["Power produced"], note: "Electricity generated. Fuel shortages and old plants caused long blackouts, worst in 2026." },
{ ...shared["Power per capita"], note: "Electricity generated divided by residents." },
{ ...shared["Renewable electricity"], note: "Mostly burnt cane waste and new solar farms." },
{ ...shared["Energy use per capita"], note: "All primary energy (power, heating, transport and industry), divided by residents." },
shared['CO2 per capita'],
{ label: "Top power source", value: "Oil, 82.3%", year: "2024", note: "Heavy fuel and diesel. Gas from local wells is next.", confidence: "official", source: { name: "Our World in Data energy dataset (Ember, Energy Institute)", url: "https://github.com/owid/energy-data" } },
{ label: "Nuclear reactors", value: "None", note: "A plant at Juraguá was begun with Soviet help and left unfinished in 1992.", confidence: "official", source: { name: "Wikipedia: Juraguá Nuclear Power Plant", url: "https://en.wikipedia.org/wiki/Juragu%C3%A1_Nuclear_Power_Plant" } },
{ ...shared["Power imports"], note: "The island's grid has no link to any other country." },
], bars: [
{ ...sharedCharts["Where power comes from"], note: "Share of electricity generated, by source." },
] },
{ title: "Great companies", companies: [
{ name: "GAESA", initials: "GA", color: "#4a5a3a", sector: "Military holding group", figure: "Not published", figureLabel: "revenue", detail: "Armed forces group with hotels, shops, ports and finance", note: "No revenue figure is published.", confidence: "official", source: { name: "Wikipedia: GAESA", url: "https://en.wikipedia.org/wiki/GAESA" }, sourceName: "Wikipedia: GAESA" },
{ name: "CIMEX", initials: "CX", color: "#1f4e8c", sector: "Trade and retail", figure: "Not published", figureLabel: "revenue", detail: "State trading group with shops and petrol stations, part of GAESA", note: "No revenue figure is published.", confidence: "official", source: { name: "Wikipedia: GAESA", url: "https://en.wikipedia.org/wiki/GAESA" }, sourceName: "Wikipedia: GAESA" },
{ name: "Habanos", initials: "HB", color: "#7a4a1f", sector: "Cigars", figure: "€766 M", figureLabel: "sales 2024", detail: "Sells Cuba's famous cigars abroad, half owned by the state", note: "Sales of 827 million US dollars, a record. Converted at 1.08 US dollars per euro.", confidence: "computed", source: { name: "Habanos S.A. announcement, via PR Newswire", url: "https://www.prnewswire.com/in/news-releases/habanos-group-achieves-a-record-revenue-of-827-million-dollars-in-2024-302383551.html" }, sourceName: "Habanos S.A. announcement, via PR Newswire" },
{ name: "ETECSA", initials: "ET", color: "#1f6a8c", sector: "Telephone and internet", figure: "Not published", figureLabel: "revenue", detail: "The state's only telephone company", note: "No revenue figure is published.", confidence: "official", source: { name: "Wikipedia: ETECSA", url: "https://en.wikipedia.org/wiki/ETECSA" }, sourceName: "Wikipedia: ETECSA" },
{ name: "BioCubaFarma", initials: "BF", color: "#2f7a5a", sector: "Medicines and biotechnology", figure: "Not published", figureLabel: "revenue", detail: "State group that makes medicines and vaccines", note: "No revenue figure is published.", confidence: "official", source: { name: "Wikipedia: BioCubaFarma", url: "https://en.wikipedia.org/wiki/BioCubaFarma" }, sourceName: "Wikipedia: BioCubaFarma" },
], shareTitle: "Their share of the economy", intro: "The largest businesses belong to the state, and most publish no accounts.", bars: [
{ title: "Who makes the business economy", confidence: "official", note: "No comparable official split by firm size was found.", segments: [
] },
], stats: [
{ label: "Top 5 firms", value: "No comparable figure", note: "Most of the biggest firms publish no revenue, so no total can be worked out.", confidence: "official" },
{ label: "Large firms", value: "No comparable figure", note: "No official share of output by firm size on a comparable basis was found.", confidence: "official" },
] },
];
