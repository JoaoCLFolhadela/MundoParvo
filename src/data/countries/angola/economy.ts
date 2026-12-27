import type { StatSection, Source, Company } from '../../types';
import { shared, sharedCharts } from './shared';

const FX = 'Converted at 1,030.5 kwanzas per euro, the 2025 average used across this atlas.';
const WB_GVA: Source = { name: 'World Bank: value added by sector', url: 'https://data.worldbank.org/indicator/NV.IND.TOTL.ZS?locations=AO' };
const RATING: Source = { name: 'Ver Angola: S&P keeps Angola at B−', url: 'https://www.verangola.net/va/en/082026/Economy/49861/SP-maintains-Angola\'s-rating-at-B--with-a-stable-outlook.htm' };
const BANKS: Source = { name: 'Expansão: BAI and BFA profits in 2025', url: 'https://www.expansao.co.ao/economia/detalhe/lucros-de-bai-e-bfa-em-2025-disparam-49-para-5324-mil-milhoes-kz-69650.html' };

const firm = (c: Omit<Company, 'sourceName'> & { sourceName: string }) => c;

export const economy: StatSection[] = [
{ title: 'Treasury', stats: [
{ ...shared['GDP'], note: 'World Bank figure in euros. Oil drives much of it.' },
{ ...shared['GDP per capita'], note: 'GDP divided by population, in euros. Wealth is very unevenly spread.' },
{ ...shared['GDP growth'], note: 'Change in output after inflation.' },
{ ...shared['Unemployment'], note: 'International measure. The national survey uses wider rules and reports more.' },
{ ...shared['Inflation'], note: 'Consumer prices, annual average.' },
{ ...shared['Exports'], note: 'Goods and services, overwhelmingly crude oil.' },
{ ...shared['Public debt'], note: 'Much of the foreign debt is owed to Chinese lenders.' },
shared['Budget balance'],
{ label: 'Credit rating', value: 'B−', year: '2026', note: 'S&P, kept in August 2026 with a stable outlook. Below investment grade.', confidence: 'official', source: RATING },
{ label: 'Currency', value: 'Kwanza', note: `Named after the Kwanza River. ${FX}`, confidence: 'official', source: { name: 'Banco Nacional de Angola', url: 'https://www.bna.ao/' } },
] },
{ title: 'Spending', stats: [
{ ...shared['Military spending'], note: 'The army has long been one of the larger ones in the region.' },
{ ...shared['Education spending'], note: 'Public spending, low for a country this young.' },
{ ...shared['Health spending'], note: 'Public and private together.' },
] },
{ title: 'Industry & trade', stats: [], bars: [
{ title: 'What it makes', pie: true, year: '2025', confidence: 'computed', source: WB_GVA, note: 'Shares of gross value added, rescaled from World Bank shares of GDP. Other industry is mainly oil, plus diamonds, energy and building.', segments: [
{ label: 'Farming & fishing', value: 25.6, color: '#6f7a5a' },
{ label: 'Manufacturing', value: 6.9, color: '#8c3b2e' },
{ label: 'Mining, energy & building', value: 20.7, color: '#a8a27a' },
{ label: 'Services', value: 46.8, color: '#d8cdb0' },
] },
{ title: 'What it exports', pie: true, year: '2025', confidence: 'computed', source: { name: 'World Bank: shares of merchandise exports', url: 'https://data.worldbank.org/indicator/TX.VAL.FUEL.ZS.UN?locations=AO' }, note: 'Goods only; services are left out. Ores & metals includes diamonds only in part.', segments: [
{ label: 'Oil, gas & fuels', value: 91.5, color: '#8c3b2e' },
{ label: 'Ores & metals', value: 5.9, color: '#a8a27a' },
{ label: 'Manufactured goods', value: 2.0, color: '#4f6b7a' },
{ label: 'Food & drink', value: 0.5, color: '#6f7a5a' },
{ label: 'Other goods', value: 0.1, color: '#d8cdb0' },
] },
] },
{ title: 'Energy', stats: [
{ ...shared['Power produced'], note: 'Electricity generated.' },
{ ...shared['Power per capita'], note: 'Electricity generated divided by residents. Many homes are not on the grid.' },
{ ...shared['Renewable electricity'], note: 'Mostly large dams on the Kwanza River.' },
{ ...shared['Energy use per capita'], note: 'All primary energy (power, heating, transport and industry), divided by residents.' },
shared['CO2 per capita'],
{ label: 'Top power source', value: 'Hydro, 70.6%', year: '2024', note: 'Oil is next with 17.3%, then gas with 9%.', confidence: 'official', source: { name: 'Our World in Data energy dataset (Ember, Energy Institute)', url: 'https://github.com/owid/energy-data' } },
{ label: 'Nuclear reactors', value: 'None', year: '2026', confidence: 'official', source: { name: 'IAEA Power Reactor Information System', url: 'https://pris.iaea.org/' } },
{ ...shared['Power imports'], note: 'The grid trades next to nothing with its neighbours.' },
], bars: [
{ ...sharedCharts['Where power comes from'], note: 'Share of electricity generated, by source.' },
] },
{ title: 'Great companies', companies: [
firm({ name: 'Sonangol', initials: 'SN', color: '#b23a2e', sector: 'Oil and gas', figure: '€8.1 bn', figureLabel: 'revenue 2025', detail: 'The state oil group', note: 'Preliminary revenue of 9.1 billion US dollars, down 13% as crude prices fell. Converted at 1.13 US dollars per euro.', confidence: 'computed', source: { name: 'Forbes África Lusófona', url: 'https://forbesafricalusofona.com/pressao-sobre-o-preco-do-crude-trava-lucros-da-sonangol-em-ano-de-50-o-aniversario/' }, sourceName: 'Forbes África Lusófona' }),
firm({ name: 'TAAG', initials: 'TA', color: '#c98b3a', sector: 'Airline', figure: '€387 M', figureLabel: 'revenue 2025', detail: 'The national airline', note: 'Billing of 437 million US dollars, from its annual report. Converted at 1.13 US dollars per euro.', confidence: 'computed', source: { name: 'Expansão: TAAG results', url: 'https://expansao.co.ao/empresas/detalhe/taag-factura-437-milhoes-usd-mas-tem-738-milhoes-em-contas-por-pagar-74077.html' }, sourceName: 'Expansão' }),
firm({ name: 'Banco Angolano de Investimentos', initials: 'BAI', color: '#1f4e8c', sector: 'Banking', figure: '€293 M', figureLabel: 'net profit 2025', detail: 'The largest private bank', note: `Profit of 302.4 billion kwanzas, worked out by Expansão from the bank's December accounts. ${FX}`, confidence: 'estimate', source: BANKS, sourceName: 'Expansão' }),
firm({ name: 'Banco de Fomento Angola', initials: 'BFA', color: '#2f6b5a', sector: 'Banking', figure: '€223 M', figureLabel: 'net profit 2025', detail: 'A big retail bank, listed in Luanda', note: `Profit of 230.1 billion kwanzas, worked out by Expansão from the bank's December accounts. ${FX}`, confidence: 'estimate', source: BANKS, sourceName: 'Expansão' }),
firm({ name: 'Unitel', initials: 'UN', color: '#e86e25', sector: 'Telecoms', figure: '€154 M', figureLabel: 'net profit 2025', detail: 'The largest mobile network', note: `Profit of 158.4 billion kwanzas. Shares were first sold on the Luanda exchange in 2026. ${FX}`, confidence: 'computed', source: { name: 'Forbes África Lusófona: Unitel results', url: 'https://forbesafricalusofona.com/unitel-regista-lucro-de-149-milhoes-de-euros-em-2025/' }, sourceName: 'Forbes África Lusófona' }),
], shareTitle: 'Their share of the economy', intro: 'Well-known large firms. Only some publish sales figures, so the others are shown by profit.', bars: [
{ title: 'Who makes the business economy', confidence: 'official', note: 'No official split by firm size was found.', segments: [] },
], stats: [
{ label: 'Top 5 firms', value: 'No comparable figure', note: 'Sales figures for five firms were not found.', confidence: 'official' },
{ label: 'Large firms', value: 'No comparable figure', note: 'No official share of output by firm size was found.', confidence: 'official' },
] },
];
