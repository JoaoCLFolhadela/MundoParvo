import type { StatSection } from '../../types';
import { shared, sharedCharts } from './shared';

export const economy: StatSection[] = [
{ title: 'Treasury', stats: [
{ ...shared["GDP"], note: "World Bank figure in euros. Money sent home by workers abroad, mostly in Russia, comes to nearly half as much again." },
{ ...shared["GDP per capita"], note: "GDP divided by population, in euros. The lowest of the five Central Asian states." },
{ ...shared["GDP growth"], note: "Change in output after inflation." },
{ ...shared["Unemployment"], note: "International measure. Very many people of working age go abroad for work." },
{ ...shared["Inflation"], note: "Consumer prices, annual average." },
{ ...shared["Exports"], note: "Goods and services. Metals, gold and aluminium lead." },
{ ...shared["Public debt"], note: "Much of the foreign debt is owed to China." },
shared["Budget balance"],
{"label": "Credit rating", "value": "B+", "year": "2026", "note": "Well below investment grade. S&P raised it from B in August 2026.", "confidence": "official", "source": {"name": "S&P Global Ratings, via Avesta", "url": "https://avesta.tj/2026/08/18/agentstvo-s-amp-p-global-ratings-povysilo-suverennyj-kreditnyj-rejting-tadzhikistana/"}},
{"label": "Currency", "value": "Somoni", "note": "Introduced in 2000 and named after Ismail Samani. Converted at 9.90 somoni per euro, the National Bank rate of 28 December 2026.", "confidence": "official", "source": {"name": "National Bank of Tajikistan", "url": "https://www.nbt.tj/en/kurs/"}},
] },
{ title: 'Spending', stats: [
{ ...shared["Military spending"], note: "Public spending on the armed forces. The long Afghan border is a main concern." },
{ ...shared["Education spending"], note: "Public spending. The young population keeps schools full." },
{ ...shared["Health spending"], note: "Public and private together." },
] },
{ title: 'Industry & trade', stats: [], bars: [
{"title": "What it makes", "pie": true, "year": "2024", "confidence": "computed", "source": {"name": "World Bank: value added by sector", "url": "https://data.worldbank.org/indicator/NV.IND.TOTL.ZS?locations=TJ"}, "note": "Shares of gross value added, rescaled from World Bank shares of GDP. Other industry is mining, energy and building.", "segments": [{"label": "Farming & fishing", "value": 25.1, "color": "#6f7a5a"}, {"label": "Manufacturing", "value": 14.4, "color": "#8c3b2e"}, {"label": "Mining, energy & building", "value": 20.9, "color": "#a8a27a"}, {"label": "Services", "value": 39.6, "color": "#d8cdb0"}]},
{"title": "What it exports", "pie": true, "year": "2023", "confidence": "computed", "source": {"name": "World Bank: shares of merchandise exports", "url": "https://data.worldbank.org/indicator/TX.VAL.MMTL.ZS.UN?locations=TJ"}, "note": "Goods only; services are left out. Raw farm goods are mainly cotton.", "segments": [{"label": "Food & drink", "value": 5.2, "color": "#6f7a5a"}, {"label": "Manufactured goods", "value": 17.8, "color": "#4f6b7a"}, {"label": "Oil, gas & fuels", "value": 8.0, "color": "#8c3b2e"}, {"label": "Ores & metals", "value": 52.8, "color": "#a8a27a"}, {"label": "Timber & raw farm goods", "value": 16.2, "color": "#c98b3a"}]},
] },
{ title: 'Energy', stats: [
{ ...shared["Power produced"], note: "Electricity generated." },
{ ...shared["Power per capita"], note: "Electricity generated divided by residents. Winter shortages are common when rivers run low." },
{ ...shared["Renewable electricity"], note: "Almost all from dams on mountain rivers." },
{ ...shared["Energy use per capita"], note: "All primary energy (power, heating, transport and industry), divided by residents." },
shared["CO2 per capita"],
{"label": "Top power source", "value": "Hydro, 94.4%", "year": "2025", "note": "Coal is next with 4.7%.", "confidence": "official", "source": {"name": "Our World in Data energy dataset (Ember, Energy Institute)", "url": "https://github.com/owid/energy-data"}},
{"label": "Nuclear reactors", "value": "None", "year": "2026", "confidence": "official", "source": {"name": "Wikipedia: Nuclear power by country", "url": "https://en.wikipedia.org/wiki/Nuclear_power_by_country"}},
{ ...shared["Power imports"], note: "Surplus summer power is sold to neighbours, including Afghanistan and Uzbekistan." },
], bars: [
{ ...sharedCharts['Where power comes from'], note: 'Share of electricity generated, by source.' },
] },
{ title: 'Great companies', companies: [], shareTitle: 'Their share of the economy', intro: 'No yearly revenue of a Tajik company could be confirmed. The best-known firms are the Talco aluminium smelter and the Barqi Tojik power company.', bars: [
{"title": "Who makes the business economy", "confidence": "official", "note": "No official split by firm size was found.", "segments": []},
], stats: [
{"label": "Top 5 firms", "value": "No comparable figure", "note": "Too few published company revenues were found.", "confidence": "unavailable"},
{"label": "Large firms", "value": "No comparable figure", "note": "No official share of output by firm size was found.", "confidence": "unavailable"},
] },
];
