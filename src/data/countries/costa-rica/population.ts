import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const FX = 'Converted at about 569 colones per euro, the 2025 average.';
const UN: Source = { name: 'UN migrant stock, via World Bank', url: 'https://data.worldbank.org/indicator/SM.POP.TOTL.ZS?locations=CR' };

export const population: StatSection[] = [
{ title: 'Census', stats: [
shared['Population'],
{ ...shared['Births minus deaths'], note: 'The gap is narrowing fast as births fall.' },
{ label: 'Net migration', value: '+1,000', year: '2025', note: 'Arrivals minus departures, a modelled international figure.', confidence: 'estimate', source: { name: 'World Bank / UN population figures', url: 'https://data.worldbank.org/indicator/SM.POP.NETM?locations=CR' } },
{ ...shared['Median age'], note: 'Half the people are older.' },
], bars: [
{ ...sharedCharts['Age structure'], note: 'World Bank figures from UN projections.' },
] },
{ title: 'Standard of living', livingTier: true, stats: [
shared['Human Development Index'],
{ ...shared['Life expectancy'], note: 'Among the longest lives in Latin America.' },
{ label: 'Minimum wage', value: '€656 / month', year: '2026', note: `Private sector floor for unskilled work, 373,092 colones. Skilled work has a higher floor, and a thirteenth month is paid each year. ${FX}`, confidence: 'computed', source: { name: 'Bloomberg Línea: 2026 minimum wages', url: 'https://www.bloomberglinea.com/latinoamerica/costa-rica/salario-minimo-2026-en-costa-rica-nuevos-montos-para-el-sector-privado/' } },
{ label: 'Monthly pay', value: '€1,506', year: '2026', note: `Mean salary reported to social security in October 2026, 857,000 colones, before tax. Informal work is not counted and the typical salary is much lower. ${FX}`, confidence: 'computed', source: { name: 'El Financiero: salaries in 2026', url: 'https://www.elfinancierocr.com/economia-y-politica/salarios-2026-como-se-compara-su-sueldo-con-los/V6QHWSHUVBE5JEGHO7CAD4DRJA/story/' } },
{ label: 'At risk of poverty', value: '26.4%', year: '2025', note: 'Share of people under 60% of the middle income, per person, so a little different from EU figures.', confidence: 'computed', source: { name: 'World Bank Poverty and Inequality Platform', url: 'https://pip.worldbank.org/' } },
] },
{ title: 'Safety & fairness', stats: [
shared['Murder rate'],
shared['Rich–poor gap'],
shared['House price rise'],
shared['Corruption'],
] },
{ title: 'Peoples', intro: 'Most Costa Ricans are of mixed or European descent. There are Afro-Caribbean communities around Limón, several Indigenous peoples and many Nicaraguans.', bars: [
{ title: 'Residents by citizenship', confidence: 'official', note: 'No recent official count of residents by citizenship was found.', segments: [] },
{ title: 'Religion', year: '2020', confidence: 'estimate', pie: true, source: { name: 'Pew Research Center, Religious Composition by Country 2010–2020', url: 'https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/' }, note: 'Pew figure. Catholicism is the state religion, and evangelical churches have grown quickly.', segments: [
{ label: 'Christian', value: 87.9, color: '#8c3b2e', icon: 'christian' },
{ label: 'Other religions', value: 2.0, color: '#9a7f6a', icon: 'other' },
{ label: 'No religion', value: 10.1, color: '#c9b99a', icon: 'none' },
] },
], stats: [
{ label: 'Foreign residents', value: 'No comparable figure', note: 'No recent official count by citizenship was found.', confidence: 'unavailable' },
{ label: 'Born abroad', value: '628,000 (12.2%)', year: '2024', note: 'People born in another country, a modelled international figure.', confidence: 'estimate', source: UN },
{ label: 'Largest foreign group', value: 'Nicaragua', year: '2024', note: 'Nicaraguans are by far the largest group born abroad.', confidence: 'estimate', source: { name: 'Wikipedia: Immigration to Costa Rica', url: 'https://en.wikipedia.org/wiki/Immigration_to_Costa_Rica' } },
], items: [
{ name: 'Nicaragua', detail: 'By far the largest group' },
{ name: 'Colombia', detail: 'Long-settled and growing' },
{ name: 'United States', detail: 'Many retirees' },
{ name: 'Venezuela', detail: 'Mostly recent arrivals' },
{ name: 'El Salvador', detail: 'A long-standing community' },
] },
];
