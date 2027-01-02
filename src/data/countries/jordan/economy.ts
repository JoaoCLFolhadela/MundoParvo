import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const FX = 'Converted at 0.8023 dinars per euro, the 2025 average used across this atlas.';
const OWID: Source = { name: 'Our World in Data energy dataset (Ember, Energy Institute)', url: 'https://github.com/owid/energy-data' };

export const economy: StatSection[] = [
{ title: 'Treasury', stats: [
{ ...shared['GDP'], note: 'World Bank figure in euros.' },
{ ...shared['GDP per capita'], note: 'GDP divided by population, in euros.' },
{ ...shared['GDP growth'], note: 'Change in output after inflation.' },
{ ...shared['Unemployment'], note: 'International measure. Jobs are especially scarce for women and the young.' },
{ ...shared['Inflation'], note: 'Consumer prices, annual average.' },
{ ...shared['Exports'], note: 'Goods and services. This is the latest figure in the World Bank series, and an old one.' },
{ ...shared['Public debt'], note: 'IMF measure of what the government owes.' },
shared['Budget balance'],
{ label: 'Credit rating', value: 'BB−', year: '2026', note: 'S&P grade, below investment grade, with a stable outlook.', confidence: 'official', source: { name: 'Jordan Times: S&P affirms Jordan’s rating', url: 'https://jordantimes.com/news/business/sp-affirms-jordans-credit-rating-at-bb-with-a-stable-outlook' } },
{ label: 'Currency', value: 'Jordanian dinar', note: `Tied to the US dollar at a fixed rate since 1995. ${FX}`, confidence: 'official', source: { name: 'Wikipedia: Jordanian dinar', url: 'https://en.wikipedia.org/wiki/Jordanian_dinar' } },
] },
{ title: 'Spending', stats: [
{ ...shared['Military spending'], note: 'High for the region’s smaller states; foreign aid helps pay for it.' },
{ ...shared['Education spending'], note: 'Public spending.' },
{ ...shared['Health spending'], note: 'Public and private together.' },
] },
{ title: 'Industry & trade', stats: [], bars: [
{ title: 'What it makes', pie: true, year: '2025', confidence: 'computed', source: { name: 'World Bank: value added by sector', url: 'https://data.worldbank.org/indicator/NV.IND.TOTL.ZS?locations=JO' }, note: 'Shares of gross value added, rescaled from World Bank shares of GDP. Other industry is mining, energy and building.', segments: [
{ label: 'Farming & fishing', value: 6.2, color: '#6f7a5a' },
{ label: 'Manufacturing', value: 19.4, color: '#8c3b2e' },
{ label: 'Mining, energy & building', value: 11.1, color: '#a8a27a' },
{ label: 'Services', value: 63.3, color: '#d8cdb0' },
] },
{ title: 'What it exports', pie: true, year: '2024', confidence: 'computed', source: { name: 'World Bank: shares of merchandise exports', url: 'https://data.worldbank.org/indicator/TX.VAL.FOOD.ZS.UN?locations=JO' }, note: 'Goods only; services are left out. Clothing, fertilisers and phosphates are leading items.', segments: [
{ label: 'Food & drink', value: 17.6, color: '#6f7a5a' },
{ label: 'Manufactured goods', value: 72.1, color: '#4f6b7a' },
{ label: 'Oil, gas & fuels', value: 0.3, color: '#8c3b2e' },
{ label: 'Ores & metals', value: 8.5, color: '#a8a27a' },
{ label: 'Timber & raw farm goods', value: 0.3, color: '#c98b3a' },
{ label: 'Other goods', value: 1.2, color: '#d8cdb0' },
] },
] },
{ title: 'Energy', stats: [
{ ...shared['Power produced'], note: 'Electricity generated.' },
{ ...shared['Power per capita'], note: 'Electricity generated divided by residents.' },
{ ...shared['Renewable electricity'], note: 'Almost all solar and wind.' },
{ ...shared['Energy use per capita'], note: 'All primary energy (power, heating, transport and industry), divided by residents.' },
shared['CO2 per capita'],
{ label: 'Top power source', value: 'Gas, 62%', year: '2024', note: 'Solar is next with 16.6%, then oil with 13.9%.', confidence: 'official', source: OWID },
{ label: 'Nuclear reactors', value: 'None', year: '2026', note: 'Plans for a large plant were shelved; small reactors are still being studied. A research reactor runs near Irbid.', confidence: 'official', source: { name: 'Wikipedia: Nuclear power in Jordan', url: 'https://en.wikipedia.org/wiki/Nuclear_power_in_Jordan' } },
{ ...shared['Power imports'], note: 'A very small share of the electricity used.' },
], bars: [
{ ...sharedCharts['Where power comes from'], note: 'Share of electricity generated, by source.' },
] },
{ title: 'Great companies', companies: [
{ name: 'Arab Bank', initials: 'AB', color: '#1f4e8c', sector: 'Banking', figure: '€3.2 bn', figureLabel: 'total income 2025', detail: 'Banking group founded in Jerusalem in 1930, now based in Amman', note: 'Operating income of 3.6 billion US dollars for the whole group, much of it earned abroad. Converted at 1.13 US dollars per euro.', confidence: 'computed', source: { name: 'Arab Bank annual report 2025, via Wikipedia', url: 'https://en.wikipedia.org/wiki/Arab_Bank' }, sourceName: 'Wikipedia: Arab Bank' },
{ name: 'Jordan Petroleum Refinery', initials: 'JR', color: '#8c3b2e', sector: 'Oil refining and fuel', figure: '€1.8 bn', figureLabel: 'revenue 2025', detail: 'Runs the country’s only oil refinery, at Zarqa', note: 'Revenue of about 1.45 billion dinars. Converted at 0.8023 dinars per euro.', confidence: 'computed', source: { name: 'StockAnalysis: Jordan Petroleum Refinery revenue', url: 'https://stockanalysis.com/quote/ase/JOPT/revenue/' }, sourceName: 'StockAnalysis' },
{ name: 'Jordan Phosphate Mines', initials: 'PM', color: '#a8782a', sector: 'Mining and fertiliser', figure: '€1.8 bn', figureLabel: 'revenue 2025', detail: 'Mines phosphate rock and turns part of it into fertiliser', note: 'Revenue of about 1.45 billion dinars. Converted at 0.8023 dinars per euro.', confidence: 'computed', source: { name: 'StockAnalysis: Jordan Phosphate Mines revenue', url: 'https://stockanalysis.com/quote/ase/JOPH/revenue/' }, sourceName: 'StockAnalysis' },
{ name: 'Jordan Electric Power', initials: 'JE', color: '#c9a400', sector: 'Electricity supply', figure: '€1.4 bn', figureLabel: 'revenue 2025', detail: 'Supplies power to Amman and the central region', note: 'Revenue of about 1.12 billion dinars. Converted at 0.8023 dinars per euro.', confidence: 'computed', source: { name: 'StockAnalysis: Jordan Electric Power revenue', url: 'https://stockanalysis.com/quote/ase/JOEP/revenue/' }, sourceName: 'StockAnalysis' },
{ name: 'Afaq for Energy', initials: 'AE', color: '#2e7d4f', sector: 'Fuel retail', figure: '€1.3 bn', figureLabel: 'revenue 2025', detail: 'Energy company tied to the Manaseer fuel stations', note: 'Revenue of about 1.02 billion dinars. Converted at 0.8023 dinars per euro.', confidence: 'computed', source: { name: 'StockAnalysis: Afaq for Energy revenue', url: 'https://stockanalysis.com/quote/ase/MANE/revenue/' }, sourceName: 'StockAnalysis' },
], shareTitle: 'Their share of the economy', intro: 'The largest listed companies. Arab Bank leads; fuel, mining and power follow.', bars: [
{ title: 'Who makes the business economy', confidence: 'official', note: 'No comparable official split by firm size was found.', segments: [] },
], stats: [
{ label: 'Top 5 firms', value: '17% of GDP', year: '2025', note: 'Revenue of the five listed companies shown, about €9.5 billion, divided by 2025 GDP of €55 billion. Unlisted firms are not counted. Sales are not value added.', confidence: 'computed', source: { name: 'Company revenues (see each card); GDP from World Bank', url: 'https://data.worldbank.org/indicator/NY.GDP.MKTP.CD' } },
{ label: 'Large firms', value: 'No comparable figure', note: 'No official share of output by firm size on a comparable basis was found.', confidence: 'unavailable' },
] },
];
