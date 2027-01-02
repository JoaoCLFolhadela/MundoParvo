import type { StatSection, Source, Company } from '../../types';
import { shared, sharedCharts } from './shared';

const FX = 'Converted at 4,580 pesos per euro, the 2025 average used across this atlas.';
const WB_GVA: Source = { name: 'World Bank: value added by sector', url: 'https://data.worldbank.org/indicator/NV.IND.TOTL.ZS?locations=CO' };
const RANK: Source = { name: 'El Nuevo Siglo: largest companies by operating revenue in 2025 (Supersociedades)', url: 'https://www.elnuevosiglo.com.co/nacion/top-10-de-las-empresas-con-mas-ingresos-operacionales-en-2025' };
const ECO: Source = { name: 'La República: Ecopetrol results for 2025', url: 'https://www.larepublica.co/economia/ecopetrol-registro-utilidades-por-9-billones-durante-2025-con-una-caida-de-39-5-4341530' };

const firm = (name: string, initials: string, color: string, sector: string, figure: string, detail: string, pesos: string, source: Source): Company => ({ name, initials, color, sector, figure, figureLabel: 'revenue 2025', detail, note: `Revenue of ${pesos} pesos. ${FX}`, confidence: 'computed', source, sourceName: source === ECO ? 'La República' : 'El Nuevo Siglo' });

export const economy: StatSection[] = [
{ title: 'Treasury', stats: [
{ ...shared['GDP'], note: 'World Bank figure in euros.' },
{ ...shared['GDP per capita'], note: 'GDP divided by population, in euros. Bogotá is far richer than the Pacific coast.' },
{ ...shared['GDP growth'], note: 'Change in output after inflation.' },
{ ...shared['Unemployment'], note: 'International measure. Much work is informal.' },
{ ...shared['Inflation'], note: 'Consumer prices, annual average.' },
{ ...shared['Exports'], note: 'Goods and services. The United States is the largest buyer of Colombian goods.' },
{ ...shared['Public debt'], note: 'Debt of the whole government, as the IMF counts it.' },
{ ...shared['Budget balance'], note: 'A wide gap between spending and income, and a main task of the new government.' },
{ label: 'Credit rating', value: 'BB−', year: '2026', note: 'Three steps below investment grade. S&P lowered it in April 2026.', confidence: 'official', source: { name: 'S&P Global Ratings, via El Espectador', url: 'https://www.elespectador.com/economia/sp-rebaja-la-calificacion-de-colombia-a-bb-las-razones-detras-de-la-decision/' } },
{ label: 'Currency', value: 'Colombian peso', note: `Set by the Banco de la República, an independent central bank. ${FX}`, confidence: 'official', source: { name: 'Banco de la República', url: 'https://www.banrep.gov.co/' } },
] },
{ title: 'Spending', stats: [
{ ...shared['Military spending'], note: 'High for the region, after decades of armed conflict.' },
{ ...shared['Education spending'], note: 'Public spending.' },
{ ...shared['Health spending'], note: 'Public and private together.' },
] },
{ title: 'Industry & trade', stats: [], bars: [
{ title: 'What it makes', pie: true, year: '2025', confidence: 'computed', source: WB_GVA, note: 'Shares of gross value added, rescaled from World Bank shares of GDP. Other industry is mining, oil and gas, energy and building.', segments: [
{ label: 'Farming & fishing', value: 11.0, color: '#6f7a5a' },
{ label: 'Manufacturing', value: 11.0, color: '#8c3b2e' },
{ label: 'Mining, energy & building', value: 13.1, color: '#a8a27a' },
{ label: 'Services', value: 64.9, color: '#d8cdb0' },
] },
{ title: 'What it exports', pie: true, year: '2025', confidence: 'computed', source: { name: 'World Bank: shares of merchandise exports', url: 'https://data.worldbank.org/indicator/TX.VAL.FOOD.ZS.UN?locations=CO' }, note: 'Goods only; services are left out. Fuels are oil and coal. Food includes coffee and bananas.', segments: [
{ label: 'Food & drink', value: 25.4, color: '#6f7a5a' },
{ label: 'Manufactured goods', value: 22.1, color: '#4f6b7a' },
{ label: 'Oil, gas & fuels', value: 34.9, color: '#8c3b2e' },
{ label: 'Ores & metals', value: 3.3, color: '#a8a27a' },
{ label: 'Timber & raw farm goods', value: 5.1, color: '#c98b3a' },
{ label: 'Other goods', value: 9.2, color: '#d8cdb0' },
] },
] },
{ title: 'Energy', stats: [
{ ...shared['Power produced'], note: 'Electricity generated.' },
{ ...shared['Power per capita'], note: 'Electricity generated divided by residents.' },
{ ...shared['Renewable electricity'], note: 'Mostly hydro, so dry years put the supply under strain.' },
{ ...shared['Energy use per capita'], note: 'All primary energy (power, heating, transport and industry), divided by residents.' },
shared['CO2 per capita'],
{ label: 'Top power source', value: 'Hydro, 69.2%', year: '2025', note: 'Gas comes next, then coal.', confidence: 'official', source: { name: 'Our World in Data energy dataset (Ember, Energy Institute)', url: 'https://github.com/owid/energy-data' } },
{ label: 'Nuclear reactors', value: 'None', year: '2026', note: 'No nuclear power station.', confidence: 'official', source: { name: 'Our World in Data energy dataset (Ember, Energy Institute)', url: 'https://github.com/owid/energy-data' } },
{ ...shared['Power imports'], note: 'Traded over lines with neighbouring countries.' },
], bars: [
{ ...sharedCharts['Where power comes from'], note: 'Share of electricity generated, by source.' },
] },
{ title: 'Great companies', companies: [
firm('Ecopetrol', 'EC', '#2f6b3a', 'Oil and gas', '€26.1 bn', 'State-controlled oil group that also owns the Cartagena refinery', '119.6 trillion', ECO),
firm('Terpel', 'TP', '#b23a2e', 'Fuel stations', '€5.8 bn', 'Fuel distributor owned by Chile’s Copec', '26.4 trillion', RANK),
firm('D1', 'D1', '#9c2f4a', 'Discount shops', '€4.7 bn', 'Fast-growing chain of low-price grocery shops', '21.6 trillion', RANK),
firm('EPM', 'EP', '#1f6f5c', 'Power, water and gas', '€4.4 bn', 'Utility owned by the city of Medellín', '20.3 trillion', RANK),
firm('Grupo Éxito', 'EX', '#c9a400', 'Supermarkets', '€3.7 bn', 'Long-established supermarket group', '16.9 trillion', RANK),
], shareTitle: 'Their share of the economy', intro: 'How much of the economy the biggest firms outside banking account for. Sales are not value added.', bars: [
{ title: 'Who makes the business economy', confidence: 'official', note: 'No comparable official split by firm size was found.', segments: [] },
], stats: [
{ label: 'Top 5 firms', value: '11% of GDP', year: '2025', note: 'Revenue of the five firms shown, about €45 billion, divided by 2025 GDP. Banks and insurers are left out, and the refinery Ecopetrol owns is not counted twice. Sales are not value added.', confidence: 'computed', source: { name: 'Company results (see each card); GDP from World Bank', url: 'https://data.worldbank.org/indicator/NY.GDP.MKTP.CD' } },
{ label: 'Large firms', value: 'No comparable figure', note: 'No official share of output by firm size on a comparable basis was found.', confidence: 'unavailable' },
] },
];
