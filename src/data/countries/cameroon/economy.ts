import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const FX = 'Converted at 655.96 CFA francs per euro, a fixed rate.';
const WB_GVA: Source = { name: 'World Bank: value added by sector', url: 'https://data.worldbank.org/indicator/NV.IND.TOTL.ZS?locations=CM' };
const JA: Source = { name: 'Jeune Afrique Africa top 500 (2026), via La Voix des Entreprises', url: 'https://lavoixdesentreprises.info/2026/03/11/grandes-entreprises-la-sabc-en-tete-de-la-zone-cemac-dans-le-top-500-africain/' };
const RANKED = 'Figure in US dollars from the Jeune Afrique ranking of 2026, which does not state the accounting year. Converted at 1.13 US dollars per euro.';

export const economy: StatSection[] = [
{ title: 'Treasury', stats: [
{ ...shared['GDP'], note: 'World Bank figure in euros. The largest economy of the six CFA states of Central Africa.' },
{ ...shared['GDP per capita'], note: 'GDP divided by population, in euros.' },
{ ...shared['GDP growth'], note: 'Change in output after inflation.' },
{ ...shared['Unemployment'], note: 'International measure. Most people work informally, often part of the time.' },
{ ...shared['Inflation'], note: 'Consumer prices, annual average.' },
{ ...shared['Exports'], note: 'Goods and services. Oil and gas lead, then cocoa, timber and gold.' },
{ ...shared['Public debt'], note: 'IMF figure.' },
shared['Budget balance'],
{ label: 'Credit rating', value: 'B−', year: '2026', note: 'S&P, stable outlook, kept in August 2026. Moody’s rates it lower, at Caa1.', confidence: 'official', source: { name: 'S&P Global Ratings, via Cameroun24', url: 'https://cameroun24.net/article/76110-cameroun-sp-rabaisse-la-croissance-2026-a-3-5-et-creuse-les-deficits-mais-garde-la-note-b-stable.html' } },
{ label: 'Currency', value: 'CFA franc', note: `The Central African CFA franc, shared by six countries and pegged to the euro. ${FX}`, confidence: 'official', source: { name: 'Exchange-Rates.org: EUR to XAF', url: 'https://www.exchange-rates.org/converter/eur-xaf' } },
] },
{ title: 'Spending', stats: [
{ ...shared['Military spending'], note: 'The army fights Boko Haram in the far north and separatists in the west.' },
{ ...shared['Education spending'], note: 'Public spending.' },
{ ...shared['Health spending'], note: 'Public and private together. Families pay much of it themselves.' },
] },
{ title: 'Industry & trade', stats: [], bars: [
{ title: 'What it makes', pie: true, year: '2025', confidence: 'computed', source: WB_GVA, note: 'Shares of gross value added, rescaled from World Bank shares of GDP. Other industry is oil, gas, mining, energy and building.', segments: [
{ label: 'Farming & fishing', value: 20.5, color: '#6f7a5a' },
{ label: 'Manufacturing', value: 14.4, color: '#8c3b2e' },
{ label: 'Mining, energy & building', value: 10.1, color: '#a8a27a' },
{ label: 'Services', value: 55.0, color: '#d8cdb0' },
] },
{ title: 'What it exports', pie: true, year: '2023', confidence: 'computed', source: { name: 'World Bank: shares of merchandise exports', url: 'https://data.worldbank.org/indicator/TX.VAL.FOOD.ZS.UN?locations=CM' }, note: 'Goods only; services are left out. Food includes cocoa and bananas.', segments: [
{ label: 'Oil, gas & fuels', value: 54.1, color: '#8c3b2e' },
{ label: 'Food & drink', value: 22.8, color: '#6f7a5a' },
{ label: 'Timber & raw farm goods', value: 14.9, color: '#c98b3a' },
{ label: 'Manufactured goods', value: 6.0, color: '#4f6b7a' },
{ label: 'Ores & metals', value: 2.2, color: '#a8a27a' },
] },
] },
{ title: 'Energy', stats: [
{ ...shared['Power produced'], note: 'Electricity generated.' },
{ ...shared['Power per capita'], note: 'Electricity generated divided by residents.' },
{ ...shared['Renewable electricity'], note: 'Almost all of it from dams.' },
{ ...shared['Energy use per capita'], note: 'All primary energy divided by residents.' },
shared['CO2 per capita'],
{ label: 'Top power source', value: 'Hydro, 72%', year: '2024', note: 'Gas is next with 22%.', confidence: 'official', source: { name: 'Our World in Data energy dataset (Ember, Energy Institute)', url: 'https://github.com/owid/energy-data' } },
{ label: 'Nuclear reactors', value: 'None', year: '2026', note: 'The country has no nuclear power station.', confidence: 'official', source: { name: 'CIA World Factbook: Cameroon', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/cm.json' } },
{ ...shared['Power imports'], note: 'Very little power crosses its borders.' },
], bars: [
{ ...sharedCharts['Where power comes from'], note: 'Share of electricity generated, by source.' },
] },
{ title: 'Great companies', companies: [
{ name: 'SNH', initials: 'SN', color: '#1f5c3a', sector: 'Oil and gas', figure: '€1.2 bn', figureLabel: 'revenue 2022', detail: 'State company that handles the country’s share of oil and gas', note: 'Revenue 1.275 billion US dollars, the latest figure found. Converted at 1.05 US dollars per euro.', confidence: 'computed', source: { name: 'Wikipedia: Société Nationale des Hydrocarbures', url: 'https://en.wikipedia.org/wiki/Soci%C3%A9t%C3%A9_Nationale_des_Hydrocarbures' }, sourceName: 'Wikipedia: SNH' },
{ name: 'SABC', initials: 'SA', color: '#b23a2e', sector: 'Drinks', figure: '€1.1 bn', figureLabel: 'revenue, 2026 ranking', detail: 'Brewer and soft drink maker, the Boissons du Cameroun', note: RANKED, confidence: 'estimate', source: JA, sourceName: 'Jeune Afrique' },
{ name: 'Eneo', initials: 'EN', color: '#c9a400', sector: 'Electricity', figure: '€617 m', figureLabel: 'revenue, 2026 ranking', detail: 'The main electricity supplier', note: RANKED, confidence: 'estimate', source: JA, sourceName: 'Jeune Afrique' },
{ name: 'MTN Cameroon', initials: 'MT', color: '#d9a300', sector: 'Telecoms', figure: '€549 m', figureLabel: 'revenue, 2026 ranking', detail: 'Mobile network owned mainly by South Africa’s MTN', note: RANKED, confidence: 'estimate', source: JA, sourceName: 'Jeune Afrique' },
{ name: 'Orange Cameroun', initials: 'OR', color: '#d86a18', sector: 'Telecoms', figure: '€520 m', figureLabel: 'revenue, 2026 ranking', detail: 'Mobile network of the French group Orange', note: RANKED, confidence: 'estimate', source: JA, sourceName: 'Jeune Afrique' },
], shareTitle: 'Their share of the economy', intro: 'How much of the economy the biggest firms account for. Sales are not value added.', bars: [
{ title: 'Who makes the business economy', confidence: 'official', note: 'No comparable official split by firm size was found.', segments: [] },
], stats: [
{ label: 'Top 5 firms', value: '8% of GDP', year: '2025', note: 'Revenue of the five firms shown, about €4.0 billion from different years, divided by 2025 GDP.', confidence: 'estimate', source: JA },
{ label: 'Large firms', value: 'No comparable figure', note: 'No official share of output by firm size on a comparable basis was found.', confidence: 'unavailable' },
] },
];
