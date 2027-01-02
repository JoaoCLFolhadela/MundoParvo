import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const FX = 'Converted at 55.62 Egyptian pounds per euro, the 2025 average used across this atlas.';
const WB_GVA: Source = { name: 'World Bank: value added by sector', url: 'https://data.worldbank.org/indicator/NV.IND.TOTL.ZS?locations=EG' };

export const economy: StatSection[] = [
{ title: 'Treasury', stats: [
{ ...shared['GDP'], note: 'World Bank figure in euros. A weaker pound makes the economy look smaller in foreign money.' },
{ ...shared['GDP per capita'], note: 'GDP divided by population, in euros. Prices at home are low, so it buys more than it sounds.' },
{ ...shared['GDP growth'], note: 'Change in output after inflation.' },
{ ...shared['Unemployment'], note: 'International measure. Young people and women find work much less easily.' },
{ ...shared['Inflation'], note: 'Consumer prices, annual average, well down from the surge of 2023 and 2024.' },
{ ...shared['Exports'], note: 'Goods and services. Tourism and Suez Canal tolls are big earners.' },
{ ...shared['Public debt'], note: 'Interest on it takes a large part of the state budget.' },
{ ...shared['Budget balance'], note: 'The state spends more than it takes in, largely because of interest.' },
{ label: 'Credit rating', value: 'B', year: '2026', note: 'S&P, affirmed in October 2026 with a stable outlook. Well below investment grade; Fitch also rates it B.', confidence: 'official', source: { name: 'Arab News: S&P affirms Egypt', url: 'https://www.arabnews.com/business/sp-affirms-egypts-bb-ratings-as-policy-response-cushions-regional-shocks-3005740?lang=en' } },
{ label: 'Currency', value: 'Egyptian pound', note: `Lost much of its value after being let fall in 2016 and again from 2022 to 2024. Central bank deposit rate 20% (December 2026). ${FX}`, confidence: 'official', source: { name: 'Ahram Online: central bank holds rates', url: 'https://english.ahram.org.eg/News/586140.aspx' } },
] },
{ title: 'Spending', stats: [
{ ...shared['Military spending'], note: 'Official budget only. The army also runs many businesses, which are not counted.' },
{ ...shared['Education spending'], note: 'The latest figure in the world series is too old to compare.' },
shared['Health spending'],
] },
{ title: 'Industry & trade', stats: [], bars: [
{ title: 'What it makes', pie: true, year: '2025', confidence: 'computed', source: WB_GVA, note: 'Shares of gross value added, rescaled from World Bank shares of GDP. Other industry is mining, oil and gas, energy and building.', segments: [
{ label: 'Farming & fishing', value: 17.3, color: '#6f7a5a' },
{ label: 'Manufacturing', value: 15.1, color: '#8c3b2e' },
{ label: 'Mining, energy & building', value: 18.3, color: '#a8a27a' },
{ label: 'Services', value: 49.3, color: '#d8cdb0' },
] },
{ title: 'What it exports', pie: true, year: '2025', confidence: 'computed', source: { name: 'World Bank: shares of merchandise exports', url: 'https://data.worldbank.org/indicator/TX.VAL.FOOD.ZS.UN?locations=EG' }, note: 'Goods only; services such as tourism and canal tolls are left out.', segments: [
{ label: 'Manufactured goods', value: 47.8, color: '#4f6b7a' },
{ label: 'Food & drink', value: 21.6, color: '#6f7a5a' },
{ label: 'Oil, gas & fuels', value: 9.8, color: '#8c3b2e' },
{ label: 'Ores & metals', value: 5.0, color: '#a8a27a' },
{ label: 'Timber & raw farm goods', value: 1.0, color: '#c98b3a' },
{ label: 'Other goods', value: 14.8, color: '#d8cdb0' },
] },
] },
{ title: 'Energy', stats: [
{ ...shared['Power produced'], note: 'Electricity generated.' },
{ ...shared['Power per capita'], note: 'Electricity generated divided by residents.' },
{ ...shared['Renewable electricity'], note: 'The Aswan High Dam, plus growing wind and solar farms.' },
{ ...shared['Energy use per capita'], note: 'All primary energy (power, heating, transport and industry), divided by residents.' },
shared['CO2 per capita'],
{ label: 'Top power source', value: 'Gas, 79.6%', year: '2025', note: 'Oil is next, then hydro.', confidence: 'official', source: { name: 'Our World in Data energy dataset (Ember, Energy Institute)', url: 'https://github.com/owid/energy-data' } },
{ label: 'Nuclear reactors', value: 'None yet', year: '2026', note: 'Four Russian-built units are under construction at El Dabaa; the first is due to feed the grid around 2028 or 2029.', confidence: 'official', source: { name: 'Ahram Online: El Dabaa', url: 'https://english.ahram.org.eg/News/586416.aspx' } },
{ ...shared['Power imports'], note: 'Grid links run to neighbouring countries.' },
], bars: [
{ ...sharedCharts['Where power comes from'], note: 'Share of electricity generated, by source.' },
] },
{ title: 'Great companies', companies: [
{ name: 'Elsewedy Electric', initials: 'EE', color: '#b23a2e', sector: 'Cables, power and construction', figure: '€5.1 bn', figureLabel: 'revenue 2025', detail: 'Cable maker turned builder of power plants and dams', note: `Revenue 281 billion Egyptian pounds. ${FX}`, confidence: 'computed', source: { name: 'Elsewedy Electric: 2025 earnings release', url: 'https://ent.news/2026/3/771.pdf' }, sourceName: 'Company results' },
{ name: 'Orascom Construction', initials: 'OC', color: '#1f4e8c', sector: 'Engineering and building', figure: '€4.5 bn', figureLabel: 'revenue 2025', detail: 'Builds roads, metros and plants at home and abroad', note: `Revenue 5.05 billion US dollars, much of it earned abroad. ${FX}`, confidence: 'computed', source: { name: 'Orascom Construction: 2025 results', url: 'https://orascom.com/updates/orascom-construction-reports-backlog-of-usd-9-0-billion-and-net-income-of-usd-194-8-million-in-fy-2025/' }, sourceName: 'Company results' },
{ name: 'Commercial International Bank', initials: 'CIB', color: '#00549f', sector: 'Banking', figure: '€2.1 bn', figureLabel: 'revenue 2025', detail: 'The largest private bank', note: `Revenue 117 billion pounds. Bank revenue is not like sales. ${FX}`, confidence: 'computed', source: { name: 'CIB: 2025 earnings release', url: 'https://www.investegate.co.uk/announcement/rns/commercial-international-bank-egypt-sae-gdr-reg-s---cbkd/fy25-earnings-release-/9422490' }, sourceName: 'Company results' },
{ name: 'Telecom Egypt', initials: 'TE', color: '#6b3fa0', sector: 'Telephone and internet', figure: '€1.9 bn', figureLabel: 'revenue 2025', detail: 'Mostly state-owned phone company, known as WE', note: `Revenue 106.7 billion pounds. ${FX}`, confidence: 'computed', source: { name: 'Telecom Egypt: 2025 results', url: 'https://ir.te.eg/en/CorporateNews/PressRelease/235/FY-2025-Results-Telecom-Egypt-Delivers-Growth-Ahead-of-Expectations' }, sourceName: 'Company results' },
{ name: 'GB Corp', initials: 'GB', color: '#00736f', sector: 'Cars and finance', figure: '€1.4 bn', figureLabel: 'revenue 2025', detail: 'Assembles and sells cars, buses and motorbikes', note: `Revenue 80.2 billion pounds. ${FX}`, confidence: 'computed', source: { name: 'GB Corp: 2025 earnings release', url: 'https://ir.gb-corporation.com/media/earnings/releases/GB_Corp_ER_4Q25-_E_-_Final.pdf' }, sourceName: 'Company results' },
], shareTitle: 'Their share of the economy', intro: 'Five large listed firms. The state oil company and the biggest state banks are not listed and are left out.', bars: [
{ title: 'Who makes the business economy', confidence: 'official', note: 'No comparable official split by firm size was found.', segments: [] },
], stats: [
{ label: 'Top 5 firms', value: '4.6% of GDP', year: '2025', note: 'Revenue of the five listed firms here, about €15 billion, divided by 2025 GDP. Not the whole economy’s top five: large state bodies are missing. Sales are not value added.', confidence: 'estimate', source: { name: 'Company results (see each card); GDP from World Bank', url: 'https://data.worldbank.org/indicator/NY.GDP.MKTP.CD' } },
{ label: 'Large firms', value: 'No comparable figure', note: 'No official share of output by firm size on a comparable basis was found.', confidence: 'unavailable' },
] },
];
