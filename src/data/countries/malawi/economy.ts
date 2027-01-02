import type { StatSection, Source, Company } from '../../types';
import { shared, sharedCharts } from './shared';

const FX = 'Converted at 1,959 kwacha per euro, the official 2025 rate.';
const none = 'No comparable figure';
const WB: Source = { name: 'World Bank: value added by sector', url: 'https://data.worldbank.org/indicator/NV.AGR.TOTL.ZS?locations=MW' };
const firm = (name: string, initials: string, color: string, sector: string, figure: string, figureLabel: string, detail: string, note: string, url: string, sourceName: string): Company =>
  ({ name, initials, color, sector, figure, figureLabel, detail, note: `${note} ${FX}`, confidence: 'computed', source: { name: sourceName, url }, sourceName });

export const economy: StatSection[] = [
{ title: 'Treasury', stats: [
{ ...shared['GDP'], note: 'World Bank figure in euros. Farming, above all tobacco, carries much of it.' },
{ ...shared['GDP per capita'], note: 'GDP divided by population, in euros. Among the lowest in the world.' },
{ ...shared['GDP growth'], note: 'Change in output after inflation.' },
{ ...shared['Unemployment'], note: 'International measure. Many people farm small plots and count as working.' },
{ ...shared['Inflation'], note: 'Consumer prices, annual average. Very high for several years.' },
{ ...shared['Exports'], note: 'Goods and services. Tobacco is the main earner.' },
{ ...shared['Public debt'], note: 'Heavy debt, with talks on easing it still under way in recent years.' },
{ ...shared['Budget balance'], note: 'A large gap between spending and revenue.' },
{ label: 'Credit rating', value: none, note: 'Fitch rated Malawi B in 2009, and the grade has not been updated since, so it says little today.', confidence: 'unavailable', source: { name: 'The Nation: Malawi pays price for outdated credit rating', url: 'https://mwnation.com/malawi-pays-price-for-outdated-credit-rating/' } },
{ label: 'Currency', value: 'Kwacha', note: `Introduced in 1971. The street rate has been far weaker than the official one. ${FX}`, confidence: 'official', source: { name: 'Wikipedia: Malawian kwacha', url: 'https://en.wikipedia.org/wiki/Malawian_kwacha' } },
] },
{ title: 'Spending', stats: [
{ ...shared['Military spending'], note: 'A small army that often serves in peacekeeping.' },
{ ...shared['Education spending'], note: 'Public spending. Primary school has been free since 1994.' },
shared['Health spending'],
] },
{ title: 'Industry & trade', stats: [], bars: [
{ title: 'What it makes', pie: true, year: '2025', confidence: 'computed', source: WB, note: 'Shares of gross value added, rescaled from World Bank shares of GDP. Other industry is mining, energy and building.', segments: [
{ label: 'Farming & fishing', value: 36.6, color: '#6f7a5a' },
{ label: 'Manufacturing', value: 10.1, color: '#8c3b2e' },
{ label: 'Mining, energy & building', value: 6.3, color: '#a8a27a' },
{ label: 'Services', value: 47.0, color: '#d8cdb0' },
] },
{ title: 'What it exports', pie: true, year: '2025', confidence: 'computed', source: { name: 'World Bank: shares of merchandise exports', url: 'https://data.worldbank.org/indicator/TX.VAL.FOOD.ZS.UN?locations=MW' }, note: 'Goods only; services are left out. Food includes tobacco, tea, sugar and pulses.', segments: [
{ label: 'Food & drink', value: 93.3, color: '#6f7a5a' },
{ label: 'Manufactured goods', value: 5.1, color: '#4f6b7a' },
{ label: 'Ores & metals', value: 0.6, color: '#a8a27a' },
{ label: 'Timber & raw farm goods', value: 1.0, color: '#c98b3a' },
] },
] },
{ title: 'Energy', stats: [
{ ...shared['Power produced'], note: 'Electricity generated.' },
{ ...shared['Power per capita'], note: 'Electricity generated divided by residents. Most homes have no grid power.' },
{ ...shared['Renewable electricity'], note: 'Mostly dams on the Shire River.' },
{ ...shared['Energy use per capita'], note: 'Commercial energy divided by residents. Home firewood and charcoal are largely missing from such counts.' },
shared['CO2 per capita'],
{ label: 'Top power source', value: 'Hydro, 92.3%', year: '2024', note: 'Oil is next with 4.4%, then bioenergy with 2.7%.', confidence: 'official', source: { name: 'Our World in Data energy dataset (Ember, Energy Institute)', url: 'https://github.com/owid/energy-data' } },
{ label: 'Nuclear reactors', value: 'None', year: '2026', note: 'No nuclear power station.', confidence: 'official', source: { name: 'IAEA Power Reactor Information System', url: 'https://pris.iaea.org/pris/' } },
{ ...shared['Power imports'], note: 'A very small net flow.' },
], bars: [
{ ...sharedCharts['Where power comes from'], note: 'Share of electricity generated, by source.' },
] },
{ title: 'Great companies', companies: [
firm('Press Corporation', 'PC', '#8c3b2e', 'Conglomerate', '€420 m', 'revenue 2025', 'Group with interests in banking, telecoms, energy and food', 'Group revenue of 823.55 billion kwacha, which includes National Bank of Malawi.', 'https://africanfinancials.com/document/mw-pcl-2025-ab-00/', 'Press Corporation results, via AfricanFinancials'),
firm('Illovo Sugar Malawi', 'IS', '#6f7a5a', 'Sugar', '€243 m', 'revenue, year to August 2025', 'Grows and mills sugar cane', 'Revenue of 476.7 billion kwacha.', 'https://africanfinancials.com/document/mw-illovo-2025-ab-00/', 'Illovo results, via AfricanFinancials'),
firm('NICO Holdings', 'NH', '#34698c', 'Insurance and finance', '€241 m', 'total income 2025', 'Insurance, banking and pensions group', 'Total income of 471.9 billion kwacha, including investment gains.', 'https://africanfinancials.com/document/mw-nico-2025-ab-00/', 'NICO results, via AfricanFinancials'),
firm('Airtel Malawi', 'AM', '#b23a2e', 'Telecoms', '€185 m', 'revenue 2025', 'Mobile network and mobile money', 'Revenue of 363.1 billion kwacha.', 'https://stockanalysis.com/quote/mal/AIRTEL/revenue', 'StockAnalysis'),
firm('Standard Bank Malawi', 'SB', '#1c2e6e', 'Banking', '€169 m', 'total income 2025', 'One of the two largest banks', 'Total income of 330.2 billion kwacha. Bank income is not like sales.', 'https://africanfinancials.com/document/mw-stnbic-2025-ab-00/', 'Standard Bank results, via AfricanFinancials'),
], shareTitle: 'Their share of the economy', intro: 'Listed companies with published figures. National Bank of Malawi is counted within Press Corporation.', bars: [
{ title: 'Who makes the business economy', confidence: 'official', note: 'No comparable official split by firm size was found.', segments: [] },
], stats: [
{ label: 'Top 5 firms', value: '10% of GDP', year: '2025', note: 'Revenue of the five companies shown, about €1.26 billion, divided by 2025 GDP. Sales are not value added.', confidence: 'computed', source: { name: 'Company results (see each card); GDP from World Bank', url: 'https://data.worldbank.org/indicator/NY.GDP.MKTP.CD' } },
{ label: 'Large firms', value: none, note: 'No official share of output by firm size was found.', confidence: 'unavailable' },
] },
];
