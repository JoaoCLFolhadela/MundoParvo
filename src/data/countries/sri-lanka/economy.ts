import type { StatSection } from '../../types';
import { shared, sharedCharts } from './shared';

export const economy: StatSection[] = [
{ title: "Treasury", stats: [
{ ...shared["GDP"], note: "World Bank figure in euros." },
{ ...shared["GDP per capita"], note: "GDP divided by population, in euros. The western region around Colombo is far the richest." },
{ ...shared["GDP growth"], note: "Change in output after inflation. A recovery from the deep slump of 2022." },
{ ...shared["Unemployment"], note: "International measure, 2025." },
{ ...shared["Inflation"], note: "Consumer prices, annual average. Prices fell after the steep rises of 2022." },
{ ...shared["Exports"], note: "Goods and services. Clothing and tea lead the goods." },
{ ...shared["Public debt"], note: "The country stopped paying its foreign debt in 2022 and has since restructured it." },
shared["Budget balance"],
{ label: "Credit rating", value: "B−", year: "2026", note: "S&P raised it from CCC+ in November 2026, outlook stable.", confidence: "official", source: { name: "Newswire: S&P upgrades Sri Lanka to B−", url: "https://newswire.lk/2026/11/27/sp-upgrades-sri-lankas-credit-rating-to-b-outlook-stable" } },
{ label: "Currency", value: "Sri Lankan rupee", note: "Converted at 339.95 rupees per euro, the 2025 average used across this atlas.", confidence: "official", source: { name: "CIA World Factbook: Sri Lanka", url: "https://raw.githubusercontent.com/factbook/factbook.json/master/south-asia/ce.json" } },
] },
{ title: "Spending", stats: [
{ ...shared["Military spending"], note: "A large army remains from the civil war years." },
{ ...shared["Education spending"], note: "Public spending. State schools and universities charge no tuition." },
{ ...shared["Health spending"], note: "Public and private together. State hospitals are free." },
] },
{ title: "Industry & trade", stats: [
], bars: [
{ title: "What it makes", pie: true, year: "2025", confidence: "computed", source: { name: "World Bank: value added by sector", url: "https://data.worldbank.org/indicator/NV.IND.TOTL.ZS?locations=LK" }, note: "Shares of gross value added, rescaled from World Bank shares of GDP. Other industry is mostly building.", segments: [
{ label: "Farming & fishing", value: 9.5, color: "#6f7a5a" },
{ label: "Manufacturing", value: 19.4, color: "#8c3b2e" },
{ label: "Mining, energy & building", value: 9.4, color: "#a8a27a" },
{ label: "Services", value: 61.7, color: "#d8cdb0" },
] },
{ title: "What it exports", pie: true, year: "2025", confidence: "computed", source: { name: "World Bank: shares of merchandise exports", url: "https://data.worldbank.org/indicator/TX.VAL.FOOD.ZS.UN?locations=LK" }, note: "Goods only; services are left out. Manufactures are largely clothing; food includes tea and spices.", segments: [
{ label: "Manufactured goods", value: 63.7, color: "#4f6b7a" },
{ label: "Food & drink", value: 29.0, color: "#6f7a5a" },
{ label: "Oil, gas & fuels", value: 3.6, color: "#8c3b2e" },
{ label: "Timber & raw farm goods", value: 3.0, color: "#c98b3a" },
{ label: "Ores & metals", value: 0.5, color: "#a8a27a" },
{ label: "Other goods", value: 0.2, color: "#d8cdb0" },
] },
] },
{ title: "Energy", stats: [
{ ...shared["Power produced"], note: "Electricity generated." },
{ ...shared["Power per capita"], note: "Electricity generated divided by residents." },
{ ...shared["Renewable electricity"], note: "Mostly hydro from the central mountains, with growing solar." },
{ ...shared["Energy use per capita"], note: "All primary energy (power, heating, transport and industry), divided by residents." },
shared["CO2 per capita"],
{ label: "Top power source", value: "Hydro, 38.2%", year: "2025", note: "Coal is next with 27.5%, then solar with 16.5%.", confidence: "official", source: { name: "Our World in Data energy dataset (Ember, Energy Institute)", url: "https://github.com/owid/energy-data" } },
{ label: "Nuclear reactors", value: "None", confidence: "official", source: { name: "CIA World Factbook: Sri Lanka", url: "https://raw.githubusercontent.com/factbook/factbook.json/master/south-asia/ce.json" } },
{ ...shared["Power imports"], note: "An island with no power link abroad." },
], bars: [
{ ...sharedCharts['Where power comes from'], note: 'Share of electricity generated, by source.' },
] },
{ title: "Great companies", companies: [
{ name: "Hayleys", initials: "HY", color: "#1f6f4a", sector: "Conglomerate", figure: "€1.7 bn", figureLabel: "revenue, 2025/26", detail: "Makes gloves and coconut carbon, grows tea and moves freight", note: "Revenue above 585 billion rupees. Converted at 339.95 rupees per euro, the 2025 average used across this atlas.", confidence: "computed", source: { name: "Sunday Times: LMD 100 rankings 2025/26", url: "https://www.sundaytimes.lk/261025/business-times/hayleys-jkh-and-lolc-top-spots-in-lmd-rankings-661452.html" }, sourceName: "Sunday Times: LMD 100 rankings 2025/26" },
{ name: "John Keells Holdings", initials: "JK", color: "#1f4e8c", sector: "Conglomerate", figure: "€1.6 bn", figureLabel: "revenue, 2025/26", detail: "Hotels, supermarkets, ports and property", note: "Revenue close to 529 billion rupees. Converted at 339.95 rupees per euro, the 2025 average used across this atlas.", confidence: "computed", source: { name: "Sunday Times: LMD 100 rankings 2025/26", url: "https://www.sundaytimes.lk/261025/business-times/hayleys-jkh-and-lolc-top-spots-in-lmd-rankings-661452.html" }, sourceName: "Sunday Times: LMD 100 rankings 2025/26" },
{ name: "LOLC Holdings", initials: "LO", color: "#c4622d", sector: "Finance and conglomerate", figure: "€1.3 bn", figureLabel: "revenue, 2025/26", detail: "Lender with businesses across Asia and Africa", note: "Revenue above 429 billion rupees. Converted at 339.95 rupees per euro, the 2025 average used across this atlas.", confidence: "computed", source: { name: "Sunday Times: LMD 100 rankings 2025/26", url: "https://www.sundaytimes.lk/261025/business-times/hayleys-jkh-and-lolc-top-spots-in-lmd-rankings-661452.html" }, sourceName: "Sunday Times: LMD 100 rankings 2025/26" },
{ name: "Commercial Bank of Ceylon", initials: "CB", color: "#24427a", sector: "Banking", figure: "€867 m", figureLabel: "revenue, 2024", detail: "The largest private bank", note: "Revenue 938 million US dollars. Bank income includes interest and is not like sales. Converted at 1.08 US dollars per euro, the 2024 average.", confidence: "computed", source: { name: "Wikipedia: Commercial Bank of Ceylon", url: "https://en.wikipedia.org/wiki/Commercial_Bank_of_Ceylon" }, sourceName: "Wikipedia: Commercial Bank of Ceylon" },
], shareTitle: "Their share of the economy", intro: "Large listed groups with a published revenue. State firms, such as the petroleum and electricity corporations, are left out for lack of a checked figure.", bars: [
{ title: "Who makes the business economy", confidence: "official", note: "No comparable official split by firm size was found.", segments: [
] },
], stats: [
{ label: "Top 5 firms", value: "No comparable figure", note: "The largest state firms have no checked revenue figure, so a top five cannot be added up.", confidence: "unavailable" },
{ label: "Large firms", value: "No comparable figure", note: "No official share of output by firm size on a comparable basis was found.", confidence: "unavailable" },
] },
];
