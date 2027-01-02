import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const OWID: Source = { name: 'Our World in Data energy dataset (Ember, Energy Institute)', url: 'https://github.com/owid/energy-data' };

export const economy: StatSection[] = [
{ title: 'Treasury', stats: [
{ ...shared['GDP'], note: 'World Bank figure in euros. The economy shrank sharply after the financial collapse of 2019.' },
{ ...shared['GDP per capita'], note: 'GDP divided by population, in euros.' },
{ ...shared['GDP growth'], note: 'Change in output after inflation.' },
{ ...shared['Unemployment'], note: 'International measure, modelled.' },
{ ...shared['Inflation'], note: 'Consumer prices, annual average. Far lower than during the currency collapse.' },
{ ...shared['Exports'], note: 'Goods and services.' },
{ ...shared['Public debt'], note: 'The state defaulted on its foreign bonds in 2020.' },
shared['Budget balance'],
{ label: 'Credit rating', value: 'D', year: '2026', note: 'S&P marks the foreign-currency debt as in selective default. It raised the local-currency rating to CCC in February 2026.', confidence: 'official', source: { name: 'Asharq Al-Awsat: S&P rating, 2026', url: 'https://english.aawsat.com/business/5176031-sp-upgrades-lebanon%E2%80%99s-local-credit-rating-keeps-foreign-debt-default' } },
{ label: 'Currency', value: 'Lebanese pound', note: 'Lost almost all its value after 2019. Held at about 89,500 to the US dollar since 2024, about 101,000 to the euro. US dollars are widely used.', confidence: 'official', source: { name: 'CIA World Factbook: Lebanon', url: 'https://www.cia.gov/the-world-factbook/countries/lebanon/' } },
] },
{ title: 'Spending', stats: [
{ ...shared['Military spending'], note: 'The army also relies on foreign aid.' },
{ ...shared['Education spending'], note: 'Public spending. Many children attend private schools.' },
{ ...shared['Health spending'], note: 'Public and private together. Most hospitals are private.' },
] },
{ title: 'Industry & trade', stats: [], bars: [
{ title: 'What it makes', pie: true, year: '2025', confidence: 'computed', source: { name: 'World Bank: value added by sector', url: 'https://data.worldbank.org/indicator/NV.IND.TOTL.ZS?locations=LB' }, note: 'Shares of gross value added, rescaled from World Bank shares of GDP. The figures for industry are unusually low and uncertain.', segments: [
{ label: 'Farming & fishing', value: 4.4, color: '#6f7a5a' },
{ label: 'Industry & building', value: 2.3, color: '#8c3b2e' },
{ label: 'Services', value: 93.3, color: '#d8cdb0' },
] },
{ title: 'What it exports', pie: true, year: '2024', confidence: 'computed', source: { name: 'World Bank: shares of merchandise exports', url: 'https://data.worldbank.org/indicator/TX.VAL.FOOD.ZS.UN?locations=LB' }, note: 'Goods only; services are left out.', segments: [
{ label: 'Manufactured goods', value: 55.6, color: '#4f6b7a' },
{ label: 'Food & drink', value: 19.1, color: '#6f7a5a' },
{ label: 'Ores & metals', value: 9.3, color: '#a8a27a' },
{ label: 'Oil, gas & fuels', value: 7.7, color: '#8c3b2e' },
{ label: 'Timber & raw farm goods', value: 0.5, color: '#c98b3a' },
{ label: 'Other goods', value: 7.8, color: '#d8cdb0' },
] },
] },
{ title: 'Energy', stats: [
{ ...shared['Power produced'], note: 'Electricity counted in national figures. Many private neighbourhood generators fill long cuts.' },
{ ...shared['Power per capita'], note: 'Electricity generated divided by residents.' },
{ ...shared['Renewable electricity'], note: 'Mostly solar, which spread quickly during the fuel crisis, and hydro.' },
{ ...shared['Energy use per capita'], note: 'All primary energy (power, heating, transport and industry), divided by residents.' },
shared['CO2 per capita'],
{ label: 'Top power source', value: 'Oil, 56.2%', year: '2024', note: 'Solar is next with 30%, then hydro with 13.1%.', confidence: 'official', source: OWID },
{ label: 'Nuclear reactors', value: 'None', year: '2026', note: 'Lebanon has no nuclear power plant.', confidence: 'official', source: OWID },
{ ...shared['Power imports'], note: 'Net imports of electricity.' },
], bars: [
{ ...sharedCharts['Where power comes from'], note: 'Share of electricity generated, by source.' },
] },
{ title: 'Great companies', companies: [], shareTitle: 'Their share of the economy', intro: 'No ranking of large firms is given: the main companies do not publish comparable yearly revenue.', bars: [
{ title: 'Who makes the business economy', confidence: 'official', note: 'No comparable official split by firm size was found.', segments: [] },
], stats: [
{ label: 'Top 5 firms', value: 'No comparable figure', note: 'Too few large firms publish their revenue.', confidence: 'unavailable' },
{ label: 'Large firms', value: 'No comparable figure', note: 'No official share of output by firm size was found.', confidence: 'unavailable' },
] },
];
