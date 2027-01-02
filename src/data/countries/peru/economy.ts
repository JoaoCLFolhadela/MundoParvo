import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const FX = 'Converted at 4.03 soles per euro, the 2025 average.';
const USD = 'Converted at 1.13 US dollars per euro.';
const OWID: Source = { name: 'Our World in Data energy dataset (Ember, Energy Institute)', url: 'https://github.com/owid/energy-data' };
const WB_GVA: Source = { name: 'World Bank: value added by sector', url: 'https://data.worldbank.org/indicator/NV.IND.TOTL.ZS?locations=PE' };
const RANK: Source = { name: 'Prensa Regional: mining sales ranking 2025', url: 'https://prensaregional.pe/ranking-ventas-dos-mineras-concentran-mas-del-70-de-ventas-en-2025/' };
const INRETAIL: Source = { name: 'Perú Retail: InRetail results 2025', url: 'https://www.peru-retail.com/inretail-crece-5-2-en-2025-y-alcanza-ingresos-por-s-22820-millones-pese-a-caida-en-malls/' };
const BAP: Source = { name: 'StockAnalysis: Credicorp income statement', url: 'https://stockanalysis.com/stocks/bap/financials/income-statement/' };
const TECK: Source = { name: 'Teck Annual Report 2025', url: 'https://www.teck.com/media/2025-Annual-Report.pdf' };

