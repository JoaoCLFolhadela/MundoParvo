import type { StatSection, Source, Company } from '../../types';
import { shared, sharedCharts } from './shared';

const FX = 'Converted at 4,071 shillings per euro, the 2025 average.';
const WB_GVA: Source = { name: 'World Bank: value added by sector', url: 'https://data.worldbank.org/indicator/NV.IND.TOTL.ZS?locations=UG' };

const company = (name: string, initials: string, color: string, sector: string, figure: string, figureLabel: string, detail: string, note: string, src: string, url: string): Company =>
  ({ name, initials, color, sector, figure, figureLabel, detail, note: `${note} ${FX}`, confidence: 'computed', source: { name: src, url }, sourceName: src });

export const economy: StatSection[] = [
{ title: 'Treasury', stats: [
{ ...shared['GDP'], note: 'World Bank figure in euros.' },
{ ...shared['GDP per capita'], note: 'GDP divided by population. Kampala is far richer than the north and east.' },
{ ...shared['GDP growth'], note: 'Change in output after inflation.' },
{ ...shared['Unemployment'], note: 'International measure. Most people work on family farms or informally.' },
{ ...shared['Inflation'], note: 'Consumer prices, annual average.' },
{ ...shared['Exports'], note: 'Goods and services. Gold and coffee lead.' },
{ ...shared['Public debt'], note: 'IMF figure for the whole of government.' },
{ ...shared['Budget balance'], note: 'The government spends more than it takes in.' },
{ label: 'Credit rating', value: 'B−', year: '2026', note: 'S&P rating, with a stable outlook, as of November 2026. Well below investment grade.', confidence: 'official', source: { name: 'S&P Global Ratings, via Trading Economics', url: 'https://tradingeconomics.com/uganda/rating' } },
{ label: 'Currency', value: 'Ugandan shilling', note: FX, confidence: 'official', source: { name: 'World Bank: official exchange rate', url: 'https://data.worldbank.org/indicator/PA.NUS.FCRF?locations=UG' } },
] },
{ title: 'Spending', stats: [
{ ...shared['Military spending'], note: 'Ugandan troops also serve abroad, notably in Somalia.' },
{ ...shared['Education spending'], note: 'Public spending. Free primary schooling began in 1997.' },
{ ...shared['Health spending'] },
] },
{ title: 'Industry & trade', stats: [], bars: [
{ title: 'What it makes', pie: true, year: '2025', confidence: 'computed', source: WB_GVA, note: 'Shares of gross value added, rescaled from World Bank shares of GDP. Other industry is mining, energy, water and building.', segments: [
{ label: 'Farming & fishing', value: 28.2, color: '#6f7a5a' },
{ label: 'Manufacturing', value: 15.6, color: '#8c3b2e' },
{ label: 'Mining, energy & building', value: 10.6, color: '#a8a27a' },
{ label: 'Services', value: 45.6, color: '#d8cdb0' },
] },
{ title: 'What it exports', pie: true, year: '2025', confidence: 'computed', source: { name: 'World Bank: shares of merchandise exports', url: 'https://data.worldbank.org/indicator/TX.VAL.FOOD.ZS.UN?locations=UG' }, note: 'Goods only; services are left out. Food includes coffee, fish and tea. Gold makes up most of the rest.', segments: [
{ label: 'Food & drink', value: 36.5, color: '#6f7a5a' },
{ label: 'Manufactured goods', value: 10.9, color: '#4f6b7a' },
{ label: 'Oil, gas & fuels', value: 1.5, color: '#8c3b2e' },
{ label: 'Ores & metals', value: 0.3, color: '#a8a27a' },
{ label: 'Timber & raw farm goods', value: 0.8, color: '#c98b3a' },
{ label: 'Gold & other goods', value: 50.0, color: '#d8cdb0' },
] },
] },
{ title: 'Energy', stats: [
{ ...shared['Power produced'], note: 'Electricity generated.' },
{ ...shared['Power per capita'], note: 'Electricity generated divided by residents. Many homes have no grid power.' },
{ ...shared['Renewable electricity'], note: 'Mostly from dams on the Nile.' },
{ ...shared['Energy use per capita'], note: 'All primary energy, divided by residents. Firewood and charcoal are the main household fuels.' },
shared['CO2 per capita'],
{ label: 'Top power source', value: 'Hydro, 86.1%', year: '2024', note: 'Bioenergy is next with 8.1%.', confidence: 'official', source: { name: 'Our World in Data energy dataset (Ember, Energy Institute)', url: 'https://github.com/owid/energy-data' } },
{ label: 'Nuclear reactors', value: 'None', year: '2026', note: 'A first nuclear plant is being planned at Buyende.', confidence: 'official', source: { name: 'Wikipedia: Nuclear power in Uganda', url: 'https://en.wikipedia.org/wiki/Nuclear_energy_in_Uganda' } },
{ ...shared['Power imports'], note: 'Sells power to neighbours such as Kenya.' },
], bars: [
{ ...sharedCharts['Where power comes from'], note: 'Share of electricity generated, by source.' },
] },
{ title: 'Great companies', companies: [
company('MTN Uganda', 'MTN', '#d9a600', 'Telecoms and mobile money', '€884 m', 'service revenue 2025', 'The largest mobile network, with a huge mobile-money business', 'Service revenue 3.6 trillion shillings.', 'MTN Uganda annual statement', 'https://www.mtn.co.ug/wp-content/uploads/sites/7/2026/04/MTN-Uganda-FY-2025-CFOs-Statement.pdf'),
company('Airtel Uganda', 'AU', '#c22a2a', 'Telecoms', '€549 m', 'revenue 2025', 'The second large mobile network', 'Revenue 2.23 trillion shillings.', 'PC Tech Magazine', 'https://pctechmag.com/2026/02/airtel-uganda-posts-strong-revenue-growth-in-fy2025-profit-rises-to-ugx-446-8-billion/'),
company('Stanbic Bank Uganda', 'SB', '#1f4e8c', 'Banking', '€378 m', 'total income 2025', 'The largest bank, part of South Africa’s Standard Bank', 'Total income 1.54 trillion shillings.', 'AllAfrica', 'https://allafrica.com/stories/202603310554.html'),
company('Centenary Bank', 'CB', '#2f6b3a', 'Banking', '€287 m', 'operating income 2025', 'A bank with church roots that serves many small savers and farmers', 'Operating income 1.17 trillion shillings.', 'Centenary Bank annual report', 'https://centenarybank.co.ug/dcs/annual_report_2025.pdf'),
company('Absa Bank Uganda', 'AB', '#8c1d40', 'Banking', '€156 m', 'revenue 2025', 'Long-established bank, formerly Barclays', 'Revenue 637 billion shillings.', 'AllAfrica', 'https://allafrica.com/stories/202604160689.html'),
], shareTitle: 'Their share of the economy', intro: 'Firms that publish a yearly revenue, mostly listed companies and banks. Sales are not value added.', bars: [
{ title: 'Who makes the business economy', confidence: 'official', note: 'No comparable official split by firm size was found.', segments: [] },
], stats: [
{ label: 'Top 5 firms', value: '4.1% of GDP', year: '2025', note: 'Revenue of the five firms shown, about €2.25 billion, divided by 2025 GDP of about €55 billion. Large unlisted firms that publish nothing are missing.', confidence: 'computed', source: { name: 'Company results (see each card); GDP from World Bank', url: 'https://data.worldbank.org/indicator/NY.GDP.MKTP.CD' } },
{ label: 'Large firms', value: 'No comparable figure', note: 'No official share of output by firm size on a comparable basis was found.', confidence: 'unavailable' },
] },
];
