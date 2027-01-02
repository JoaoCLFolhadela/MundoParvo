import type { StatSection } from '../../types';
import { shared, sharedCharts } from './shared';

export const economy: StatSection[] = [
{ title: "Treasury", stats: [
{ ...shared['GDP'], note: "World Bank figure in euros. Money sent home by Nepalis abroad is worth about a third as much again." },
{ ...shared['GDP per capita'], note: "GDP divided by population, in euros. Among the lowest in Asia." },
{ ...shared['GDP growth'], note: "Change in output after inflation." },
{ ...shared['Unemployment'], note: "International measure. Very many young people work abroad." },
{ ...shared['Inflation'], note: "Consumer prices, annual average. The latest year in this series." },
{ ...shared['Exports'], note: "Goods and services. India is by far the largest buyer." },
{ ...shared['Public debt'], note: "Much of it is cheap long-term lending from development banks." },
shared['Budget balance'],
{"label": "Credit rating", "value": "BB−", "year": "2026", "note": "Given by Fitch and kept in November 2026. S&P does not rate Nepal. Three steps below investment grade.", "confidence": "official", "source": {"name": "Fitch rating, via The Morung Express", "url": "https://www.morungexpress.com/nepal-retains-bb-rating-despite-rising-debt-and-flood-damage"}},
{"label": "Currency", "value": "Nepalese rupee", "note": "Held at 1.6 rupees to one Indian rupee. Converted at 157.19 rupees per euro, the 2025 average.", "confidence": "official", "source": {"name": "Wikipedia: Nepalese rupee", "url": "https://en.wikipedia.org/wiki/Nepalese_rupee"}},
] },
{ title: "Spending", stats: [
{ ...shared['Military spending'], note: "The army also serves widely in United Nations peacekeeping." },
{ ...shared['Education spending'], note: "Public spending." },
{ ...shared['Health spending'], note: "Public and private together. Households pay much of it themselves." },
] },
{ title: "Industry & trade", stats: [
], bars: [
{"title": "What it makes", "pie": true, "year": "2025", "confidence": "computed", "source": {"name": "World Bank: value added by sector", "url": "https://data.worldbank.org/indicator/NV.IND.TOTL.ZS?locations=NP"}, "note": "Shares of gross value added, rescaled from World Bank shares of GDP. Other industry is mainly building, power and water.", "segments": [{"label": "Farming & fishing", "value": 24.5, "color": "#6f7a5a"}, {"label": "Manufacturing", "value": 5.7, "color": "#8c3b2e"}, {"label": "Mining, energy & building", "value": 8.0, "color": "#a8a27a"}, {"label": "Services", "value": 61.8, "color": "#d8cdb0"}]},
{"title": "What it exports", "pie": true, "year": "2022", "confidence": "computed", "source": {"name": "World Bank: shares of merchandise exports", "url": "https://data.worldbank.org/indicator/TX.VAL.FOOD.ZS.UN?locations=NP"}, "note": "Goods only; services such as tourism are left out. Food includes vegetable oils, tea and spices.", "segments": [{"label": "Food & drink", "value": 49.4, "color": "#6f7a5a"}, {"label": "Manufactured goods", "value": 47.5, "color": "#4f6b7a"}, {"label": "Timber & raw farm goods", "value": 1.6, "color": "#c98b3a"}, {"label": "Ores & metals", "value": 1.5, "color": "#a8a27a"}]},
] },
{ title: "Energy", stats: [
{ ...shared['Power produced'], note: "Electricity generated." },
{ ...shared['Power per capita'], note: "Electricity generated divided by residents." },
{ ...shared['Renewable electricity'], note: "Almost all from mountain rivers." },
{ ...shared['Energy use per capita'], note: "All primary energy (power, heating, transport and industry), divided by residents. Firewood is not counted." },
shared['CO2 per capita'],
{"label": "Top power source", "value": "Hydro, 98.8%", "year": "2024", "note": "Solar is next with 1.1%, then wind.", "confidence": "official", "source": {"name": "Our World in Data energy dataset (Ember, Energy Institute)", "url": "https://github.com/owid/energy-data"}},
{"label": "Nuclear reactors", "value": "None", "year": "2026", "note": "Nepal has no nuclear power.", "confidence": "official", "source": {"name": "CIA World Factbook: Nepal", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/south-asia/np.json"}},
{ ...shared['Power imports'], note: "Sells to India in the rainy season and buys back in the dry winter." },
], bars: [{ ...sharedCharts['Where power comes from'], note: 'Share of electricity generated, by source.' }] },
{ title: "Great companies", companies: [
{"name": "Nepal Oil Corporation", "initials": "NO", "color": "#8c3b2e", "sector": "Fuel supply", "figure": "€1.9 bn", "figureLabel": "yearly sales, as reported in 2026", "detail": "State company that imports the country’s petrol, diesel and cooking gas", "note": "About 300 billion rupees of business a year. Converted at 157.19 rupees per euro, the 2025 average.", "confidence": "estimate", "source": {"name": "The Kathmandu Post: Nepal Oil Corporation", "url": "https://kathmandupost.com/money/2026/11/15/oil-corporation-brings-rs300-billion-in-annual-transactions-under-digital-system"}, "sourceName": "The Kathmandu Post"},
{"name": "Nepal Electricity Authority", "initials": "NE", "color": "#34698c", "sector": "Electricity", "figure": "€1.1 bn", "figureLabel": "total income 2025/26", "detail": "State utility that runs the grid and sells power", "note": "166 billion rupees in the year to July 2026, most of it from selling electricity. Converted at 157.19 rupees per euro, the 2025 average.", "confidence": "computed", "source": {"name": "Nepal News: NEA annual report 2025/26", "url": "https://english.nepalnews.com/s/explainers/nea-annual-report-2025-26-everything-you-need-to-know-about-4120-mw-capacity-rising-exports-and-falling-profit/"}, "sourceName": "Nepal News"},
], shareTitle: 'Their share of the economy', intro: 'Only firms with a published yearly income found for this atlas. Both are owned by the state.', bars: [{ title: 'Who makes the business economy', confidence: 'official', note: 'No comparable official split by firm size was found.', segments: [] }], stats: [
{"label": "Top 5 firms", "value": "No comparable figure", "note": "Yearly revenues of five firms could not be confirmed.", "confidence": "unavailable"},
{"label": "Large firms", "value": "No comparable figure", "note": "No official share of output by firm size on a comparable basis was found.", "confidence": "unavailable"},
] },
];
