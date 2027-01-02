import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const FX = 'Converted at the fixed rate of 655.957 CFA francs per euro.';
const WB_GVA: Source = { name: 'World Bank: value added by sector', url: 'https://data.worldbank.org/indicator/NV.IND.TOTL.ZS?locations=BJ' };
const OWID: Source = { name: 'Our World in Data energy dataset (Ember, Energy Institute)', url: 'https://github.com/owid/energy-data' };

export const economy: StatSection[] = [
{ title: 'Treasury', stats: [
{ ...shared['GDP'], note: 'World Bank figure in euros. Farming, cotton and trade with neighbouring Nigeria are its mainstays.' },
{ ...shared['GDP per capita'], note: 'GDP divided by population, in euros. The coastal south is better off than the rural north.' },
{ ...shared['GDP growth'], note: 'Change in output after inflation.' },
{ ...shared['Unemployment'], note: 'International measure. Very low because most people work informally or on family farms.' },
{ ...shared['Inflation'], note: 'Consumer prices, annual average. The currency’s tie to the euro helps keep it low.' },
{ ...shared['Exports'], note: 'Goods and services. Cotton is the leading crop sold abroad.' },
{ ...shared['Public debt'], note: 'IMF figure for government debt.' },
{ ...shared['Budget balance'], note: 'Government income minus spending.' },
{ label: 'Credit rating', value: 'BB−', year: '2026', note: 'Fitch raised it from B+ in December 2026. Moody’s rates Benin Ba3, the same level.', confidence: 'official', source: { name: 'Financial Afrik: Fitch raises Benin to BB−', url: 'https://www.financialafrik.com/2026/12/12/benin-fitch-releve-la-note-souveraine-a-bb-avec-perspective-stable/' } },
{ label: 'Currency', value: 'CFA franc', note: `The West African CFA franc, shared by eight countries and tied to the euro. ${FX}`, confidence: 'official', source: { name: 'Central Bank of West African States (BCEAO)', url: 'https://www.bceao.int/' } },
] },
{ title: 'Spending', stats: [
{ ...shared['Military spending'], note: 'Has grown in importance as armed groups press on the northern border.' },
{ ...shared['Education spending'], note: 'Government spending on schools and universities.' },
{ ...shared['Health spending'] },
] },
{ title: 'Industry & trade', stats: [], bars: [
{ title: 'What it makes', pie: true, year: '2025', confidence: 'computed', source: WB_GVA, note: 'Shares of gross value added, rescaled from World Bank shares of GDP.', segments: [
{ label: 'Farming & fishing', value: 26.5, color: '#6f7a5a' },
{ label: 'Manufacturing', value: 9.9, color: '#8c3b2e' },
{ label: 'Mining, energy & building', value: 10.1, color: '#a8a27a' },
{ label: 'Services', value: 53.5, color: '#d8cdb0' },
] },
{ title: 'What it exports', pie: true, year: '2024', confidence: 'computed', source: { name: 'World Bank: shares of merchandise exports', url: 'https://data.worldbank.org/indicator/TX.VAL.AGRI.ZS.UN?locations=BJ' }, note: 'Goods only; services are left out. Raw farm goods are mostly cotton. Food includes cashews and soybeans.', segments: [
{ label: 'Cotton & raw farm goods', value: 52.8, color: '#c98b3a' },
{ label: 'Food & drink', value: 39.7, color: '#6f7a5a' },
{ label: 'Manufactured goods', value: 7.4, color: '#4f6b7a' },
{ label: 'Ores, metals & fuels', value: 0.1, color: '#a8a27a' },
] },
] },
{ title: 'Energy', stats: [
{ ...shared['Power produced'], note: 'Electricity generated at home.' },
{ ...shared['Power per capita'], note: 'Electricity generated divided by residents.' },
{ ...shared['Renewable electricity'], note: 'Solar farms are a recent addition.' },
{ ...shared['Energy use per capita'], note: 'All primary energy, divided by residents.' },
shared['CO2 per capita'],
{ label: 'Top power source', value: 'Gas, 72.3%', year: '2024', note: 'Oil is next with 23.8%, then solar with 4%.', confidence: 'official', source: OWID },
{ label: 'Nuclear reactors', value: 'None', year: '2026', confidence: 'official', source: { name: 'IAEA Power Reactor Information System', url: 'https://pris.iaea.org/pris/' } },
{ ...shared['Power imports'], note: 'Bought from neighbouring countries through the regional grid.' },
], bars: [
{ ...sharedCharts['Where power comes from'], note: 'Share of electricity generated, by source.' },
] },
{ title: 'Great companies', companies: [], shareTitle: 'Their share of the economy', intro: 'No complete yearly revenue for Benin’s largest firms could be confirmed, so none are ranked.', bars: [
{ title: 'Who makes the business economy', confidence: 'official', note: 'No comparable official split by firm size was found.', segments: [] },
], stats: [
{ label: 'Top 5 firms', value: 'No comparable figure', note: 'Published yearly revenues were not found for enough large firms.', confidence: 'unavailable' },
{ label: 'Large firms', value: 'No comparable figure', note: 'No official share of output by firm size on a comparable basis was found.', confidence: 'unavailable' },
] },
];
