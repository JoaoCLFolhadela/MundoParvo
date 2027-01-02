import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const FB: Source = { name: 'CIA World Factbook: Cambodia', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/cb.json' };

export const economy: StatSection[] = [
{ title: 'Treasury', stats: [
{ ...shared["GDP"], note: "World Bank figure in euros." },
{ ...shared["GDP per capita"], note: "GDP divided by population, in euros." },
{ ...shared["GDP growth"], note: "Change in output after inflation." },
{ ...shared["Unemployment"], note: "Very low by the international count, as most people without steady jobs still do some work." },
{ ...shared["Inflation"], note: "Consumer prices, annual average." },
{ ...shared["Exports"], note: "Goods and services. Clothing leads, and the United States is the largest buyer." },
{ ...shared["Public debt"], note: "International Monetary Fund measure." },
shared['Budget balance'],
{ label: "Credit rating", value: "B", year: "2026", note: "Moody’s grade B2, which is this step on the common scale, with a stable outlook. It is well below investment grade.", confidence: 'computed', source: { name: 'Moody’s, via B2B Cambodia', url: 'https://www.b2b-cambodia.com/news/moodys-maintains-cambodias-b2-rating-says-outlook-stable' } },
{ label: "Currency", value: "Riel", note: "The US dollar is also used widely, above all for larger payments. Converted at about 4,600 riel, or 1.13 US dollars, per euro.", confidence: 'official', source: FB },
] },
{ title: 'Spending', stats: [
{ ...shared["Military spending"], note: "A law signed in May 2026 makes two years of service compulsory for young men." },
{ ...shared["Education spending"], note: "Public spending." },
shared['Health spending'],
] },
{ title: 'Industry & trade', stats: [], bars: [
{ title: 'What it makes', pie: true, year: '2024', confidence: 'computed', source: FB, note: 'Shares of the three main sectors, rescaled to add to 100. Industry covers factories, building, mining and power.', segments: [
{ label: 'Farming & fishing', value: 17.7, color: '#6f7a5a' },
{ label: 'Industry & building', value: 44.5, color: '#8c3b2e' },
{ label: 'Services', value: 37.8, color: '#d8cdb0' },
] },
{ title: 'What it exports', confidence: 'official', note: 'No current official split was found. The leading goods are clothing, electronic parts, travel bags, footwear and gold.', segments: [] },
] },
{ title: 'Energy', stats: [
{ ...shared["Power produced"], note: "Electricity generated." },
{ ...shared["Power per capita"], note: "Electricity generated divided by residents." },
{ ...shared["Renewable electricity"], note: "Mostly hydro dams, with fast-growing solar." },
{ ...shared["Energy use per capita"], note: "All primary energy (power, heating, transport and industry), divided by residents." },
shared['CO2 per capita'],
{ label: "Top power source", value: "Coal, 56.6%", year: "2025", note: "Hydro is next with 29.9%, then solar with 10.6%.", confidence: 'official', source: { name: 'Our World in Data energy dataset (Ember, Energy Institute)', url: 'https://github.com/owid/energy-data' } },
{ label: "Nuclear reactors", value: "None", year: "2026", note: "The country has no nuclear power station.", confidence: 'official', source: { name: 'Our World in Data energy dataset (Ember, Energy Institute)', url: 'https://github.com/owid/energy-data' } },
{ ...shared["Power imports"], note: "Bought from neighbouring countries." },
], bars: [
{ ...sharedCharts['Where power comes from'], note: 'Share of electricity generated, by source.' },
] },
{ title: 'Great companies', companies: [
{ name: 'NagaCorp', initials: 'NC', color: '#8c6b1f', sector: 'Casino and hotels', figure: '€612 m', figureLabel: 'gaming revenue 2025', detail: 'Runs the NagaWorld casino resort in Phnom Penh', note: 'Gross gaming revenue of 691.6 million US dollars; hotel and other income is not counted. Converted at 1.13 US dollars per euro.', confidence: 'computed', source: { name: 'AGBrief: NagaCorp 2025 results', url: 'https://agbrief.com/intel/deep-dive/23/03/2026/nagacorp-fy25-ggr-boosted-by-vip-and-premium-mass-play-to-691-6m/' }, sourceName: 'AGBrief' },
], shareTitle: 'Their share of the economy', intro: 'Banks, state utilities and the NagaWorld casino are among the big names. Only revenue that could be confirmed is listed.', bars: [
{ title: 'Who makes the business economy', confidence: 'official', note: 'No comparable official split by firm size was found.', segments: [] },
], stats: [
{ label: "Top 5 firms", value: "No comparable figure", note: "Yearly revenues for five firms could not be confirmed.", confidence: 'unavailable' },
{ label: "Large firms", value: "No comparable figure", note: "No official share of output by firm size on a comparable basis was found.", confidence: 'unavailable' },
] },
];
