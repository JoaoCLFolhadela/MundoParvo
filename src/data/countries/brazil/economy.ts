import type { StatSection, Source } from '../../types';
import { POWER_SOURCES } from '../../energy';
import { shared } from './shared';

/** Power source inks, the same as the map's Energy layers */
const POWER = Object.fromEntries(POWER_SOURCES.map((p) => [p.id, p.colour])) as Record<(typeof POWER_SOURCES)[number]['id'], string>;

const FX = 'Converted at 6.31 reais per euro, the 2025 average used across this atlas.';
const OWID: Source = { name: 'Our World in Data energy dataset (Ember, Energy Institute)', url: 'https://github.com/owid/energy-data' };
const WB_GVA: Source = { name: 'World Bank: value added by sector', url: 'https://data.worldbank.org/indicator/NV.IND.TOTL.ZS?locations=BR' };

export const economy: StatSection[] = [
{ title: 'Treasury', stats: [
{ ...shared['GDP'], note: 'World Bank figure in euros. The largest economy in Latin America.' },
{ ...shared['GDP per capita'], note: 'GDP divided by population, in euros. The south and southeast are far richer than the north and northeast.' },
{ ...shared['GDP growth'], note: 'Change in output after inflation.' },
{ ...shared['Unemployment'], note: 'International measure, 2025 average.' },
{ ...shared['Inflation'], note: 'Consumer prices, annual average.' },
{ ...shared['Exports'], note: 'Goods and services. China is the largest buyer of Brazilian goods.' },
{ ...shared['Public debt'], note: 'Gross general government debt as measured by the IMF. The Brazilian central bank counts it differently and gets a lower figure (78.7% at the end of 2025).' },
{ label: 'Budget balance', value: '−8.3% deficit', year: '2025', note: 'Whole public sector, including interest. Interest alone cost 7.9% of GDP; before interest the deficit was 0.4%.', confidence: 'computed', source: { name: 'Banco Central do Brasil, via Agência Brasil', url: 'https://agenciabrasil.ebc.com.br/economia/noticia/2026-01/contas-publicas-tem-deficit-de-r-55021-bilhoes-em-2025/' } },
{ label: 'Credit rating', value: 'BB (S&P)', year: '2023', note: 'Two steps below investment grade. Raised from BB− in December 2023.', confidence: 'official', source: { name: 'S&P Global Ratings, via Diário do Comércio', url: 'https://diariodocomercio.com.br/economia/sp-global-melhora-rating-do-brasil' } },
{ label: 'Currency', value: 'Real', note: `Introduced in 1994 to end very high inflation. Key rate 13.75% (December 2026). ${FX}`, confidence: 'official', source: { name: 'Banco Central do Brasil: Copom', url: 'https://www.bcb.gov.br/content/copom/atascopom/Copom283-not20261209283.pdf' } },
] },
{ title: 'Spending', stats: [
{ ...shared['Military spending'], note: 'Much of it goes on pay and pensions.' },
{ ...shared['Education spending'], note: 'Public spending, shared between the union, states and cities.' },
{ ...shared['Health spending'], note: 'Public and private together. The public health system, SUS, is free for everyone.' },
] },
{ title: 'Industry & trade', stats: [], bars: [
{ title: 'What it makes', pie: true, year: '2025', confidence: 'computed', source: WB_GVA, note: 'Shares of gross value added, rescaled from World Bank shares of GDP. Other industry is mining, oil and gas, energy and building.', segments: [
{ label: 'Farming & fishing', value: 7.1, color: '#6f7a5a' },
{ label: 'Manufacturing', value: 13.7, color: '#8c3b2e' },
{ label: 'Mining, energy & building', value: 9.7, color: '#a8a27a' },
{ label: 'Services', value: 69.5, color: '#d8cdb0' },
] },
{ title: 'What it exports', pie: true, year: '2025', confidence: 'computed', source: { name: 'World Bank: shares of merchandise exports', url: 'https://data.worldbank.org/indicator/TX.VAL.FOOD.ZS.UN?locations=BR' }, note: 'Goods only; services are left out. Food includes soybeans, meat, sugar and coffee.', segments: [
{ label: 'Food & drink', value: 40.7, color: '#6f7a5a' },
{ label: 'Manufactured goods', value: 23.8, color: '#4f6b7a' },
{ label: 'Oil, gas & fuels', value: 16.1, color: '#8c3b2e' },
{ label: 'Ores & metals', value: 12.2, color: '#a8a27a' },
{ label: 'Timber & raw farm goods', value: 5.2, color: '#c98b3a' },
{ label: 'Other goods', value: 2.0, color: '#d8cdb0' },
] },
] },
{ title: 'Energy', stats: [
{ label: 'Power produced', indicator: 'power', value: '746 TWh', year: '2024', note: 'Electricity generated.', confidence: 'official', source: OWID },
{ label: 'Power per capita', indicator: 'powerPerPerson', value: '3,518 kWh', year: '2024', note: 'Electricity generated divided by residents.', confidence: 'computed', source: OWID },
{ label: 'Renewable electricity', indicator: 'renewableShare', value: '87.3%', year: '2024', note: 'Mostly hydro, with fast growth in wind and solar.', confidence: 'official', source: OWID },
{ label: 'Energy use per capita', indicator: 'energyPerPerson', value: '14,380 kWh', year: '2024', note: 'All primary energy (power, heating, transport and industry), divided by residents.', confidence: 'computed', source: { name: 'Our World in Data: primary energy use per person (Energy Institute, EIA)', url: 'https://ourworldindata.org/grapher/energy-mix?metric=per_capita&source=total' } },
shared['CO2 per capita'],
{ label: 'Top power source', value: 'Hydro, 55.4%', year: '2024', note: 'Wind is next with 14.5%, then solar with 9.6%.', confidence: 'official', source: OWID },
{ label: 'Nuclear reactors', value: '2 units', year: '2026', note: 'Angra 1 and 2, on the coast of Rio de Janeiro state. A third, Angra 3, remains unfinished.', confidence: 'official', source: { name: 'Wikipedia: Angra Nuclear Power Plant', url: 'https://en.wikipedia.org/wiki/Angra_Nuclear_Power_Plant' } },
{ label: 'Power imports', value: 'Net importer', year: '2024', note: 'Mainly Paraguay’s unused half of the shared Itaipu dam.', confidence: 'computed', source: OWID },
], bars: [
{ title: 'Where power comes from', pie: true, year: '2024', confidence: 'official', source: OWID, note: 'Share of electricity generated, by source.', segments: [
{ label: 'Hydro', value: 55.4, color: POWER.hydro },
{ label: 'Wind', value: 14.5, color: POWER.wind },
{ label: 'Solar', value: 9.6, color: POWER.solar },
{ label: 'Bioenergy', value: 7.8, color: POWER.bio },
{ label: 'Gas', value: 6.5, color: POWER.gas },
{ label: 'Coal', value: 2.2, color: POWER.coal },
{ label: 'Nuclear', value: 2.1, color: POWER.nuclear },
{ label: 'Oil', value: 1.8, color: POWER.oil },
] },
] },
{ title: 'Great companies', companies: [
{ name: 'Petrobras', initials: 'PB', color: '#1f7a4d', sector: 'Oil and gas', figure: '€78.9 bn', figureLabel: 'revenue 2025', detail: 'State-controlled oil company that pumps from deep under the sea', note: 'Revenue 89.2 billion US dollars; net income 19.6 billion. Converted at 1.13 US dollars per euro.', confidence: 'computed', source: { name: 'Wikipedia: Petrobras', url: 'https://en.wikipedia.org/wiki/Petrobras' }, sourceName: 'Wikipedia: Petrobras' },
{ name: 'JBS', initials: 'JB', color: '#b23a2e', sector: 'Meat and food', figure: '€76.3 bn', figureLabel: 'revenue 2025', detail: 'One of the largest meat companies in the world', note: 'Revenue 86.2 billion US dollars, much of it earned abroad. The parent company is now registered in the Netherlands. Converted at 1.13 US dollars per euro.', confidence: 'computed', source: { name: 'Wikipedia: JBS N.V.', url: 'https://en.wikipedia.org/wiki/JBS_N.V.' }, sourceName: 'Wikipedia: JBS' },
{ name: 'Banco do Brasil', initials: 'BB', color: '#c9a400', sector: 'Banking', figure: '€48.6 bn', figureLabel: 'revenue 2025', detail: 'State-controlled bank founded in 1808', note: 'Revenue 54.9 billion US dollars as listed by Forbes. Bank revenue includes interest and is not like sales. Converted at 1.13 US dollars per euro.', confidence: 'estimate', source: { name: 'Wikipedia: Banco do Brasil', url: 'https://en.wikipedia.org/wiki/Banco_do_Brasil' }, sourceName: 'Forbes, via Wikipedia' },
{ name: 'Raízen', initials: 'RZ', color: '#6b3fa0', sector: 'Sugar, ethanol and fuel', figure: '€35.7 bn', figureLabel: 'net revenue, year to March 2026', detail: 'Sugar and fuel group owned by Cosan and Shell', note: `Net revenue 225.6 billion reais, with a large loss in the year. ${FX}`, confidence: 'computed', source: { name: 'AgFeed: Raízen results for 2025/26', url: 'https://agfeed.com.br/negocios/com-operacional-fraco-raizen-tambem-sente-ajustes-contabeis-e-amplia-prejuizo-na-safra-2025-2026/' }, sourceName: 'AgFeed' },
{ name: 'Vale', initials: 'VL', color: '#00736f', sector: 'Mining', figure: '€34.0 bn', figureLabel: 'revenue 2025', detail: 'Among the world’s largest iron ore producers', note: 'Revenue 38.4 billion US dollars; net income 2.4 billion. Converted at 1.13 US dollars per euro.', confidence: 'computed', source: { name: 'Wikipedia: Vale', url: 'https://en.wikipedia.org/wiki/Vale_S.A.' }, sourceName: 'Wikipedia: Vale' },
], shareTitle: 'Their share of the economy', intro: 'How much of the economy the biggest firms account for. Sales are not value added, and much of it is earned abroad.', bars: [
{ title: 'Who makes the business economy', confidence: 'official', note: 'No comparable official split by firm size was found.', segments: [] },
], stats: [
{ label: 'Top 5 firms', value: '14% of GDP', year: '2025', note: 'Revenue of Petrobras, JBS, Banco do Brasil, Raízen and Vale, about €274 billion, divided by 2025 GDP of €2.02 trillion. Sales are not value added.', confidence: 'computed', source: { name: 'Company results (see each card); GDP from World Bank', url: 'https://data.worldbank.org/indicator/NY.GDP.MKTP.CD' } },
{ label: 'Large firms', value: 'No comparable figure', note: 'No official share of output by firm size on a comparable basis was found.', confidence: 'official' },
] },
];
