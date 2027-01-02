import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const OWID: Source = { name: 'Our World in Data energy dataset (Ember, Energy Institute)', url: 'https://github.com/owid/energy-data' };

export const economy: StatSection[] = [
{ title: 'Treasury', stats: [
{ ...shared['GDP'], note: 'World Bank figure in euros. The canal, banking, trade and shipping drive it.' },
{ ...shared['GDP per capita'], note: 'GDP divided by population, in euros. Wealth is concentrated around the capital.' },
{ ...shared['GDP growth'], note: 'Change in output after inflation.' },
{ ...shared['Unemployment'], note: 'International measure, 2025 average.' },
{ ...shared['Inflation'], note: 'Consumer prices, annual average. Below zero means prices fell slightly.' },
{ ...shared['Exports'], note: 'Goods and services, much of it transport, travel and trade through the country.' },
{ ...shared['Public debt'], note: 'General government debt.' },
shared['Budget balance'],
{ label: 'Credit rating', value: 'BBB−', year: '2026', note: 'Lowest investment grade. S&P confirmed it with a stable outlook in September 2026.', confidence: 'official', source: { name: 'La Estrella de Panamá: S&P confirms the grade', url: 'https://www.laestrella.com.pa/economia/sp-ratifica-grado-de-inversion-de-panama-en-bbb-y-mantiene-perspectiva-estable-dice-el-mef-AO25907968' } },
{ label: 'Currency', value: 'Balboa and US dollar', note: 'The balboa exists as coins, fixed at one US dollar. Dollar notes are the everyday paper money. Balboas are worth one US dollar; converted at 1.13 per euro, the 2025 average.', confidence: 'official', source: { name: 'Wikipedia: Panamanian balboa', url: 'https://en.wikipedia.org/wiki/Panamanian_balboa' } },
] },
{ title: 'Spending', stats: [
{ ...shared['Military spending'], note: 'Panama has had no army since 1990. Police and border forces are counted elsewhere.' },
{ ...shared['Education spending'], note: 'Public spending.' },
shared['Health spending'],
] },
{ title: 'Industry & trade', stats: [
], bars: [
{ title: 'What it makes', pie: true, year: '2025', confidence: 'computed', source: { name: 'World Bank: value added by sector', url: 'https://data.worldbank.org/indicator/NV.IND.TOTL.ZS?locations=PA' }, note: 'Shares of gross value added, rescaled from World Bank shares of GDP. Other industry is mostly building, with mining and energy.', segments: [
{ label: 'Farming & fishing', value: 2.8, color: '#6f7a5a' },
{ label: 'Manufacturing', value: 4.9, color: '#8c3b2e' },
{ label: 'Mining, energy & building', value: 20.6, color: '#a8a27a' },
{ label: 'Services', value: 71.7, color: '#d8cdb0' },
] },
{ title: 'What it exports', pie: true, year: '2025', confidence: 'computed', source: { name: 'World Bank: shares of merchandise exports', url: 'https://data.worldbank.org/indicator/TX.VAL.FOOD.ZS.UN?locations=PA' }, note: 'Goods only; services, the larger part, are left out. Ores were far higher in 2025 than in 2024.', segments: [
{ label: 'Food & drink', value: 49.6, color: '#6f7a5a' },
{ label: 'Ores & metals', value: 32.6, color: '#a8a27a' },
{ label: 'Manufactured goods', value: 12.6, color: '#4f6b7a' },
{ label: 'Timber & raw farm goods', value: 3.4, color: '#c98b3a' },
{ label: 'Oil, gas & fuels', value: 0.9, color: '#8c3b2e' },
{ label: 'Other goods', value: 0.9, color: '#d8cdb0' },
] },
] },
{ title: 'Energy', stats: [
{ ...shared['Power produced'], note: 'Electricity generated.' },
{ ...shared['Power per capita'], note: 'Electricity generated divided by residents.' },
{ ...shared['Renewable electricity'], note: 'Mostly hydro, with solar and wind growing.' },
{ ...shared['Energy use per capita'], note: 'All primary energy, divided by residents. Fuel sold to passing ships and planes can affect it.' },
shared['CO2 per capita'],
{ label: 'Top power source', value: 'Hydro, 53.1%', year: '2024', note: 'Gas is next with 20.8%.', confidence: 'official', source: OWID },
{ label: 'Nuclear reactors', value: 'None', year: '2026', note: 'Panama has no nuclear power plant.', confidence: 'official', source: { name: 'Wikipedia: Nuclear power by country', url: 'https://en.wikipedia.org/wiki/Nuclear_power_by_country' } },
{ ...shared['Power imports'], note: 'Trades power with its neighbours over the Central American grid.' },
], bars: [
{ ...sharedCharts['Where power comes from'], note: 'Share of electricity generated, by source.' },
] },
{ title: 'Great companies', companies: [
{ name: 'Panama Canal Authority', initials: 'ACP', color: '#1f4e8c', sector: 'Shipping canal', figure: '€5.8 bn', figureLabel: 'revenue, year to September 2026', detail: 'The public body that runs the Panama Canal', note: 'Revenue 6.6 billion balboas, a record. It is a state authority rather than an ordinary company. Balboas are worth one US dollar; converted at 1.13 per euro, the 2025 average.', confidence: 'computed', source: { name: 'La Prensa: record canal revenue', url: 'https://prensa.com/economia/canal-de-panama-rompe-record-de-ingresos-con-6600-millones-en-el-ano-fiscal-2026/' }, sourceName: 'La Prensa' },
{ name: 'Copa Holdings', initials: 'CM', color: '#00467f', sector: 'Airline', figure: '€3.2 bn', figureLabel: 'revenue 2025', detail: 'Owner of Copa Airlines, which links the Americas through Panama City', note: 'Operating revenue about 3.6 billion US dollars. Converted at 1.13 US dollars per euro.', confidence: 'estimate', source: { name: 'Copa Holdings: 2025 results', url: 'https://copa.gcs-web.com/node/17326' }, sourceName: 'Copa Holdings' },
], shareTitle: 'Their share of the economy', intro: 'Only large firms whose yearly revenue could be checked are listed.', bars: [
{ title: 'Who makes the business economy', confidence: 'official', note: 'No comparable official split by firm size was found.', segments: [
] },
], stats: [
{ label: 'Top 5 firms', value: 'No comparable figure', note: 'Too few firms have a published revenue that could be checked to add up the top five.', confidence: 'unavailable' },
{ label: 'Large firms', value: 'No comparable figure', note: 'No official share of output by firm size on a comparable basis was found.', confidence: 'unavailable' },
] },
];
