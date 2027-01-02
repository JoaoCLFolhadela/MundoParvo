import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const FX = 'Converted at 10.565 dirhams per euro, the 2025 average.';
const WB_GVA: Source = { name: 'World Bank: value added by sector', url: 'https://data.worldbank.org/indicator/NV.IND.TOTL.ZS?locations=MA' };

export const economy: StatSection[] = [
{ title: 'Treasury', stats: [
{ ...shared['GDP'], note: 'World Bank figure in euros.' },
{ ...shared['GDP per capita'], note: 'GDP divided by population, in euros. The coastal cities are much richer than the countryside.' },
{ ...shared['GDP growth'], note: 'Change in output after inflation. A good farm harvest or a drought can move it a lot.' },
{ ...shared['Unemployment'], note: 'International measure. It is far higher among young people.' },
{ ...shared['Inflation'], note: 'Consumer prices, annual average.' },
{ ...shared['Exports'], note: 'Goods and services. Spain and France are the largest buyers of goods.' },
{ ...shared['Public debt'], note: 'IMF measure of government debt.' },
{ ...shared['Budget balance'], note: 'A minus sign means the government spent more than it took in.' },
{ label: 'Credit rating', value: 'BBB−', year: '2025', note: 'S&P raised it in September 2025, back to the lowest investment grade, lost in 2021.', confidence: 'official', source: { name: 'S&P Global Ratings, via Morocco World News', url: 'https://www.moroccoworldnews.com/2025/09/260803/morocco-regains-investment-grade-status-eyes-growth-and-foreign-investment/' } },
{ label: 'Currency', value: 'Dirham', year: '2026', note: `Its value is managed against the euro and the US dollar. Key rate 2.25% (December 2026). ${FX}`, confidence: 'official', source: { name: 'Bank Al-Maghrib: board meeting, December 2026', url: 'https://www.bkam.ma/en/content/download/855615/9217597/EN_CdP_ConseilBAM_Dec2026.pdf' } },
] },
{ title: 'Spending', stats: [
{ ...shared['Military spending'], note: 'High for the region, in a long rivalry with Algeria.' },
{ ...shared['Education spending'], note: 'Public spending on schools and universities.' },
{ ...shared['Health spending'], note: 'Public and private together. Families still pay much of it themselves.' },
] },
{ title: 'Industry & trade', stats: [], bars: [
{ title: 'What it makes', pie: true, year: '2025', confidence: 'computed', source: WB_GVA, note: 'Shares of gross value added, rescaled from World Bank shares of GDP. Other industry is mining, energy, water and building.', segments: [
{ label: 'Farming & fishing', value: 12.0, color: '#6f7a5a' },
{ label: 'Manufacturing', value: 16.3, color: '#8c3b2e' },
{ label: 'Mining, energy & building', value: 12.0, color: '#a8a27a' },
{ label: 'Services', value: 59.7, color: '#d8cdb0' },
] },
{ title: 'What it exports', pie: true, year: '2025', confidence: 'computed', source: { name: 'World Bank: shares of merchandise exports', url: 'https://data.worldbank.org/indicator/TX.VAL.FOOD.ZS.UN?locations=MA' }, note: 'Goods only; services such as tourism are left out. Cars, fertilisers and clothing are among the biggest items.', segments: [
{ label: 'Manufactured goods', value: 82.7, color: '#4f6b7a' },
{ label: 'Food & drink', value: 12.1, color: '#6f7a5a' },
{ label: 'Ores & metals', value: 3.8, color: '#a8a27a' },
{ label: 'Oil, gas & fuels', value: 0.7, color: '#8c3b2e' },
{ label: 'Timber & raw farm goods', value: 0.5, color: '#c98b3a' },
{ label: 'Other goods', value: 0.2, color: '#d8cdb0' },
] },
] },
{ title: 'Energy', stats: [
{ ...shared['Power produced'], note: 'Electricity generated.' },
{ ...shared['Power per capita'], note: 'Electricity generated divided by residents.' },
{ ...shared['Renewable electricity'], note: 'Mostly wind, then solar.' },
{ ...shared['Energy use per capita'], note: 'All primary energy (power, heating, transport and industry), divided by residents.' },
shared['CO2 per capita'],
{ label: 'Top power source', value: 'Coal, 61.5%', year: '2025', note: 'Wind is next with 16%, then gas with 10.9%.', confidence: 'official', source: { name: 'Our World in Data energy dataset (Ember, Energy Institute)', url: 'https://github.com/owid/energy-data' } },
{ label: 'Nuclear reactors', value: 'None', year: '2026', note: 'No power reactor. A small research reactor operates near Rabat.', confidence: 'estimate', source: { name: 'Wikipedia: Nuclear power in Morocco', url: 'https://en.wikipedia.org/wiki/Nuclear_power_in_Morocco' } },
{ ...shared['Power imports'], note: 'Mostly from Spain, by cables under the Strait of Gibraltar.' },
], bars: [
{ ...sharedCharts['Where power comes from'], note: 'Share of electricity generated, by source.' },
] },
{ title: 'Great companies', companies: [
{ name: 'OCP Group', initials: 'OC', color: '#1f7a4d', sector: 'Phosphates and fertiliser', figure: '€10.8 bn', figureLabel: 'revenue 2025', detail: 'State-controlled miner of phosphate rock and maker of fertiliser', note: `Revenue 114 billion dirhams. ${FX}`, confidence: 'computed', source: { name: 'Morocco World News: OCP results for 2025', url: 'https://www.moroccoworldnews.com/2026/02/281063/ocp-group-reports-17-revenue-growth-in-2025-reaches-mad-114-billion/' }, sourceName: 'OCP results' },
{ name: 'ONEE', initials: 'ON', color: '#2b5f8a', sector: 'Electricity and water', figure: '€4.0 bn', figureLabel: 'revenue 2024', detail: 'Public utility for power and drinking water', note: `Revenue 42.5 billion dirhams, from the 2026 budget papers. ${FX}`, confidence: 'computed', source: { name: 'Hespress: ONEE in the 2026 budget', url: 'https://fr.hespress.com/446997-446997.html' }, sourceName: 'Budget papers' },
{ name: 'Maroc Telecom', initials: 'MT', color: '#c4561f', sector: 'Telecoms', figure: '€3.5 bn', figureLabel: 'revenue 2025', detail: 'Phone and internet operator, also active in several African countries', note: `Revenue 36.7 billion dirhams. ${FX}`, confidence: 'computed', source: { name: 'Le360: Maroc Telecom results for 2025', url: 'https://fr.le360.ma/economie/maroc-telecom-un-chiffre-daffaires-de-367-milliards-de-dirhams-en-2025-porte-par-linternational_YPJOHAUK25HX5MXKTUDLSYCODY/' }, sourceName: 'Company results' },
{ name: 'Attijariwafa Bank', initials: 'AW', color: '#c9a400', sector: 'Banking', figure: '€3.3 bn', figureLabel: 'net banking income 2025', detail: 'The largest bank, with branches across Africa', note: `Net banking income 34.9 billion dirhams. A bank's income is not like sales. ${FX}`, confidence: 'computed', source: { name: 'Médias24: the bank ranking for 2025', url: 'https://medias24.com/2026/03/04/banques-comment-le-podium-bancaire-au-maroc-a-evolue-en-2025-1637453/' }, sourceName: 'Médias24' },
{ name: 'Banque Populaire', initials: 'BP', color: '#8a4b2a', sector: 'Banking', figure: '€2.6 bn', figureLabel: 'net banking income 2025', detail: 'Banking group built on regional cooperative banks', note: `Net banking income 27 billion dirhams. ${FX}`, confidence: 'computed', source: { name: 'Médias24: the bank ranking for 2025', url: 'https://medias24.com/2026/03/04/banques-comment-le-podium-bancaire-au-maroc-a-evolue-en-2025-1637453/' }, sourceName: 'Médias24' },
], shareTitle: 'Their share of the economy', intro: 'How much of the economy the biggest firms account for. Some large private firms publish no accounts, and sales are not value added.', bars: [
{ title: 'Who makes the business economy', confidence: 'official', note: 'No comparable official split by firm size was found.', segments: [] },
], stats: [
{ label: 'Top 5 firms', value: '15% of GDP', year: '2025', note: 'Revenue of OCP, ONEE, Maroc Telecom, Attijariwafa Bank and Banque Populaire, about €24 billion, against 2025 GDP. ONEE is for 2024. Only firms with published figures are counted.', confidence: 'estimate', source: { name: 'Company results (see each card); GDP from World Bank', url: 'https://data.worldbank.org/indicator/NY.GDP.MKTP.CD?locations=MA' } },
{ label: 'Large firms', value: 'No comparable figure', note: 'No official share of output by firm size on a comparable basis was found.', confidence: 'unavailable' },
] },
];
