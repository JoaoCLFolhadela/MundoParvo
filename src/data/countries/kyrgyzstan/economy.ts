import type { StatSection } from '../../types';
import { shared, sharedCharts } from './shared';

export const economy: StatSection[] = [
{ title: 'Treasury', stats: [
{ ...shared["GDP"], note: "World Bank figure in euros." },
{ ...shared["GDP per capita"], note: "GDP divided by population, in euros." },
{ ...shared["GDP growth"], note: "Change in output after inflation." },
{ ...shared["Unemployment"], note: "International measure." },
{ ...shared["Inflation"], note: "Consumer prices, annual average." },
{ ...shared["Exports"], note: "Goods and services. Gold is a large part of the goods sold abroad." },
{ ...shared["Public debt"], note: "Share of a year’s output owed by the state." },
{ ...shared["Budget balance"], note: "A plus sign means the state took in more than it spent." },
{"label": "Credit rating", "value": "B+", "year": "2025", "note": "S&P Global Ratings, stable outlook. Below investment grade.", "confidence": "official", "source": {"name": "S&P Global Ratings, via Wikipedia", "url": "https://en.wikipedia.org/wiki/Economy_of_Kyrgyzstan"}},
{"label": "Currency", "value": "Som", "note": "In use since 1993, the first national currency in Central Asia after the Soviet Union. Converted at 98.7 soms per euro, the 2025 average.", "confidence": "official", "source": {"name": "World Bank (PA.NUS.FCRF)", "url": "https://data.worldbank.org/indicator/PA.NUS.FCRF?locations=KG"}},
] },
{ title: 'Spending', stats: [
{ ...shared["Military spending"], note: "Share of a year’s output." },
{ ...shared["Education spending"], note: "Public spending on schools and universities." },
{ ...shared["Health spending"], note: "Public and private together." },
] },
{ title: 'Industry & trade', stats: [], bars: [
{"title": "What it makes", "pie": true, "year": "2025", "confidence": "computed", "source": {"name": "World Bank: value added by sector", "url": "https://data.worldbank.org/indicator/NV.IND.TOTL.ZS?locations=KG"}, "note": "Shares of gross value added, rescaled from World Bank shares of GDP. Other industry is mining, energy and building.", "segments": [{"label": "Farming & fishing", "value": 9.3, "color": "#6f7a5a"}, {"label": "Manufacturing", "value": 16.0, "color": "#8c3b2e"}, {"label": "Mining, energy & building", "value": 14.9, "color": "#a8a27a"}, {"label": "Services", "value": 59.8, "color": "#d8cdb0"}]},
{"title": "What it exports", "pie": true, "year": "2025", "confidence": "computed", "source": {"name": "World Bank: shares of merchandise exports", "url": "https://data.worldbank.org/indicator/TX.VAL.MANF.ZS.UN?locations=KG"}, "note": "Goods only; services are left out. Other goods is largely gold that is not counted as ore.", "segments": [{"label": "Manufactured goods", "value": 32.3, "color": "#4f6b7a"}, {"label": "Ores & metals", "value": 18.6, "color": "#a8a27a"}, {"label": "Food & drink", "value": 11.7, "color": "#6f7a5a"}, {"label": "Oil, gas & fuels", "value": 9.4, "color": "#8c3b2e"}, {"label": "Raw farm goods", "value": 0.8, "color": "#c98b3a"}, {"label": "Other goods", "value": 27.2, "color": "#d8cdb0"}]},
] },
{ title: 'Energy', stats: [
{ ...shared["Power produced"], note: "Electricity generated." },
{ ...shared["Power per capita"], note: "Electricity generated divided by residents." },
{ ...shared["Renewable electricity"], note: "Nearly all from dams on mountain rivers." },
{ ...shared["Energy use per capita"], note: "All primary energy, divided by residents." },
shared["CO2 per capita"],
{"label": "Top power source", "value": "Hydro, 84.7%", "year": "2025", "note": "Coal is next, at 12.6%.", "confidence": "official", "source": {"name": "Our World in Data energy dataset (Ember, Energy Institute), CC BY 4.0", "url": "https://github.com/owid/energy-data"}},
{"label": "Nuclear reactors", "value": "None", "year": "2026", "note": "The country has no nuclear power station.", "confidence": "official", "source": {"name": "Wikipedia: Nuclear power by country", "url": "https://en.wikipedia.org/wiki/Nuclear_power_by_country"}},
{ ...shared["Power imports"], note: "Imports rise when reservoirs run low." },
], bars: [
{ ...sharedCharts['Where power comes from'], note: 'Share of electricity generated, by source.' },
] },
{ title: 'Great companies', companies: [
{"name": "Kumtor Gold Company", "initials": "KG", "color": "#b8860b", "sector": "Gold mining", "figure": "€1.3 bn", "figureLabel": "revenue 2025", "detail": "State-owned miner of a high mountain gold deposit", "note": "Revenue of over 124 billion soms. Converted at 98.7 soms per euro, the 2025 average.", "confidence": "computed", "source": {"name": "24.kg: Kumtor income in 2025", "url": "https://24.kg/ekonomika/356478_kumtor_v2025_godu_prines_bolee_124_milliardov_somov_dohoda/"}, "sourceName": "24.kg"},
], shareTitle: 'Their share of the economy', intro: 'Only firms with a published yearly revenue are listed.', bars: [
{"title": "Who makes the business economy", "confidence": "official", "note": "No comparable official split by firm size was found.", "segments": []},
], stats: [
{"label": "Top 5 firms", "value": "No comparable figure", "note": "Published revenue was found for only one large firm.", "confidence": "unavailable"},
{"label": "Large firms", "value": "No comparable figure", "note": "No official share of output by firm size on a comparable basis was found.", "confidence": "unavailable"},
] },
];
