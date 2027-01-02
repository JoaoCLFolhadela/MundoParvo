import { POWER_SOURCES } from '../../energy';
import type { StatSection } from '../../types';
import { shared, sharedCharts } from './shared';

const POWER = Object.fromEntries(POWER_SOURCES.map((p) => [p.id, p.colour])) as Record<(typeof POWER_SOURCES)[number]['id'], string>;

export const economy: StatSection[] = [
{ title: 'Treasury', stats: [
{ ...shared["GDP"], note: "World Bank figure in euros. The largest economy in Southeast Asia." },
{ ...shared["GDP per capita"], note: "GDP divided by population. Java and the resource regions are much richer than the far east." },
{ ...shared["GDP growth"], note: "Change in output after inflation." },
{ ...shared['Unemployment'], note: 'International measure.' },
{ ...shared["Inflation"], note: "Consumer prices, annual average." },
{ ...shared["Exports"], note: "Goods and services. China is the largest buyer." },
{ ...shared["Public debt"], note: "General government debt as measured by the IMF." },
{ ...shared['Budget balance'], note: 'The law caps the deficit at 3%.' },
{"label": "Credit rating", "value": "BBB", "year": "2026", "note": "Investment grade; S&P kept a stable outlook in July 2026. Moody’s and Fitch turned their outlooks negative in 2026.", "confidence": "official", "source": {"name": "Bank Indonesia: S&P affirms BBB", "url": "https://www.bi.go.id/id/publikasi/ruang-media/news-release/Documents/sp_2813626_SnP_Indonesia-Ratings_13-Jul-2026.pdf"}},
{"label": "Currency", "value": "Rupiah", "note": "Converted at 18,620 rupiah per euro, the 2025 average used across this atlas.", "confidence": "official", "source": {"name": "CIA World Factbook: Indonesia", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/id.json"}},
] },
{ title: 'Spending', stats: [
{ ...shared["Military spending"], note: "Public spending on the armed forces." },
{ ...shared["Education spending"], note: "Public spending. The constitution reserves a fifth of the budget for education, counted more widely." },
{ ...shared["Health spending"], note: "Public and private together." },
] },
{ title: 'Industry & trade', stats: [], bars: [{"title": "What it makes", "pie": true, "year": "2025", "confidence": "computed", "source": {"name": "World Bank: value added by sector", "url": "https://data.worldbank.org/indicator/NV.IND.TOTL.ZS?locations=ID"}, "note": "Shares of gross value added, rescaled from World Bank shares of GDP. Other industry is mining, energy and building.", "segments": [{"label": "Farming & fishing", "value": 13.7, "color": "#6f7a5a"}, {"label": "Manufacturing", "value": 19.9, "color": "#8c3b2e"}, {"label": "Mining, energy & building", "value": 20.5, "color": "#a8a27a"}, {"label": "Services", "value": 45.9, "color": "#d8cdb0"}]}, {"title": "What it exports", "pie": true, "year": "2025", "confidence": "computed", "source": {"name": "World Bank: shares of merchandise exports", "url": "https://data.worldbank.org/indicator/TX.VAL.FOOD.ZS.UN?locations=ID"}, "note": "Goods only. Food includes palm oil; fuels are mostly coal.", "segments": [{"label": "Manufactured goods", "value": 47.4, "color": "#4f6b7a"}, {"label": "Food & drink", "value": 22.9, "color": "#6f7a5a"}, {"label": "Oil, gas & fuels", "value": 16.0, "color": "#8c3b2e"}, {"label": "Ores & metals", "value": 9.2, "color": "#a8a27a"}, {"label": "Timber & raw farm goods", "value": 3.7, "color": "#c98b3a"}, {"label": "Other goods", "value": 0.8, "color": "#d8cdb0"}]}] },
{ title: 'Energy', stats: [
{ ...shared['Power produced'], note: 'Electricity generated.' },
{ ...shared['Power per capita'], note: 'Electricity generated divided by residents.' },
{ ...shared['Renewable electricity'], note: 'Hydro, bioenergy and geothermal.' },
{ ...shared['Energy use per capita'], note: 'All primary energy (power, heating, transport and industry), divided by residents.' },
shared['CO2 per capita'],
{"label": "Top power source", "value": "Coal, 61.5%", "year": "2024", "note": "Gas is next with 18.5%.", "confidence": "official", "source": {"name": "Our World in Data energy dataset (Ember, Energy Institute)", "url": "https://github.com/owid/energy-data"}},
{"label": "Nuclear reactors", "value": "None", "year": "2026", "note": "Only small research reactors. Power plants have long been planned.", "confidence": "official", "source": {"name": "Wikipedia: Nuclear power in Indonesia", "url": "https://en.wikipedia.org/wiki/Nuclear_power_in_Indonesia"}},
{ ...shared['Power imports'], note: 'A little power comes from Malaysia into western Borneo.' },
], bars: [{ ...{ ...sharedCharts['Where power comes from'], note: 'Share of electricity generated, by source.' }, segments: [{ label: 'Coal', value: 61.5, color: POWER.coal },{ label: 'Gas', value: 18.5, color: POWER.gas },{ label: 'Hydro', value: 7.3, color: POWER.hydro },{ label: 'Bioenergy', value: 5.7, color: POWER.bio },{ label: 'Geothermal & other', value: 4.5, color: POWER.other },{ label: 'Oil', value: 1.9, color: POWER.oil }] }] },
{ title: 'Great companies', companies: [
{"name": "Pertamina", "initials": "PT", "color": "#c0392b", "sector": "Oil and gas", "figure": "€62.7 bn", "figureLabel": "revenue 2025", "detail": "State oil and gas company that also sells most of the country’s fuel", "note": "Revenue 1,168 trillion rupiah. Converted at 18,620 rupiah per euro, the 2025 average used across this atlas.", "confidence": "computed", "source": {"name": "BCA Sekuritas", "url": "https://bcasekuritas.co.id/en/latest-news/news/pertamina-bukukan-pendapatan-rp116799-triliun-pada-2025"}, "sourceName": "BCA Sekuritas"},
{"name": "PLN", "initials": "PL", "color": "#1f6fb2", "sector": "Electricity", "figure": "€31.3 bn", "figureLabel": "revenue 2025", "detail": "State electricity company", "note": "Revenue 582.68 trillion rupiah, including state compensation. Converted at 18,620 rupiah per euro, the 2025 average used across this atlas.", "confidence": "computed", "source": {"name": "VOI", "url": "https://voi.id/en/amp/576178"}, "sourceName": "VOI"},
{"name": "Bank Rakyat Indonesia", "initials": "BR", "color": "#00529c", "sector": "Banking", "figure": "€17.4 bn", "figureLabel": "revenue 2025", "detail": "State bank known for small loans in villages", "note": "Revenue 324.33 trillion rupiah. Bank revenue includes interest and is not like sales. Converted at 18,620 rupiah per euro, the 2025 average used across this atlas.", "confidence": "computed", "source": {"name": "Fortune Indonesia", "url": "https://www.fortuneidn.com/business/bri-naik-peringkat-3-fortune-indonesia-100-02-zqjms-h8dl59"}, "sourceName": "Fortune Indonesia"},
{"name": "Astra International", "initials": "AI", "color": "#2c3e70", "sector": "Cars and more", "figure": "€17.4 bn", "figureLabel": "revenue 2025", "detail": "Sells cars and motorcycles; also in mining, farming and finance", "note": "Revenue 323.4 trillion rupiah. Converted at 18,620 rupiah per euro, the 2025 average used across this atlas.", "confidence": "computed", "source": {"name": "Antara News", "url": "https://www.antaranews.com/berita/5441174/astra-international-raih-pendapatan-rp3234-triliun-di-2025"}, "sourceName": "Antara News"},
{"name": "Bank Mandiri", "initials": "BM", "color": "#b8860b", "sector": "Banking", "figure": "€11.4 bn", "figureLabel": "revenue 2025", "detail": "Large state bank", "note": "Revenue 212.96 trillion rupiah. Bank revenue includes interest. Converted at 18,620 rupiah per euro, the 2025 average used across this atlas.", "confidence": "computed", "source": {"name": "Fortune Indonesia", "url": "https://www.fortuneidn.com/finance/bank-mandiri-kokoh-di-peringkat-lima-02-hs754-dx1648"}, "sourceName": "Fortune Indonesia"},
], shareTitle: 'Their share of the economy', intro: 'How much of the economy the biggest firms account for. Sales are not value added.',
bars: [{"title": "Who makes the business economy", "confidence": "official", "note": "No comparable official split by firm size was found.", "segments": []}],
stats: [
{"label": "Top 5 firms", "value": "11% of GDP", "year": "2025", "note": "Revenue of Pertamina, PLN, Bank Rakyat, Astra and Mandiri, about €140 billion, divided by 2025 GDP of €1.28 trillion. Sales are not value added.", "confidence": "computed", "source": {"name": "Company results (see each card); GDP from World Bank", "url": "https://data.worldbank.org/indicator/NY.GDP.MKTP.CD?locations=ID"}},
{"label": "Large firms", "value": "No comparable figure", "note": "No official share of output by firm size on a comparable basis was found.", "confidence": "unavailable"},
] },
];
