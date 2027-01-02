import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const FX = 'Converted at the fixed rate of 655.957 CFA francs per euro.';
const OWID: Source = { name: 'Our World in Data energy dataset (Ember, Energy Institute)', url: 'https://github.com/owid/energy-data' };

export const economy: StatSection[] = [
{ title: 'Treasury', stats: [
{ ...shared['GDP'], note: 'World Bank figure in euros. Services make up about half of output.' },
{ ...shared['GDP per capita'], note: 'GDP divided by population, in euros. Dakar is far richer than the interior.' },
{ ...shared['GDP growth'], note: 'Change in output after inflation. New offshore oil and gas helped.' },
{ ...shared['Unemployment'], note: 'International measure. National surveys use a wider definition and find far more.' },
{ ...shared['Inflation'], note: 'Consumer prices, annual average.' },
{ ...shared['Exports'], note: 'Goods and services. Gold, fuels, fish and phosphate products lead.' },
{ ...shared['Public debt'], note: 'Far higher than once reported: large hidden debts came to light from 2024.' },
{ ...shared['Budget balance'], note: 'The government spends more than it collects.' },
{ label: 'Credit rating', value: 'CC', year: '2026', note: 'S&P cut it from CCC+ in September 2026 with a negative outlook, and saw a debt restructuring as highly likely.', confidence: 'official', source: { name: 'Semafor: S&P downgrade of Senegal', url: 'https://semafor.com/article/09/07/2026/senegal-downgraded-on-debt-fears-by-sp-global-ratings' } },
{ label: 'Currency', value: 'West African franc', note: `The CFA franc, shared by eight countries and pegged to the euro. ${FX}`, confidence: 'official', source: { name: 'BCEAO, central bank of West African states', url: 'https://www.bceao.int/' } },
] },
{ title: 'Spending', stats: [
{ ...shared['Military spending'], note: 'The army is a regular contributor to peacekeeping.' },
{ ...shared['Education spending'], note: 'Public spending, a large share for the region.' },
{ ...shared['Health spending'], note: 'Public and private together.' },
] },
{ title: 'Industry & trade', stats: [], bars: [
{ title: 'What it makes', pie: true, year: '2025', confidence: 'computed', source: { name: 'World Bank: value added by sector', url: 'https://data.worldbank.org/indicator/NV.IND.TOTL.ZS?locations=SN' }, note: 'Shares of gross value added, rescaled from World Bank shares of GDP. Other industry is mining, oil and gas, energy and building.', segments: [
{ label: 'Farming & fishing', value: 17.4, color: '#6f7a5a' },
{ label: 'Manufacturing', value: 11.4, color: '#8c3b2e' },
{ label: 'Mining, energy & building', value: 16.3, color: '#a8a27a' },
{ label: 'Services', value: 54.9, color: '#d8cdb0' },
] },
{ title: 'What it exports', pie: true, year: '2025', confidence: 'computed', source: { name: 'World Bank: shares of merchandise exports', url: 'https://data.worldbank.org/indicator/TX.VAL.FOOD.ZS.UN?locations=SN' }, note: 'Goods only; services are left out. Most of the remainder is gold.', segments: [
{ label: 'Food & drink', value: 17.2, color: '#6f7a5a' },
{ label: 'Manufactured goods', value: 17.9, color: '#4f6b7a' },
{ label: 'Oil, gas & fuels', value: 36.1, color: '#8c3b2e' },
{ label: 'Ores & metals', value: 5.9, color: '#a8a27a' },
{ label: 'Timber & raw farm goods', value: 0.8, color: '#c98b3a' },
{ label: 'Other goods', value: 22.1, color: '#d8cdb0' },
] },
] },
{ title: 'Energy', stats: [
{ ...shared['Power produced'], note: 'Electricity generated.' },
{ ...shared['Power per capita'], note: 'Electricity generated divided by residents.' },
{ ...shared['Renewable electricity'], note: 'Mostly solar, wind and hydro.' },
{ ...shared['Energy use per capita'], note: 'All primary energy (power, heating, transport and industry), divided by residents.' },
shared['CO2 per capita'],
{ label: 'Top power source', value: 'Oil, 78.6%', year: '2024', note: 'Solar is next with 8.9%, then wind with 5.4%.', confidence: 'official', source: OWID },
{ label: 'Nuclear reactors', value: 'None', year: '2026', note: 'Senegal has no nuclear power station.', confidence: 'official', source: OWID },
{ ...shared['Power imports'], note: 'Largely hydropower from shared dams on the Senegal River system in Mali.' },
], bars: [
{ ...sharedCharts['Where power comes from'], note: 'Share of electricity generated, by source.' },
] },
{ title: 'Great companies', companies: [
{ name: 'Sonatel', initials: 'SN', color: '#e2641e', sector: 'Telecoms', figure: '€2.9 bn', figureLabel: 'revenue 2025', detail: 'Phone and internet group, part-owned by Orange, also active in neighbouring countries', note: `Consolidated revenue of 1,923.1 billion CFA francs, up 8.3%. ${FX}`, confidence: 'computed', source: { name: 'Osiris: Sonatel revenue 2025', url: 'https://www.osiris.sn/sonatel-frole-les-2-000-milliards-de-fcfa-de-revenus-en-2025.html' }, sourceName: 'Osiris' },
{ name: 'Senelec', initials: 'SL', color: '#1f5c99', sector: 'Electricity', figure: '€1.5 bn', figureLabel: 'revenue 2024', detail: 'State electricity company', note: `Revenue passed 1,000 billion CFA francs in 2024. ${FX}`, confidence: 'estimate', source: { name: 'Horonya Finance: Senelec turnover 2024', url: 'https://www.horonyafinance.com/senegal-senelec-franchit-la-barre-des-1-000-milliards-de-fcfa-de-chiffre-daffaires-en-2024/' }, sourceName: 'Horonya Finance' },
], shareTitle: 'Their share of the economy', intro: 'The largest firms with a published yearly revenue that could be found.', bars: [
{ title: 'Who makes the business economy', confidence: 'official', note: 'No comparable official split by firm size was found.', segments: [] },
], stats: [
{ label: 'Top 5 firms', value: 'No comparable figure', note: 'Recent revenue was found for only two large firms.', confidence: 'unavailable' },
{ label: 'Large firms', value: 'No comparable figure', note: 'No official share of output by firm size on a comparable basis was found.', confidence: 'unavailable' },
] },
];
