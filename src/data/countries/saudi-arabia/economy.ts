import type { StatSection } from '../../types';
import { POWER_SOURCES } from '../../energy';
import { shared } from './shared';

/** Power source inks, the same as the map's Energy layers */
const POWER = Object.fromEntries(POWER_SOURCES.map((p) => [p.id, p.colour])) as Record<(typeof POWER_SOURCES)[number]['id'], string>;

export const economy: StatSection[] = [
{ title: "Treasury", stats: [
{ ...shared["GDP"], note: "World Bank figure in euros. Oil still drives much of the economy. The finance ministry expects output to shrink by 2.1% in 2026, the year of war in the region." },
{ ...shared["GDP per capita"], note: "GDP divided by all residents, including millions of foreign workers." },
{ ...shared["GDP growth"], note: "Change in output after inflation, for 2025. The finance ministry expects a fall of 2.1% in 2026." },
{ ...shared["Unemployment"], note: "International estimate for everyone in the labour force. Saudi citizens alone have a higher rate than foreign workers, who mostly come with a job." },
{ ...shared["Inflation"], note: "Consumer prices, annual average." },
{ ...shared["Exports"], note: "Goods and services, mostly crude oil, fuels and chemicals." },
{ ...shared["Public debt"], note: "IMF figure for 2025. The finance ministry expects 34.5% at the end of 2026." },
{ label: "Budget balance", value: "−5.8% deficit", year: "2025", note: "Official deficit of 276.6 billion riyals divided by 2025 GDP. The 2027 budget plans a deficit of 3.6%.", confidence: "computed", source: { name: "Saudi Gazette: 2025 budget records SR276.61 billion deficit", url: "https://saudigazette.com.sa/article/659154/saudi-arabia/saudi-budget-records-sr27661bn-deficit-in-2025" } },
{ label: "Credit rating", value: "A+ (S&P)", year: "2026", note: "Stable outlook, affirmed in 2026. A+ is a high investment grade.", confidence: "official", source: { name: "Saudi Ministry of Finance: S&P affirms A+ with stable outlook", url: "https://www.mof.gov.sa/en/w/-s-p-global-ratings-affirms-saudi-arabia-credit-rating-at-a-with-a-stable-outlook" } },
{ label: "Currency", value: "Riyal", note: "Pegged at 3.75 riyals to the US dollar. Converted at 4.2375 riyals per euro, the 2025 average used across this atlas.", confidence: "official", source: { name: "Saudi Central Bank (SAMA)", url: "https://www.sama.gov.sa/en-US" } },
] },
{ title: "Spending", stats: [
{ ...shared["Military spending"], note: "One of the highest shares of output spent on defence among large economies." },
{ ...shared["Education spending"], note: "Public spending. State schools and universities are free for citizens." },
{ ...shared["Health spending"], note: "Public and private together. State care is free for citizens." },
] },
{ title: "Industry & trade", stats: [
], bars: [
{ title: "What it makes", pie: true, year: "2025", confidence: "computed", source: { name: "World Bank: value added by sector", url: "https://data.worldbank.org/indicator/NV.IND.TOTL.ZS?locations=SA" }, note: "Shares of gross value added, rescaled from World Bank shares of GDP. Oil and gas extraction sits in mining.", segments: [
{ label: "Farming & fishing", value: 2.7, color: "#6f7a5a" },
{ label: "Manufacturing", value: 16.9, color: "#8c3b2e" },
{ label: "Mining, energy & building", value: 28.4, color: "#a8a27a" },
{ label: "Services", value: 52.0, color: "#d8cdb0" },
] },
{ title: "What it exports", pie: true, year: "2025", confidence: "computed", source: { name: "World Bank: shares of merchandise exports", url: "https://data.worldbank.org/indicator/TX.VAL.FUEL.ZS.UN?locations=SA" }, note: "Goods only; services such as pilgrimage travel are left out.", segments: [
{ label: "Oil, gas & fuels", value: 78.7, color: "#8c3b2e" },
{ label: "Manufactured goods", value: 16.7, color: "#4f6b7a" },
{ label: "Food & drink", value: 2.2, color: "#6f7a5a" },
{ label: "Ores & metals", value: 1.2, color: "#a8a27a" },
{ label: "Raw farm goods", value: 0.3, color: "#c98b3a" },
{ label: "Other goods", value: 0.9, color: "#d8cdb0" },
] },
] },
{ title: "Energy", stats: [
{ label: "Power produced", indicator: "power", value: "455 TWh", year: "2024", note: "Electricity generated.", confidence: "official", source: { name: "Our World in Data energy dataset (Ember, Energy Institute)", url: "https://github.com/owid/energy-data" } },
{ label: "Power per capita", indicator: "powerPerPerson", value: "13,390 kWh", year: "2024", note: "Electricity generated divided by residents.", confidence: "computed", source: { name: "Our World in Data energy dataset (Ember, Energy Institute)", url: "https://github.com/owid/energy-data" } },
{ label: "Renewable electricity", indicator: "renewableShare", value: "2.2%", year: "2024", note: "Almost all solar and a little wind. Both are being built quickly.", confidence: "official", source: { name: "Our World in Data energy dataset (Ember, Energy Institute)", url: "https://github.com/owid/energy-data" } },
{ label: "Energy use per capita", indicator: "energyPerPerson", value: "96,570 kWh", year: "2024", note: "All primary energy (power, heating, transport and industry), divided by residents. Desalting water, cooling and heavy industry use a lot.", confidence: "computed", source: { name: "Our World in Data: primary energy use per person (Energy Institute, EIA)", url: "https://ourworldindata.org/grapher/energy-mix?metric=per_capita&source=total" } },
shared['CO2 per capita'],
{ label: "Top power source", value: "Gas, 63.3%", year: "2024", note: "Oil supplies most of the rest, 34.5%.", confidence: "official", source: { name: "Our World in Data energy dataset (Ember, Energy Institute)", url: "https://github.com/owid/energy-data" } },
{ label: "Nuclear reactors", value: "None", year: "2026", note: "A civilian programme is planned. A cooperation deal with the United States was signed in July 2026.", confidence: "official", source: { name: "Wikipedia: Nuclear energy in Saudi Arabia", url: "https://en.wikipedia.org/wiki/Nuclear_energy_in_Saudi_Arabia" } },
{ label: "Power imports", value: "Net exporter", year: "2024", note: "Very slightly: net exports of 0.05 TWh over links with neighbours, about 0.01% of use.", confidence: "computed", source: { name: "Our World in Data energy dataset (Ember, Energy Institute)", url: "https://github.com/owid/energy-data" } },
], bars: [
{ title: "Where power comes from", pie: true, year: "2024", confidence: "official", source: { name: "Our World in Data energy dataset (Ember, Energy Institute)", url: "https://github.com/owid/energy-data" }, note: "Share of electricity generated, by source.", segments: [
{ label: "Gas", value: 63.3, color: POWER.gas },
{ label: "Oil", value: 34.5, color: POWER.oil },
{ label: "Solar", value: 1.8, color: POWER.solar },
{ label: "Wind", value: 0.4, color: POWER.wind },
] },
] },
{ title: "Great companies", companies: [
{ name: "Saudi Aramco", initials: "AR", color: "#00843d", sector: "Oil and gas", figure: "€394.4 bn", figureLabel: "revenue 2025", detail: "The state oil company, among the most valuable firms in the world", note: "Revenue and other income related to sales of 1,671 billion riyals; net income 350 billion. Mostly owned by the state. Converted at 4.2375 riyals per euro, the 2025 average used across this atlas.", confidence: "computed", source: { name: "Aramco: full-year 2025 results", url: "https://www.aramco.com/-/media/publications/corporate-reports/reports-and-presentations/2025/fy/saudi-aramco-fy-2025-results-press-release-english.pdf" }, sourceName: "Aramco: full-year 2025 results" },
{ name: "Saudi Energy", initials: "SE", color: "#1f6f9f", sector: "Electricity", figure: "€24.1 bn", figureLabel: "operating revenue 2025", detail: "The national power company, formerly Saudi Electricity", note: "Operating revenue of 102.2 billion riyals. Converted at 4.2375 riyals per euro, the 2025 average used across this atlas.", confidence: "computed", source: { name: "Riyadh Daily: Saudi Energy 2025 results", url: "https://alriyadhdaily.com/article/b674807edc244da3a1586f6fbf56245c" }, sourceName: "Riyadh Daily: Saudi Energy 2025 results" },
{ name: "stc Group", initials: "ST", color: "#4f008c", sector: "Telecoms", figure: "€18.4 bn", figureLabel: "revenue 2025", detail: "The largest telephone and internet operator", note: "Revenue of 77.8 billion riyals. Converted at 4.2375 riyals per euro, the 2025 average used across this atlas.", confidence: "computed", source: { name: "TradeArabia: stc 2025 results", url: "https://www.tradearabia.com/News/389396/stc-group-revenues-jump-to-historic-high-of-%2420.75bn-net-profit-up-12.5_Percent" }, sourceName: "TradeArabia: stc 2025 results" },
{ name: "Saudi National Bank", initials: "SNB", color: "#00563f", sector: "Banking", figure: "€14.4 bn", figureLabel: "financing and investment income 2025", detail: "The largest bank by assets", note: "Income from financing (46.4 billion riyals) and investments (14.5 billion), before funding costs and without fees. Not like sales. Converted at 4.2375 riyals per euro, the 2025 average used across this atlas.", confidence: "estimate", source: { name: "Enterprise: banks’ 2025 results", url: "https://enterpriseam.com/ksa/2026/01/28/al-rajhi-bank-snb-beat-expectations-in-2025/" }, sourceName: "Enterprise: banks’ 2025 results" },
{ name: "Al Rajhi Bank", initials: "RB", color: "#1d3c8f", sector: "Islamic banking", figure: "€13.2 bn", figureLabel: "financing and investment income 2025", detail: "One of the largest Islamic banks in the world", note: "Income from financing (46.2 billion riyals) and investments (9.6 billion), before funding costs and without fees. Not like sales. Converted at 4.2375 riyals per euro, the 2025 average used across this atlas.", confidence: "estimate", source: { name: "Enterprise: banks’ 2025 results", url: "https://enterpriseam.com/ksa/2026/01/28/al-rajhi-bank-snb-beat-expectations-in-2025/" }, sourceName: "Enterprise: banks’ 2025 results" },
], shareTitle: "Their share of the economy", intro: "How much of the economy the biggest firms account for. Sales are not value added, and much of it is earned abroad.", bars: [
{ title: "Who makes the business economy", confidence: "official", note: "No comparable official split by firm size was found.", segments: [
] },
], stats: [
{ label: "Top 5 firms", value: "41% of GDP", year: "2025", note: "Revenue of Aramco, Saudi Energy, stc, Saudi National Bank and Al Rajhi, about €464 billion, divided by 2025 GDP. Aramco is by far the largest part. SABIC is left out because Aramco owns most of it and already counts it. Sales are not value added.", confidence: "estimate", source: { name: "Company results (see each card); GDP from World Bank", url: "https://data.worldbank.org/indicator/NY.GDP.MKTP.CD" } },
{ label: "Large firms", value: "No comparable figure", note: "No official share of output by firm size on a comparable basis was found.", confidence: "official" },
] },
];
