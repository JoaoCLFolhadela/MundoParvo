import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const FX = 'Converted at 655.957 CFA francs per euro, a fixed rate.';
const OWID: Source = { name: 'Our World in Data energy dataset (Ember, Energy Institute)', url: 'https://github.com/owid/energy-data' };
const FB: Source = { name: 'CIA World Factbook: Niger', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/ng.json' };

export const economy: StatSection[] = [
{ title: 'Treasury', stats: [
{ ...shared['GDP'], note: 'World Bank figure in euros.' },
{ ...shared['GDP per capita'], note: 'GDP divided by population. Among the lowest in the world.' },
{ ...shared['GDP growth'], note: 'Change in output after inflation. Oil exports and harvests drive the swings.' },
{ ...shared['Unemployment'], note: 'International measure. Most people farm, herd or work informally, so few count as jobless.' },
{ ...shared['Inflation'], note: 'Consumer prices, annual average. Below zero means prices fell.' },
{ ...shared['Exports'], note: 'Goods and services. Oil, gold and uranium are the main earners.' },
{ ...shared['Public debt'], note: 'IMF measure of government debt.' },
{ ...shared['Budget balance'], note: 'A figure below zero is a deficit.' },
{ label: 'Credit rating', value: 'CCC−', year: '2024', note: 'Moody’s rates it Caa3, the same step, with a stable outlook. Far below investment grade.', confidence: 'computed', source: { name: 'Daba Finance: Moody’s cuts Niger to Caa3', url: 'https://dabafinance.com/fr/nouvelles/moodys-downgrades-nigers-ratings-to-caa3-changes-outlook-to-stable' } },
{ label: 'Currency', value: 'West African CFA', note: `Shared with other West African states and tied to the euro. ${FX}`, confidence: 'official', source: { name: 'BCEAO: history of the CFA franc', url: 'https://www.bceao.int/en/content/history-cfa-franc' } },
] },
{ title: 'Spending', stats: [
{ ...shared['Military spending'], note: 'The army is fighting armed groups in the west and southeast.' },
{ ...shared['Education spending'], note: 'Public spending on schools and universities.' },
{ ...shared['Health spending'], note: 'Public and private together.' },
] },
{ title: 'Industry & trade', stats: [], bars: [
{ title: 'What it makes', pie: true, year: '2024', confidence: 'computed', source: FB, note: 'Shares of output by sector, rescaled to add up to 100. Industry covers mining, oil, factories and building.', segments: [
{ label: 'Farming & fishing', value: 34.8, color: '#6f7a5a' },
{ label: 'Industry', value: 18.4, color: '#8c3b2e' },
{ label: 'Services', value: 46.8, color: '#d8cdb0' },
] },
{ title: 'What it exports', year: '2023', confidence: 'official', source: FB, note: 'No recent split by type of goods is published. The main exports are gold, oilseeds, uranium ore and refined oil.', segments: [] },
] },
{ title: 'Energy', stats: [
{ ...shared['Power produced'], note: 'Electricity generated at home.' },
{ ...shared['Power per capita'], note: 'Electricity generated divided by residents. Most people have no grid power.' },
{ ...shared['Renewable electricity'], note: 'Almost all of it is solar.' },
{ ...shared['Energy use per capita'], note: 'All primary energy counted in international data, divided by residents. Much firewood is left out.' },
shared['CO2 per capita'],
{ label: 'Top power source', value: 'Oil, 73.7%', year: '2024', note: 'Coal is next, then gas and solar.', confidence: 'official', source: OWID },
{ label: 'Nuclear reactors', value: 'None', year: '2026', note: 'It mines uranium but has no power reactor.', confidence: 'official', source: OWID },
{ ...shared['Power imports'], note: 'Most imported power has long come from Nigeria.' },
], bars: [
{ ...sharedCharts['Where power comes from'], note: 'Share of electricity generated at home, by source.' },
] },
{ title: 'Great companies', companies: [], shareTitle: 'Their share of the economy', intro: 'No company here with a published yearly revenue could be confirmed, so none is ranked.', bars: [
{ title: 'Who makes the business economy', confidence: 'official', note: 'No comparable official split by firm size was found.', segments: [] },
], stats: [
{ label: 'Top 5 firms', value: 'No comparable figure', note: 'The large firms, many of them state-run, do not publish comparable yearly revenue.', confidence: 'unavailable' },
{ label: 'Large firms', value: 'No comparable figure', note: 'No official share of output by firm size on a comparable basis was found.', confidence: 'unavailable' },
] },
];
