import type { StatSection } from '../../types';
import { shared, sharedCharts } from './shared';

export const economy: StatSection[] = [
{ title: 'Treasury', stats: [
{ ...shared["GDP"], note: "The largest economy in Central Asia." },
{ ...shared["GDP per capita"], note: "GDP divided by population." },
{ ...shared["GDP growth"], note: "Change in output after inflation." },
{ ...shared["Unemployment"], note: "International measure." },
{ ...shared["Inflation"], note: "Consumer prices, annual average." },
{ ...shared["Exports"], note: "Goods and services, mostly oil and metals." },
{ ...shared["Public debt"], note: "Low by world standards." },
shared['Budget balance'],
{"label": "Credit rating", "value": "BBB−", "year": "2026", "note": "S&P, with a positive outlook, affirmed in February 2026.", "confidence": "official", "source": {"name": "The Astana Times: S&P affirms Kazakhstan", "url": "https://astanatimes.com/2026/02/sp-affirms-kazakhstan-at-bbb-flags-oil-and-export-route-risks/"}},
{"label": "Currency", "value": "Tenge", "note": "Introduced in 1993 in place of the Soviet rouble. Converted at 588.74 tenge per euro, the 2025 average.", "confidence": "official", "source": {"name": "Wikipedia: Kazakhstani tenge", "url": "https://en.wikipedia.org/wiki/Kazakhstani_tenge"}},
] },
{ title: 'Spending', stats: [
shared["Military spending"],
{ ...shared["Education spending"], note: "Public spending." },
shared['Health spending'],
] },
{ title: 'Industry & trade', stats: [], bars: [
{"title": "What it makes", "pie": true, "year": "2025", "confidence": "computed", "source": {"name": "World Bank: value added by sector", "url": "https://data.worldbank.org/indicator/NV.IND.TOTL.ZS?locations=KZ"}, "note": "Shares of gross value added, rescaled from World Bank shares of GDP. Other industry is mining, oil and gas, energy and building.", "segments": [{"label": "Farming & fishing", "value": 4.1, "color": "#6f7a5a"}, {"label": "Manufacturing", "value": 13.7, "color": "#8c3b2e"}, {"label": "Mining, energy & building", "value": 20.8, "color": "#a8a27a"}, {"label": "Services", "value": 61.4, "color": "#d8cdb0"}]},
{"title": "What it exports", "pie": true, "year": "2025", "confidence": "computed", "source": {"name": "World Bank: shares of merchandise exports", "url": "https://data.worldbank.org/indicator/TX.VAL.FUEL.ZS.UN?locations=KZ"}, "note": "Goods only; services are left out.", "segments": [{"label": "Oil, gas & fuels", "value": 54.5, "color": "#8c3b2e"}, {"label": "Manufactured goods", "value": 19.7, "color": "#4f6b7a"}, {"label": "Ores & metals", "value": 15.8, "color": "#a8a27a"}, {"label": "Food & drink", "value": 8.9, "color": "#6f7a5a"}, {"label": "Timber & raw farm goods", "value": 0.2, "color": "#c98b3a"}, {"label": "Other goods", "value": 0.9, "color": "#d8cdb0"}]},
] },
{ title: 'Energy', stats: [
{ ...shared["Power produced"], note: "Electricity generated." },
{ ...shared["Power per capita"], note: "Electricity generated divided by residents." },
{ ...shared["Renewable electricity"], note: "Mostly hydro, with wind growing." },
{ ...shared["Energy use per capita"], note: "All primary energy, including heating, transport and industry." },
shared['CO2 per capita'],
{"label": "Top power source", "value": "Coal, 54.3%", "year": "2025", "note": "Gas is next, then hydro.", "confidence": "official", "source": {"name": "Our World in Data energy dataset (Ember, Energy Institute)", "url": "https://github.com/owid/energy-data"}},
{"label": "Nuclear reactors", "value": "0 units", "year": "2026", "note": "A first plant is planned on Lake Balkhash, with building from 2027. The country is the largest uranium miner.", "confidence": "official", "source": {"name": "Trend: Rosatom on the Balkhash plant", "url": "https://www.trend.az/casia/kazakhstan/4255415.html"}},
shared["Power imports"],
], bars: [{ ...sharedCharts['Where power comes from'], note: 'Share of electricity generated, by source.' }] },
{ title: 'Great companies', companies: [
{"name": "Samruk-Kazyna", "initials": "SK", "color": "#1f6f8b", "sector": "State holding fund", "figure": "€31.9 bn", "figureLabel": "revenue 2025", "detail": "State fund that owns the railways, oil, power and more", "note": "Revenue about 18.8 trillion tenge, without state subsidies. Converted at 588.74 tenge per euro, the 2025 average.", "confidence": "computed", "source": {"name": "Kursiv-100 ranking of the largest companies", "url": "https://kz.kursiv.media/2026-12-25/rmch-vyruchka-krupneyshikh-kompaniy-kazakhstana-po-itogam-2025-goda-vyrosla-na-19/"}, "sourceName": "Kursiv"},
{"name": "Tengizchevroil", "initials": "TC", "color": "#8c3b2e", "sector": "Oil and gas", "figure": "€19.4 bn", "figureLabel": "revenue 2025", "detail": "Venture that pumps the giant Tengiz oil field, led by Chevron", "note": "Revenue about 11.4 trillion tenge. Converted at 588.74 tenge per euro, the 2025 average.", "confidence": "computed", "source": {"name": "Kursiv-100 ranking of the largest companies", "url": "https://kz.kursiv.media/2026-12-25/rmch-vyruchka-krupneyshikh-kompaniy-kazakhstana-po-itogam-2025-goda-vyrosla-na-19/"}, "sourceName": "Kursiv"},
{"name": "North Caspian Operating Company", "initials": "NC", "color": "#34698c", "sector": "Oil and gas", "figure": "€8.0 bn", "figureLabel": "revenue 2025", "detail": "Operator of the offshore Kashagan field", "note": "Revenue about 4.7 trillion tenge. Converted at 588.74 tenge per euro, the 2025 average.", "confidence": "computed", "source": {"name": "Kursiv-100 ranking of the largest companies", "url": "https://kz.kursiv.media/2026-12-25/rmch-vyruchka-krupneyshikh-kompaniy-kazakhstana-po-itogam-2025-goda-vyrosla-na-19/"}, "sourceName": "Kursiv"},
{"name": "Kaspi.kz", "initials": "KS", "color": "#c23a2b", "sector": "Payments and online shopping", "figure": "€6.8 bn", "figureLabel": "revenue 2025", "detail": "An app for paying, shopping and borrowing", "note": "Revenue just over 4.0 trillion tenge. Converted at 588.74 tenge per euro, the 2025 average.", "confidence": "computed", "source": {"name": "Kursiv-100 ranking of the largest companies", "url": "https://kz.kursiv.media/2026-12-25/rmch-vyruchka-krupneyshikh-kompaniy-kazakhstana-po-itogam-2025-goda-vyrosla-na-19/"}, "sourceName": "Kursiv"},
{"name": "Halyk Bank", "initials": "HB", "color": "#2f6b4a", "sector": "Banking", "figure": "€5.9 bn", "figureLabel": "revenue 2025", "detail": "The largest bank, once the savings bank", "note": "Revenue about 3.5 trillion tenge. Bank revenue includes interest and is not like sales. Converted at 588.74 tenge per euro, the 2025 average.", "confidence": "computed", "source": {"name": "Kursiv-100 ranking of the largest companies", "url": "https://kz.kursiv.media/2026-12-25/rmch-vyruchka-krupneyshikh-kompaniy-kazakhstana-po-itogam-2025-goda-vyrosla-na-19/"}, "sourceName": "Kursiv"},
], shareTitle: 'Their share of the economy', intro: 'How much of the economy the biggest firms account for. Sales are not value added, and much of the oil is sold abroad.', bars: [
{"title": "Who makes the business economy", "confidence": "official", "note": "No comparable official split by firm size was found.", "segments": []},
], stats: [
{"label": "Top 5 firms", "value": "27% of GDP", "year": "2025", "note": "Revenue of the five firms shown, about €72 billion, divided by 2025 GDP. Sales are not value added.", "confidence": "computed", "source": {"name": "Kursiv-100 ranking of the largest companies", "url": "https://kz.kursiv.media/2026-12-25/rmch-vyruchka-krupneyshikh-kompaniy-kazakhstana-po-itogam-2025-goda-vyrosla-na-19/"}},
{"label": "Large firms", "value": "No comparable figure", "note": "No official share of output by firm size on a comparable basis was found.", "confidence": "unavailable"},
] },
];
