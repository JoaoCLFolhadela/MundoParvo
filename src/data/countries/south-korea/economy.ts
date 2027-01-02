import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const OWID: Source = { name: 'Our World in Data energy dataset (Ember, Energy Institute)', url: 'https://github.com/owid/energy-data' };

export const economy: StatSection[] = [
{ title: 'Treasury', stats: [
{ ...shared['GDP'], note: 'World Bank figure in euros.' },
{ ...shared['GDP per capita'], note: 'GDP divided by population, in euros.' },
{ ...shared['GDP growth'], note: 'Change in output after inflation.' },
{ ...shared['Unemployment'], note: 'International measure, 2025 average.' },
{ ...shared['Inflation'], note: 'Consumer prices, annual average.' },
{ ...shared['Exports'], note: 'Goods and services. Semiconductors and cars lead.' },
{ ...shared['Public debt'], note: 'General government debt as measured by the IMF.' },
shared['Budget balance'],
{ label: 'Credit rating', value: 'AA', year: '2026', note: 'Third-highest grade on S&P’s scale, held since 2016 and confirmed in April 2026.', confidence: 'official', source: { name: 'Korea Times: S&P maintains Korea’s rating at AA', url: 'https://www.koreatimes.co.kr/economy/20260429/sp-maintains-koreas-rating-at-aa-with-stable-outlook' } },
{ label: 'Currency', value: 'Won', note: 'The Bank of Korea raised its key rate to 3.25% on 26 November 2026. Converted at 1,607 won per euro, the 2025 average used across this atlas.', confidence: 'official', source: { name: 'Asiae: Bank of Korea base rate decision', url: 'https://view.asiae.co.kr/en/article/2026112610564805865' } },
] },
{ title: 'Spending', stats: [
{ ...shared['Military spending'], note: 'Men must do military service.' },
{ ...shared['Education spending'], note: 'Public spending. Families also pay heavily for private cram schools.' },
{ ...shared['Health spending'], note: 'Public and private together. National health insurance covers everyone.' },
] },
{ title: 'Industry & trade', stats: [], bars: [
{ title: 'What it makes', pie: true, year: '2025', confidence: 'computed', source: { name: 'World Bank: value added by sector', url: 'https://data.worldbank.org/indicator/NV.IND.TOTL.ZS?locations=KR' }, note: 'Shares of gross value added, rescaled from World Bank shares of GDP. Other industry is mining, energy, water and building.', segments: [
{ label: 'Farming & fishing', value: 1.5, color: '#6f7a5a' },
{ label: 'Manufacturing', value: 29.9, color: '#8c3b2e' },
{ label: 'Mining, energy & building', value: 7.4, color: '#a8a27a' },
{ label: 'Services', value: 61.2, color: '#d8cdb0' },
] },
{ title: 'What it exports', pie: true, year: '2025', confidence: 'computed', source: { name: 'World Bank: shares of merchandise exports', url: 'https://data.worldbank.org/indicator/TX.VAL.MANF.ZS.UN?locations=KR' }, note: 'Goods only; services are left out. Manufactured goods include chips, cars and ships.', segments: [
{ label: 'Manufactured goods', value: 88.0, color: '#4f6b7a' },
{ label: 'Oil, gas & fuels', value: 6.7, color: '#8c3b2e' },
{ label: 'Ores & metals', value: 2.6, color: '#a8a27a' },
{ label: 'Food & drink', value: 1.7, color: '#6f7a5a' },
{ label: 'Timber & raw farm goods', value: 0.8, color: '#c98b3a' },
{ label: 'Other goods', value: 0.2, color: '#d8cdb0' },
] },
] },
{ title: 'Energy', stats: [
{ ...shared['Power produced'], note: 'Electricity generated.' },
{ ...shared['Power per capita'], note: 'Electricity generated divided by residents.' },
{ ...shared['Renewable electricity'], note: 'Low for a rich country; solar is the largest part.' },
{ ...shared['Energy use per capita'], note: 'All primary energy (power, heating, transport and industry), divided by residents. Heavy industry pushes it up.' },
shared['CO2 per capita'],
{ label: 'Top power source', value: 'Coal, 31.1%', year: '2025', note: 'Nuclear follows with 29.6%, then gas with 27.9%.', confidence: 'official', source: OWID },
{ label: 'Nuclear reactors', value: '26 units', year: '2025', note: 'Count at the end of 2025. A further reactor, Saeul 3, started up in 2026.', confidence: 'estimate', source: { name: 'Wikipedia: Nuclear power in South Korea', url: 'https://en.wikipedia.org/wiki/Nuclear_power_in_South_Korea' } },
{ ...shared['Power imports'], note: 'The grid has no links to other countries.' },
], bars: [
{ ...sharedCharts['Where power comes from'], note: 'Share of electricity generated, by source.' },
] },
{ title: 'Great companies', companies: [
{ name: 'Samsung Electronics', initials: 'SE', color: '#1428a0', sector: 'Electronics and chips', figure: '€207.5 bn', figureLabel: 'revenue 2025', detail: 'Phones, memory chips and screens', note: 'Revenue 333.6 trillion won. Converted at 1,607 won per euro, the 2025 average used across this atlas.', confidence: 'computed', source: { name: 'Wikipedia: Samsung Electronics', url: 'https://en.wikipedia.org/wiki/Samsung_Electronics' }, sourceName: 'Wikipedia: Samsung Electronics' },
{ name: 'Hyundai Motor', initials: 'HM', color: '#002c5f', sector: 'Cars', figure: '€115.9 bn', figureLabel: 'revenue 2025', detail: 'One of the largest carmakers in the world', note: 'Revenue 186.3 trillion won. Converted at 1,607 won per euro, the 2025 average used across this atlas.', confidence: 'computed', source: { name: 'Wikipedia: Hyundai Motor Company', url: 'https://en.wikipedia.org/wiki/Hyundai_Motor_Company' }, sourceName: 'Wikipedia: Hyundai Motor' },
{ name: 'SK Inc.', initials: 'SK', color: '#c8102e', sector: 'Energy, telecoms and chip materials', figure: '€76.3 bn', figureLabel: 'revenue 2025', detail: 'Holding company of much of the SK group', note: 'Revenue 122.7 trillion won. Converted at 1,607 won per euro, the 2025 average used across this atlas.', confidence: 'computed', source: { name: 'StockAnalysis: SK Inc. financials', url: 'https://stockanalysis.com/quote/krx/034730/financials' }, sourceName: 'StockAnalysis' },
{ name: 'Kia', initials: 'KI', color: '#05141f', sector: 'Cars', figure: '€71.0 bn', figureLabel: 'revenue 2025', detail: 'Carmaker partly owned by Hyundai', note: 'Revenue 114.1 trillion won. Converted at 1,607 won per euro, the 2025 average used across this atlas.', confidence: 'computed', source: { name: 'Wikipedia: Kia', url: 'https://en.wikipedia.org/wiki/Kia' }, sourceName: 'Wikipedia: Kia' },
{ name: 'KEPCO', initials: 'KE', color: '#d35400', sector: 'Electricity', figure: '€60.6 bn', figureLabel: 'revenue 2025', detail: 'State-controlled power company', note: 'Revenue 97.4 trillion won. Converted at 1,607 won per euro, the 2025 average used across this atlas.', confidence: 'computed', source: { name: 'Asiae: KEPCO 2025 results', url: 'https://view.asiae.co.kr/en/article/2026022711261700196' }, sourceName: 'Asiae' },
], shareTitle: 'Their share of the economy', intro: 'How much of the economy the biggest firms account for. Sales are not value added, and much of it is earned abroad.', bars: [
{ title: 'Who makes the business economy', confidence: 'official', note: 'No comparable official split by firm size was found.', segments: [] },
], stats: [
{ label: 'Top 5 firms', value: '32% of GDP', year: '2025', note: 'Revenue of Samsung Electronics, Hyundai Motor, SK Inc., Kia and KEPCO, about €531 billion, divided by 2025 GDP of €1.67 trillion. Sales are not value added.', confidence: 'computed', source: { name: 'Company results (see each card); GDP from World Bank', url: 'https://data.worldbank.org/indicator/NY.GDP.MKTP.CD' } },
{ label: 'Large firms', value: 'No comparable figure', note: 'No official share of output by firm size on a comparable basis was found.', confidence: 'unavailable' },
] },
];