export const economy: StatSection[] = [
{ title: 'Treasury', stats: [
{ ...shared['GDP'], note: 'World Bank figure in euros.' },
{ ...shared['GDP per capita'], note: 'GDP divided by population. Lima and the coast are far richer than the highlands and forest.' },
{ ...shared['GDP growth'], note: 'Change in output after inflation.' },
{ ...shared['Unemployment'], note: 'International measure. Many more work informally, without contracts.' },
{ ...shared['Inflation'], note: 'Consumer prices, annual average. Among the lowest in Latin America.' },
{ ...shared['Exports'], note: 'Goods and services. China is the largest buyer.' },
{ ...shared['Public debt'], note: 'Low for the region.' },
shared['Budget balance'],
{ label: 'Credit rating', value: 'BBB−', year: '2026', note: 'S&P, the lowest investment grade. Fitch gives one step more and Moody’s two.', confidence: 'official', source: { name: 'Andina: Peru’s credit ratings', url: 'https://andina.pe/agencia/noticia-la-calificacion-crediticia-internacional-del-peru-puede-fortalecerse-1086283.aspx' } },
{ label: 'Currency', value: 'Sol', note: `In use since 1991, after very high inflation. ${FX}`, confidence: 'official', source: { name: 'Banco Central de Reserva del Perú', url: 'https://www.bcrp.gob.pe/' } },
] },
{ title: 'Spending', stats: [
{ ...shared['Military spending'], note: 'Army, navy and air force.' },
{ ...shared['Education spending'], note: 'Public spending.' },
{ ...shared['Health spending'], note: 'Public and private together.' },
] },
{ title: 'Industry & trade', stats: [], bars: [
{ title: 'What it makes', pie: true, year: '2025', confidence: 'computed', source: WB_GVA, note: 'Shares of gross value added, rescaled from World Bank shares of GDP. Other industry is mainly mining, energy and building.', segments: [
{ label: 'Farming & fishing', value: 7.9, color: '#6f7a5a' },
{ label: 'Manufacturing', value: 12.4, color: '#8c3b2e' },
{ label: 'Mining, energy & building', value: 25.2, color: '#a8a27a' },
{ label: 'Services', value: 54.5, color: '#d8cdb0' },
] },
{ title: 'What it exports', pie: true, year: '2025', confidence: 'computed', source: { name: 'World Bank: shares of merchandise exports', url: 'https://data.worldbank.org/indicator/TX.VAL.MMTL.ZS.UN?locations=PE' }, note: 'Goods only; services are left out. Much of the gold counts under other goods.', segments: [
{ label: 'Ores & metals', value: 47.7, color: '#a8a27a' },
{ label: 'Food & drink', value: 21.0, color: '#6f7a5a' },
{ label: 'Manufactured goods', value: 6.4, color: '#4f6b7a' },
{ label: 'Oil, gas & fuels', value: 4.3, color: '#8c3b2e' },
{ label: 'Timber & raw farm goods', value: 0.6, color: '#c98b3a' },
{ label: 'Other goods', value: 20.0, color: '#d8cdb0' },
] },
] },
{ title: 'Energy', stats: [
{ ...shared['Power produced'], note: 'Electricity generated.' },
{ ...shared['Power per capita'], note: 'Electricity generated divided by residents.' },
{ ...shared['Renewable electricity'], note: 'Mostly hydro from Andean rivers.' },
{ ...shared['Energy use per capita'], note: 'All primary energy (power, heating, transport and industry), divided by residents.' },
shared['CO2 per capita'],
{ label: 'Top power source', value: 'Hydro, 56.1%', year: '2025', note: 'Gas, much of it from the Camisea fields, comes next.', confidence: 'official', source: OWID },
{ label: 'Nuclear reactors', value: 'None', year: '2026', note: 'No power reactor; a small research reactor works near Lima.', confidence: 'estimate', source: OWID },
{ ...shared['Power imports'], note: 'Very little is traded across borders.' },
], bars: [
{ ...sharedCharts['Where power comes from'], note: 'Share of electricity generated, by source.' },
] },
{ title: 'Great companies', companies: [
{ name: 'InRetail', initials: 'IR', color: '#1f7a4d', sector: 'Shops and pharmacies', figure: '€5.7 bn', figureLabel: 'revenue 2025', detail: 'Supermarkets, pharmacies and shopping centres of the Intercorp group', note: `Revenue 22.8 billion soles. ${FX}`, confidence: 'computed', source: INRETAIL, sourceName: 'Perú Retail' },
{ name: 'Credicorp', initials: 'CR', color: '#1c2e6e', sector: 'Banking and insurance', figure: '€5.1 bn', figureLabel: 'revenue 2025', detail: 'Owner of Banco de Crédito del Perú, the largest bank', note: `Revenue 20.7 billion soles. Bank revenue is not like sales. ${FX}`, confidence: 'computed', source: BAP, sourceName: 'StockAnalysis' },
{ name: 'Southern Peru', initials: 'SP', color: '#b5651d', sector: 'Copper mining', figure: '€4.6 bn', figureLabel: 'sales 2025', detail: 'Peruvian arm of Southern Copper, controlled by Grupo México', note: `Net sales 5.25 billion US dollars. ${USD}`, confidence: 'computed', source: RANK, sourceName: 'Prensa Regional' },
{ name: 'Antamina', initials: 'AN', color: '#00736f', sector: 'Copper and zinc mining', figure: '€4.3 bn', figureLabel: 'revenue 2025', detail: 'A huge mine high in Áncash, owned by four foreign groups', note: `Worked out from Teck’s 22.5% share, 1,545 million Canadian dollars, about 4.9 billion US dollars for the whole mine. ${USD}`, confidence: 'estimate', source: TECK, sourceName: 'Teck Resources' },
{ name: 'Cerro Verde', initials: 'CV', color: '#3d7a3d', sector: 'Copper mining', figure: '€4.2 bn', figureLabel: 'sales 2025', detail: 'Open-pit mine near Arequipa, run by Freeport-McMoRan', note: `Net sales 4.73 billion US dollars. ${USD}`, confidence: 'computed', source: RANK, sourceName: 'Prensa Regional' },
], shareTitle: 'Their share of the economy', intro: 'How much of the economy the biggest firms account for. Sales are not value added.', bars: [
{ title: 'Who makes the business economy', confidence: 'official', note: 'No comparable official split by firm size was found.', segments: [] },
], stats: [
{ label: 'Top 5 firms', value: '8% of GDP', year: '2025', note: 'Revenue of the five firms shown, about €24 billion, divided by 2025 GDP of €296 billion. Sales are not value added.', confidence: 'computed', source: { name: 'Company results (see each card); GDP from World Bank', url: 'https://data.worldbank.org/indicator/NY.GDP.MKTP.CD' } },
{ label: 'Large firms', value: 'No comparable figure', note: 'No official share of output by firm size on a comparable basis was found.', confidence: 'unavailable' },
] },
];
