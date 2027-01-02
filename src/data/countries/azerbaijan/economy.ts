import type { StatSection } from '../../types';
import { shared, sharedCharts } from './shared';

export const economy: StatSection[] = [
{ title: 'Treasury', stats: [
{ ...shared["GDP"], note: "World Bank figure in euros. Oil and gas drive much of it." },
{ ...shared["GDP per capita"], note: "GDP divided by population, in euros." },
{ ...shared["GDP growth"], note: "Change in output after inflation." },
{ ...shared["Unemployment"], note: "International measure, 2025." },
{ ...shared["Inflation"], note: "Consumer prices, annual average." },
{ ...shared["Exports"], note: "Goods and services, mostly oil and gas. Italy and Turkey are the largest buyers of goods." },
{ ...shared["Public debt"], note: "Low, helped by large state oil savings." },
{ ...shared["Budget balance"], note: "The state takes in more than it spends." },
{"label": "Credit rating", "value": "BB+", "note": "S&P grade, one step below investment grade. Fitch rates the country one step higher.", "confidence": "official", "source": {"name": "Wikipedia: List of countries by credit rating", "url": "https://en.wikipedia.org/wiki/List_of_countries_by_credit_rating"}},
{"label": "Currency", "value": "Manat", "year": "2026", "note": "The present manat dates from 2006. Its rate has been held steady against the US dollar since 2017.", "confidence": "estimate", "source": {"name": "Report: Central Bank of Azerbaijan exchange rates", "url": "https://report.az/en/finance/cba-currency-exchange-rates-25-12-2026"}},
] },
{ title: 'Spending', stats: [
{ ...shared["Military spending"], note: "Among the higher shares in the world." },
{ ...shared["Education spending"], note: "Public spending on schools and universities." },
shared["Health spending"],
] },
{ title: 'Industry & trade', stats: [], bars: [{"title": "What it makes", "pie": true, "year": "2025", "confidence": "computed", "source": {"name": "World Bank: value added by sector", "url": "https://data.worldbank.org/indicator/NV.IND.TOTL.ZS?locations=AZ"}, "note": "Shares of gross value added, rescaled from World Bank shares of GDP. Other industry is mostly oil and gas, plus energy and building.", "segments": [{"label": "Farming & fishing", "value": 6.6, "color": "#6f7a5a"}, {"label": "Manufacturing", "value": 6.6, "color": "#8c3b2e"}, {"label": "Mining, energy & building", "value": 37.1, "color": "#a8a27a"}, {"label": "Services", "value": 49.7, "color": "#d8cdb0"}]}, {"title": "What it exports", "pie": true, "year": "2025", "confidence": "computed", "source": {"name": "World Bank: shares of merchandise exports", "url": "https://data.worldbank.org/indicator/TX.VAL.FUEL.ZS.UN?locations=AZ"}, "note": "Goods only; services are left out.", "segments": [{"label": "Oil, gas & fuels", "value": 85.9, "color": "#8c3b2e"}, {"label": "Manufactured goods", "value": 5.3, "color": "#4f6b7a"}, {"label": "Food & drink", "value": 5.2, "color": "#6f7a5a"}, {"label": "Ores & metals", "value": 1.5, "color": "#a8a27a"}, {"label": "Timber & raw farm goods", "value": 0.7, "color": "#c98b3a"}, {"label": "Other goods", "value": 1.4, "color": "#d8cdb0"}]}] },
{ title: 'Energy', stats: [
{ ...shared["Power produced"], note: "Electricity generated." },
{ ...shared["Power per capita"], note: "Electricity generated divided by residents." },
{ ...shared["Renewable electricity"], note: "Almost all of it from dams." },
{ ...shared["Energy use per capita"], note: "All primary energy (power, heating, transport and industry), divided by residents." },
shared['CO2 per capita'],
{"label": "Top power source", "value": "Gas, 87.6%", "year": "2025", "note": "Hydro is next.", "confidence": "official", "source": {"name": "Our World in Data energy dataset (Ember, Energy Institute)", "url": "https://github.com/owid/energy-data"}},
{"label": "Nuclear reactors", "value": "None", "year": "2026", "note": "No nuclear power stations.", "confidence": "official", "source": {"name": "Wikipedia: Energy in Azerbaijan", "url": "https://en.wikipedia.org/wiki/Energy_in_Azerbaijan"}},
{ ...shared["Power imports"], note: "Sells a little more electricity than it buys." },
], bars: [
{ ...sharedCharts['Where power comes from'], note: 'Share of electricity generated, by source.' },
] },
{ title: 'Great companies', companies: [{"name": "SOCAR", "initials": "SO", "color": "#00707a", "sector": "Oil and gas", "figure": "€45.0 bn", "figureLabel": "revenue 2025", "detail": "The state oil company, with refining and trading business abroad", "note": "Revenue 50.8 billion US dollars, much of it from trading outside the country. Converted at 1.13 US dollars per euro.", "confidence": "computed", "source": {"name": "Report: SOCAR posts $50.8 billion in revenue for 2025", "url": "https://report.az/en/energy/socar-posts-50-8-billion-in-revenue-for-2025"}, "sourceName": "Report"}, {"name": "Kapital Bank", "initials": "KB", "color": "#b23a2e", "sector": "Banking", "figure": "€980 m", "figureLabel": "total income 2025", "detail": "A large retail bank and the oldest in the country", "note": "Total income 1.88 billion manat, mostly interest. Bank income is not like sales. Converted at 1.92 manat per euro, the 2025 average.", "confidence": "computed", "source": {"name": "Trend: banks by total income in 2025", "url": "https://www.trend.az/business/4141768.html"}, "sourceName": "Trend"}, {"name": "AzerGold", "initials": "AG", "color": "#b8860b", "sector": "Mining", "figure": "€224 m", "figureLabel": "sales revenue 2025", "detail": "State company that mines gold, silver and other metals", "note": "Sales of 431 million manat. Converted at 1.92 manat per euro, the 2025 average.", "confidence": "computed", "source": {"name": "Report: AzerGold discloses revenue from sales in 2025", "url": "https://report.az/en/industry/azergold-discloses-revenue-from-sales-in-2025"}, "sourceName": "Report"}], shareTitle: 'Their share of the economy', intro: 'The state oil company is far larger than any other business.', bars: [
{ title: 'Who makes the business economy', confidence: 'official', note: 'No comparable official split by firm size was found.', segments: [] },
], stats: [
{"label": "Top 5 firms", "value": "No comparable figure", "note": "Yearly revenue was found for only three firms. The state oil company sells much of its output abroad.", "confidence": "unavailable"},
{"label": "Large firms", "value": "No comparable figure", "note": "No official share of output by firm size on a comparable basis was found.", "confidence": "unavailable"},
] },
];
