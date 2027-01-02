import type { StatSection, Source, Company } from '../../types';
import { shared, sharedCharts } from './shared';

const FX = 'Converted at 27,305 dong per euro, the 2024 average.';
const WB_GVA: Source = { name: 'World Bank: value added by sector', url: 'https://data.worldbank.org/indicator/NV.IND.TOTL.ZS?locations=VN' };
const VNA: Source = { name: 'Vietnam News Agency: largest enterprises in 2025, via VietNamNet', url: 'https://vietnamnet.vn/en/twenty-three-largest-vietnamese-enterprises-earn-nearly-144-billion-usd-2525519.html' };

const firm = (name: string, initials: string, color: string, sector: string, figure: string, detail: string, note: string, source: Source = VNA): Company => ({
  name, initials, color, sector, figure, figureLabel: 'revenue 2025', detail, note: `${note} ${FX}`, confidence: 'computed', source, sourceName: source === VNA ? 'Vietnam News Agency' : 'DSC Securities',
});

export const economy: StatSection[] = [
{ title: 'Treasury', stats: [
{ ...shared['GDP'], note: 'World Bank figure in euros.' },
{ ...shared['GDP per capita'], note: 'GDP divided by population, in euros. Ho Chi Minh City and Hanoi are far richer than the mountain north.' },
{ ...shared['GDP growth'], note: 'Change in output after inflation. Among the fastest in Asia.' },
{ ...shared['Unemployment'], note: 'International measure. Many people work informally.' },
{ ...shared['Inflation'], note: 'Consumer prices, annual average.' },
{ ...shared['Exports'], note: 'Goods and services. Much is assembled from imported parts by foreign-owned factories, and the United States is the largest buyer.' },
{ ...shared['Public debt'], note: 'Well below the ceiling the National Assembly has set.' },
{ ...shared['Budget balance'], note: 'Close to balance. A minus means spending was higher than income.' },
{ label: 'Credit rating', value: 'BB+', year: '2025', note: 'S&P Global, with a stable outlook. One step below investment grade.', confidence: 'official', source: { name: 'S&P Global Ratings, via Free Malaysia Today', url: 'https://www.freemalaysiatoday.com/category/business/2026/04/02/vietnams-infrastructure-push-to-boost-growth-and-deficit-says-sp-ratings' } },
{ label: 'Currency', value: 'Dong', note: `Managed by the State Bank of Vietnam, which steers its value against the US dollar. ${FX}`, confidence: 'official', source: { name: 'State Bank of Vietnam', url: 'https://www.sbv.gov.vn/' } },
] },
{ title: 'Spending', stats: [
{ ...shared['Military spending'], note: 'Much of the detail is not published.' },
{ ...shared['Education spending'], note: 'Public spending on schools and universities.' },
{ ...shared['Health spending'], note: 'Public and private together. Families pay a large share themselves.' },
] },
{ title: 'Industry & trade', stats: [], bars: [
{ title: 'What it makes', pie: true, year: '2025', confidence: 'computed', source: WB_GVA, note: 'Shares of gross value added, rescaled from World Bank shares of GDP. Other industry is mining, energy and building.', segments: [
{ label: 'Farming & fishing', value: 12.7, color: '#6f7a5a' },
{ label: 'Manufacturing', value: 26.7, color: '#8c3b2e' },
{ label: 'Mining, energy & building', value: 14.3, color: '#a8a27a' },
{ label: 'Services', value: 46.3, color: '#d8cdb0' },
] },
{ title: 'What it exports', pie: true, year: '2023', confidence: 'computed', source: { name: 'World Bank: shares of merchandise exports', url: 'https://data.worldbank.org/indicator/TX.VAL.MANF.ZS.UN?locations=VN' }, note: 'Goods only; services are left out. Phones, chips, clothes and shoes are big earners.', segments: [
{ label: 'Manufactured goods', value: 85.0, color: '#4f6b7a' },
{ label: 'Food & drink', value: 9.4, color: '#6f7a5a' },
{ label: 'Timber & raw farm goods', value: 1.9, color: '#c98b3a' },
{ label: 'Ores & metals', value: 1.1, color: '#a8a27a' },
{ label: 'Oil, gas & fuels', value: 1.0, color: '#8c3b2e' },
{ label: 'Other goods', value: 1.6, color: '#d8cdb0' },
] },
] },
{ title: 'Energy', stats: [
{ ...shared['Power produced'], note: 'Electricity generated.' },
{ ...shared['Power per capita'], note: 'Electricity generated divided by residents.' },
{ ...shared['Renewable electricity'], note: 'Mostly dams, with solar and wind added quickly in recent years.' },
{ ...shared['Energy use per capita'], note: 'All primary energy (power, heating, transport and industry), divided by residents.' },
shared['CO2 per capita'],
{ label: 'Top power source', value: 'Coal, 48.1%', year: '2025', note: 'Hydro is next, then solar.', confidence: 'official', source: sharedCharts['Where power comes from'].source },
{ label: 'Nuclear reactors', value: 'None', year: '2026', note: 'Plans for plants in Ninh Thuan were shelved in 2016 and revived in 2024.', confidence: 'official', source: { name: 'Wikipedia: Nuclear power in Vietnam', url: 'https://en.wikipedia.org/wiki/Nuclear_power_in_Vietnam' } },
{ ...shared['Power imports'], note: 'Bought mainly from Laos and China.' },
], bars: [
{ ...sharedCharts['Where power comes from'], note: 'Share of electricity generated, by source.' },
] },
{ title: 'Great companies', companies: [
firm('Petrovietnam', 'PV', '#1f4e8c', 'Oil and gas', '€23.8 bn', 'State oil and gas group', 'Revenue 651 trillion dong.'),
firm('Vietnam Electricity', 'EVN', '#c4413a', 'Electricity', '€23.7 bn', 'State utility that runs the national grid', 'Revenue 646 trillion dong.'),
firm('Vingroup', 'VG', '#b23a2e', 'Property, cars and retail', '€12.2 bn', 'Private conglomerate behind the VinFast electric cars', 'Revenue 332 trillion dong.'),
firm('Petrolimex', 'PLX', '#2a62a8', 'Fuel retail', '€11.3 bn', 'State-controlled chain of petrol stations', 'Revenue 310 trillion dong.', { name: 'DSC Securities: Petrolimex results for 2025', url: 'https://extgw.dsc.com.vn/eback/uploads/PLX_Q4_25_83a21e8432.pdf' }),
firm('Viettel', 'VT', '#d9341f', 'Telecoms', '€8.1 bn', 'Army-owned telecoms group, active abroad too', 'Revenue 220 trillion dong.'),
], shareTitle: 'Their share of the economy', intro: 'How much of the economy the biggest firms account for. Sales are not value added.', bars: [
{ title: 'Who makes the business economy', confidence: 'official', note: 'No comparable official split by firm size was found.', segments: [] },
], stats: [
{ label: 'Top 5 firms', value: '17% of GDP', year: '2025', note: 'Revenue of Petrovietnam, Vietnam Electricity, Vingroup, Petrolimex and Viettel, about 2,159 trillion dong, divided by 2025 GDP of 12,848 trillion dong. Sales are not value added.', confidence: 'computed', source: { name: 'Company results (see each card); GDP from the National Statistics Office', url: 'https://www.nso.gov.vn/en/data-and-statistics/2026/01/press-release-social-economic-situation-in-the-fourth-quarter-and-2025/' } },
{ label: 'Large firms', value: 'No comparable figure', note: 'No official share of output by firm size on a comparable basis was found.', confidence: 'unavailable' },
] },
];
