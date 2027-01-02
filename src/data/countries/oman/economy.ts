import type { StatSection } from '../../types';
import { shared, sharedCharts } from './shared';

export const economy: StatSection[] = [
{ title: 'Treasury', stats: [
{ ...shared['GDP'], note: "World Bank figure in euros. Oil and gas are the mainstay." },
{ ...shared['GDP per capita'], note: "GDP divided by everyone living there, foreign workers included." },
{ ...shared['GDP growth'], note: "Change in output after inflation." },
{ ...shared['Unemployment'], note: "International measure. Youth joblessness is much higher." },
{ ...shared['Inflation'], note: "Consumer prices, annual average." },
{ ...shared['Exports'], note: "Goods and services, mostly oil and gas." },
{ ...shared['Public debt'], note: "Government debt as a share of the economy." },
{ ...shared['Budget balance'], note: "A small surplus." },
{"label": "Credit rating", "value": "BBB−", "year": "2026", "note": "S&P long-term grade, outlook stable.", "confidence": "estimate", "source": {"name": "Muscat Daily: S&P affirms Oman rating", "url": "https://www.muscatdaily.com/2026/09/26/sp-affirms-oman-rating-lifts-growth-forecast-to-3-5/"}},
{"label": "Currency", "value": "Rial", "note": "Fixed at 0.3845 to the US dollar. Converted at 0.434 rials per euro, the 2025 average.", "confidence": "computed", "source": {"name": "Wikipedia: Omani rial", "url": "https://en.wikipedia.org/wiki/Omani_rial"}},
] },
{ title: 'Spending', stats: [
{ ...shared['Military spending'], note: "Latest comparable figure." },
{ ...shared['Education spending'], note: "Public spending on education." },
shared['Health spending'],
] },
{ title: 'Industry & trade', stats: [], bars: [
{"title": "What it makes", "pie": true, "year": "2025", "confidence": "computed", "source": {"name": "World Bank: value added by sector", "url": "https://data.worldbank.org/indicator/NV.IND.TOTL.ZS?locations=OM"}, "note": "Shares of the sectors’ output. Other industry is mostly oil, gas and building.", "segments": [{"label": "Farming & fishing", "value": 2.8, "color": "#6f7a5a"}, {"label": "Manufacturing", "value": 8.8, "color": "#8c3b2e"}, {"label": "Mining, energy & building", "value": 42.3, "color": "#a8a27a"}, {"label": "Services", "value": 46.1, "color": "#d8cdb0"}]},
{"title": "What it exports", "pie": true, "year": "2025", "confidence": "computed", "source": {"name": "World Bank: shares of merchandise exports", "url": "https://data.worldbank.org/indicator/TX.VAL.FUEL.ZS.UN?locations=OM"}, "note": "Goods only; services are left out.", "segments": [{"label": "Oil, gas & fuels", "value": 72.4, "color": "#8c3b2e"}, {"label": "Manufactured goods", "value": 17.3, "color": "#4f6b7a"}, {"label": "Ores & metals", "value": 5.9, "color": "#a8a27a"}, {"label": "Food & drink", "value": 4.3, "color": "#6f7a5a"}, {"label": "Other goods", "value": 0.1, "color": "#d8cdb0"}]},
] },
{ title: 'Energy', stats: [
{ ...shared['Power produced'], note: "Electricity generated." },
{ ...shared['Power per capita'], note: "Electricity generated divided by residents." },
{ ...shared['Renewable electricity'], note: "Mostly new solar plants." },
{ ...shared['Energy use per capita'], note: "All primary energy, including the oil and gas industry, divided by residents." },
shared['CO2 per capita'],
{"label": "Top power source", "value": "Gas, 91.9%", "year": "2025", "note": "Solar is a distant second.", "confidence": "official", "source": {"name": "Our World in Data energy dataset (Ember, Energy Institute)", "url": "https://github.com/owid/energy-data"}},
{"label": "Nuclear reactors", "value": "None", "year": "2026", "note": "No nuclear power station.", "confidence": "official", "source": {"name": "Our World in Data energy dataset (Ember, Energy Institute)", "url": "https://github.com/owid/energy-data"}},
{ ...shared['Power imports'], note: "Its grid is linked to the neighbouring Emirates." },
], bars: [
{ ...sharedCharts['Where power comes from'], note: 'Share of electricity generated, by source.' },
] },
{ title: 'Great companies', companies: [
{"name": "Bank Muscat", "initials": "BM", "color": "#a4162a", "sector": "Banking", "figure": "€2.0 bn", "figureLabel": "revenue 2024", "detail": "The largest bank in Oman", "note": "About 2.2 billion US dollars, as listed by Forbes.", "confidence": "estimate", "source": {"name": "Wikipedia: Bank Muscat (Forbes Global 2000)", "url": "https://en.wikipedia.org/wiki/Bank_Muscat"}, "sourceName": "Wikipedia: Bank Muscat (Forbes Global 2000)"},
{"name": "Oman Oil Marketing", "initials": "OO", "color": "#1f6f54", "sector": "Fuel retail", "figure": "€1.96 bn", "figureLabel": "revenue 2025", "detail": "Runs filling stations and sells fuels and lubricants", "note": "Revenue 850.6 million rials.", "confidence": "estimate", "source": {"name": "Wikipedia: Oman Oil Marketing Company", "url": "https://en.wikipedia.org/wiki/Oman_Oil_Marketing_Company"}, "sourceName": "Wikipedia: Oman Oil Marketing Company"},
], shareTitle: 'Their share of the economy', intro: 'The state owns many of the biggest firms. The largest, such as the energy group OQ, the oil producer PDO and the telecom group Omantel, are left out because no yearly revenue could be confirmed, so this is not a full ranking.', bars: [
{ title: 'Who makes the business economy', confidence: 'official', note: 'No comparable official split by firm size was found.', segments: [] },
], stats: [
{"label": "Top 5 firms", "value": "No comparable figure", "note": "Revenues for several of the largest firms could not be confirmed.", "confidence": "unavailable"},
{"label": "Large firms", "value": "No comparable figure", "note": "No official share of output by firm size on a comparable basis was found.", "confidence": "unavailable"},
] },
];
