import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const FX = 'Converted at 1,468.93 dinars per euro, the 2025 average used across this atlas.';
const OWID: Source = { name: 'Our World in Data energy dataset (Ember, Energy Institute)', url: 'https://github.com/owid/energy-data' };

export const economy: StatSection[] = [
{ title: 'Treasury', stats: [
{ ...shared['GDP'], note: 'World Bank figure in euros. Oil drives most of it.' },
{ ...shared['GDP per capita'], note: 'GDP divided by population, in euros.' },
{ ...shared['GDP growth'], note: 'Change in output after inflation. Oil output sets the pace.' },
{ ...shared['Unemployment'], note: 'International modelled measure. Young people and women are hit hardest.' },
{ ...shared['Inflation'], note: 'Consumer prices, annual average.' },
{ ...shared['Exports'], note: 'Goods and services, nearly all crude oil.' },
{ ...shared['Public debt'], note: 'IMF figure for general government.' },
{ ...shared['Budget balance'], note: 'Spending ran ahead of revenue.' },
{ label: 'Credit rating', value: 'B−', year: '2026', note: 'S&P, well below investment grade, with a negative outlook.', confidence: 'official', source: { name: 'S&P Global Ratings, via Zawya', url: 'https://www.zawya.com/en/world/middle-east/s-and-p-affirms-iraq-at-b-b-removes-creditwatch-negative-amid-regional-conflict-nf4gc027' } },
{ label: 'Currency', value: 'Iraqi dinar', note: `Held close to 1,300 dinars per US dollar by the central bank. ${FX}`, confidence: 'official', source: { name: 'World Bank: official exchange rate', url: 'https://data.worldbank.org/indicator/PA.NUS.FCRF?locations=IQ' } },
] },
{ title: 'Spending', stats: [
{ ...shared['Military spending'], note: 'Army, police-style security forces and others are funded from the state budget.' },
{ ...shared['Education spending'], note: 'No recent figure; the last one in the world series is decades old.' },
{ ...shared['Health spending'], note: 'Public and private together.' },
] },
{ title: 'Industry & trade', stats: [], bars: [
{ title: 'What it makes', pie: true, year: '2025', confidence: 'computed', source: { name: 'World Bank: value added by sector', url: 'https://data.worldbank.org/indicator/NV.IND.TOTL.ZS?locations=IQ' }, note: 'World Bank shares of GDP, rescaled to add to 100. Other industry is mostly oil, with energy and building.', segments: [
{ label: 'Farming & fishing', value: 3.4, color: '#6f7a5a' },
{ label: 'Manufacturing', value: 4.0, color: '#8c3b2e' },
{ label: 'Mining, energy & building', value: 40.9, color: '#a8a27a' },
{ label: 'Services', value: 51.7, color: '#d8cdb0' },
] },
{ title: 'What it exports', pie: true, year: '2024', confidence: 'computed', source: { name: 'World Bank: shares of merchandise exports', url: 'https://data.worldbank.org/indicator/TX.VAL.FUEL.ZS.UN?locations=IQ' }, note: 'Goods only; services are left out.', segments: [
{ label: 'Oil, gas & fuels', value: 99.0, color: '#8c3b2e' },
{ label: 'Food & drink', value: 0.5, color: '#6f7a5a' },
{ label: 'Manufactured goods', value: 0.4, color: '#4f6b7a' },
{ label: 'Other goods', value: 0.1, color: '#d8cdb0' },
] },
] },
{ title: 'Energy', stats: [
{ ...shared['Power produced'], note: 'Electricity generated. Summer power cuts remain common.' },
{ ...shared['Power per capita'], note: 'Electricity generated divided by residents.' },
{ ...shared['Renewable electricity'], note: 'Mostly hydro dams, with a little solar.' },
{ ...shared['Energy use per capita'], note: 'All primary energy (power, heating, transport and industry), divided by residents.' },
shared['CO2 per capita'],
{ label: 'Top power source', value: 'Gas, 53%', year: '2024', note: 'Oil is close behind with 45%.', confidence: 'official', source: OWID },
{ label: 'Nuclear reactors', value: 'None', year: '2026', note: 'The Osirak reactor was destroyed by an air strike in 1981 before it ran.', confidence: 'official', source: { name: 'Wikipedia: Nuclear program of Iraq', url: 'https://en.wikipedia.org/wiki/Iraqi_nuclear_program' } },
{ ...shared['Power imports'], note: 'Bought from neighbours; Iraq also imports gas from Iran to run its plants.' },
], bars: [
{ ...sharedCharts['Where power comes from'], note: 'Share of electricity generated, by source.' },
] },
{ title: 'Great companies', companies: [
{ name: 'SOMO', initials: 'SM', color: '#3a2f24', sector: 'Oil exports', figure: '€61.4 bn', figureLabel: 'crude sales, March to December 2025', detail: 'The state firm that sells Iraq’s crude abroad', note: 'Ten months of export sales, 69.4 billion US dollars; the money goes to the state. Converted at 1.13 US dollars per euro.', confidence: 'computed', source: { name: 'Shafaq News: SOMO export figures', url: 'https://shafaq.com/en/Economy/Iraq-ships-1-2B-oil-barrels-in-2025' }, sourceName: 'SOMO, via Shafaq News' },
{ name: 'Asiacell', initials: 'AC', color: '#b23a2e', sector: 'Mobile telephony', figure: '€1.36 bn', figureLabel: 'revenue 2025', detail: 'Mobile operator based in Sulaymaniyah, controlled by Qatar’s Ooredoo', note: 'Revenue 5,583 million Qatari riyals. Converted at 3.64 riyals per US dollar and 1.13 dollars per euro.', confidence: 'computed', source: { name: 'TelecomLead: Ooredoo results 2025', url: 'https://telecomlead.com/telecom-services/ooredoo-reports-4-revenue-growth-in-2025-as-rise-strategy-targets-digital-infrastructure-expansion-124485' }, sourceName: 'Ooredoo, via TelecomLead' },
{ name: 'Zain Iraq', initials: 'ZN', color: '#6b3fa0', sector: 'Mobile telephony', figure: '€1.14 bn', figureLabel: 'revenue 2025', detail: 'Mobile operator majority owned by Kuwait’s Zain group', note: 'Revenue 1,292 million US dollars. Converted at 1.13 dollars per euro.', confidence: 'computed', source: { name: 'Zain: 2025 highlights', url: 'https://zain.com/SR2025/wp-content/uploads/2026/05/06-2025-Highlights.pdf' }, sourceName: 'Zain Group' },
{ name: 'National Bank of Iraq', initials: 'NB', color: '#1f5a7a', sector: 'Banking', figure: '€375 M', figureLabel: 'operating income 2025', detail: 'Private bank majority owned by Jordan’s Capital Bank', note: `Total operating income 551 billion dinars; bank income is not like sales. ${FX}`, confidence: 'computed', source: { name: 'National Bank of Iraq: annual report 2025', url: 'https://www.nbi.iq/-/media/pdfs/fin---reports-2025/annual-report-2025-final-mini/annual-report-english-version-2025-final-mini_compressed.ashx' }, sourceName: 'Annual report' },
{ name: 'Baghdad Soft Drinks', initials: 'BS', color: '#2f6b4a', sector: 'Drinks', figure: 'Not published', figureLabel: 'no checked revenue', detail: 'Bottler listed on the Iraq Stock Exchange', confidence: 'estimate', source: { name: 'Iraqi Securities Commission', url: 'https://www.isc.gov.iq/' }, sourceName: 'Iraqi Securities Commission' },
], shareTitle: 'Their share of the economy', intro: 'Big names, not a ranking: many state firms, above all in oil, publish no comparable accounts.', bars: [
{ title: 'Who makes the business economy', confidence: 'official', note: 'No comparable official split by firm size was found.', segments: [] },
], stats: [
{ label: 'Top 5 firms', value: 'No comparable figure', note: 'No complete list of company revenues is published, so the five largest cannot be ranked.', confidence: 'official' },
{ label: 'Large firms', value: 'No comparable figure', note: 'No official share of output by firm size on a comparable basis was found.', confidence: 'official' },
] },
];
