import type { StatSection, Source } from '../../types';
import { POWER_SOURCES } from '../../energy';
import { shared } from './shared';

/** Power source inks, the same as the map's Energy layers */
const POWER = Object.fromEntries(POWER_SOURCES.map((p) => [p.id, p.colour])) as Record<(typeof POWER_SOURCES)[number]['id'], string>;

const FX = 'Converted at 1.58 Canadian dollars per euro, the 2025 average used across this atlas.';
const OWID: Source = { name: 'Our World in Data energy dataset (Ember, Energy Institute)', url: 'https://github.com/owid/energy-data' };
const WB_GVA: Source = { name: 'World Bank: value added by sector', url: 'https://data.worldbank.org/indicator/NV.IND.TOTL.ZS?locations=CA' };
const SME: Source = { name: 'Innovation, Science and Economic Development Canada: Key Small Business Statistics 2025', url: 'https://ised-isde.canada.ca/site/sme-research-statistics/en/node/439' };

export const economy: StatSection[] = [
{ title: 'Treasury', stats: [
{ ...shared['GDP'], note: 'World Bank figure in euros. Trade with the United States drives much of it.' },
{ ...shared['GDP per capita'], note: 'GDP divided by population, in euros. It has grown slowly for a decade as the population rose fast.' },
{ ...shared['GDP growth'], note: 'Change in output after inflation. American tariffs weighed on 2025.' },
{ ...shared['Unemployment'], note: 'International measure, 2025 average.' },
{ ...shared['Inflation'], note: 'Consumer prices, annual average. The Bank of Canada raised its key rate to 2.75% in December 2026, warning of higher prices.' },
{ ...shared['Exports'], note: 'Goods and services. Most goods exports go to the United States.' },
{ ...shared['Public debt'], note: 'Gross debt of federal, provincial and local government (IMF). Net debt, after large pension and other financial assets, is far lower.' },
{ label: 'Budget balance', value: '−2.1% deficit', year: '2025', note: 'Federal government only, year to March 2026: a deficit of about 67 billion Canadian dollars (€42 billion) divided by 2025 GDP. The 2026 budget forecasts 65 billion for 2026–27. Provinces have their own budgets.', confidence: 'computed', source: { name: 'Government of Canada: 2026 budget, overview', url: 'https://budget.canada.ca/update-miseajour/2026/report-rapport/overview-apercu-en.html' } },
{ label: 'Credit rating', value: 'AAA (S&P)', year: '2026', note: 'The top grade, confirmed in December 2026. S&P warned it could fall if public finances or the economy weaken.', confidence: 'official', source: { name: 'S&P Global Ratings, December 2026, via BNN Bloomberg', url: 'https://www.bnnbloomberg.ca/business/politics/2026/12/15/sp-global-reaffirms-canadas-aaa-long-term-credit-rating/' } },
{ label: 'Currency', value: 'Canadian dollar', note: `Nicknamed the loonie after the bird on the one-dollar coin. Key rate 2.75% (9 December 2026). ${FX}`, confidence: 'official', source: { name: 'Bank of Canada, rate decision of 9 December 2026', url: 'https://www.bankofcanada.ca/2026/12/fad-press-release-2026-12-09/' } },
] },
{ title: 'Spending', stats: [
{ ...shared['Military spending'], note: 'Rising quickly, after years below the NATO target of 2% of GDP (this series is measured its own way).' },
{ ...shared['Education spending'], note: 'Public spending on schools and universities, run by the provinces.' },
{ ...shared['Health spending'], note: 'Public and private together. Each province runs its own public health insurance.' },
] },
{ title: 'Industry & trade', stats: [], bars: [
{ title: 'What it makes', pie: true, year: '2022', confidence: 'computed', source: WB_GVA, note: 'Shares of gross value added, rescaled from World Bank shares of GDP. Other industry is mining, oil and gas, energy and building.', segments: [
{ label: 'Farming & fishing', value: 2.1, color: '#6f7a5a' },
{ label: 'Manufacturing', value: 10.0, color: '#8c3b2e' },
{ label: 'Mining, energy & building', value: 19.3, color: '#a8a27a' },
{ label: 'Services', value: 68.6, color: '#d8cdb0' },
] },
{ title: 'What it exports', pie: true, year: '2025', confidence: 'computed', source: { name: 'World Bank: shares of merchandise exports', url: 'https://data.worldbank.org/indicator/TX.VAL.FUEL.ZS.UN?locations=CA' }, note: 'Goods only; services are left out. Other goods is what remains, including gold and unclassified trade.', segments: [
{ label: 'Manufactured goods', value: 40.3, color: '#4f6b7a' },
{ label: 'Oil, gas & fuels', value: 26.7, color: '#8c3b2e' },
{ label: 'Food & drink', value: 13.6, color: '#6f7a5a' },
{ label: 'Ores & metals', value: 7.6, color: '#a8a27a' },
{ label: 'Timber & raw farm goods', value: 2.7, color: '#c98b3a' },
{ label: 'Other goods', value: 9.1, color: '#d8cdb0' },
] },
] },
{ title: 'Energy', stats: [
{ label: 'Power produced', indicator: 'power', value: '637 TWh', year: '2024', note: 'Electricity generated.', confidence: 'official', source: OWID },
{ label: 'Power per capita', indicator: 'powerPerPerson', value: '16,020 kWh', year: '2024', note: 'Electricity generated divided by residents. Cheap hydro power and cold winters mean heavy use.', confidence: 'computed', source: OWID },
{ label: 'Renewable electricity', indicator: 'renewableShare', value: '64.3%', year: '2024', note: 'Mostly hydro, especially in Quebec, British Columbia and Manitoba.', confidence: 'official', source: OWID },
{ label: 'Energy use per capita', indicator: 'energyPerPerson', value: '83,030 kWh', year: '2024', note: 'All primary energy (power, heating, transport and industry), divided by residents. Among the highest in the world.', confidence: 'computed', source: { name: 'Our World in Data: primary energy use per person (Energy Institute, EIA)', url: 'https://ourworldindata.org/grapher/energy-mix?metric=per_capita&source=total' } },
shared['CO2 per capita'],
{ label: 'Top power source', value: 'Hydro, 53.9%', year: '2024', note: 'Gas is next with 17.2% and nuclear with 13.4%.', confidence: 'official', source: OWID },
{ label: 'Nuclear reactors', value: '17 units', year: '2026', note: 'Candu reactors in Ontario (16) and New Brunswick (1). Several are offline for long refurbishment, including the older Pickering station, so fewer are generating at any one time.', confidence: 'estimate', source: { name: 'Wikipedia: Nuclear power in Canada', url: 'https://en.wikipedia.org/wiki/Nuclear_power_in_Canada' } },
{ label: 'Power imports', value: 'Net exporter', year: '2024', note: 'Net exports of 12.4 TWh, about 2% of output, all to the United States.', confidence: 'computed', source: OWID },
], bars: [
{ title: 'Where power comes from', pie: true, year: '2024', confidence: 'official', source: OWID, note: 'Share of electricity generated, by source.', segments: [
{ label: 'Hydro', value: 53.9, color: POWER.hydro },
{ label: 'Gas', value: 17.2, color: POWER.gas },
{ label: 'Nuclear', value: 13.4, color: POWER.nuclear },
{ label: 'Wind', value: 7.4, color: POWER.wind },
{ label: 'Coal', value: 3.9, color: POWER.coal },
{ label: 'Solar', value: 1.5, color: POWER.solar },
{ label: 'Bioenergy', value: 1.5, color: POWER.bio },
{ label: 'Oil', value: 1.2, color: POWER.oil },
] },
] },
{ title: 'Great companies', companies: [
{ name: 'Alimentation Couche-Tard', initials: 'CT', color: '#c4413a', sector: 'Convenience stores and fuel', figure: '€67.7 bn', figureLabel: 'revenue, year to April 2026', detail: 'Owner of the Circle K chain, based near Montreal', note: 'Revenue 76.5 billion US dollars; net earnings 3.1 billion. Converted at 1.13 US dollars per euro.', confidence: 'computed', source: { name: 'Couche-Tard annual financial statements, fiscal 2026', url: 'https://filecache.investorroom.com/mr5ircnw_alimentationcouchetard/1492/download/2026%20-%20Annual%20Consolidated%20Financial%20Statements%20-%20En.pdf' }, sourceName: 'Couche-Tard annual statements 2026' },
{ name: 'Brookfield', initials: 'BF', color: '#1f4e8c', sector: 'Investment: property, power and infrastructure', figure: '€66.5 bn', figureLabel: 'revenue 2025', detail: 'A Toronto investment group owning assets worldwide', note: 'Revenue 75.1 billion US dollars. Converted at 1.13 US dollars per euro.', confidence: 'computed', source: { name: 'Wikipedia: Brookfield Corporation', url: 'https://en.wikipedia.org/wiki/Brookfield_Corporation' }, sourceName: 'Wikipedia: Brookfield Corporation' },
{ name: 'Royal Bank of Canada', initials: 'RB', color: '#0a3d91', sector: 'Banking', figure: '€45.7 bn', figureLabel: 'revenue, year to October 2026', detail: 'The largest bank in the country', note: `Total revenue 72.2 billion Canadian dollars; net income 23.1 billion. ${FX}`, confidence: 'computed', source: { name: 'RBC fourth quarter 2026 earnings release', url: 'https://www.rbc.com/investor-relations/_assets-custom/pdf/2026q4release.pdf' }, sourceName: 'RBC earnings release 2026' },
{ name: 'TD Bank', initials: 'TD', color: '#2f7a3f', sector: 'Banking', figure: '€41.8 bn', figureLabel: 'revenue, year to October 2026', detail: 'Also a large retail bank in the United States', note: `Total revenue 66.0 billion Canadian dollars; net income 17.1 billion. ${FX}`, confidence: 'computed', source: { name: 'TD 2026 annual report', url: 'https://www.td.com/content/dam/tdcom/canada/about-td/pdf/quarterly-results/2026/q4/2026-annual-report-en.pdf' }, sourceName: 'TD annual report 2026' },
{ name: 'Enbridge', initials: 'EN', color: '#c77c1f', sector: 'Oil and gas pipelines, utilities', figure: '€41.3 bn', figureLabel: 'revenue 2025', detail: 'Pipelines carrying Western Canadian oil to the United States', note: `Revenue 65.2 billion Canadian dollars. ${FX}`, confidence: 'computed', source: { name: 'StockAnalysis: Enbridge financials, from company filings', url: 'https://stockanalysis.com/quote/tsx/ENB/financials' }, sourceName: 'StockAnalysis, from company filings' },
], shareTitle: 'Their share of the economy', intro: 'How much of the economy the biggest firms account for. Sales are not value added, and much of it is earned abroad.', bars: [
{ title: 'Who makes the business economy', year: '2022', confidence: 'computed', source: SME, note: 'Share of private sector GDP. Official figures give small firms (1 to 99 employees) 33.2% and medium firms (100 to 499) 14.0%; the rest is taken as large firms (500 or more). These limits differ from the EU ones.', segments: [
{ label: 'Large firms', value: 52.8, color: '#8c3b2e' },
{ label: 'Medium firms', value: 14.0, color: '#c98b3a' },
{ label: 'Small firms', value: 33.2, color: '#6f7a5a' },
] },
], stats: [
{ label: 'Top 5 firms', value: '13% of GDP', year: '2025', note: 'Revenue of Couche-Tard, Brookfield, Royal Bank, TD and Enbridge, about €263 billion, divided by 2025 GDP of €2.05 trillion. Company years end between December 2025 and October 2026. Sales are not value added.', confidence: 'computed', source: { name: 'Company results (see each card); GDP from World Bank', url: 'https://data.worldbank.org/indicator/NY.GDP.MKTP.CD' } },
{ label: 'Large firms', value: '53%', year: '2022', note: 'Share of private sector GDP made by firms with 500 or more employees: 100% minus the official shares of small and medium firms. The limit is not the EU one.', confidence: 'computed', source: SME },
] },
];
