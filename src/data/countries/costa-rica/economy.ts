import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const FX = 'Converted at about 569 colones per euro, the 2025 average.';
const WB_GVA: Source = { name: 'World Bank: value added by sector', url: 'https://data.worldbank.org/indicator/NV.IND.TOTL.ZS?locations=CR' };

export const economy: StatSection[] = [
{ title: 'Treasury', stats: [
{ ...shared['GDP'], note: 'World Bank figure in euros.' },
{ ...shared['GDP per capita'], note: 'GDP divided by population, in euros.' },
{ ...shared['GDP growth'], note: 'Change in output after inflation. Free trade zones drive much of it.' },
{ ...shared['Unemployment'], note: 'International measure, 2025.' },
{ ...shared['Inflation'], note: 'Consumer prices, annual average. Prices slipped a little.' },
{ ...shared['Exports'], note: 'Goods and services. Medical devices, fruit and tourism lead.' },
{ ...shared['Public debt'], note: 'General government debt as counted by the IMF.' },
shared['Budget balance'],
{ label: 'Credit rating', value: 'BB', year: '2026', note: 'S&P, kept unchanged in July 2026 with a stable outlook. Two steps below investment grade.', confidence: 'official', source: { name: 'Delfino.cr: S&P keeps the rating', url: 'https://delfino.cr/2026/07/sp-mantiene-sin-cambios-la-calificacion-de-deuda-de-costa-rica' } },
{ label: 'Currency', value: 'Colón', note: `Named after Columbus. ${FX}`, confidence: 'official', source: { name: 'World Bank: official exchange rate', url: 'https://data.worldbank.org/indicator/PA.NUS.FCRF?locations=CR' } },
] },
{ title: 'Spending', stats: [
{ ...shared['Military spending'], note: 'The army was abolished in 1948. Police forces keep order.' },
{ ...shared['Education spending'], note: 'Public spending. The constitution reserves a large share for schooling.' },
{ ...shared['Health spending'], note: 'Public and private together. The social security fund covers most people.' },
] },
{ title: 'Industry & trade', stats: [], bars: [
{ title: 'What it makes', pie: true, year: '2025', confidence: 'computed', source: WB_GVA, note: 'Shares of gross value added, rescaled from World Bank shares of GDP.', segments: [
{ label: 'Farming & fishing', value: 3.6, color: '#6f7a5a' },
{ label: 'Manufacturing', value: 14.7, color: '#8c3b2e' },
{ label: 'Mining, energy & building', value: 6.8, color: '#a8a27a' },
{ label: 'Services', value: 74.9, color: '#d8cdb0' },
] },
{ title: 'What it exports', pie: true, year: '2025', confidence: 'computed', source: { name: 'World Bank: shares of merchandise exports', url: 'https://data.worldbank.org/indicator/TX.VAL.FOOD.ZS.UN?locations=CR' }, note: 'Goods only; services are left out. Medical devices count as manufactured goods.', segments: [
{ label: 'Manufactured goods', value: 68.2, color: '#4f6b7a' },
{ label: 'Food & drink', value: 29.1, color: '#6f7a5a' },
{ label: 'Ores & metals', value: 1.0, color: '#a8a27a' },
{ label: 'Timber & raw farm goods', value: 0.9, color: '#c98b3a' },
{ label: 'Other goods', value: 0.8, color: '#d8cdb0' },
] },
] },
{ title: 'Energy', stats: [
{ ...shared['Power produced'], note: 'Electricity generated.' },
{ ...shared['Power per capita'], note: 'Electricity generated divided by residents.' },
{ ...shared['Renewable electricity'], note: 'Water, wind, underground heat, sun and plant matter.' },
{ ...shared['Energy use per capita'], note: 'All primary energy, divided by residents. Road transport runs mostly on imported fuel.' },
shared['CO2 per capita'],
{ label: 'Top power source', value: 'Hydro, 74.8%', year: '2025', note: 'Wind comes next, then underground heat.', confidence: 'official', source: { name: 'Our World in Data energy dataset (Ember, Energy Institute)', url: 'https://github.com/owid/energy-data' } },
{ label: 'Nuclear reactors', value: 'None', year: '2026', confidence: 'official', source: { name: 'Wikipedia: Nuclear power by country', url: 'https://en.wikipedia.org/wiki/Nuclear_power_by_country' } },
{ ...shared['Power imports'], note: 'Power is traded over the Central American grid.' },
], bars: [
{ ...sharedCharts['Where power comes from'], note: 'Share of electricity generated, by source.' },
] },
{ title: 'Great companies', companies: [
{ name: 'RECOPE', initials: 'RE', color: '#1f4e8c', sector: 'Fuel', figure: '€3.2 bn', figureLabel: 'sales 2025', detail: 'State company that imports and supplies the country’s fuel', note: `Sales 1,796 billion colones. ${FX}`, confidence: 'computed', source: { name: 'RECOPE financial statements 2025', url: 'https://www.recope.go.cr/wp-content/uploads/2026/03/2025-2024-Espanol.pdf' }, sourceName: 'RECOPE' },
{ name: 'Grupo ICE', initials: 'IC', color: '#2f6b5a', sector: 'Power and telecoms', figure: '€2.6 bn', figureLabel: 'total revenue 2025', detail: 'State electricity and telephone group', note: `Revenue 1,472 billion colones. ${FX}`, confidence: 'computed', source: { name: 'Semanario Universidad: ICE results', url: 'https://semanariouniversidad.com/pais/finanzas-volando-ingresos-del-grupo-ice-cayeron-en-mas-de-%e2%82%a177-mil-millones-entre-2024-y-2025/' }, sourceName: 'Semanario Universidad' },
{ name: 'Dos Pinos', initials: 'DP', color: '#b23a2e', sector: 'Dairy and food', figure: '€1.2 bn', figureLabel: 'revenue 2025', detail: 'Farmers’ cooperative known for milk and ice cream', note: 'Reported as direct economic value generated, over 1,324 million US dollars, a measure made up mainly of sales. Converted at 1.13 US dollars per euro.', confidence: 'estimate', source: { name: 'La República: Dos Pinos 2025 report', url: 'https://www.larepublica.net/noticia/dos-pinos-reporta-mas-de-1-324-millones-en-valor-economico-y-avances-ambientales-durante-2025' }, sourceName: 'La República' },
], shareTitle: 'Their share of the economy', intro: 'Large public companies stand beside farm cooperatives and foreign factories. Banks and insurers are left out for lack of a checked revenue figure.', bars: [
{ title: 'Who makes the business economy', confidence: 'official', note: 'No comparable official split by firm size was found.', segments: [] },
], stats: [
{ label: 'Top 5 firms', value: 'No comparable figure', note: 'Yearly revenue was found for too few of the largest firms.', confidence: 'unavailable' },
{ label: 'Large firms', value: 'No comparable figure', note: 'No official share of output by firm size on a comparable basis was found.', confidence: 'unavailable' },
] },
];
