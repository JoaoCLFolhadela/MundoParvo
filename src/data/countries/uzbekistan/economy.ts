import type { StatSection } from '../../types';
import { shared, sharedCharts } from './shared';

export const economy: StatSection[] = [
 { title: "Treasury", stats: [
 { ...shared["GDP"], note: "World Bank figure in euros. The most populous country of Central Asia." },
 { ...shared["GDP per capita"], note: "GDP divided by population, in euros. Tashkent is far richer than the countryside." },
 { ...shared["GDP growth"], note: "Change in output after inflation." },
 { ...shared["Unemployment"], note: "International measure. Many people also work abroad." },
 { ...shared["Inflation"], note: "Consumer prices, annual average." },
 { ...shared["Exports"], note: "Goods and services. Gold is the largest single export." },
 { ...shared["Public debt"], note: "Much of it is owed to foreign lenders." },
 shared["Budget balance"],
 {"label": "Credit rating", "value": "BB+", "year": "2026", "note": "One step below investment grade. S&P raised it from BB in November 2026.", "confidence": "official", "source": {"name": "Spot: S&P raises Uzbekistan to BB+", "url": "https://www.spot.uz/en/2026/11/21/sp-rating/"}},
 {"label": "Currency", "value": "Soum", "note": "Introduced in 1994. The soum was freed to trade in 2017. Converted at 14,214 soums per euro, the 2025 average used across this atlas.", "confidence": "official", "source": {"name": "Wikipedia: Uzbekistani soum", "url": "https://en.wikipedia.org/wiki/Uzbekistani_soum"}},
] },
 { title: "Spending", stats: [
 { ...shared["Military spending"], note: "The latest published World Bank figure." },
 { ...shared["Education spending"], note: "Public spending on schools and universities." },
 { ...shared["Health spending"], note: "Public and private together." },
] },
 { title: "Industry & trade", bars: [
 {"title": "What it makes", "pie": true, "year": "2025", "confidence": "computed", "source": {"name": "World Bank: value added by sector", "url": "https://data.worldbank.org/indicator/NV.IND.TOTL.ZS?locations=UZ"}, "note": "Shares of gross value added, rescaled from World Bank shares of GDP. Other industry is mining, energy and building.", "segments": [{"label": "Farming & fishing", "value": 17.2, "color": "#6f7a5a"}, {"label": "Manufacturing", "value": 21.1, "color": "#8c3b2e"}, {"label": "Mining, energy & building", "value": 12.9, "color": "#a8a27a"}, {"label": "Services", "value": 48.8, "color": "#d8cdb0"}]},
 {"title": "What it exports", "pie": true, "year": "2025", "confidence": "computed", "source": {"name": "World Bank: shares of merchandise exports", "url": "https://data.worldbank.org/indicator/TX.VAL.FOOD.ZS.UN?locations=UZ"}, "note": "Goods only; services are left out. Gold is a very large part of the last slice.", "segments": [{"label": "Food & drink", "value": 12.9, "color": "#6f7a5a"}, {"label": "Manufactured goods", "value": 24.9, "color": "#4f6b7a"}, {"label": "Oil, gas & fuels", "value": 4.7, "color": "#8c3b2e"}, {"label": "Ores & metals", "value": 6.1, "color": "#a8a27a"}, {"label": "Timber & raw farm goods", "value": 0.8, "color": "#c98b3a"}, {"label": "Gold & other goods", "value": 50.6, "color": "#d8cdb0"}]},
], stats: [
] },
 { title: "Energy", bars: [
 { ...sharedCharts["Where power comes from"], note: "Share of electricity generated, by source." },
], stats: [
 { ...shared["Power produced"], note: "Electricity generated." },
 { ...shared["Power per capita"], note: "Electricity generated divided by residents." },
 { ...shared["Renewable electricity"], note: "Hydro, with fast growth in solar and wind." },
 { ...shared["Energy use per capita"], note: "All primary energy, divided by residents." },
 shared["CO2 per capita"],
 {"label": "Top power source", "value": "Gas, 72.3%", "year": "2025", "note": "Solar is next with 7.5%, then hydro with 7.3%.", "confidence": "official", "source": {"name": "Our World in Data energy dataset (Ember, Energy Institute)", "url": "https://github.com/owid/energy-data"}},
 {"label": "Nuclear reactors", "value": "None running", "year": "2026", "note": "A plant with Russian-built reactors is being prepared in the Jizzakh region.", "confidence": "official", "source": {"name": "Wikipedia: Nuclear power in Uzbekistan", "url": "https://en.wikipedia.org/wiki/Nuclear_power_in_Uzbekistan"}},
 shared["Power imports"],
] },
 { title: "Great companies", companies: [
 {"name": "Navoi Mining", "initials": "NM", "color": "#c9a400", "sector": "Gold mining", "figure": "€9.6 bn", "figureLabel": "revenue 2025", "detail": "State-owned miner of the vast Muruntau gold pit in the Kyzylkum desert", "note": "Revenue 10.8 billion US dollars. Converted at 1.13 US dollars per euro.", "confidence": "computed", "source": {"name": "Daryo: Navoi Mining results for 2025", "url": "https://daryo.uz/en/2026/01/14/uzbekistans-nmmc-produces-316mn-ounces-of-gold-in-2025-revenue-hits-108bn/"}, "sourceName": "Daryo"},
 {"name": "UzAuto Motors", "initials": "UA", "color": "#1f4e8c", "sector": "Cars", "figure": "€3.1 bn", "figureLabel": "revenue 2022", "detail": "Carmaker in Andijan region that builds Chevrolet models", "note": "Revenue 3.27 billion US dollars. Converted at 1.05 US dollars per euro, the 2022 rate.", "confidence": "computed", "source": {"name": "Wikipedia: UzAuto Motors", "url": "https://en.wikipedia.org/wiki/UzAuto_Motors"}, "sourceName": "Wikipedia: UzAuto Motors"},
], shareTitle: "Their share of the economy", intro: "The largest firms found with a published yearly revenue. Banks and other state giants are missing for lack of figures.", bars: [
 {"title": "Who makes the business economy", "confidence": "official", "note": "No comparable official split by firm size was found.", "segments": []},
], stats: [
 {"label": "Top 5 firms", "value": "No comparable figure", "note": "Too few large firms publish a recent yearly revenue to add up a top five.", "confidence": "unavailable"},
 {"label": "Large firms", "value": "No comparable figure", "note": "No official share of output by firm size on a comparable basis was found.", "confidence": "unavailable"},
] },
];
