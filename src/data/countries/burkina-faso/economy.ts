import type { StatSection } from '../../types';
import { shared, sharedCharts } from './shared';

export const economy: StatSection[] = [
{ title: 'Treasury', stats: [
{ ...shared['GDP'], note: "World Bank figure in euros. Gold, cotton and farming are the mainstays." },
{ ...shared['GDP per capita'], note: "GDP divided by population, in euros. Among the lowest in the world." },
{ ...shared['GDP growth'], note: "Change in output after inflation." },
{ ...shared['Unemployment'], note: "International measure. Most people work on farms or informally, so the rate understates the lack of good jobs." },
{ ...shared['Inflation'], note: "Consumer prices, annual average. Prices fell slightly." },
{ ...shared['Exports'], note: "Goods and services. Most of the gold goes to Switzerland." },
{ ...shared['Public debt'], note: "Government debt as measured by the IMF." },
shared['Budget balance'],
{"label": "Credit rating", "value": "B", "year": "2026", "note": "Raised by S&P in November 2026. Below investment grade.", "confidence": "official", "source": {"name": "Financial Afrik: S&P upgrades Burkina Faso to B", "url": "https://www.financialafrik.com/en/2026/11/06/burkina-faso-sp-upgrades-sovereign-rating-to-b-praising-economic-resilience-and-recovery-of-public-finances/"}},
{"label": "Currency", "value": "CFA franc", "note": "West African franc, shared by eight countries and tied to the euro. Converted at 655.957 CFA francs per euro, a fixed rate.", "confidence": "official", "source": {"name": "BCEAO: history of the CFA franc", "url": "https://www.bceao.int/en/content/history-cfa-franc"}},
] },
{ title: 'Spending', stats: [
{ ...shared['Military spending'], note: "Spending has risen with the war against armed Islamist groups." },
{ ...shared['Education spending'], note: "Public spending on schools and universities." },
{ ...shared['Health spending'], note: "Public and private together. Doctors are very few." },
] },
{ title: 'Industry & trade', stats: [], bars: [
{"title": "What it makes", "pie": true, "year": "2024", "confidence": "computed", "source": {"name": "CIA World Factbook: Burkina Faso", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/africa/uv.json"}, "note": "Shares of output by sector, rescaled to add up to 100. Industry includes gold mining and building.", "segments": [{"label": "Farming & fishing", "value": 21.0, "color": "#6f7a5a"}, {"label": "Industry & building", "value": 33.6, "color": "#a8a27a"}, {"label": "Services", "value": 45.4, "color": "#d8cdb0"}]},
{"title": "What it exports", "confidence": "official", "note": "No comparable split by type of goods was found. Gold is by far the largest export, followed by cotton and oil seeds.", "segments": []},
] },
{ title: 'Energy', stats: [
{ ...shared['Power produced'], note: "Electricity generated at home." },
{ ...shared['Power per capita'], note: "Electricity generated divided by residents. Imports are not counted." },
{ ...shared['Renewable electricity'], note: "Solar is growing, alongside small hydro dams and plant fuels." },
{ ...shared['Energy use per capita'], note: "All primary energy, divided by residents. Home wood and charcoal are largely left out." },
shared['CO2 per capita'],
{"label": "Top power source", "value": "Oil, 82.8%", "year": "2024", "note": "Solar comes next, far behind.", "confidence": "official", "source": {"name": "Our World in Data energy dataset (Ember, Energy Institute)", "url": "https://github.com/owid/energy-data"}},
{"label": "Nuclear reactors", "value": "None", "year": "2026", "note": "No nuclear power station is running.", "confidence": "official", "source": {"name": "Wikipedia: Nuclear energy in Africa", "url": "https://en.wikipedia.org/wiki/Nuclear_energy_in_Africa"}},
{ ...shared['Power imports'], note: "Bought mainly from neighbouring countries to the south." },
], bars: [
{ ...sharedCharts['Where power comes from'], note: 'Share of electricity generated at home, by source.' },
] },
{ title: 'Great companies', companies: [], shareTitle: 'Their share of the economy', intro: 'Gold mines, the state fuel and power firms and the telecom operators lead business. No ranked list is shown, as their published revenues could not be checked.', bars: [
{ title: 'Who makes the business economy', confidence: 'official', note: 'No official split by firm size was found.', segments: [] },
], stats: [
{"label": "Top 5 firms", "value": "No comparable figure", "note": "Revenues of the biggest firms could not be checked.", "confidence": "unavailable"},
{"label": "Large firms", "value": "No comparable figure", "note": "No official share of output by firm size was found.", "confidence": "unavailable"},
] },
];
