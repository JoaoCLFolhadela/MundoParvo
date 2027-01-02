import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const FX = 'Converted at 4.03 soles per euro, the 2025 average.';
const UNHCR: Source = { name: 'UNHCR Peru quarterly update, January to March 2026', url: 'https://www.unhcr.org/sites/default/files/2026-05/peru-quarterly-update-january-march-2026.pdf' };

export const population: StatSection[] = [
{ title: 'Census', stats: [
shared['Population'],
{ ...shared['Births minus deaths'], note: 'The gap is narrowing as families get smaller.' },
{ label: 'Net migration', value: '+12,000', year: '2025', note: 'Arrivals minus departures. A modelled international figure.', confidence: 'estimate', source: { name: 'World Bank / UN population figures', url: 'https://data.worldbank.org/indicator/SM.POP.NETM?locations=PE' } },
{ ...shared['Median age'], note: 'Half the people are older.' },
], bars: [
{ ...sharedCharts['Age structure'], note: 'World Bank figures from UN projections.' },
] },
{ title: 'Standard of living', livingTier: true, stats: [
shared['Human Development Index'],
{ ...shared['Life expectancy'], note: 'Average of men and women.' },
{ label: 'Minimum wage', value: '€305 / month', year: '2026', note: `1,230 soles since 1 October 2026. A rise to 1,300 is promised once El Niño has passed. ${FX}`, confidence: 'computed', source: { name: 'El Peruano: new minimum wage', url: 'https://elperuano.pe/noticia/305675-gobierno-oficializa-aumento-del-sueldo-minimo-vital-subira-a-1230-a-partir-del-1-de-octubre' } },
{ label: 'Monthly pay', value: '€468', year: '2025', note: `Average labour income, 1,887 soles. It covers all workers, self-employed and informal included, so it is not a full-time wage. ${FX}`, confidence: 'computed', source: { name: 'INEI, via La República', url: 'https://larepublica.pe/economia/2026/04/30/peru-supero-los-175-millones-de-trabajadores-en-2025-segun-el-inei-cuanto-crecio-el-promedio-mensual-hnews-1047900' } },
{ label: 'At risk of poverty', value: '24.0%', year: '2024', note: 'Share of people under 60% of the middle income, per person, so a little different from EU figures.', confidence: 'computed', source: { name: 'World Bank Poverty and Inequality Platform', url: 'https://pip.worldbank.org/' } },
] },
{ title: 'Safety & fairness', stats: [
shared['Murder rate'],
shared['Rich–poor gap'],
{ ...shared['House price rise'], note: 'No series on a comparable basis.' },
shared['Corruption'],
] },
{ title: 'Peoples', intro: 'Most Peruvians are of mixed Indigenous and European descent. Many are Quechua or Aymara, others belong to Amazonian peoples, and there are Afro-Peruvians and families of Chinese and Japanese origin.', bars: [
{ title: 'Residents by citizenship', year: '2024', confidence: 'estimate', source: { name: 'World Bank: international migrant stock', url: 'https://data.worldbank.org/indicator/SM.POP.TOTL.ZS?locations=PE' }, note: 'Based on people born abroad, as no full count by citizenship was found.', segments: [
{ label: 'Born in Peru', value: 94.6, color: '#2f6b5a' },
{ label: 'Born abroad', value: 5.4, color: '#d9b23d' },
] },
{ title: 'Religion', year: '2020', confidence: 'estimate', pie: true, source: { name: 'Pew Research Center, Religious Composition by Country 2010–2020', url: 'https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/' }, note: 'Pew figure. Most Christians are Catholic, with a growing evangelical share.', segments: [
{ label: 'Christian', value: 94.5, color: '#8c3b2e', icon: 'christian' },
{ label: 'Other religions', value: 0.4, color: '#9a7f6a', icon: 'other' },
{ label: 'No religion', value: 5.1, color: '#c9b99a', icon: 'none' },
] },
], stats: [
{ label: 'Foreign residents', value: 'No comparable figure', note: 'No full recent count of residents by citizenship was found.', confidence: 'unavailable' },
{ label: 'Born abroad', value: '1.8 M (5.4%)', year: '2024', note: 'A sharp rise, mostly from Venezuela.', confidence: 'estimate', source: { name: 'World Bank / UN migrant stock', url: 'https://data.worldbank.org/indicator/SM.POP.TOTL?locations=PE' } },
{ label: 'Largest foreign group', value: 'Venezuela, 1.64 M', year: '2026', note: 'Refugees and migrants who have left Venezuela.', confidence: 'official', source: UNHCR },
], items: [
{ name: 'Venezuela', detail: '1.64 million (2026)' },
{ name: 'Colombia', detail: '44,300' },
{ name: 'Ecuador', detail: '14,200' },
{ name: 'United States', detail: '13,400' },
{ name: 'Spain', detail: '13,400' },
] },
];
