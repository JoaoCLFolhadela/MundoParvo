import type { StatSection } from '../../types';
import { shared, sharedCharts } from './shared';

export const economy: StatSection[] = [
{ title: "Treasury", stats: [
{ ...shared["GDP"], note: "World Bank figure in euros. Oil drives it, so it swings sharply." },
{ ...shared["GDP per capita"], note: "GDP divided by population, in euros." },
{ ...shared["GDP growth"], note: "Change in output after inflation. Oil production rebounded." },
{ ...shared["Unemployment"], note: "International measure, modelled." },
{ ...shared["Inflation"], note: "Consumer prices, annual average. Prices have risen faster since." },
{ ...shared["Exports"], note: "Goods and services, overwhelmingly oil and gas." },
{ ...shared["Public debt"], note: "Rival governments have kept separate accounts." },
{ ...shared["Budget balance"], note: "A large gap. In April 2026 the rival camps agreed their first unified budget in over ten years." },
{"label": "Credit rating", "value": "Not rated", "note": "None of the three large agencies was found to publish a grade.", "confidence": "official", "source": {"name": "Wikipedia: List of countries by credit rating", "url": "https://en.wikipedia.org/wiki/List_of_countries_by_credit_rating"}},
{"label": "Currency", "value": "Libyan dinar", "note": "Devalued in April 2025 and again in January 2026. Converted at about 6.1 dinars per euro, the 2025 official rate. The currency has lost value since, and the street rate is far weaker.", "confidence": "official", "source": {"name": "CIA World Factbook: Libya", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/africa/ly.json"}},
] },
{ title: "Spending", stats: [
{ ...shared["Military spending"], note: "Official budget. Armed groups outside it are not all counted." },
{ ...shared["Education spending"], note: "No recent figure." },
shared["Health spending"],
] },
{ title: 'Industry & trade', stats: [], bars: [
{"title": "What it makes", "pie": true, "year": "2024", "confidence": "computed", "source": {"name": "CIA World Factbook: Libya", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/africa/ly.json"}, "note": "Shares of output by sector, rescaled to add to 100. Industry is mostly oil and gas.", "segments": [{"label": "Farming & fishing", "value": 1.6, "color": "#6f7a5a"}, {"label": "Industry, mostly oil & gas", "value": 65.5, "color": "#a8a27a"}, {"label": "Services", "value": 32.9, "color": "#d8cdb0"}]},
{"title": "What it exports", "confidence": "official", "source": {"name": "CIA World Factbook: Libya", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/africa/ly.json"}, "note": "No recent split by type of goods was found. Crude oil comes first, then natural gas, fuels, gold and scrap iron.", "segments": []},
] },
{ title: "Energy", stats: [
{ ...shared["Power produced"], note: "Electricity generated. Power cuts are frequent." },
{ ...shared["Power per capita"], note: "Electricity generated divided by residents." },
{ ...shared["Renewable electricity"], note: "Almost all power still comes from gas and oil." },
{ ...shared["Energy use per capita"], note: "All primary energy (power, transport and industry), divided by residents. Fuel is heavily subsidised." },
shared["CO2 per capita"],
{"label": "Top power source", "value": "Gas, 74.5%", "year": "2024", "note": "Oil supplies almost all the rest.", "confidence": "official", "source": {"name": "Our World in Data energy dataset (Ember, Energy Institute)", "url": "https://github.com/owid/energy-data"}},
{"label": "Nuclear reactors", "value": "None", "year": "2026", "confidence": "official", "source": {"name": "Wikipedia: Nuclear program of Libya", "url": "https://en.wikipedia.org/wiki/Nuclear_program_of_Libya"}},
{ ...shared["Power imports"], note: "Little or no net trade in the source data." },
], bars: [
{ ...sharedCharts['Where power comes from'], note: 'Share of electricity generated, by source.' },
] },
{ title: 'Great companies', companies: [], shareTitle: 'Their share of the economy', intro: 'No yearly company revenue could be confirmed. The state’s National Oil Corporation dominates the economy.', bars: [
{"title": "Who makes the business economy", "confidence": "official", "note": "No official split by firm size was found.", "segments": []},
], stats: [
{"label": "Top 5 firms", "value": "No comparable figure", "note": "No published company revenues were confirmed.", "confidence": "unavailable"},
{"label": "Large firms", "value": "No comparable figure", "note": "No official share of output by firm size was found.", "confidence": "unavailable"},
] },
];
