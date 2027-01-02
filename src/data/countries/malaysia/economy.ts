import type { StatSection, Source, Company } from '../../types';
import { shared, sharedCharts } from './shared';

const FX = 'Converted at 4.84 ringgit per euro, the 2025 average used across this atlas.';
const USD = 'Converted at 1.13 US dollars per euro.';
const WB_GVA: Source = { name: 'World Bank: value added by sector', url: 'https://data.worldbank.org/indicator/NV.IND.TOTL.ZS?locations=MY' };
const FORTUNE: Source = { name: 'Fortune Southeast Asia 500 (2026), via The Star', url: 'https://www.thestar.com.my/business/business-news/2026/06/17/sime-darby-dethrones-maybank-in-fortune-ranking' };
const PETRONAS: Source = { name: 'Petronas Integrated Report 2025', url: 'https://www.petronas.com/integrated-report-2025/assets/pdf/by-section/8_PETRONAS_IR25_FinancialPerformance.pdf' };
const CIMB: Source = { name: 'Fortune: CIMB Group Holdings', url: 'https://fortune.com/company/cimb-group-holdings/' };

const firm = (name: string, initials: string, color: string, sector: string, figure: string, detail: string, note: string, source: Source, sourceName: string): Company =>
  ({ name, initials, color, sector, figure, figureLabel: 'revenue 2025', detail, note, confidence: 'computed', source, sourceName });

