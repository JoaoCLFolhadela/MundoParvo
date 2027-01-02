import type { StatSection } from '../../types';
import { shared, sharedCharts } from './shared';

export const economy: StatSection[] = [
{ title: 'Treasury', stats: [
{ ...shared["GDP"], note: "World Bank figure. The kyat’s official and market rates differ widely, so treat money figures with care." },
{ ...shared["GDP per capita"], note: "GDP divided by population. Among the lowest in Southeast Asia." },
{ ...shared["GDP growth"], note: "Change in output after inflation. A strong earthquake struck in March 2025." },
{ ...shared["Unemployment"], note: "Modelled international figure. It hides much insecure work." },
{ ...shared["Inflation"], note: "Consumer prices. The latest figure in this series is old: prices have risen much faster since the 2021 coup." },
{"label": "Exports", "value": "No comparable figure", "note": "No recent comparable figure for exports as a share of the economy. China and Thailand are the main buyers of goods.", "confidence": "unavailable"},
{ ...shared["Public debt"], note: "IMF figure." },
shared["Budget balance"],
{"label": "Credit rating", "value": "Not rated", "note": "S&P, Moody’s and Fitch give the government no grade.", "confidence": "estimate", "source": {"name": "Wikipedia: Credit ratings of countries", "url": "https://en.wikipedia.org/wiki/List_of_countries_by_credit_rating"}},
{"label": "Currency", "value": "Kyat", "note": "Pronounced “chat”. About 4,100 kyat per euro: the market rate of December 2026. The official rate (2,100 per dollar) is far lower.", "confidence": "official", "source": {"name": "The Star: central bank rate, December 2026", "url": "https://www.thestar.com.my/aseanplus/aseanplus-news/2026/12/15/myanmar-sells-foreign-currencies-to-importers-for-essential-goods"}},
] },
{ title: 'Spending', stats: [
{ ...shared["Military spending"], note: "One of the higher shares in the world, during a civil war." },
{ ...shared["Education spending"], note: "Public spending. The latest figure is from before the pandemic and the coup." },
{ ...shared["Health spending"], note: "Public and private together. Patients pay much of it themselves." },
] },
{ title: 'Industry & trade', stats: [], bars: [
{"title": "What it makes", "pie": true, "year": "2025", "confidence": "computed", "source": {"name": "World Bank: value added by sector", "url": "https://data.worldbank.org/indicator/NV.IND.TOTL.ZS?locations=MM"}, "note": "Shares of value added. Other industry is mining, gas, energy and building.", "segments": [{"label": "Farming & fishing", "value": 26.9, "color": "#6f7a5a"}, {"label": "Manufacturing", "value": 24.6, "color": "#8c3b2e"}, {"label": "Mining, energy & building", "value": 11.0, "color": "#a8a27a"}, {"label": "Services", "value": 37.5, "color": "#d8cdb0"}]},
{"title": "What it exports", "pie": true, "year": "2025", "confidence": "computed", "source": {"name": "World Bank: shares of merchandise exports", "url": "https://data.worldbank.org/indicator/TX.VAL.FOOD.ZS.UN?locations=MM"}, "note": "Goods only. Clothing, natural gas and beans are among the biggest earners.", "segments": [{"label": "Manufactured goods", "value": 40.0, "color": "#4f6b7a"}, {"label": "Food & drink", "value": 28.6, "color": "#6f7a5a"}, {"label": "Oil, gas & fuels", "value": 21.5, "color": "#8c3b2e"}, {"label": "Ores & metals", "value": 6.0, "color": "#a8a27a"}, {"label": "Timber & raw farm goods", "value": 3.9, "color": "#c98b3a"}]},
] },
{ title: 'Energy', stats: [
{ ...shared["Power produced"], note: "Electricity generated. Blackouts are common." },
{ ...shared["Power per capita"], note: "Electricity generated divided by residents." },
{ ...shared["Renewable electricity"], note: "Mostly hydro dams." },
{ ...shared["Energy use per capita"], note: "All primary energy, divided by residents." },
shared["CO2 per capita"],
{"label": "Top power source", "value": "Gas and hydro, even", "year": "2024", "note": "Each made about 46% of the electricity.", "confidence": "official", "source": {"name": "Our World in Data energy dataset (Ember, Energy Institute)", "url": "https://github.com/owid/energy-data"}},
{"label": "Nuclear reactors", "value": "None", "year": "2026", "note": "The government has agreed with Russia to plan a small reactor.", "confidence": "estimate", "source": {"name": "Wikipedia: Nuclear program of Myanmar", "url": "https://en.wikipedia.org/wiki/Nuclear_program_of_Myanmar"}},
{ ...shared["Power imports"], note: "Share of electricity used that comes from abroad." },
], bars: [
{ ...sharedCharts['Where power comes from'], note: 'Share of electricity generated, by source.' },
] },
{ title: 'Great companies', companies: [
{"name": "Yoma Strategic", "initials": "YS", "color": "#1f5f8c", "sector": "Property, food, cars and finance", "figure": "€206 m", "figureLabel": "revenue, year to March 2026", "detail": "Singapore-listed group whose business is in Myanmar", "note": "Revenue 233.2 million US dollars, converted at 1.13 dollars per euro.", "confidence": "computed", "source": {"name": "Yoma Strategic results, via PR Newswire", "url": "https://en.prnasia.com/releases/apac/yoma-strategic-posts-record-revenue-and-76-profit-surge-validating-turnaround-strategy-535072.shtml"}, "sourceName": "Yoma Strategic"},
{"name": "First Myanmar Investment", "initials": "FM", "color": "#8c3b2e", "sector": "Banking, health and property", "figure": "€172 m", "figureLabel": "revenue, year to March 2026", "detail": "One of the first firms on the Yangon Stock Exchange", "note": "Revenue 705.4 billion kyat, converted at about 4,100 kyat per euro. Linked to Yoma Strategic through the same founding family.", "confidence": "computed", "source": {"name": "FMI: financial highlights", "url": "https://fmi.com.mm/investors/financial-highlights/"}, "sourceName": "First Myanmar Investment"},
], shareTitle: 'Their share of the economy', intro: 'Few firms publish their sales. The big state and military-owned groups, including the oil and gas enterprise, are missing for that reason.', bars: [
{"title": "Who makes the business economy", "confidence": "official", "note": "No official split by firm size was found.", "segments": []},
], stats: [
{"label": "Top 5 firms", "value": "No comparable figure", "note": "Five firms with published revenue could not be found.", "confidence": "unavailable"},
{"label": "Large firms", "value": "No comparable figure", "note": "No official share of output by firm size was found.", "confidence": "unavailable"},
] },
];
