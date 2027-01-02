import type { StatSection } from '../../types';
import { shared, sharedCharts } from './shared';

export const economy: StatSection[] = [
{ title: 'Treasury', stats: [
{ ...shared["GDP"], note: "World Bank figure in euros. The economy shrank sharply after 2021, when most foreign aid stopped." },
{ ...shared["GDP per capita"], note: "GDP divided by population. Among the lowest in the world." },
{ ...shared["GDP growth"], note: "Change in output after inflation." },
{ ...shared["Unemployment"], note: "Modelled international figure. Many more people have only irregular work." },
{ ...shared["Inflation"], note: "A minus sign means consumer prices fell on average." },
{ ...shared["Exports"], note: "Goods and services. Dried fruit, nuts and coal are among the main goods sold." },
{ ...shared["Public debt"], note: "Very low, partly because the government can barely borrow abroad." },
{ ...shared["Budget balance"], note: "Spending is held close to what taxes and customs duties bring in." },
{ label: "Credit rating", value: "Not rated", note: "No major agency rates the country.", confidence: 'estimate', source: { name: "Trading Economics: Afghanistan rating", url: "https://tradingeconomics.com/afghanistan/rating" } },
{ label: "Currency", value: "Afghani", note: "Much of the central bank’s reserves has been frozen abroad since 2021. Converted at 71.3 afghanis per euro, the rate in November 2026.", confidence: 'estimate', source: { name: "CurrencyConvert: euro to afghani", url: "https://currencyconvert.online/eur/afn" } },
] },
{ title: 'Spending', stats: [
{ ...shared["Military spending"], note: "The last published figure is from before the change of government in 2021." },
{ ...shared["Education spending"], note: "The last published figure, from before 2021." },
{ ...shared["Health spending"], note: "Public and private together. Families pay most of it themselves." },
] },
{ title: 'Industry & trade', stats: [], bars: [
{ title: 'What it makes', pie: true, year: '2024', confidence: 'computed', source: { name: "World Bank: value added by sector", url: "https://data.worldbank.org/indicator/NV.AGR.TOTL.ZS?locations=AF" }, note: 'Shares of value added, rescaled from World Bank shares of GDP.', segments: [
{ label: "Farming & fishing", value: 36.5, color: '#6f7a5a' },
{ label: "Manufacturing", value: 9.0, color: '#8c3b2e' },
{ label: "Mining, energy & building", value: 6.5, color: '#a8a27a' },
{ label: "Services", value: 48.0, color: '#d8cdb0' },
] },
{ title: 'What it exports', pie: true, year: '2019', confidence: 'computed', source: { name: "World Bank: shares of merchandise exports", url: "https://data.worldbank.org/indicator/TX.VAL.FOOD.ZS.UN?locations=AF" }, note: 'Goods only, and the latest split is from 2019. Trade has changed a lot since.', segments: [
{ label: "Food & drink", value: 63.9, color: '#6f7a5a' },
{ label: "Timber & raw farm goods", value: 21.0, color: '#c98b3a' },
{ label: "Oil, gas & fuels", value: 8.1, color: '#8c3b2e' },
{ label: "Manufactured goods", value: 4.8, color: '#4f6b7a' },
{ label: "Ores & metals", value: 2.2, color: '#a8a27a' },
] },
] },
{ title: 'Energy', stats: [
{ ...shared["Power produced"], note: "Electricity generated at home. Much more is bought from neighbours." },
{ ...shared["Power per capita"], note: "Electricity generated divided by residents." },
{ ...shared["Renewable electricity"], note: "Share of home generation, mostly from dams." },
{ ...shared["Energy use per capita"], note: "All primary energy divided by residents. Much wood and dung burnt at home is not counted." },
shared["CO2 per capita"],
{ label: "Top power source", value: "Hydro, 75.8%", year: "2024", note: "Share of home generation. Solar is next, then oil.", confidence: 'official', source: { name: "Our World in Data energy dataset (Ember, Energy Institute)", url: "https://github.com/owid/energy-data" } },
{ label: "Nuclear reactors", value: "None", year: "2026", confidence: 'official', source: { name: "Wikipedia: Nuclear power by country", url: "https://en.wikipedia.org/wiki/Nuclear_power_by_country" } },
{ ...shared["Power imports"], note: "Bought mainly from Uzbekistan, Tajikistan, Turkmenistan and Iran." },
], bars: [
{ ...sharedCharts['Where power comes from'], note: 'Electricity generated inside the country, without imports.' },
] },
{ title: 'Great companies', companies: [], shareTitle: 'Their share of the economy', intro: 'No Afghan company was found that publishes its yearly revenue.', bars: [
{ title: 'Who makes the business economy', confidence: 'official', note: 'No official split by firm size was found.', segments: [] },
], stats: [
{ label: "Top 5 firms", value: "No comparable figure", note: "No published company revenues were found.", confidence: 'unavailable' },
{ label: "Large firms", value: "No comparable figure", note: "No official share of output by firm size was found.", confidence: 'unavailable' },
] },
];
