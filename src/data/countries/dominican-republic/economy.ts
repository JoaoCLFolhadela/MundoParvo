import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const FX = 'Converted at 70.04 pesos per euro, the 2025 average used across this atlas.';
const WB_GVA: Source = { name: 'World Bank: value added by sector', url: 'https://data.worldbank.org/indicator/NV.IND.TOTL.ZS?locations=DO' };

export const economy: StatSection[] = [
{ title: 'Treasury', stats: [
{ ...shared['GDP'], note: 'World Bank figure in euros. The largest economy in the Caribbean.' },
{ ...shared['GDP per capita'], note: 'GDP divided by population, in euros.' },
{ ...shared['GDP growth'], note: 'Change in output after inflation, a slow year by local standards.' },
{ ...shared['Unemployment'], note: 'International measure.' },
{ ...shared['Inflation'], note: 'Consumer prices, annual average.' },
{ ...shared['Exports'], note: 'Goods and services, with tourism a large part. The United States is the main buyer of goods.' },
{ ...shared['Public debt'], note: 'IMF figure for government debt.' },
shared['Budget balance'],
{ label: 'Credit rating', value: 'BB', year: '2026', note: 'S&P grade, two steps below investment grade. It was raised from BB− in December 2022.', confidence: 'estimate', source: { name: 'FXEmpire: Dominican Republic credit ratings', url: 'https://www.fxempire.com/macro/credit-ratings/dominican-republic' } },
{ label: 'Currency', value: 'Peso', note: `The Dominican peso, which floats against other money. ${FX}`, confidence: 'official', source: { name: 'Banco Central de la República Dominicana', url: 'https://www.bancentral.gov.do/' } },
] },
{ title: 'Spending', stats: [
{ ...shared['Military spending'], note: 'Much of the army’s work is guarding the border.' },
{ ...shared['Education spending'], note: 'Public spending; a 2013 budget rule sharply raised it.' },
shared['Health spending'],
] },
{ title: 'Industry & trade', stats: [], bars: [
{ title: 'What it makes', pie: true, year: '2025', confidence: 'computed', source: WB_GVA, note: 'Shares of gross value added, rescaled from World Bank shares of GDP. Other industry is mining, energy and building.', segments: [
{ label: 'Farming & fishing', value: 4.9, color: '#6f7a5a' },
{ label: 'Manufacturing', value: 13.2, color: '#8c3b2e' },
{ label: 'Mining, energy & building', value: 17.3, color: '#a8a27a' },
{ label: 'Services', value: 64.6, color: '#d8cdb0' },
] },
{ title: 'What it exports', pie: true, year: '2025', confidence: 'computed', source: { name: 'World Bank: shares of merchandise exports', url: 'https://data.worldbank.org/indicator/TX.VAL.FOOD.ZS.UN?locations=DO' }, note: 'Goods only; services are left out. Other goods includes gold not counted as ore.', segments: [
{ label: 'Manufactured goods', value: 54.0, color: '#4f6b7a' },
{ label: 'Food & drink', value: 24.7, color: '#6f7a5a' },
{ label: 'Ores & metals', value: 2.5, color: '#a8a27a' },
{ label: 'Oil, gas & fuels', value: 0.6, color: '#8c3b2e' },
{ label: 'Timber & raw farm goods', value: 0.5, color: '#c98b3a' },
{ label: 'Other goods', value: 17.7, color: '#d8cdb0' },
] },
] },
{ title: 'Energy', stats: [
{ ...shared['Power produced'], note: 'Electricity generated.' },
{ ...shared['Power per capita'], note: 'Electricity generated divided by residents.' },
{ ...shared['Renewable electricity'], note: 'Solar, hydro and wind.' },
{ ...shared['Energy use per capita'], note: 'All primary energy, divided by residents.' },
shared['CO2 per capita'],
{ label: 'Top power source', value: 'Coal, 29.1%', year: '2025', note: 'Gas and oil come next. All the fuel is imported.', confidence: 'official', source: { name: 'Our World in Data energy dataset (Ember, Energy Institute)', url: 'https://github.com/owid/energy-data' } },
{ label: 'Nuclear reactors', value: 'None', note: 'No nuclear power is produced.', confidence: 'official', source: { name: 'Our World in Data energy dataset (Ember, Energy Institute)', url: 'https://github.com/owid/energy-data' } },
{ ...shared['Power imports'], note: 'The grid is not linked to any other country.' },
], bars: [
{ ...sharedCharts['Where power comes from'], note: 'Share of electricity generated, by source.' },
] },
{ title: 'Great companies', companies: [
{ name: 'Banreservas', initials: 'BR', color: '#1f4e8c', sector: 'Banking', figure: '€2.31 bn', figureLabel: 'total income 2024', detail: 'The state bank, the largest in the country', note: 'Total income of 148.9 billion pesos, converted at 64.5 pesos per euro, the 2024 average.', confidence: 'computed', source: { name: 'Banreservas, annual report 2024', url: 'https://www.banreservas.com/media/1idnf5qt/memorias-banreservas-2024.pdf' } },
{ name: 'Pueblo Viejo', initials: 'PV', color: '#c9a400', sector: 'Gold mining', figure: '€2.05 bn', figureLabel: 'revenue 2025', detail: 'One of the largest gold mines in the Americas, run by Barrick', note: 'Revenue of 2,313 million US dollars, converted at 1.13 dollars per euro.', confidence: 'estimate', source: { name: 'Actividades Económicas: largest Dominican companies by revenue', url: 'https://actividadeseconomicas.org/las-10-principales-empresas-mas-grandes-por-ingresos-en-republica-dominicana/' } },
{ name: 'Banco Popular Dominicano', initials: 'BP', color: '#c8602a', sector: 'Banking', figure: '€1.78 bn', figureLabel: 'total income 2024', detail: 'The largest private bank', note: 'Total income of 114.6 billion pesos, converted at 64.5 pesos per euro, the 2024 average.', confidence: 'computed', source: { name: 'Banco Popular, annual report 2024', url: 'https://popularenlinea.com/Personas/Paginas/informeGestionAnual/BancoPopular/2025/assets/documents/IGA_BPD_2024.pdf' } },
{ name: 'AES Dominicana', initials: 'AES', color: '#2f6b5a', sector: 'Power', figure: '€1.21 bn', figureLabel: 'revenue 2025', detail: 'Power plants and a gas terminal, part of the US group AES', note: 'Revenue of 1,363 million US dollars, converted at 1.13 dollars per euro.', confidence: 'estimate', source: { name: 'Actividades Económicas: largest Dominican companies by revenue', url: 'https://actividadeseconomicas.org/las-10-principales-empresas-mas-grandes-por-ingresos-en-republica-dominicana/' } },
{ name: 'Edesur Dominicana', initials: 'ED', color: '#34698c', sector: 'Electricity', figure: '€716 m', figureLabel: 'revenue 2025', detail: 'State company that distributes power in the south', note: 'Revenue of 809 million US dollars, converted at 1.13 dollars per euro.', confidence: 'estimate', source: { name: 'Actividades Económicas: largest Dominican companies by revenue', url: 'https://actividadeseconomicas.org/las-10-principales-empresas-mas-grandes-por-ingresos-en-republica-dominicana/' } },
], shareTitle: 'Their share of the economy', intro: 'Large firms that publish their revenue, or whose revenue is reported.', bars: [
{ title: 'Who makes the business economy', confidence: 'official', note: 'No comparable official split by firm size was found.', segments: [] },
], stats: [
{ label: 'Top 5 firms', value: '7.1% of GDP', note: '(€2.31 + 2.05 + 1.78 + 1.21 + 0.72 bn) = €8.07 bn of revenue and bank income, 2024 and 2025, ÷ GDP of €113 bn.', confidence: 'estimate', source: { name: 'Actividades Económicas: largest Dominican companies by revenue', url: 'https://actividadeseconomicas.org/las-10-principales-empresas-mas-grandes-por-ingresos-en-republica-dominicana/' } },
{ label: 'Large firms', value: 'No comparable figure', note: 'No official share of output by firm size on a comparable basis was found.', confidence: 'unavailable' },
] },
];
