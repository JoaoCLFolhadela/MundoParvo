import type { StatSection } from '../../types';
import { shared, sharedCharts } from './shared';

export const economy: StatSection[] = [
{ title: "Treasury", stats: [
{ ...shared["GDP"], note: "World Bank figure in euros. Gold, farming and herding carry much of the economy." },
{ ...shared["GDP per capita"], note: "GDP divided by population, in euros. Among the lowest in the world." },
{ ...shared["GDP growth"], note: "Change in output after inflation." },
{ ...shared["Unemployment"], note: "International measure. It hides much informal and part-time work." },
{ ...shared["Inflation"], note: "Consumer prices, annual average." },
{ ...shared["Exports"], note: "Goods and services. Gold is by far the largest export." },
{ ...shared["Public debt"], note: "General government debt, as counted by the IMF." },
shared["Budget balance"],
{"label": "Credit rating", "value": "CCC", "year": "2026", "note": "Moody’s rates Mali Caa2, its equivalent of this grade. In May 2026 it lowered the outlook to negative.", "confidence": "computed", "source": {"name": "AllAfrica: Moody’s on Mali", "url": "https://allafrica.com/stories/202606010142.html"}},
{"label": "Currency", "value": "CFA franc", "note": "The West African CFA franc, shared by eight countries and issued by their central bank, the BCEAO. Converted at 655.957 CFA francs per euro, a fixed rate.", "confidence": "official", "source": {"name": "BCEAO: history of the CFA franc", "url": "https://www.bceao.int/en/content/history-cfa-franc"}},
] },
{ title: "Spending", stats: [
{ ...shared["Military spending"], note: "Raised during the long war against armed groups." },
{ ...shared["Education spending"], note: "Public spending." },
{ ...shared["Health spending"], note: "Public and private together." },
] },
{ title: 'Industry & trade', stats: [], bars: [{"title": "What it makes", "pie": true, "year": "2024", "confidence": "computed", "source": {"name": "CIA World Factbook: Mali", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/africa/ml.json"}, "note": "CIA World Factbook sector shares, rescaled to add to 100. Industry includes mining, manufacturing and building.", "segments": [{"label": "Farming & fishing", "value": 36.0, "color": "#6f7a5a"}, {"label": "Industry & building", "value": 24.5, "color": "#8c3b2e"}, {"label": "Services", "value": 39.5, "color": "#d8cdb0"}]}, {"title": "What it exports", "confidence": "official", "note": "No comparable breakdown by kind of goods was found. Gold leads by a wide margin, followed by cotton.", "segments": []}] },
{ title: "Energy", stats: [
{ ...shared["Power produced"], note: "Electricity generated." },
{ ...shared["Power per capita"], note: "Electricity generated divided by residents. Power cuts are frequent." },
{ ...shared["Renewable electricity"], note: "Mostly hydro, with some solar." },
{ ...shared["Energy use per capita"], note: "All primary energy, divided by residents." },
shared["CO2 per capita"],
{"label": "Top power source", "value": "Oil, 80.5%", "year": "2024", "note": "Hydro is next with 15.4%.", "confidence": "official", "source": {"name": "Our World in Data energy dataset (Ember, Energy Institute)", "url": "https://github.com/owid/energy-data"}},
{"label": "Nuclear reactors", "value": "None", "year": "2026", "note": "Mali has no nuclear power station.", "confidence": "official", "source": {"name": "Wikipedia: Nuclear power by country", "url": "https://en.wikipedia.org/wiki/Nuclear_power_by_country"}},
{ ...shared["Power imports"], note: "Net figure over the year, as counted by the energy dataset." },
], bars: [
{ ...sharedCharts['Where power comes from'], note: 'Share of electricity generated, by source.' },
] },
{ title: 'Great companies', companies: [], shareTitle: 'Their share of the economy', intro: 'No list of the largest firms by published revenue could be put together.', bars: [
{ title: 'Who makes the business economy', confidence: 'official', note: 'No official split by firm size was found.', segments: [] },
], stats: [
{"label": "Top 5 firms", "value": "No comparable figure", "note": "Too few large firms publish yearly revenue to add up five.", "confidence": "unavailable"},
{"label": "Large firms", "value": "No comparable figure", "note": "No official share of output by firm size was found.", "confidence": "unavailable"},
] },
];
