import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const FX = 'Converted at 2,935 shillings per euro, the 2024 average.';
const USD = 'Converted at 1.13 US dollars per euro.';
const OWID: Source = { name: 'Our World in Data energy dataset (Ember, Energy Institute)', url: 'https://github.com/owid/energy-data' };
const WB_GVA: Source = { name: 'World Bank: value added by sector', url: 'https://data.worldbank.org/indicator/NV.IND.TOTL.ZS?locations=TZ' };
const CRDB: Source = { name: 'StockAnalysis: CRDB Bank income statement', url: 'https://stockanalysis.com/quote/dar/CRDB/financials/income-statement/' };

export const economy: StatSection[] = [
{ title: 'Treasury', stats: [
{ ...shared['GDP'], note: 'World Bank figure in euros. One of the larger economies in East Africa.' },
{ ...shared['GDP per capita'], note: 'GDP divided by population, in euros.' },
{ ...shared['GDP growth'], note: 'Change in output after inflation.' },
{ ...shared['Unemployment'], note: 'International measure. Much work is small-scale farming and informal trade.' },
{ ...shared['Inflation'], note: 'Consumer prices, annual average.' },
{ ...shared['Exports'], note: 'Goods and services. Gold and tourism earn much of the foreign money.' },
{ ...shared['Public debt'], note: 'Gross debt of the government.' },
{ ...shared['Budget balance'], note: 'Spending was higher than revenue.' },
{ label: 'Credit rating', value: 'B+', year: '2026', note: 'Below investment grade. In August 2026 Fitch raised its outlook to positive. Moody’s rates the country B1, a matching step.', confidence: 'official', source: { name: 'Daily News: Fitch on Tanzania', url: 'https://dailynews.co.tz/fitch-raises-tanzania-outlook-to-positive-on-stronger-reserves/' } },
{ label: 'Currency', value: 'Tanzanian shilling', note: `Replaced the East African shilling in 1966. Central bank rate 6.25% (late 2026). ${FX}`, confidence: 'official', source: { name: 'Daily News: Bank of Tanzania rate decision', url: 'https://dailynews.co.tz/bot-holds-rate-at-6-25pc-in-fourth-quarter/' } },
] },
{ title: 'Spending', stats: [
{ ...shared['Military spending'], note: 'Spending on the armed forces.' },
{ ...shared['Education spending'], note: 'Public spending. Government schools charge no fees.' },
{ ...shared['Health spending'], note: 'Public and private together.' },
] },
{ title: 'Industry & trade', stats: [], bars: [
{ title: 'What it makes', pie: true, year: '2025', confidence: 'computed', source: WB_GVA, note: 'Shares of gross value added, rescaled from World Bank shares of GDP. Other industry is mining, energy and building.', segments: [
{ label: 'Farming & fishing', value: 26.2, color: '#6f7a5a' },
{ label: 'Manufacturing', value: 6.4, color: '#8c3b2e' },
{ label: 'Mining, energy & building', value: 24.4, color: '#a8a27a' },
{ label: 'Services', value: 43.0, color: '#d8cdb0' },
] },
{ title: 'What it exports', pie: true, year: '2025', confidence: 'computed', source: { name: 'World Bank: shares of merchandise exports', url: 'https://data.worldbank.org/indicator/TX.VAL.FOOD.ZS.UN?locations=TZ' }, note: 'Goods only; services are left out. Much of the other goods is gold.', segments: [
{ label: 'Food & drink', value: 31.0, color: '#6f7a5a' },
{ label: 'Manufactured goods', value: 11.4, color: '#4f6b7a' },
{ label: 'Oil, gas & fuels', value: 1.3, color: '#8c3b2e' },
{ label: 'Ores & metals', value: 5.5, color: '#a8a27a' },
{ label: 'Timber & raw farm goods', value: 2.6, color: '#c98b3a' },
{ label: 'Other goods', value: 48.2, color: '#d8cdb0' },
] },
] },
{ title: 'Energy', stats: [
{ ...shared['Power produced'], note: 'Electricity generated.' },
{ ...shared['Power per capita'], note: 'Electricity generated divided by residents.' },
{ ...shared['Renewable electricity'], note: 'Nearly all hydro. The large Julius Nyerere dam on the Rufiji river is adding much more.' },
{ ...shared['Energy use per capita'], note: 'All primary energy, divided by residents. Firewood and charcoal, widely used for cooking, may be left out.' },
shared['CO2 per capita'],
{ label: 'Top power source', value: 'Gas, 62.8%', year: '2024', note: 'Hydro is next with 31.7%.', confidence: 'official', source: OWID },
{ label: 'Nuclear reactors', value: 'None', year: '2026', note: 'There is no nuclear power station.', confidence: 'official', source: OWID },
{ ...shared['Power imports'], note: 'Bought from neighbouring countries for border areas.' },
], bars: [
{ ...sharedCharts['Where power comes from'], note: 'Share of electricity generated, by source.' },
] },
{ title: 'Great companies', companies: [
{ name: 'Geita Gold Mine', initials: 'GG', color: '#c9a400', sector: 'Gold mining', figure: '€1.5 bn', figureLabel: 'gold sales 2025', detail: 'Great gold mine near Lake Victoria, owned by AngloGold Ashanti', note: `Worked out from about 493,000 ounces at the group’s average price of 3,468 US dollars. The company does not publish sales for this mine alone. ${USD}`, confidence: 'estimate', source: { name: 'AngloGold Ashanti: 2025 results', url: 'https://www.businesswire.com/news/home/20260219093601/en/AngloGold-Ashanti-Q4-and-Year-Ended-31-December-2025-Earnings-Release-and-Dividend-Declaration' }, sourceName: 'AngloGold Ashanti' },
{ name: 'Twiga Minerals', initials: 'TM', color: '#7a4a2a', sector: 'Gold mining', figure: '€1.5 bn', figureLabel: 'gold sales 2025', detail: 'Barrick and government partnership running North Mara and Bulyanhulu', note: `Worked out from about 469,000 ounces sold by the two mines at 3,501 US dollars each. ${USD}`, confidence: 'estimate', source: { name: 'Barrick: 2025 mine statistics', url: 'https://s25.q4cdn.com/322814910/files/doc_financial/quarterly_results/2025/q4/Barrick_Q4_2025_Mine_Stats.pdf' }, sourceName: 'Barrick' },
{ name: 'TANESCO', initials: 'TN', color: '#d9822b', sector: 'Electricity', figure: '€824 million', figureLabel: 'power sales 2023/24', detail: 'The state electricity company', note: `The regulator’s total of 2,418 billion shillings for electricity sales, nearly all of it TANESCO’s. ${FX}`, confidence: 'estimate', source: { name: 'EWURA: electricity sector report 2023/24', url: 'https://www.ewuraccc.go.tz/uploads/publications/en-1744207286-Electricty%20Sub-Sector%20Peformance%20Report%20FY%202023-24.pdf' }, sourceName: 'EWURA' },
{ name: 'CRDB Bank', initials: 'CR', color: '#1f7a4d', sector: 'Banking', figure: '€642 million', figureLabel: 'revenue 2025', detail: 'One of the two largest banks', note: `Revenue 1,884 billion shillings. Bank revenue is not like sales. ${FX}`, confidence: 'computed', source: CRDB, sourceName: 'StockAnalysis' },
{ name: 'Vodacom Tanzania', initials: 'VT', color: '#c0392b', sector: 'Mobile phones and money', figure: '€640 million', figureLabel: 'revenue, year to March 2026', detail: 'Mobile network and the M-Pesa money service', note: `Revenue 1,879 billion shillings. ${FX}`, confidence: 'computed', source: { name: 'StockAnalysis: Vodacom Tanzania income statement', url: 'https://stockanalysis.com/quote/dar/VODA/financials/income-statement/' }, sourceName: 'StockAnalysis' },
], shareTitle: 'Their share of the economy', intro: 'How much of the economy the biggest firms account for. Sales are not value added, and some private firms publish no accounts.', bars: [
{ title: 'Who makes the business economy', confidence: 'official', note: 'No comparable official split by firm size was found.', segments: [] },
], stats: [
{ label: 'Top 5 firms', value: '6% of GDP', year: '2025', note: 'Sales of Geita, Twiga, TANESCO, CRDB and Vodacom, about €5.1 billion, divided by GDP. TANESCO’s figure is for 2023/24.', confidence: 'computed', source: { name: 'Company figures (see each card); GDP from World Bank', url: 'https://data.worldbank.org/indicator/NY.GDP.MKTP.CD' } },
{ label: 'Large firms', value: 'No comparable figure', note: 'No official share of output by firm size on a comparable basis was found.', confidence: 'official' },
] },
];
