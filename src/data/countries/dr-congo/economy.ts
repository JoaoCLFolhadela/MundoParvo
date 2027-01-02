import type { StatSection } from '../../types';
import { shared, sharedCharts } from './shared';

export const economy: StatSection[] = [
{ title: "Treasury", stats: [
{ ...shared["GDP"], note: "World Bank figure in euros. Copper and cobalt mining drive much of it." },
{ ...shared["GDP per capita"], note: "GDP divided by population. Among the lowest in the world." },
{ ...shared["GDP growth"], note: "Change in output after inflation, led by mining." },
{ ...shared["Unemployment"], note: "International model. Most people work informally or on family farms, so it looks low." },
{ ...shared["Inflation"], note: "Latest figure in the World Bank series; prices have risen much faster in some later years." },
{ ...shared["Exports"], note: "Goods and services. China buys most of them." },
{ ...shared["Public debt"], note: "Low for the region." },
shared["Budget balance"],
{"label": "Credit rating", "value": "B−", "year": "2026", "note": "S&P Global kept this grade in July 2026, with a positive outlook.", "confidence": "official", "source": {"name": "Financial Afrik: S&P confirms the rating", "url": "https://www.financialafrik.com/2026/07/25/rdc-sp-confirme-la-note-souveraine-b-b-et-maintient-une-perspective-positive/"}},
{"label": "Currency", "value": "Congolese franc", "note": "US dollars are also used widely. Converted at 3,043 francs per euro, the 2025 average used across this atlas.", "confidence": "official", "source": {"name": "World Bank: official exchange rate", "url": "https://data.worldbank.org/indicator/PA.NUS.FCRF?locations=CD"}},
] },
{ title: "Spending", stats: [
{ ...shared["Military spending"], note: "War in the east weighs on the budget." },
{ ...shared["Education spending"], note: "Public spending only." },
{ ...shared["Health spending"], note: "Public and private together, including foreign aid." },
] },
{ title: 'Industry & trade', stats: [], bars: [
{"title": "What it makes", "pie": true, "year": "2025", "confidence": "computed", "source": {"name": "World Bank: value added by sector", "url": "https://data.worldbank.org/indicator/NV.IND.TOTL.ZS?locations=CD"}, "note": "Shares of gross value added, rescaled from World Bank shares of GDP.", "segments": [{"label": "Farming & fishing", "value": 9.3, "color": "#6f7a5a"}, {"label": "Manufacturing", "value": 8.3, "color": "#8c3b2e"}, {"label": "Mining, energy & building", "value": 32.3, "color": "#a8a27a"}, {"label": "Services", "value": 50.1, "color": "#d8cdb0"}]},
{"title": "What it exports", "pie": true, "year": "2025", "confidence": "computed", "source": {"name": "World Bank: shares of merchandise exports", "url": "https://data.worldbank.org/indicator/TX.VAL.MMTL.ZS.UN?locations=CD"}, "note": "Goods only. Refined copper and cobalt lead.", "segments": [{"label": "Food & drink", "value": 1.8, "color": "#6f7a5a"}, {"label": "Manufactured goods", "value": 2.9, "color": "#4f6b7a"}, {"label": "Oil, gas & fuels", "value": 3.5, "color": "#8c3b2e"}, {"label": "Ores & metals", "value": 84.3, "color": "#a8a27a"}, {"label": "Timber & raw farm goods", "value": 0.2, "color": "#c98b3a"}, {"label": "Other goods", "value": 7.3, "color": "#d8cdb0"}]},
] },
{ title: 'Energy', stats: [
{ ...shared["Power produced"], note: "Electricity generated." },
{ ...shared["Power per capita"], note: "Most people have no electricity at home." },
{ ...shared["Renewable electricity"], note: "Water power and some solar." },
{ ...shared["Energy use per capita"], note: "Firewood and charcoal, the main household fuels, are largely missed by this count." },
shared["CO2 per capita"],
{"label": "Top power source", "value": "Hydro, 84.2%", "year": "2024", "note": "The Inga dams on the lower Congo River are the largest plants. Solar follows with 15.8%.", "confidence": "official", "source": {"name": "Our World in Data energy dataset (Ember, Energy Institute)", "url": "https://github.com/owid/energy-data"}},
{"label": "Nuclear reactors", "value": "None", "note": "A small research reactor in Kinshasa, the first in Africa, no longer runs.", "confidence": "official", "source": {"name": "Wikipedia: TRIGA", "url": "https://en.wikipedia.org/wiki/TRIGA"}},
{ ...shared["Power imports"], note: "Mostly bought from neighbours for the southern mines." },
], bars: [
{ ...sharedCharts['Where power comes from'], note: 'Share of electricity generated, by source.' },
] },
{ title: 'Great companies', companies: [
{"name": "Kamoa Copper", "initials": "KC", "color": "#b0682f", "sector": "Copper mining", "figure": "€2.9 bn", "figureLabel": "revenue 2025", "detail": "Runs the Kamoa-Kakula copper mines near Kolwezi", "note": "Revenue of 3.28 billion US dollars; owned with Ivanhoe Mines, Zijin and the state. Converted at 1.13 US dollars per euro.", "confidence": "estimate", "source": {"name": "Financial Afrik", "url": "https://www.financialafrik.com/2026/02/20/rdc-le-complexe-kamoa-kakula-genere-328-milliards-usd-de-gains-en-2025-malgre-un-recul-des-volumes"}, "sourceName": "Financial Afrik"},
{"name": "Rawbank", "initials": "RB", "color": "#c9a400", "sector": "Banking", "figure": "€603 m", "figureLabel": "net banking income 2025", "detail": "The largest bank in the country", "note": "Net banking income of 681.8 million US dollars. Converted at 1.13 US dollars per euro.", "confidence": "computed", "source": {"name": "Bankable", "url": "https://bankable.africa/en/news/0705-2886-rawbank-reports-record-681-8-mln-revenue-for-2025-eyes-10-bln-balance-sheet-by-2030"}, "sourceName": "Bankable"},
{"name": "Gécamines", "initials": "GC", "color": "#2f6b5a", "sector": "Mining", "figure": "€286 m", "figureLabel": "revenue 2024", "detail": "State mining company with stakes in many copper and cobalt ventures", "note": "Revenue of 323.6 million US dollars. Converted at 1.13 US dollars per euro.", "confidence": "computed", "source": {"name": "Gécamines financial statements 2024", "url": "https://gecamines.cd/wp-content/uploads/2025/09/PLAQUETTE-ETATS-FINANCIERS-GCM-2024-AVEC-OPINION-AGO.pdf"}, "sourceName": "Gécamines financial statements 2024"},
], shareTitle: 'Their share of the economy', intro: 'Mining and banking lead the few firms that publish their income.', bars: [
{"title": "Who makes the business economy", "confidence": "official", "note": "No official split by firm size was found.", "segments": []},
], stats: [
{"label": "Top 5 firms", "value": "No comparable figure", "note": "Several of the largest mining firms publish no separate revenue for their Congolese business, so a top five cannot be added up.", "confidence": "unavailable"},
{"label": "Large firms", "value": "No comparable figure", "note": "No official share of output by firm size was found.", "confidence": "unavailable"},
] },
];
