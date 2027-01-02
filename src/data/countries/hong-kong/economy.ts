import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const FX = 'Converted at 8.81 Hong Kong dollars per euro, the 2025 average used across this atlas.';
const OWID: Source = { name: 'Our World in Data energy dataset (Ember, Energy Institute)', url: 'https://github.com/owid/energy-data' };
const WB_GVA: Source = { name: 'World Bank: value added by sector', url: 'https://data.worldbank.org/indicator/NV.IND.TOTL.ZS?locations=HK' };

export const economy: StatSection[] = [
{ title: 'Treasury', stats: [
{ ...shared['GDP'], note: 'World Bank figure in euros. Finance, trade and business services drive it.' },
{ ...shared['GDP per capita'], note: 'GDP divided by population, in euros. Incomes are very unevenly spread.' },
{ ...shared['GDP growth'], note: 'Change in output after inflation.' },
{ ...shared['Unemployment'], note: 'International measure, 2025 average.' },
{ ...shared['Inflation'], note: 'Consumer prices, annual average.' },
{ ...shared['Exports'], note: 'Goods and services. Far larger than GDP because goods pass through on their way elsewhere.' },
{ ...shared['Public debt'], note: 'Very low by world standards.' },
{ ...shared['Budget balance'], note: 'General government, as counted by the IMF.' },
{ label: 'Credit rating', value: 'AA+', year: '2025', note: 'S&P kept the grade, with a stable outlook, in May 2025.', confidence: 'official', source: { name: 'HKSAR Government: ratings affirmed by S&P and Moody’s', url: 'https://www.info.gov.hk/gia/general/202505/27/P2025052700783.htm' } },
{ label: 'Currency', value: 'Hong Kong dollar', note: `Held between 7.75 and 7.85 to the US dollar by the Monetary Authority. ${FX}`, confidence: 'official', source: { name: 'Hong Kong Monetary Authority', url: 'https://www.hkma.gov.hk/' } },
] },
{ title: 'Spending', stats: [
{ ...shared['Military spending'], note: 'China is responsible for defence and keeps a garrison here; Hong Kong has no army or defence budget.' },
{ ...shared['Education spending'], note: 'Public spending on schools and universities.' },
{ ...shared['Health spending'] },
] },
{ title: 'Industry & trade', stats: [], bars: [
{ title: 'What it makes', pie: true, year: '2025', confidence: 'computed', source: WB_GVA, note: 'Shares of gross value added, rescaled from World Bank shares of GDP. Farming is under 0.1%.', segments: [
{ label: 'Farming & fishing', value: 0.0, color: '#6f7a5a' },
{ label: 'Manufacturing', value: 1.0, color: '#8c3b2e' },
{ label: 'Mining, energy & building', value: 4.9, color: '#a8a27a' },
{ label: 'Services', value: 94.1, color: '#d8cdb0' },
] },
{ title: 'What it exports', pie: true, year: '2025', confidence: 'computed', source: { name: 'World Bank: shares of merchandise exports', url: 'https://data.worldbank.org/indicator/TX.VAL.MANF.ZS.UN?locations=HK' }, note: 'Goods only; services are left out. Much of it is re-exported from elsewhere.', segments: [
{ label: 'Manufactured goods', value: 85.7, color: '#4f6b7a' },
{ label: 'Ores & metals', value: 2.0, color: '#a8a27a' },
{ label: 'Food & drink', value: 1.3, color: '#6f7a5a' },
{ label: 'Oil, gas & fuels', value: 0.1, color: '#8c3b2e' },
{ label: 'Other goods', value: 10.9, color: '#d8cdb0' },
] },
] },
{ title: 'Energy', stats: [
{ ...shared['Power produced'], note: 'Electricity generated locally.' },
{ ...shared['Power per capita'], note: 'Electricity generated divided by residents.' },
{ ...shared['Renewable electricity'], note: 'Small amounts of solar and waste-derived gas.' },
{ ...shared['Energy use per capita'], note: 'All primary energy, divided by residents. Fuel for ships and aircraft weighs on a small hub.' },
shared['CO2 per capita'],
{ label: 'Top power source', value: 'Gas, 64.1%', year: '2024', note: 'Coal is next with 33.7%.', confidence: 'official', source: OWID },
{ label: 'Nuclear reactors', value: 'None', year: '2026', note: 'Nuclear power is bought from the Daya Bay plant across the border in Guangdong.', confidence: 'official', source: { name: 'Wikipedia: Daya Bay Nuclear Power Plant', url: 'https://en.wikipedia.org/wiki/Daya_Bay_Nuclear_Power_Plant' } },
{ ...shared['Power imports'], note: 'Bought from mainland China.' },
], bars: [
{ ...sharedCharts['Where power comes from'], note: 'Share of electricity generated locally, by source.' },
] },
{ title: 'Great companies', companies: [
{ name: 'Lenovo', initials: 'LN', color: '#c0392b', sector: 'Computers', figure: '€73.5 bn', figureLabel: 'revenue, year to March 2026', detail: 'One of the world’s largest makers of personal computers', note: 'Revenue 83.1 billion US dollars. Registered and listed in Hong Kong, with headquarters also in Beijing and the United States. Converted at 1.13 US dollars per euro.', confidence: 'computed', source: { name: 'Lenovo results release', url: 'https://www.businesswire.com/news/home/20260521007160/en/Lenovo-Group-Q4-and-Full-Year-Financial-Results-202526' }, sourceName: 'Lenovo results release' },
{ name: 'AIA', initials: 'AIA', color: '#a3123a', sector: 'Life insurance', figure: '€41.5 bn', figureLabel: 'premium income 2025', detail: 'A large life insurer working across Asia', note: 'Total weighted premium income of 46.9 billion US dollars, the insurer’s own measure. Converted at 1.13 US dollars per euro.', confidence: 'computed', source: { name: 'AIA results', url: 'https://aia.gcs-web.com/static-files/815326fc-3954-4485-8ef4-f17cc42f2623' }, sourceName: 'AIA results' },
{ name: 'CK Hutchison', initials: 'CK', color: '#1f4e8c', sector: 'Ports, shops and telecoms', figure: '€31.8 bn', figureLabel: 'revenue 2025', detail: 'Conglomerate built by Li Ka-shing', note: 'Revenue 280.0 billion Hong Kong dollars as reported, not counting its share of associates. Converted at 8.81 Hong Kong dollars per euro.', confidence: 'computed', source: { name: 'Stock Analysis', url: 'https://stockanalysis.com/quote/hkg/0001/financials' }, sourceName: 'Stock Analysis' },
{ name: 'Jardine Matheson', initials: 'JM', color: '#2f6b4f', sector: 'Conglomerate', figure: '€30.3 bn', figureLabel: 'revenue 2025', detail: 'Trading house dating from 1832', note: 'Revenue 34.2 billion US dollars. Run from Hong Kong, registered in Bermuda. Converted at 1.13 US dollars per euro.', confidence: 'computed', source: { name: 'Jardine Matheson annual report', url: 'https://ar.jardines.com/2025/PDF/Highlights.pdf' }, sourceName: 'Jardine Matheson annual report' },
{ name: 'WH Group', initials: 'WH', color: '#8c5a2e', sector: 'Pork and food', figure: '€24.8 bn', figureLabel: 'revenue 2025', detail: 'Owner of Smithfield in the United States', note: 'Revenue 28.0 billion US dollars, earned mostly abroad. Converted at 1.13 US dollars per euro.', confidence: 'computed', source: { name: 'Stock Analysis', url: 'https://stockanalysis.com/quote/hkg/0288/revenue/' }, sourceName: 'Stock Analysis' },
], shareTitle: 'Their share of the economy', intro: 'Groups run from Hong Kong; mainland firms listed there and London-based HSBC are left out. Sales are not value added, and much of them is earned abroad.', bars: [
{ title: 'Who makes the business economy', confidence: 'official', note: 'No comparable official split by firm size was found.', segments: [] },
], stats: [
{ label: 'Top 5 firms', value: '53% of GDP', year: '2025', note: 'Revenue or premiums of Lenovo, AIA, CK Hutchison, Jardine Matheson and WH Group, about €202 billion, divided by 2025 GDP of €378 billion. Sales are not value added.', confidence: 'computed', source: { name: 'Company results (see each card); GDP from World Bank', url: 'https://data.worldbank.org/indicator/NY.GDP.MKTP.CD' } },
{ label: 'Large firms', value: 'No comparable figure', note: 'No official share of output by firm size on a comparable basis was found.', confidence: 'unavailable' },
] },
];