export const economy: StatSection[] = [
{ title: 'Treasury', stats: [
{ ...shared['GDP'], note: 'World Bank figure in euros.' },
{ ...shared['GDP per capita'], note: 'GDP divided by population. Kuala Lumpur is far richer than rural states such as Kelantan.' },
{ ...shared['GDP growth'], note: 'Change in output after inflation.' },
{ ...shared['Unemployment'], note: 'International measure.' },
{ ...shared['Inflation'], note: 'Consumer prices, annual average. Fuel subsidies hold down the price at the pump.' },
{ ...shared['Exports'], note: 'Goods and services. Electronics lead the way.' },
{ ...shared['Public debt'], note: 'General government debt as the IMF counts it.' },
shared['Budget balance'],
{ label: 'Credit rating', value: 'A−', year: '2026', note: 'S&P, stable outlook, affirmed in September 2026.', confidence: 'official', source: { name: 'Ministry of Finance: S&P reaffirms rating', url: 'https://mof.gov.my/portal/en/news/press-release/s-p-global-ratings-reaffirms-malaysias-sovereign-credit-ratings-at-a-outlook-stable' } },
{ label: 'Currency', value: 'Ringgit', note: `Its central bank kept the key rate at 2.75% in November 2026. ${FX}`, confidence: 'official', source: { name: 'Bank Negara Malaysia: Monetary Policy Statement', url: 'https://www.bnm.gov.my/-/monetary-policy-statement-05112026' } },
] },
{ title: 'Spending', stats: [
{ ...shared['Military spending'], note: 'Modest for the region.' },
{ ...shared['Education spending'], note: 'Public spending, run mostly by the federal government.' },
{ ...shared['Health spending'], note: 'Public and private together. Government clinics charge very small fees.' },
] },
{ title: 'Industry & trade', stats: [], bars: [
{ title: 'What it makes', pie: true, year: '2025', confidence: 'computed', source: WB_GVA, note: 'Shares of gross value added, rescaled from World Bank shares of GDP. Other industry is mining, oil and gas, energy and building.', segments: [
{ label: 'Farming & fishing', value: 8.3, color: '#6f7a5a' },
{ label: 'Manufacturing', value: 22.4, color: '#8c3b2e' },
{ label: 'Mining, energy & building', value: 13.8, color: '#a8a27a' },
{ label: 'Services', value: 55.5, color: '#d8cdb0' },
] },
{ title: 'What it exports', pie: true, year: '2025', confidence: 'computed', source: { name: 'World Bank: shares of merchandise exports', url: 'https://data.worldbank.org/indicator/TX.VAL.MANF.ZS.UN?locations=MY' }, note: 'Goods only; services are left out. Food includes palm oil.', segments: [
{ label: 'Manufactured goods', value: 72.7, color: '#4f6b7a' },
{ label: 'Food & drink', value: 12.1, color: '#6f7a5a' },
{ label: 'Oil, gas & fuels', value: 9.2, color: '#8c3b2e' },
{ label: 'Ores & metals', value: 3.8, color: '#a8a27a' },
{ label: 'Timber & raw farm goods', value: 1.2, color: '#c98b3a' },
{ label: 'Other goods', value: 1.0, color: '#d8cdb0' },
] },
] },
{ title: 'Energy', stats: [
{ ...shared['Power produced'], note: 'Electricity generated.' },
{ ...shared['Power per capita'], note: 'Electricity generated divided by residents.' },
{ ...shared['Renewable electricity'], note: 'Mostly large dams, many of them in Sarawak.' },
{ ...shared['Energy use per capita'], note: 'All primary energy (power, heating, transport and industry), divided by residents.' },
shared['CO2 per capita'],
{ label: 'Top power source', value: 'Coal, 44.6%', year: '2025', note: 'Gas comes next, then hydro.', confidence: 'official', source: { name: 'Our World in Data energy dataset (Ember, Energy Institute)', url: 'https://github.com/owid/energy-data' } },
{ label: 'Nuclear reactors', value: 'None', year: '2026', note: 'No power reactor. A small research reactor runs near Kajang.', confidence: 'official', source: { name: 'Wikipedia: Nuclear power in Malaysia', url: 'https://en.wikipedia.org/wiki/Nuclear_power_in_Malaysia' } },
{ ...shared['Power imports'], note: 'Small flows across the borders with neighbours.' },
], bars: [
{ ...sharedCharts['Where power comes from'], note: 'Share of electricity generated, by source.' },
] },
{ title: 'Great companies', companies: [
firm('Petronas', 'PT', '#00857c', 'Oil and gas', '€55.0 bn', 'The state oil company, owner of much of the gas trade', `Revenue 266.1 billion ringgit. ${FX}`, PETRONAS, 'Petronas'),
firm('Sime Darby', 'SD', '#8c3b2e', 'Cars and industrial machinery', '€14.1 bn', 'A trading house with roots in colonial rubber estates', `Revenue 15.97 billion US dollars. ${USD}`, FORTUNE, 'Fortune'),
firm('Tenaga Nasional', 'TN', '#2a4f8c', 'Electricity', '€14.0 bn', 'The main power company of the peninsula and Sabah', `Revenue 15.82 billion US dollars. ${USD}`, FORTUNE, 'Fortune'),
firm('Maybank', 'MB', '#c9a400', 'Banking', '€13.8 bn', 'The largest bank in the country', `Revenue 15.57 billion US dollars. Bank revenue includes interest and is not like sales. ${USD}`, FORTUNE, 'Fortune'),
firm('CIMB', 'CB', '#a3171f', 'Banking', '€7.8 bn', 'A bank with branches across Southeast Asia', `Revenue 8.80 billion US dollars. Bank revenue includes interest. Oil-trading and chemical arms of Petronas are not listed separately. ${USD}`, CIMB, 'Fortune'),
], shareTitle: 'Their share of the economy', intro: 'How much of the economy the biggest firms account for. Sales are not value added, and much of it is earned abroad.', bars: [
{ title: 'Who makes the business economy', confidence: 'official', note: 'Only the small and medium share is published (39.7% of GDP in 2025); the rest mixes large firms with government.', segments: [] },
], stats: [
{ label: 'Top 5 firms', value: '25% of GDP', year: '2025', note: 'Revenue of Petronas, Sime Darby, Tenaga Nasional, Maybank and CIMB, about €105 billion, divided by 2025 GDP. Sales are not value added.', confidence: 'computed', source: { name: 'Company results (see each card); GDP from World Bank', url: 'https://data.worldbank.org/indicator/NY.GDP.MKTP.CD' } },
{ label: 'Large firms', value: 'No comparable figure', note: 'The statistics office publishes the share of small and medium firms, not of large ones alone.', confidence: 'unavailable' },
] },
];
