import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const FX = 'Converted at 70.04 pesos per euro, the 2025 average used across this atlas.';
const WB_GVA: Source = { name: 'World Bank: value added by sector', url: 'https://data.worldbank.org/indicator/NV.IND.TOTL.ZS?locations=DO' };

export const economy: StatSection[] = [
{ title: 'Treasury', stats: [
{ ...shared['GDP'], note: 'World Bank figure in euros. The largest economy in the Caribbean.' },
{ ...shared['GDP per capita'], note: 'GDP divided by population, in euros.' },
{ ...shared['GDP growth'], note: 'Change in output after inflation, a slow year by local standards.' },
{ ...shared['Unemployment'], note: 'International measure.' },
{ ...shared['Inflation'], note: 'Consumer prices, annual average.' },
{ ...shared['Exports'], note: 'Goods and services, with tourism a large part. The United States is the main buyer of goods.' },
{ ...shared['Public debt'], note: 'IMF figure for government debt.' },
shared['Budget balance'],
{ label: 'Credit rating', value: 'BB', year: '2026', note: 'S&P grade, two steps below investment grade. It was raised from BB− in December 2022.', confidence: 'estimate', source: { name: 'FXEmpire: Dominican Republic credit ratings', url: 'https://www.fxempire.com/macro/credit-ratings/dominican-republic' } },
{ label: 'Currency', value: 'Peso', note: `The Dominican peso, which floats against other money. ${FX}`, confidence: 'official', source: { name: 'Banco Central de la República Dominicana', url: 'https://www.bancentral.gov.do/' } },
] },
{ title: 'Spending', stats: [
{ ...shared['Military spending'], note: 'Much of the army’s work is guarding the border.' },
{ ...shared['Education spending'], note: 'Public spending; a 2013 budget rule sharply raised it.' },
shared['Health spending'],
] },
{ title: 'Industry & trade', stats: [], bars: [
{ title: 'What it makes', pie: true, year: '2025', confidence: 'computed', source: WB_GVA, note: 'Shares of gross value added, rescaled from World Bank shares of GDP. Other industry is mining, energy and building.', segments: [
{ label: 'Farming & fishing', value: 4.9, color: '#6f7a5a' },
{ label: 'Manufacturing', value: 13.2, color: '#8c3b2e' },
{ label: 'Mining, energy & building', value: 17.3, color: '#a8a27a' },
{ label: 'Services', value: 64.6, color: '#d8cdb0' },
] },
{ title: 'What it exports', pie: true, year: '2025', confidence: 'computed', source: { name: 'World Bank: shares of merchandise exports', url: 'https://data.worldbank.org/indicator/TX.VAL.FOOD.ZS.UN?locations=DO' }, note: 'Goods only; services are left out. Other goods includes gold not counted as ore.', segments: [
{ label: 'Manufactured goods', value: 54.0, color: '#4f6b7a' },
{ label: 'Food & drink', value: 24.7, color: '#6f7a5a' },
{ label: 'Ores & metals', value: 2.5, color: '#a8a27a' },
{ label: 'Oil, gas & fuels', value: 0.6, color: '#8c3b2e' },
{ label: 'Timber & raw farm goods', value: 0.5, color: '#c98b3a' },
{ label: 'Other goods', value: 17.7, color: '#d8cdb0' },
] },
] },
{ title: 'Energy', stats: [
{ ...shared['Power produced'], note: 'Electricity generated.' },
{ ...shared['Power per capita'], note: 'Electricity generated divided by residents.' },
{ ...shared['Renewable electricity'], note: 'Solar, hydro and wind.' },
{ ...shared['Energy use per capita'], note: 'All primary energy, divided by residents.' },
shared['CO2 per capita'],
{ label: 'Top power source', value: 'Coal, 29.1%', year: '2025', note: 'Gas and oil come next. All the fuel is imported.', confidence: 'official', source: { name: 'Our World in Data energy dataset (Ember, Energy Institute)', url: 'https://github.com/owid/energy-data' } },
{ label: 'Nuclear reactors', value: 'None', note: 'No nuclear power is produced.', confidence: 'official', source: { name: 'Our World in Data energy dataset (Ember, Energy Institute)', url: 'https://github.com/owid/energy-data' } },
{ ...shared['Power imports'], note: 'The grid is not linked to any other country.' },
], bars: [
{ ...sharedCharts['Where power comes from'], note: 'Share of electricity generated, by source.' },
] },
{ title: 'Great companies', companies: [
], shareTitle: 'Their share of the economy', intro: 'No large firm’s yearly revenue could be found, so none is listed.', bars: [
{ title: 'Who makes the business economy', confidence: 'official', note: 'No comparable official split by firm size was found.', segments: [] },
], stats: [
{ label: 'Top 5 firms', value: 'No comparable figure', note: 'No large firm’s yearly revenue could be found, so no total can be worked out.', confidence: 'official' },
{ label: 'Large firms', value: 'No comparable figure', note: 'No official share of output by firm size on a comparable basis was found.', confidence: 'official' },
] },
];
