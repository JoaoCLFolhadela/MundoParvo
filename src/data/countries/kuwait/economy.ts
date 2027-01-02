import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const FB: Source = { name: 'CIA World Factbook: Kuwait', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/ku.json' };
const FX = 'Converted at 0.347 dinars per euro, the 2025 average.';

export const economy: StatSection[] = [
{ title: 'Treasury', stats: [
{ ...shared['GDP'], note: 'World Bank figure in euros. Oil is the mainstay.' },
{ ...shared['GDP per capita'], note: 'GDP divided by everyone living there, foreign workers included.' },
{ ...shared['GDP growth'], note: 'Change in output after inflation.' },
{ ...shared['Unemployment'], note: 'International measure. Most foreigners live there on work permits.' },
{ ...shared['Inflation'], note: 'Consumer prices, annual average.' },
{ ...shared['Exports'], note: 'Goods and services, mostly oil.' },
{ ...shared['Public debt'], note: 'Government debt as a share of the economy.' },
{ ...shared['Budget balance'], note: 'The IMF counts investment income, so it differs from the government’s own budget, which shows a deficit.' },
{ label: 'Credit rating', value: 'AA−', year: '2025', note: 'S&P long-term grade, raised from A+ in November 2025, outlook stable.', confidence: 'official', source: { name: 'Asharq Al-Awsat: S&P raises Kuwait’s rating', url: 'https://english.aawsat.com/node/5211640' } },
{ label: 'Currency', value: 'Dinar', note: `Tied to a basket of foreign currencies, and one of the highest-valued money units in the world. ${FX}`, confidence: 'computed', source: { name: 'Wikipedia: Kuwaiti dinar', url: 'https://en.wikipedia.org/wiki/Kuwaiti_dinar' } },
] },
{ title: 'Spending', stats: [
{ ...shared['Military spending'], note: 'High by world standards.' },
{ ...shared['Education spending'], note: 'Public spending on education.' },
shared['Health spending'],
] },
{ title: 'Industry & trade', stats: [], bars: [
{ title: 'What it makes', pie: true, year: '2024', confidence: 'computed', source: FB, note: 'Sector shares of GDP, rescaled to add to 100. Industry includes oil.', segments: [
{ label: 'Farming & fishing', value: 0.4, color: '#6f7a5a' },
{ label: 'Industry, oil & building', value: 50.3, color: '#a8a27a' },
{ label: 'Services', value: 49.3, color: '#d8cdb0' },
] },
{ title: 'What it exports', confidence: 'official', source: FB, note: 'No recent split by value was found. Crude oil, refined fuels, gas and plastics are the main goods.', segments: [] },
] },
{ title: 'Energy', stats: [
{ ...shared['Power produced'], note: 'Electricity generated.' },
{ ...shared['Power per capita'], note: 'Electricity generated divided by residents. Cooling and desalting seawater use much of it.' },
{ ...shared['Renewable electricity'], note: 'Mostly wind.' },
{ ...shared['Energy use per capita'], note: 'All primary energy, including the oil industry, divided by residents.' },
shared['CO2 per capita'],
{ label: 'Top power source', value: 'Gas, 62%', year: '2025', note: 'Oil supplies most of the rest.', confidence: 'official', source: { name: 'Our World in Data energy dataset (Ember, Energy Institute)', url: 'https://github.com/owid/energy-data' } },
{ label: 'Nuclear reactors', value: 'None', year: '2026', note: 'No nuclear power station.', confidence: 'official', source: { name: 'Wikipedia: Energy in Kuwait', url: 'https://en.wikipedia.org/wiki/Energy_in_Kuwait' } },
{ ...shared['Power imports'], note: 'Linked to the grid of its Gulf neighbours.' },
], bars: [
{ ...sharedCharts['Where power comes from'], note: 'Share of electricity generated, by source.' },
] },
{ title: 'Great companies', companies: [
{ name: 'Zain Group', initials: 'ZN', color: '#3b2a6b', sector: 'Telecoms', figure: '€6.6 bn', figureLabel: 'revenue 2025', detail: 'Mobile operator across the Middle East and Africa', note: 'Revenue 7.44 billion US dollars. Converted at 1.13 US dollars per euro.', confidence: 'computed', source: { name: 'TradeArabia: Zain Group 2025 results', url: 'https://www.tradearabia.com/News/389407/Zain-Group-revenue-hits-%247.44bn-for-2025-net-income-doubles-to-%24777m' }, sourceName: 'TradeArabia' },
{ name: 'National Bank of Kuwait', initials: 'NB', color: '#1f4e8c', sector: 'Banking', figure: '€3.7 bn', figureLabel: 'net operating income 2025', detail: 'The oldest bank in the country, founded in 1952', note: 'About 4.2 billion US dollars. Bank income is not like sales.', confidence: 'computed', source: { name: 'Zawya: NBK results for 2025', url: 'https://www.zawya.com/en/press-release/companies-news/nbk-posts-strong-net-profits-of-kd-5756-million-in-fy2025-txz0g2lz' }, sourceName: 'Zawya' },
{ name: 'Kuwait Finance House', initials: 'KF', color: '#1f7a4d', sector: 'Islamic banking', figure: '€3.5 bn', figureLabel: 'net operating income 2025', detail: 'One of the largest Islamic banks in the world', note: `About 1.2 billion dinars. Bank income is not like sales. ${FX}`, confidence: 'computed', source: { name: 'Kuwait Finance House: results for 2025', url: 'https://www.kfh.com/en/home/Personal/news/2026/KFH-Net-Profit-for-the-Year-2025.html' }, sourceName: 'Kuwait Finance House' },
{ name: 'Jazeera Airways', initials: 'JZ', color: '#1a6fb0', sector: 'Airline', figure: '€629 m', figureLabel: 'operating revenue 2025', detail: 'Low-fare airline based in Kuwait City', note: `Revenue 218.1 million dinars. ${FX}`, confidence: 'computed', source: { name: 'Al Bawaba: Jazeera Airways results for 2025', url: 'https://www.albawaba.com/business/pr/jazeera-airways-reports-record-profit-kd-1621836' }, sourceName: 'Al Bawaba' },
], shareTitle: 'Their share of the economy', intro: 'The state oil company, Kuwait Petroleum Corporation, is by far the biggest firm but is left out because its yearly revenue could not be confirmed.', bars: [
{ title: 'Who makes the business economy', confidence: 'official', note: 'No comparable official split by firm size was found.', segments: [] },
], stats: [
{ label: 'Top 5 firms', value: 'No comparable figure', note: 'Without the state oil company’s revenue, a total would mislead.', confidence: 'unavailable' },
{ label: 'Large firms', value: 'No comparable figure', note: 'No official share of output by firm size on a comparable basis was found.', confidence: 'unavailable' },
] },
];
