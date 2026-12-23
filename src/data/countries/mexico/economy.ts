import type { StatSection } from '../../types';
import { POWER_SOURCES } from '../../energy';
import { shared } from './shared';

const POWER = Object.fromEntries(POWER_SOURCES.map((p) => [p.id, p.colour])) as Record<(typeof POWER_SOURCES)[number]['id'], string>;

export const economy: StatSection[] = [
{ title: 'Treasury', stats: [{ ...shared['GDP'], note: 'World Bank figure in euros. Manufacturing for the United States drives much of it.' }, { ...shared['GDP per capita'], note: 'GDP divided by population, in euros.' }, { ...shared['GDP growth'], note: 'Change in output after inflation. Growth was very weak in 2025.' }, { ...shared['Unemployment'], note: 'International measure. About half of workers have informal jobs, without social security.' }, { ...shared['Inflation'], note: 'Consumer prices, annual average.' }, { ...shared['Exports'], note: 'Goods and services. Most go to the United States.' }, { ...shared['Public debt'], note: 'Gross government debt as measured by the IMF.' }, { label: 'Budget balance', value: '−4.8% deficit', year: '2025', note: 'The broad measure of public borrowing, including Pemex and other public bodies. It was 5.7% in 2024.', confidence: 'official', source: { name: 'The Aztec Journal: 2025 public deficit, from Finance Ministry figures', url: 'https://theaztecjournal.com/economy/public-deficit-in-2025-exceeds-expectations-reaching-4-8-of-gdp/' } }, { label: 'Credit rating', value: 'BBB (S&P)', year: '2026', note: 'Affirmed on 9 December 2026 with a negative outlook. Moody’s cut its rating to Baa3, its lowest investment grade, in May 2026.', confidence: 'official', source: { name: 'BNamericas: S&P keeps Mexico at BBB, December 2026', url: 'https://www.bnamericas.com/en/news/sp-holds-mexico-at-bbb-keeps-negative-outlook-on-fiscal-risks' } }, { label: 'Currency', value: 'Mexican peso', note: 'Its symbol is $. The central bank held its key rate at 6.25% in December 2026. Converted at 21.74 pesos per euro, the 2025 average.', confidence: 'official', source: { name: 'Banco de México: monetary policy announcements', url: 'https://www.banxico.org.mx/' } }] },
{ title: 'Spending', stats: [{ ...shared['Military spending'], note: 'Low by world standards. The armed forces also police the country and run some public works.' }, { ...shared['Education spending'], note: 'Public spending on schools and universities.' }, { ...shared['Health spending'], note: 'Public and private together. Families pay a large part directly.' }] },
{ title: 'Industry & trade', stats: [], bars: [
{ title: 'What it makes', pie: true, year: '2025', confidence: 'computed', source: { name: 'World Bank: value added by sector', url: 'https://data.worldbank.org/indicator/NV.IND.TOTL.ZS?locations=MX' }, note: 'Shares of gross value added, rescaled from World Bank shares of GDP. Other industry is mining, oil, energy and building.', segments: [
{ label: 'Farming & fishing', value: 4.1, color: '#6f7a5a' },
{ label: 'Manufacturing', value: 21.4, color: '#8c3b2e' },
{ label: 'Mining, energy & building', value: 11.4, color: '#a8a27a' },
{ label: 'Services', value: 63.1, color: '#d8cdb0' }
] },
{ title: 'What it exports', pie: true, year: '2025', confidence: 'computed', source: { name: 'World Bank: shares of merchandise exports', url: 'https://data.worldbank.org/indicator/TX.VAL.MANF.ZS.UN?locations=MX' }, note: 'Goods only; services are left out. Cars, parts, computers and machinery make up much of the manufactured goods.', segments: [
{ label: 'Manufactured goods', value: 81.2, color: '#4f6b7a' },
{ label: 'Food & drink', value: 7.5, color: '#6f7a5a' },
{ label: 'Oil, gas & fuels', value: 3.0, color: '#8c3b2e' },
{ label: 'Ores & metals', value: 2.4, color: '#a8a27a' },
{ label: 'Timber & raw farm goods', value: 0.1, color: '#c98b3a' },
{ label: 'Other goods', value: 5.8, color: '#d8cdb0' }
] }
] },
{ title: 'Energy', stats: [
{ label: 'Power produced', indicator: 'power', value: '355 TWh', year: '2024', note: 'Electricity generated.', confidence: 'official', source: { name: 'Our World in Data energy dataset (Ember, Energy Institute)', url: 'https://github.com/owid/energy-data' } },
{ label: 'Power per capita', indicator: 'powerPerPerson', value: '2,714 kWh', year: '2024', note: 'Electricity generated divided by residents.', confidence: 'computed', source: { name: 'Our World in Data energy dataset (Ember, Energy Institute)', url: 'https://github.com/owid/energy-data' } },
{ label: 'Renewable electricity', indicator: 'renewableShare', value: '21.1%', year: '2024', note: 'Mostly solar, hydro and wind.', confidence: 'official', source: { name: 'Our World in Data energy dataset (Ember, Energy Institute)', url: 'https://github.com/owid/energy-data' } },
{ label: 'Energy use per capita', indicator: 'energyPerPerson', value: '16,730 kWh', year: '2024', note: 'All primary energy (power, transport and industry), divided by residents.', confidence: 'computed', source: { name: 'Our World in Data energy dataset (Ember, Energy Institute)', url: 'https://github.com/owid/energy-data' } },
shared['CO2 per capita'],
{ label: 'Top power source', value: 'Gas, 62.4%', year: '2024', note: 'Much of the gas is piped from the United States. Oil is next with 9.5%.', confidence: 'official', source: { name: 'Our World in Data energy dataset (Ember, Energy Institute)', url: 'https://github.com/owid/energy-data' } },
{ label: 'Nuclear reactors', value: '2 units', year: '2026', note: 'Both at Laguna Verde on the Gulf coast in Veracruz.', confidence: 'official', source: { name: 'Wikipedia: Laguna Verde Nuclear Power Station', url: 'https://en.wikipedia.org/wiki/Laguna_Verde_Nuclear_Power_Station' } },
{ label: 'Power imports', value: 'Net exporter', year: '2024', note: 'Net exports of 0.3 TWh, under 0.1% of output.', confidence: 'computed', source: { name: 'Our World in Data energy dataset (Ember, Energy Institute)', url: 'https://github.com/owid/energy-data' } }
], bars: [
{ title: 'Where power comes from', pie: true, year: '2024', confidence: 'official', source: { name: 'Our World in Data energy dataset (Ember, Energy Institute)', url: 'https://github.com/owid/energy-data' }, note: 'Share of electricity generated. Geothermal and other renewables, under 2%, are left out of the slices.', segments: [
{ label: 'Gas', value: 62.4, color: POWER.gas },
{ label: 'Oil', value: 9.5, color: POWER.oil },
{ label: 'Solar', value: 7.2, color: POWER.solar },
{ label: 'Hydro', value: 6.6, color: POWER.hydro },
{ label: 'Wind', value: 5.6, color: POWER.wind },
{ label: 'Coal', value: 3.5, color: POWER.coal },
{ label: 'Nuclear', value: 3.5, color: POWER.nuclear },
{ label: 'Bioenergy', value: 1.7, color: POWER.bio }
] }
] },
{ title: 'Great companies', companies: [
{ name: 'Pemex', initials: 'PX', color: '#1f6b45', sector: 'State oil and gas', figure: '€70.3 bn', figureLabel: 'sales 2025', detail: 'The state oil company', note: 'Sales of 1,529 billion pesos. Converted at 21.74 pesos per euro, the 2025 average.', confidence: 'computed', source: { name: 'Expansión, Las 500 companies ranking 2026', url: 'https://expansion.mx/empresas/2026/06/03/las-500-empresas-2026-top-10-mexico-ranking' }, sourceName: 'Expansión 500, 2026' },
{ name: 'Walmart de México', initials: 'WM', color: '#1f4e8c', sector: 'Retail', figure: '€46.5 bn', figureLabel: 'sales 2025', detail: 'Shops in Mexico and Central America, controlled by the US group Walmart', note: 'Sales of 1,012 billion pesos. Converted at 21.74 pesos per euro, the 2025 average.', confidence: 'computed', source: { name: 'Expansión, Las 500 companies ranking 2026', url: 'https://expansion.mx/empresas/2026/06/03/las-500-empresas-2026-top-10-mexico-ranking' }, sourceName: 'Expansión 500, 2026' },
{ name: 'América Movil', initials: 'AM', color: '#c4413a', sector: 'Telecoms', figure: '€43.4 bn', figureLabel: 'sales 2025', detail: 'Carlos Slim’s phone group, owner of Telcel and Claro', note: 'Sales of 944 billion pesos. Converted at 21.74 pesos per euro, the 2025 average.', confidence: 'computed', source: { name: 'Expansión, Las 500 companies ranking 2026', url: 'https://expansion.mx/empresas/2026/06/03/las-500-empresas-2026-top-10-mexico-ranking' }, sourceName: 'Expansión 500, 2026' },
{ name: 'FEMSA', initials: 'FE', color: '#8c3b2e', sector: 'Shops and drinks', figure: '€38.7 bn', figureLabel: 'sales 2025', detail: 'Runs the OXXO shops and bottles Coca-Cola', note: 'Sales of 841 billion pesos. Converted at 21.74 pesos per euro, the 2025 average.', confidence: 'computed', source: { name: 'Expansión, Las 500 companies ranking 2026', url: 'https://expansion.mx/empresas/2026/06/03/las-500-empresas-2026-top-10-mexico-ranking' }, sourceName: 'Expansión 500, 2026' },
{ name: 'CFE', initials: 'CF', color: '#3d8f5f', sector: 'State electricity', figure: '€31.3 bn', figureLabel: 'sales 2025', detail: 'The state power company', note: 'Sales of 679 billion pesos. Converted at 21.74 pesos per euro, the 2025 average.', confidence: 'computed', source: { name: 'Expansión, Las 500 companies ranking 2026', url: 'https://expansion.mx/empresas/2026/06/03/las-500-empresas-2026-top-10-mexico-ranking' }, sourceName: 'Expansión 500, 2026' }
], shareTitle: 'Their share of the economy', intro: 'How much of the economy the biggest firms account for. Sales are not value added, and part is earned abroad.', bars: [
{ title: 'Who makes the business economy', year: '2023', confidence: 'official', source: { name: 'INEGI, 2024 Economic Censuses, final results', url: 'https://www.inegi.org.mx/contenidos/saladeprensa/boletines/2025/ce/CE2024_def.pdf' }, note: 'Share of gross value added in the 2024 Economic Censuses. Large means more than 250 workers, micro up to 10. These limits differ from the EU ones.', segments: [
{ label: 'Large firms', value: 54.3, color: '#8c3b2e' },
{ label: 'Small & medium firms', value: 29.7, color: '#c98b3a' },
{ label: 'Micro firms', value: 16.0, color: '#6f7a5a' }
] }
], stats: [
{ label: 'Top 5 firms', value: '14% of GDP', year: '2025', note: 'Sales of Pemex, Walmart de México, América Movil, FEMSA and CFE, about €230 billion, divided by 2025 GDP of €1.62 trillion. Sales are not value added.', confidence: 'computed', source: { name: 'Expansión, Las 500 companies ranking 2026', url: 'https://expansion.mx/empresas/2026/06/03/las-500-empresas-2026-top-10-mexico-ranking' } },
{ label: 'Large firms', value: '54%', year: '2023', note: 'Share of value added by firms with more than 250 workers, in the economic census. The limit is not the EU one.', confidence: 'official', source: { name: 'INEGI, 2024 Economic Censuses, final results', url: 'https://www.inegi.org.mx/contenidos/saladeprensa/boletines/2025/ce/CE2024_def.pdf' } }
] }
];
