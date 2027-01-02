import type { StatSection } from '../../types';
import { shared, sharedCharts } from './shared';

export const economy: StatSection[] = [
{ title: 'Treasury', stats: [
{ ...shared['GDP'], note: 'World Bank figure in euros. Gas, mining and soy farming carry much of the economy.' },
{ ...shared['GDP per capita'], note: 'GDP divided by population, in euros.' },
{ ...shared['GDP growth'], note: 'Change in output after inflation. Fuel and dollar shortages hit hard.' },
{ ...shared['Unemployment'], note: 'International measure. Most people work informally, so it looks low.' },
{ ...shared['Inflation'], note: 'Consumer prices, annual average.' },
{ ...shared['Exports'], note: 'Goods and services.' },
{ ...shared['Public debt'], note: 'Gross government debt.' },
shared['Budget balance'],
{ label: 'Credit rating', value: 'CCC+', year: '2026', note: 'S&P raised it from CCC− in 2026. Still far below investment grade.', confidence: 'official', source: { name: 'Correo del Sur: agencies raise Bolivia’s rating', url: 'https://correodelsur.com/politica/20261009/agencias-calificadoras-mejoran-nota-de-bolivia.html' } },
{ label: 'Currency', value: 'Boliviano', note: 'For years held at 6.96 to the US dollar. In late December 2026 a euro bought about 12.43 bolivianos.', confidence: 'official', source: { name: 'Infobae: euro in Bolivia, 24 December 2026', url: 'https://www.infobae.com/noticias/2026/12/24/euro-hoy-en-bolivia-cotizacion-de-cierre-del-24-de-diciembre/' } },
] },
{ title: 'Spending', stats: [
{ ...shared['Military spending'], note: 'Share of GDP spent on the armed forces.' },
{ ...shared['Education spending'], note: 'Public spending, high for the region.' },
{ ...shared['Health spending'], note: 'Public and private together.' },
] },
{ title: 'Industry & trade', stats: [
], bars: [
{ title: 'What it makes', pie: true, year: '2024', confidence: 'computed', source: { name: 'World Bank (NV.IND.TOTL.ZS)', url: 'https://data.worldbank.org/indicator/NV.IND.TOTL.ZS?locations=BO' }, note: 'Shares of gross value added, rescaled from World Bank shares of GDP. Other industry is mining, gas, energy and building.', segments: [
{ label: 'Farming & fishing', value: 9.4, color: '#6f7a5a' },
{ label: 'Manufacturing', value: 14.0, color: '#8c3b2e' },
{ label: 'Mining, energy & building', value: 19.5, color: '#a8a27a' },
{ label: 'Services', value: 57.1, color: '#d8cdb0' },
] },
{ title: 'What it exports', pie: true, year: '2025', confidence: 'computed', source: { name: 'World Bank (TX.VAL.MMTL.ZS.UN)', url: 'https://data.worldbank.org/indicator/TX.VAL.MMTL.ZS.UN?locations=BO' }, note: 'Goods only. Other goods is largely gold.', segments: [
{ label: 'Ores & metals', value: 46.6, color: '#a8a27a' },
{ label: 'Food & drink', value: 20.5, color: '#6f7a5a' },
{ label: 'Oil, gas & fuels', value: 11.7, color: '#8c3b2e' },
{ label: 'Manufactured goods', value: 8.3, color: '#4f6b7a' },
{ label: 'Timber & raw farm goods', value: 0.7, color: '#c98b3a' },
{ label: 'Other goods', value: 12.2, color: '#d8cdb0' },
] },
] },
{ title: 'Energy', stats: [
{ ...shared['Power produced'], note: 'Electricity generated.' },
{ ...shared['Power per capita'], note: 'Electricity generated divided by residents.' },
{ ...shared['Renewable electricity'], note: 'Mostly hydro, with some solar, wind and biomass.' },
{ ...shared['Energy use per capita'], note: 'All primary energy (power, heating, transport and industry), divided by residents.' },
shared['CO2 per capita'],
{ label: 'Top power source', value: 'Gas, 62.4%', year: '2025', note: 'Home-produced natural gas. Hydro is next with 27.9%.', confidence: 'official', source: { name: 'Our World in Data energy dataset (Ember, Energy Institute)', url: 'https://github.com/owid/energy-data' } },
{ label: 'Nuclear reactors', value: 'None', year: '2026', note: 'No power reactor. A small research centre with Russian help has been built in El Alto.', confidence: 'official', source: { name: 'Wikipedia: Nuclear power by country', url: 'https://en.wikipedia.org/wiki/Nuclear_power_by_country' } },
{ ...shared['Power imports'], note: 'The grid trades almost no power with its neighbours.' },
], bars: [
{ ...sharedCharts['Where power comes from'], note: 'Share of electricity generated, by source.' },
] },
{ title: 'Great companies', companies: [
{ name: 'YPFB', initials: 'YP', color: '#1d5c8f', sector: 'Oil and gas', figure: '€3.6 bn', figureLabel: 'revenue 2025', detail: 'State oil and gas company', note: 'Revenue of 28,488 million bolivianos. Converted at 7.81 bolivianos per euro, the official rate of 2025.', confidence: 'estimate', source: { name: 'Jornada: ranking of Bolivia’s 500 largest companies, 2025', url: 'https://jornada.com.bo/las-500-empresas-mas-grandes-de-bolivia-multiplican-sus-utilidades-en-24-a-pesar-de-la-contraccion-de-ingresos/' }, sourceName: 'Jornada' },
{ name: 'Minera San Cristóbal', initials: 'SC', color: '#7a6a55', sector: 'Mining', figure: '€833 m', figureLabel: 'revenue 2025', detail: 'Large silver, zinc and lead mine in Potosí', note: 'Revenue of 6,506 million bolivianos. Converted at 7.81 bolivianos per euro, the official rate of 2025.', confidence: 'estimate', source: { name: 'Jornada: ranking of Bolivia’s 500 largest companies, 2025', url: 'https://jornada.com.bo/las-500-empresas-mas-grandes-de-bolivia-multiplican-sus-utilidades-en-24-a-pesar-de-la-contraccion-de-ingresos/' }, sourceName: 'Jornada' },
{ name: 'Cervecería Boliviana Nacional', initials: 'CB', color: '#b23a2e', sector: 'Drinks', figure: '€796 m', figureLabel: 'revenue 2025', detail: 'Brewer of Paceña beer', note: 'Revenue of 6,220 million bolivianos. Converted at 7.81 bolivianos per euro, the official rate of 2025.', confidence: 'estimate', source: { name: 'Jornada: ranking of Bolivia’s 500 largest companies, 2025', url: 'https://jornada.com.bo/las-500-empresas-mas-grandes-de-bolivia-multiplican-sus-utilidades-en-24-a-pesar-de-la-contraccion-de-ingresos/' }, sourceName: 'Jornada' },
{ name: 'Entel', initials: 'EN', color: '#1f7a4d', sector: 'Telecoms', figure: '€634 m', figureLabel: 'revenue 2025', detail: 'State telephone and internet company', note: 'Revenue of 4,951 million bolivianos. Converted at 7.81 bolivianos per euro, the official rate of 2025.', confidence: 'estimate', source: { name: 'Jornada: ranking of Bolivia’s 500 largest companies, 2025', url: 'https://jornada.com.bo/las-500-empresas-mas-grandes-de-bolivia-multiplican-sus-utilidades-en-24-a-pesar-de-la-contraccion-de-ingresos/' }, sourceName: 'Jornada' },
], shareTitle: 'Their share of the economy', intro: 'How much of the economy the biggest firms account for. Sales are not value added.', bars: [
{ title: 'Who makes the business economy', confidence: 'official', note: 'No comparable official split by firm size was found.', segments: [
] },
], stats: [
{ label: 'Top 5 firms', value: '12% of GDP', year: '2025', note: 'Revenue of the five largest in the ranking, about €6.7 billion, divided by GDP. The fifth is YPFB’s refining arm, so some fuel sales count twice. Sales are not value added.', confidence: 'estimate', source: { name: 'Jornada: ranking of Bolivia’s 500 largest companies, 2025', url: 'https://jornada.com.bo/las-500-empresas-mas-grandes-de-bolivia-multiplican-sus-utilidades-en-24-a-pesar-de-la-contraccion-de-ingresos/' } },
{ label: 'Large firms', value: 'No comparable figure', note: 'No official share of output by firm size on a comparable basis was found.', confidence: 'unavailable' },
] },
];
