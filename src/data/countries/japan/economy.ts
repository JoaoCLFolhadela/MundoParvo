import type { StatSection } from '../../types';
import { POWER_SOURCES } from '../../energy';
import { shared } from './shared';

/** Power source inks, the same as the map's Energy layers */
const POWER = Object.fromEntries(POWER_SOURCES.map((p) => [p.id, p.colour])) as Record<(typeof POWER_SOURCES)[number]['id'], string>;

export const economy: StatSection[] = [
{ title: 'Treasury', stats: [
{ ...shared['GDP'], note: 'World Bank figure in euros. A weak yen has shrunk Japan’s size measured in euros; it is now behind the United States, China and Germany.' },
{ ...shared['GDP per capita'], note: 'GDP divided by population, in euros. The weak yen lowers it; in purchasing-power terms Japan stands much higher.' },
{ ...shared['GDP growth'], note: 'Change in output after inflation. A shrinking workforce holds back growth.' },
{ ...shared['Unemployment'], note: 'International measure. Labour shortages are widespread.' },
{ ...shared['Inflation'], note: 'Consumer prices, annual average. After decades of flat or falling prices, inflation returned from 2022. The Bank of Japan raised its rate to 1.5% on 18 December 2026.' },
{ ...shared['Exports'], note: 'Goods and services. A large home market means Japan trades less, relative to its size, than most European countries.' },
{ ...shared['Public debt'], note: 'Gross government debt (IMF), the highest among large economies. Net debt is much lower because the government holds large assets, and most debt is owed at home.' },
{ label: 'Budget balance', value: '−1.1% deficit', year: '2025', note: 'IMF staff estimate for general government (central, local and social security) in 2025. The central government’s own budget deficit is larger.', confidence: 'estimate', source: { name: 'IMF Country Report 26/75: Japan, Article IV consultation', url: 'https://www.imf.org/-/media/files/publications/cr/2026/english/1jpnea2026001.pdf' } },
{ label: 'Credit rating', value: 'A+ (S&P)', year: '2026', note: 'Fitch rates Japan A (affirmed December 2026) and Moody’s A1, all with a stable outlook.', confidence: 'official', source: { name: 'S&P Global Ratings: Japan A+/A-1 affirmed, outlook stable', url: 'https://www.spglobal.com/ratings/en/regulatory/article/-/view/sourceId/13458718' } },
{ label: 'Currency', value: 'Japanese yen (¥)', note: 'Issued by the Bank of Japan, policy rate 1.5% (18 December 2026). Converted at 169.11 yen per euro, the 2025 average used across this atlas.', confidence: 'official', source: { name: 'Bank of Japan, statement on monetary policy, 18 December 2026', url: 'https://www.boj.or.jp/en/mopo/mpmdeci/mpr_2026/k261218a.pdf' } },
] },
{ title: 'Spending', stats: [
{ ...shared['Military spending'], note: 'World Bank series. The government’s own wider measure of defence-related spending is higher, with a target of 2% of GDP.' },
shared['Education spending'],
{ ...shared['Health spending'], note: 'Public and private together.' },
] },
{ title: 'Industry & trade', stats: [
], bars: [
{ title: 'What it makes', pie: true, year: '2024', confidence: 'computed', source: { name: 'Statistics Bureau of Japan, Statistical Yearbook, GDP by economic activity (Cabinet Office accounts)', url: 'https://www.stat.go.jp/english/data/nenkan/76nenkan/pdf/03e.pdf' }, note: 'Shares of GDP by industry, added into these groups. Manufacturing alone is 19%.', segments: [
{ label: 'Farming & fishing', value: 1.0, color: '#6f7a5a' },
{ label: 'Industry & energy', value: 21.7, color: '#8c3b2e' },
{ label: 'Construction', value: 5.3, color: '#a8a27a' },
{ label: 'Trade, transport & tourism', value: 19.6, color: '#c98b3a' },
{ label: 'State, schools & health', value: 15.3, color: '#4f6b7a' },
{ label: 'Finance, property & other', value: 37.1, color: '#9a7f6a' },
] },
{ title: 'What it exports', pie: true, year: '2025', confidence: 'computed', source: { name: 'World’s Top Exports: Japan’s exports by product, 2025 (trade statistics)', url: 'https://www.worldstopexports.com/japans-top-10-exports/' }, note: 'Shares of goods exports, added from product chapters. Vehicles include parts.', segments: [
{ label: 'Vehicles & parts', value: 20.2, color: '#8c3b2e' },
{ label: 'Machinery', value: 17.7, color: '#4f6b7a' },
{ label: 'Electronics & electrical', value: 14.4, color: '#c98b3a' },
{ label: 'Metals & gems', value: 9.5, color: '#a8a27a' },
{ label: 'Chemicals & plastics', value: 7.1, color: '#6f7a5a' },
{ label: 'Precision instruments', value: 5.0, color: '#9a7f6a' },
{ label: 'Other goods', value: 26.1, color: '#d8cdb0' },
] },
] },
{ title: 'Energy', stats: [
{ label: 'Power produced', indicator: 'power', value: '1,016 TWh', year: '2024', note: 'Electricity generated. Among the five largest producers in the world.', confidence: 'official', source: { name: 'Our World in Data energy dataset (Ember, Energy Institute)', url: 'https://github.com/owid/energy-data' } },
{ label: 'Power per capita', indicator: 'powerPerPerson', value: '8,213 kWh', year: '2024', note: 'Electricity generated divided by residents.', confidence: 'computed', source: { name: 'Our World in Data energy dataset (Ember, Energy Institute)', url: 'https://github.com/owid/energy-data' } },
{ label: 'Renewable electricity', indicator: 'renewableShare', value: '22.9%', year: '2024', note: 'Mostly solar, hydro and bioenergy; very little wind.', confidence: 'official', source: { name: 'Our World in Data energy dataset (Ember, Energy Institute)', url: 'https://github.com/owid/energy-data' } },
{ label: 'Energy use per capita', indicator: 'energyPerPerson', value: '37,280 kWh', year: '2024', note: 'All primary energy (power, heating, transport and industry), divided by residents. Most of it is imported.', confidence: 'computed', source: { name: 'Our World in Data: primary energy use per person (Energy Institute, EIA)', url: 'https://ourworldindata.org/grapher/energy-mix?metric=per_capita&source=total' } },
shared['CO2 per capita'],
{ label: 'Top power source', value: 'Gas, 34.1%', year: '2024', note: 'Coal follows closely with 32.2%. Both are almost entirely imported.', confidence: 'official', source: { name: 'Our World in Data energy dataset (Ember, Energy Institute)', url: 'https://github.com/owid/energy-data' } },
{ label: 'Nuclear reactors', value: '15 restarted', year: '2026', note: 'Reactors restarted since the 2011 Fukushima disaster, counting Kashiwazaki-Kariwa unit 6 in January 2026. More are licensed to operate but still offline, and some restarted units stop for inspections or court cases.', confidence: 'official', source: { name: 'Nippon.com: Japan’s nuclear power plants in 2026', url: 'https://www.nippon.com/en/japan-data/h02901/' } },
{ label: 'Power imports', value: 'None', year: '2024', note: 'An island grid with no power links to other countries. Fuel for power stations is imported instead.', confidence: 'computed', source: { name: 'Our World in Data energy dataset (Ember, Energy Institute)', url: 'https://github.com/owid/energy-data' } },
], bars: [
{ title: 'Where power comes from', pie: true, year: '2024', confidence: 'official', source: { name: 'Our World in Data energy dataset (Ember, Energy Institute)', url: 'https://github.com/owid/energy-data' }, note: 'Share of electricity generated, by source.', segments: [
{ label: 'Gas', value: 34.1, color: POWER.gas },
{ label: 'Coal', value: 32.2, color: POWER.coal },
{ label: 'Solar', value: 9.5, color: POWER.solar },
{ label: 'Nuclear', value: 8.4, color: POWER.nuclear },
{ label: 'Hydro', value: 7.8, color: POWER.hydro },
{ label: 'Bioenergy', value: 4.5, color: POWER.bio },
{ label: 'Oil', value: 2.5, color: POWER.oil },
{ label: 'Wind', value: 1.1, color: POWER.wind },
] },
] },
{ title: 'Great companies', companies: [
{ name: 'Toyota', initials: 'TY', color: '#c8102e', sector: 'Cars', figure: '€299.7 bn', figureLabel: 'revenue, year to March 2026', detail: 'World’s largest carmaker by vehicles sold', note: 'Revenue ¥50.68 trillion, up 5.5%; net profit ¥3.85 trillion. Converted at 169.11 yen per euro, the 2025 average used across this atlas.', confidence: 'computed', source: { name: 'Toyota results, year to March 2026', url: 'https://pressroom.toyota.com/tmc-announces-april-through-march-2026-financial-results/' }, sourceName: 'Toyota results, year to March 2026' },
{ name: 'Honda', initials: 'HO', color: '#b3261e', sector: 'Cars and motorcycles', figure: '€128.9 bn', figureLabel: 'revenue, year to March 2026', detail: 'Cars, motorcycles and engines; made a loss this year', note: 'Sales revenue ¥21.80 trillion; loss of ¥424 billion after large electric-vehicle write-downs. Converted at 169.11 yen per euro, the 2025 average used across this atlas.', confidence: 'computed', source: { name: 'Honda results, year to March 2026', url: 'https://global.honda/en/investors/library/financialresult/main/08/teaserItems3/018/linkList/01/link/FYE202603_4Q_financial_result_e_1.pdf' }, sourceName: 'Honda results, year to March 2026' },
{ name: 'Mitsubishi Corporation', initials: 'MC', color: '#8c3b2e', sector: 'Trading house', figure: '€111.9 bn', figureLabel: 'revenue, year to March 2026', detail: 'Trades and invests in energy, metals, food and industry', note: 'Revenue ¥18.92 trillion; profit ¥800 billion. Converted at 169.11 yen per euro, the 2025 average used across this atlas.', confidence: 'computed', source: { name: 'Mitsubishi Corporation results, year to March 2026', url: 'https://www.mitsubishicorp.com/jp/en/ir/library/earnings/pdf/202605e.pdf' }, sourceName: 'Mitsubishi Corporation results, year to March 2026' },
{ name: 'Itochu', initials: 'IT', color: '#1f4e8c', sector: 'Trading house', figure: '€87.7 bn', figureLabel: 'revenue, year to March 2026', detail: 'Strong in textiles, food and consumer businesses', note: 'Revenue ¥14.82 trillion. Converted at 169.11 yen per euro, the 2025 average used across this atlas.', confidence: 'computed', source: { name: 'Itochu financial report 2026', url: 'https://www.itochu.co.jp/en/ir/download/__icsFiles/afieldfile/2026/06/12/FIR2026E.pdf' }, sourceName: 'Itochu financial report 2026' },
{ name: 'NTT', initials: 'NT', color: '#0068b7', sector: 'Telecoms', figure: '€85.2 bn', figureLabel: 'revenue, year to March 2026', detail: 'The former state telephone company, still part-owned by the state', note: 'Operating revenue ¥14.41 trillion; profit ¥1.04 trillion. Converted at 169.11 yen per euro, the 2025 average used across this atlas.', confidence: 'computed', source: { name: 'NTT results, year to March 2026', url: 'https://group.ntt/en/newsrelease/2026/05/08/pdf/260508ab.pdf' }, sourceName: 'NTT results, year to March 2026' },
], shareTitle: 'Their share of the economy', intro: 'How much of the economy the biggest firms account for. Sales are not value added, and much of it is earned abroad.', bars: [
{ title: 'Who makes the business economy', year: '2020', confidence: 'official', source: { name: 'Small and Medium Enterprise Agency, 2025 White Paper, statistical annex table 5', url: 'https://www.chusho.meti.go.jp/pamflet/hakusyo/2025/PDF/chusho/09Hakusyo_fuzokutoukei_web.pdf' }, note: 'Value added by private firms outside farming, forestry and fishing. Small and medium firms follow Japan’s legal definition, which differs from the EU one.', segments: [
{ label: 'Large firms', value: 44.0, color: '#8c3b2e' },
{ label: 'Small & medium firms', value: 56.0, color: '#6f7a5a' },
] },
], stats: [
{ label: 'Top 5 firms', value: '18% of GDP', year: '2025', note: 'Revenue of Toyota, Honda, Mitsubishi Corporation, Itochu and NTT, €713 billion, divided by 2025 GDP of €3.92 trillion. Company years run April to March.', confidence: 'computed', source: { name: 'Company results for the year to March 2026 (see each card); GDP from World Bank', url: 'https://data.worldbank.org/indicator/NY.GDP.MKTP.CD' } },
{ label: 'Large firms', value: '44%', year: '2020', note: 'Share of private non-farm value added made by large enterprises, by Japan’s size definition, so not directly comparable with EU figures.', confidence: 'official', source: { name: 'Small and Medium Enterprise Agency, 2025 White Paper, statistical annex table 5', url: 'https://www.chusho.meti.go.jp/pamflet/hakusyo/2025/PDF/chusho/09Hakusyo_fuzokutoukei_web.pdf' } },
] },
];
