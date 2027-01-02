import type { StatSection } from '../../types';
import { shared, sharedCharts } from './shared';

export const economy: StatSection[] = [
{ title: 'Treasury', stats: [
{ ...shared['GDP'], note: "World Bank figure in euros. Natural gas is the mainstay." },
{ ...shared['GDP per capita'], note: "GDP divided by everyone living there, foreign workers included." },
{ ...shared['GDP growth'], note: "Change in output after inflation." },
{ ...shared['Unemployment'], note: "International measure. Most foreigners live there on work permits." },
{ ...shared['Inflation'], note: "Consumer prices, annual average." },
{ ...shared['Exports'], note: "Goods and services, mostly liquefied gas and oil." },
{ ...shared['Public debt'], note: "Government debt as a share of the economy." },
{ ...shared['Budget balance'], note: "A small deficit." },
{"label": "Credit rating", "value": "AA", "year": "2026", "note": "S&P long-term grade, outlook stable.", "confidence": "estimate", "source": {"name": "Economy Middle East: S&P affirms Qatar at AA", "url": "https://economymiddleeast.com/news/qatar-affirmed-at-aa-a-1-outlook-stable-sp"}},
{"label": "Currency", "value": "Riyal", "note": "Fixed at 3.64 to the US dollar. Converted at 4.11 riyals per euro, the 2025 average.", "confidence": "computed", "source": {"name": "Wikipedia: Qatari riyal", "url": "https://en.wikipedia.org/wiki/Qatari_riyal"}},
] },
{ title: 'Spending', stats: [
{ ...shared['Military spending'], note: "Latest comparable figure." },
{ ...shared['Education spending'], note: "Public spending on education." },
shared['Health spending'],
] },
{ title: 'Industry & trade', stats: [], bars: [
{"title": "What it makes", "pie": true, "year": "2025", "confidence": "computed", "source": {"name": "World Bank: value added by sector", "url": "https://data.worldbank.org/indicator/NV.IND.TOTL.ZS?locations=QA"}, "note": "Shares of gross value added. Other industry is mostly gas, oil and building.", "segments": [{"label": "Farming & fishing", "value": 0.3, "color": "#6f7a5a"}, {"label": "Manufacturing", "value": 7.5, "color": "#8c3b2e"}, {"label": "Mining, energy & building", "value": 47.1, "color": "#a8a27a"}, {"label": "Services", "value": 45.1, "color": "#d8cdb0"}]},
{"title": "What it exports", "pie": true, "year": "2024", "confidence": "computed", "source": {"name": "World Bank: shares of merchandise exports", "url": "https://data.worldbank.org/indicator/TX.VAL.FUEL.ZS.UN?locations=QA"}, "note": "Goods only; services are left out.", "segments": [{"label": "Oil, gas & fuels", "value": 83.8, "color": "#8c3b2e"}, {"label": "Manufactured goods", "value": 11.6, "color": "#4f6b7a"}, {"label": "Ores & metals", "value": 2.5, "color": "#a8a27a"}, {"label": "Food & drink", "value": 0.1, "color": "#6f7a5a"}, {"label": "Other goods", "value": 2.0, "color": "#d8cdb0"}]},
] },
{ title: 'Energy', stats: [
{ ...shared['Power produced'], note: "Electricity generated." },
{ ...shared['Power per capita'], note: "Electricity generated divided by residents. Cooling and desalting seawater use much of it." },
{ ...shared['Renewable electricity'], note: "Mostly solar." },
{ ...shared['Energy use per capita'], note: "All primary energy, including the gas industry, divided by residents." },
shared['CO2 per capita'],
{"label": "Top power source", "value": "Gas, 95.9%", "year": "2025", "note": "Solar is a distant second.", "confidence": "official", "source": {"name": "Our World in Data energy dataset (Ember, Energy Institute)", "url": "https://github.com/owid/energy-data"}},
{"label": "Nuclear reactors", "value": "None", "year": "2026", "note": "No nuclear power station.", "confidence": "official", "source": {"name": "Wikipedia: Energy in Qatar", "url": "https://en.wikipedia.org/wiki/Energy_in_Qatar"}},
{ ...shared['Power imports'], note: "Linked to the grid of its Gulf neighbours." },
], bars: [
{ ...sharedCharts['Where power comes from'], note: 'Share of electricity generated, by source.' },
] },
{ title: 'Great companies', companies: [
{"name": "Qatar Airways Group", "initials": "QA", "color": "#5c0632", "sector": "Airline and air services", "figure": "€20.9 bn", "figureLabel": "revenue, year to March 2025", "detail": "The state-owned airline, with its hub at Doha", "note": "Revenue about 86 billion riyals.", "confidence": "estimate", "source": {"name": "Qatar Airways annual report", "url": "https://www.qatarairways.com/FY26report"}, "sourceName": "Qatar Airways annual report"},
{"name": "Ooredoo", "initials": "OO", "color": "#b3261e", "sector": "Telecoms", "figure": "€6.0 bn", "figureLabel": "revenue 2025", "detail": "Phone and internet company active in the Middle East, North Africa and Asia", "note": "Revenue 6.75 billion US dollars.", "confidence": "computed", "source": {"name": "Zawya: Ooredoo 2025 results", "url": "https://www.zawya.com/en/capital-markets/equities/cross-listed-ooredoo-posts-675bln-revenue-in-2025-results-dividends-announced-mnh99bwn"}, "sourceName": "Zawya: Ooredoo 2025 results"},
], shareTitle: 'Their share of the economy', intro: 'The state owns or controls most of the biggest firms. QatarEnergy, the gas and oil giant, is left out because no yearly revenue could be confirmed.', bars: [
{ title: 'Who makes the business economy', confidence: 'official', note: 'No comparable official split by firm size was found.', segments: [] },
], stats: [
{"label": "Top 5 firms", "value": "No comparable figure", "note": "Revenues for the largest firms, above all the gas company, could not be confirmed.", "confidence": "unavailable"},
{"label": "Large firms", "value": "No comparable figure", "note": "No official share of output by firm size on a comparable basis was found.", "confidence": "unavailable"},
] },
];
