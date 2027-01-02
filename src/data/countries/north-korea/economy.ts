import type { StatSection } from '../../types';
import { shared, sharedCharts } from './shared';

export const economy: StatSection[] = [
{ title: 'Treasury', stats: [
{ ...shared["GDP"], note: "North Korea publishes no national accounts. This is an outside reconstruction and very uncertain." },
{ ...shared["GDP per capita"], note: "Among the lowest in East Asia. Outside estimates differ widely." },
{ ...shared["GDP growth"], note: "Worked out in South Korea from production volumes. Trade with China and Russia has recently risen." },
{ ...shared["Unemployment"], note: "A modelled international figure. The state assigns jobs, and many households also earn from markets." },
{ label: "Inflation", value: "No comparable figure", note: "The government publishes no price index. Outside observers track market prices of rice and foreign currency.", confidence: "unavailable" },
{ label: "Exports", value: "No comparable figure", note: "No official trade figures are published. China takes most of the goods that are recorded.", confidence: "unavailable" },
{ label: "Public debt", value: "No comparable figure", note: "Not published. Old foreign loans went unpaid from the 1970s.", confidence: "unavailable" },
{ label: "Budget balance", value: "No comparable figure", note: "The assembly hears percentage changes in the budget, not sums of money.", confidence: "unavailable" },
{ label: "Credit rating", value: "Not rated", note: "No major agency rates the country, and sanctions shut it out of most finance.", confidence: "official" },
{ label: "Currency", value: "North Korean won", note: "The official exchange rate is far from the market rate, and Chinese yuan and US dollars also circulate.", confidence: "official", source: { name: "CIA World Factbook: North Korea", url: "https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/kn.json" } },
] },
{ title: 'Spending', stats: [
{ ...shared["Military spending"], note: "Not published in money. The armed forces are very large for the size of the economy." },
{ ...shared["Education spending"], note: "Not published in money. Schooling is state run and compulsory." },
{ ...shared["Health spending"], note: "Not published in money. Care is officially free, but supplies are short." },
] },
{ title: 'Industry & trade', stats: [], bars: [
{ title: 'What it makes', pie: true, year: '2025', confidence: 'estimate', source: { name: "Bank of Korea estimates for 2025, via Wikipedia: Economy of North Korea", url: "https://en.wikipedia.org/wiki/Economy_of_North_Korea" }, note: 'South Korean reconstruction of the economy. Industry covers mining, manufacturing, energy and building.', segments: [
{ label: 'Farming & fishing', value: 21.2, color: '#6f7a5a' },
{ label: 'Industry', value: 49.2, color: '#8c3b2e' },
{ label: 'Services', value: 29.6, color: '#d8cdb0' },
] },
{ title: 'What it exports', confidence: 'official', note: 'No reliable split is published. Known goods include false hair and wigs, iron alloys, tungsten ore and electricity.', segments: [] },
] },
{ title: 'Energy', stats: [
{ ...shared["Power produced"], note: "Outside estimate of electricity generated. Blackouts are common." },
{ ...shared["Power per capita"], note: "Electricity generated divided by residents." },
{ ...shared["Renewable electricity"], note: "Almost all of it from dams." },
{ ...shared["Energy use per capita"], note: "All primary energy, divided by residents." },
shared['CO2 per capita'],
{ label: "Top power source", value: "Hydro, 62.7%", year: "2024", note: "Coal supplies most of the rest, so dry or frozen months cut output.", confidence: "official", source: { name: "Our World in Data energy dataset (Ember, Energy Institute)", url: "https://github.com/owid/energy-data" } },
{ label: "Nuclear reactors", value: "None on the grid", year: "2026", note: "Reactors at the Yongbyon complex serve research and the weapons programme and supply no public power.", confidence: "estimate", source: { name: "Wikipedia: Yongbyon Nuclear Scientific Research Center", url: "https://en.wikipedia.org/wiki/Yongbyon_Nuclear_Scientific_Research_Center" } },
{ ...shared["Power imports"], note: "The grid trades next to no electricity on balance." },
], bars: [
{ ...sharedCharts['Where power comes from'], note: 'Share of electricity generated, by source.' },
] },
{ title: 'Great companies', companies: [], shareTitle: 'Their share of the economy', intro: 'Industry and trade are run by state bodies, which publish no accounts.', bars: [
{ title: 'Who makes the business economy', confidence: 'official', note: 'No official split by firm size is published.', segments: [] },
], stats: [
{ label: "Top 5 firms", value: "No comparable figure", note: "No enterprise publishes revenue.", confidence: "unavailable" },
{ label: "Large firms", value: "No comparable figure", note: "No official share of output by firm size is published.", confidence: "unavailable" },
] },
];
