import type { StatSection } from '../../types';
import { shared, sharedCharts } from './shared';

export const economy: StatSection[] = [
{ title: 'Treasury', stats: [
{ ...shared['GDP'], note: 'World Bank figure in euros. Inflation and the exchange rate make euro figures swing from year to year.' },
{ ...shared['GDP per capita'], note: 'GDP divided by population, in euros. The west is far richer than the southeast.' },
{ ...shared['GDP growth'], note: 'Change in output after inflation.' },
{ ...shared['Unemployment'], note: 'International measure, yearly average.' },
{ ...shared['Inflation'], note: 'Consumer prices, annual average.' },
{ ...shared['Exports'], note: 'Goods and services. Germany is the largest buyer of Turkish goods.' },
{ ...shared['Public debt'], note: 'Gross general government debt as measured by the IMF.' },
shared['Budget balance'],
{ label: 'Credit rating', value: 'BB−', year: '2026', note: 'Fitch’s grade, three steps below investment grade. Affirmed with a stable outlook in July 2026.', confidence: 'official', source: { name: 'Hürriyet Daily News: Fitch affirms BB- rating', url: 'https://www.hurriyetdailynews.com/fitch-affirms-turkiyes-bb-rating-with-stable-outlook-224514' } },
{ label: 'Currency', value: 'Turkish lira', note: 'Six zeros were cut from the old lira in 2005. Key interest rate 36% (December 2026). Converted at 44.58 lira per euro, the 2025 average used across this atlas; the lira has weakened since.', confidence: 'official', source: { name: 'Turkish Minute: central bank holds rate at 36%', url: 'https://www.turkishminute.com/2026/12/10/turkeys-central-bank-holds-key-interest-rate-at-36-percent/' } }
] },
{ title: 'Spending', stats: [
{ ...shared['Military spending'], note: 'Turkey has one of the largest armies in NATO and a fast-growing arms industry.' },
{ ...shared['Education spending'], note: 'Public spending on schools and universities.' },
{ ...shared['Health spending'], note: 'Public and private together. Most people are covered by a general health insurance.' }
] },
{ title: 'Industry & trade', stats: [

], bars: [
{ title: 'What it makes', pie: true, year: '2025', confidence: 'computed', source: { name: 'World Bank (NV.IND.TOTL.ZS)', url: 'https://data.worldbank.org/indicator/NV.IND.TOTL.ZS?locations=TR' }, note: 'Shares of gross value added, rescaled from World Bank shares of GDP. Other industry is mining, energy and building.', segments: [
{ label: 'Farming & fishing', value: 5.9, color: '#6f7a5a' },
{ label: 'Manufacturing', value: 17.6, color: '#8c3b2e' },
{ label: 'Mining, energy & building', value: 9.9, color: '#a8a27a' },
{ label: 'Services', value: 66.6, color: '#d8cdb0' }
] },
{ title: 'What it exports', pie: true, year: '2025', confidence: 'computed', source: { name: 'World Bank (TX.VAL.MANF.ZS.UN)', url: 'https://data.worldbank.org/indicator/TX.VAL.MANF.ZS.UN?locations=TR' }, note: 'Goods only; services such as tourism are left out.', segments: [
{ label: 'Manufactured goods', value: 74.5, color: '#4f6b7a' },
{ label: 'Food & drink', value: 11.8, color: '#6f7a5a' },
{ label: 'Oil, gas & fuels', value: 5.4, color: '#8c3b2e' },
{ label: 'Ores & metals', value: 4.6, color: '#a8a27a' },
{ label: 'Raw farm goods', value: 0.6, color: '#c98b3a' },
{ label: 'Other goods', value: 3.1, color: '#d8cdb0' }
] }
] },
{ title: 'Energy', stats: [
{ ...shared['Power produced'], note: 'Electricity generated.' },
{ ...shared['Power per capita'], note: 'Electricity generated divided by residents.' },
{ ...shared['Renewable electricity'], note: 'Hydro, wind, solar and others.' },
{ ...shared['Energy use per capita'], note: 'All primary energy (power, heating, transport and industry), divided by residents.' },
shared['CO2 per capita'],
{ label: 'Top power source', value: 'Coal, 35.6%', year: '2024', note: 'Hydro is next with 21.9%, then gas with 18.5%.', confidence: 'official', source: { name: 'Our World in Data energy dataset (Ember, Energy Institute)', url: 'https://github.com/owid/energy-data' } },
{ label: 'Nuclear reactors', value: 'None running yet', year: '2026', note: 'Four Russian-built reactors are under construction at Akkuyu on the south coast.', confidence: 'official', source: { name: 'Wikipedia: Akkuyu Nuclear Power Plant', url: 'https://en.wikipedia.org/wiki/Akkuyu_Nuclear_Power_Plant' } },
{ ...shared['Power imports'], note: 'Electricity bought and sold abroad roughly cancels out and is tiny beside home output.' }
], bars: [
{ ...sharedCharts['Where power comes from'], note: 'Share of electricity generated, by source.' }
] },
{ title: 'Great companies', companies: [
{ name: 'Koç Holding', initials: 'KH', color: '#b23a2e', sector: 'Industry, energy, banking', figure: '€61.8 bn', figureLabel: 'revenue 2025', detail: 'Family-controlled group behind refiner Tüpraş, carmaker Ford Otosan and Yapı Kredi bank', note: 'Revenue of 2,757 billion lira including finance businesses, restated for inflation. Converted at 44.58 lira per euro, the 2025 average used across this atlas; the lira has weakened since.', confidence: 'computed', source: { name: 'MarketScreener: Koç Holding 2025 results', url: 'https://www.marketscreener.com/news/koc-holding-a-s-reports-earnings-results-for-the-full-year-ended-december-31-2025-ce7e5ad2db8efe27' }, sourceName: 'MarketScreener' },
{ name: 'Sabancı Holding', initials: 'SA', color: '#1f4e8c', sector: 'Banking, energy, cement', figure: '€36.4 bn', figureLabel: 'combined revenue 2025', detail: 'Family group that owns Akbank and energy and building firms', note: 'Combined revenue of about 1,624 billion lira, including bank income, so not like sales. Converted at 44.58 lira per euro, the 2025 average used across this atlas; the lira has weakened since.', confidence: 'estimate', source: { name: 'Habertürk: Sabancı 2025 results', url: 'https://www.haberturk.com/sabanci-holding-ten-16-trilyon-lira-gelir-3867192-ekonomi' }, sourceName: 'Habertürk' },
{ name: 'Turkish Airlines', initials: 'TA', color: '#c8102e', sector: 'Aviation', figure: '€21.3 bn', figureLabel: 'revenue 2025', detail: 'Flies to more countries than any other airline', note: 'Revenue 24.1 billion US dollars. Converted at 1.13 US dollars per euro.', confidence: 'computed', source: { name: 'AGBI: Turkish Airlines 2025', url: 'https://www.agbi.com/aviation/2026/03/turkish-airlines-revenue-hits-24bn-with-passenger-growth/' }, sourceName: 'AGBI' },
{ name: 'BİM', initials: 'BM', color: '#d9232e', sector: 'Discount shops', figure: '€16.2 bn', figureLabel: 'net sales 2025', detail: 'Chain of small discount grocery shops', note: 'Net sales of 721 billion lira, restated for inflation. Converted at 44.58 lira per euro, the 2025 average used across this atlas; the lira has weakened since.', confidence: 'computed', source: { name: 'BİM 2025 results', url: 'https://english.bim.com.tr/investorPresentations/2025/BIM%204Q25%20Results%20Presentation.pdf' }, sourceName: 'BİM' },
{ name: 'Migros', initials: 'MG', color: '#f58220', sector: 'Supermarkets', figure: '€9.3 bn', figureLabel: 'revenue 2025', detail: 'One of the oldest and largest supermarket chains', note: 'Revenue of 412.8 billion lira. Converted at 44.58 lira per euro, the 2025 average used across this atlas; the lira has weakened since.', confidence: 'computed', source: { name: 'Migros: 2025 message of the CEO', url: 'https://migroskurumsal.com/sustainabilityfiles/pdf/2025-message-of-the-ceo.pdf' }, sourceName: 'Migros' }
], shareTitle: 'Their share of the economy', intro: 'How much of the economy the biggest firms account for. Sales are not value added.', bars: [
{ title: 'Who makes the business economy', confidence: 'official', note: 'No comparable official split by firm size was found.', segments: [

] }
], stats: [
{ label: 'Top 5 firms', value: '10% of GDP', year: '2025', note: 'Revenue of the five firms shown, about €145 billion, divided by 2025 GDP of €1.42 trillion. The five were picked from large listed groups, not from a full ranking, so some other firms may be larger.', confidence: 'estimate', source: { name: 'Company results (see each card); GDP from World Bank', url: 'https://data.worldbank.org/indicator/NY.GDP.MKTP.CD' } },
{ label: 'Large firms', value: 'No comparable figure', note: 'No official share of output by firm size on a comparable basis was found.', confidence: 'unavailable' }
] }
];
