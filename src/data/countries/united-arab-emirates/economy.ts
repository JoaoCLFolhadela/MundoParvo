import type { StatSection } from '../../types';
import { shared, sharedCharts } from './shared';

export const economy: StatSection[] = [
{ title: "Treasury", stats: [
{ ...shared['GDP'], note: "World Bank figure in euros. The second largest Arab economy, after Saudi Arabia." },
{ ...shared['GDP per capita'], note: "GDP divided by everyone living there, foreign workers included." },
{ ...shared['GDP growth'], note: "Change in output after inflation." },
{ ...shared['Unemployment'], note: "International measure. Most foreigners lose their residence if they stay out of work." },
{ ...shared['Inflation'], note: "Consumer prices, annual average." },
{ ...shared['Exports'], note: "Goods and services. More than the whole economy, because much is brought in and sent on again." },
{ ...shared['Public debt'], note: "Federal and emirate governments together." },
{ ...shared['Budget balance'], note: "A surplus, helped by oil income." },
{"label": "Credit rating", "value": "AA", "year": "2026", "note": "S&P grade for the federal government, outlook stable. Fitch gives AA−.", "confidence": "estimate", "source": {"name": "WAM: S&P affirms UAE rating", "url": "https://www.wam.ae/en/article/bz486m0-sp-affirms-uae-%E2%80%98aaa-1+%E2%80%99-ratings-with-stable"}},
{"label": "Currency", "value": "Dirham", "note": "Fixed at 3.6725 to the US dollar since 1997. Converted at 4.15 dirhams per euro, the 2025 average used across this atlas.", "confidence": "official", "source": {"name": "Wikipedia: United Arab Emirates dirham", "url": "https://en.wikipedia.org/wiki/United_Arab_Emirates_dirham"}},
] },
{ title: "Spending", stats: [
{"label": "Military spending", "value": "No comparable figure", "note": "The government has not reported a full figure for years; the last comparable one is from 2014.", "confidence": "unavailable"},
{ ...shared['Education spending'], note: "Public spending on education." },
shared['Health spending'],
] },
{ title: "Industry & trade", stats: [], bars: [
{"title": "What it makes", "pie": true, "year": "2025", "confidence": "computed", "source": {"name": "World Bank: value added by sector", "url": "https://data.worldbank.org/indicator/NV.IND.TOTL.ZS?locations=AE"}, "note": "Shares of gross value added. Other industry is mostly oil, gas and building.", "segments": [{"label": "Farming & fishing", "value": 0.7, "color": "#6f7a5a"}, {"label": "Manufacturing", "value": 9.2, "color": "#8c3b2e"}, {"label": "Mining, energy & building", "value": 31.7, "color": "#a8a27a"}, {"label": "Services", "value": 58.4, "color": "#d8cdb0"}]},
{"title": "What it exports", "pie": true, "year": "2023", "confidence": "computed", "source": {"name": "World Bank: shares of merchandise exports", "url": "https://data.worldbank.org/indicator/TX.VAL.FUEL.ZS.UN?locations=AE"}, "note": "Goods only; services are left out. Other goods include much gold.", "segments": [{"label": "Oil, gas & fuels", "value": 68.2, "color": "#8c3b2e"}, {"label": "Manufactured goods", "value": 8.8, "color": "#4f6b7a"}, {"label": "Ores & metals", "value": 3.4, "color": "#a8a27a"}, {"label": "Food & drink", "value": 2.9, "color": "#6f7a5a"}, {"label": "Other goods", "value": 16.7, "color": "#d8cdb0"}]},
] },
{ title: "Energy", stats: [
{ ...shared['Power produced'], note: "Electricity generated." },
{ ...shared['Power per capita'], note: "Electricity generated divided by residents. Cooling and desalting seawater use much of it." },
{ ...shared['Renewable electricity'], note: "Almost all solar, from very large desert parks." },
{ ...shared['Energy use per capita'], note: "All primary energy, including heavy industry, divided by residents." },
shared['CO2 per capita'],
{"label": "Top power source", "value": "Gas, 68.3%", "year": "2024", "note": "Nuclear is next with 22.9%, then solar with 8.6%.", "confidence": "official", "source": {"name": "Our World in Data energy dataset (Ember, Energy Institute)", "url": "https://github.com/owid/energy-data"}},
{"label": "Nuclear reactors", "value": "4 units", "year": "2026", "note": "Barakah in Abu Dhabi, the first nuclear power station in the Arab world. The last unit was connected in 2024.", "confidence": "official", "source": {"name": "Wikipedia: Barakah nuclear power plant", "url": "https://en.wikipedia.org/wiki/Barakah_nuclear_power_plant"}},
{ ...shared['Power imports'], note: "Linked to the grid of its Gulf neighbours." },
], bars: [
{ ...sharedCharts['Where power comes from'], note: 'Share of electricity generated, by source.' },
] },
{ title: 'Great companies', companies: [
{"name": "Emirates Group", "initials": "EK", "color": "#b3261e", "sector": "Airline and air services", "figure": "€36.3 bn", "figureLabel": "revenue, year to March 2026", "detail": "Dubai’s state-owned airline group, built around the Emirates airline", "note": "Revenue 150.5 billion dirhams.", "confidence": "computed", "source": {"name": "Emirates Group results", "url": "https://www.emirates.com/media-centre/emirates-group-achieves-record-profit-of-aed-244-bn-us-66-bn-in-2025-26/"}, "sourceName": "Emirates Group results"},
{"name": "International Holding Company", "initials": "IH", "color": "#1f4e79", "sector": "Investment conglomerate", "figure": "€26.8 bn", "figureLabel": "revenue 2025", "detail": "An Abu Dhabi holding company with businesses from food to building", "note": "Revenue 111.4 billion dirhams.", "confidence": "computed", "source": {"name": "WAM: IHC results", "url": "https://www.wam.ae/en/article/bypxs3t-ihc-generates-aed1114-billion-revenue-aed347"}, "sourceName": "WAM: IHC results"},
{"name": "DP World", "initials": "DP", "color": "#2f6b5a", "sector": "Ports and logistics", "figure": "€21.6 bn", "figureLabel": "revenue 2025", "detail": "Runs Jebel Ali port and terminals on several continents", "note": "Revenue 24.4 billion US dollars. Owned by the government of Dubai.", "confidence": "computed", "source": {"name": "WAM: DP World results", "url": "https://www.wam.ae/en/article/bz60gvd-world-reports-record-244-billion-revenue-for-2025"}, "sourceName": "WAM: DP World results"},
{"name": "ADNOC Gas", "initials": "AG", "color": "#00736f", "sector": "Natural gas", "figure": "€20.7 bn", "figureLabel": "revenue 2025", "detail": "Gas processing arm of the Abu Dhabi National Oil Company", "note": "Revenue 23.4 billion US dollars. The parent oil company does not publish comparable accounts and is left out.", "confidence": "computed", "source": {"name": "Gulf News: ADNOC Gas results", "url": "https://gulfnews.com/business/energy/adnoc-gas-posts-2025-profit-at-52-billion-as-uae-demand-powers-growth-1.500436757"}, "sourceName": "Gulf News: ADNOC Gas results"},
{"name": "e&", "initials": "E&", "color": "#8c3b2e", "sector": "Telecoms", "figure": "€17.6 bn", "figureLabel": "revenue 2025", "detail": "Formerly Etisalat, active in the Middle East, Africa, Asia and Europe", "note": "Revenue 72.9 billion dirhams.", "confidence": "computed", "source": {"name": "e& results", "url": "https://www.eand.com/en/news/24-feb-26-eand-delivers-record-revenue-and-net-profit-in-FY-2025.html"}, "sourceName": "e& results"},
], shareTitle: 'Their share of the economy', intro: 'How much of the economy the biggest firms account for. Sales are not value added, and much of it is earned abroad.', bars: [
{"title": "Who makes the business economy", "confidence": "official", "note": "No comparable official split by firm size was found.", "segments": []},
], stats: [
{"label": "Top 5 firms", "value": "23% of GDP", "year": "2025", "note": "Revenue of Emirates Group, International Holding Company, DP World, ADNOC Gas and e&, about €123 billion, divided by 2025 GDP. Sales are not value added.", "confidence": "computed", "source": {"name": "Company results (see each card); GDP from World Bank", "url": "https://data.worldbank.org/indicator/NY.GDP.MKTP.CD"}},
{"label": "Large firms", "value": "No comparable figure", "note": "No official share of output by firm size on a comparable basis was found.", "confidence": "unavailable"},
] },
];
