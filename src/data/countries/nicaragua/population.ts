import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const FX = 'Converted at 41.4 córdobas per euro.';
const UNDESA: Source = { name: 'UN migrant stock figures, via Wikipedia: Immigration to Nicaragua', url: 'https://en.wikipedia.org/wiki/Immigration_to_Nicaragua' };

export const population: StatSection[] = [
{ title: 'Census', stats: [
shared['Population'],
{ ...shared['Births minus deaths'], note: 'Births far outnumber deaths, though families are getting smaller.' },
{ label: 'Net migration', value: '−8,400', year: '2025', note: 'More people left than arrived. A modelled international figure that may miss much of the recent emigration.', confidence: 'estimate', source: { name: 'World Bank / UN population figures', url: 'https://data.worldbank.org/indicator/SM.POP.NETM?locations=NI' } },
{ ...shared['Median age'], note: 'Half the people are older.' },
], bars: [
{ ...sharedCharts['Age structure'], note: 'World Bank figures from UN projections.' },
] },
{ title: 'Standard of living', livingTier: true, stats: [
shared['Human Development Index'],
{ ...shared['Life expectancy'], note: 'Average of men and women. Women live a few years longer.' },
{ label: 'Minimum wage', value: '€150–335 / month', year: '2026', note: `Set by sector: lowest in farming (6,188 córdobas, plus food), highest in building and finance (13,848). Free trade zones have their own rate of 9,987. ${FX}`, confidence: 'computed', source: { name: 'La Prensa: 2026 minimum wages', url: 'https://www.laprensani.com/2026/03/05/economia/3643996-con-un-ajuste-del-4-estos-son-los-salarios-minimos-que-regiran-en-2026' } },
{ label: 'Monthly pay', value: '€398', year: '2026', note: `Average wage of workers registered with social security, 16,463 córdobas in September 2026. Informal workers are left out, and it is not limited to full-time jobs. Before tax. ${FX}`, confidence: 'computed', source: { name: 'Central Bank of Nicaragua, via La Prensa', url: 'https://www.laprensani.com/2026/11/19/economia/3814035-salario-promedio-de-los-afiliados-al-inss-se-reduce-436-cordobas-en-cinco-meses-segun-cifras-del-bcn' } },
{ label: 'At risk of poverty', value: 'No comparable figure', note: 'No recent survey on this measure. The last national poverty rate, 24.9% in 2016, uses a different line.', confidence: 'unavailable' },
] },
{ title: 'Safety & fairness', stats: [
shared['Murder rate'],
{ ...shared['Rich–poor gap'], note: 'No recent household survey has been published.' },
{ ...shared['House price rise'], note: 'No official house price index.' },
shared['Corruption'],
] },
{ title: 'Peoples', intro: 'Most people are mestizo, of mixed Indigenous and European descent. The Caribbean coast is home to Miskito, Mayangna, Rama, Creole and Garifuna communities.', bars: [
{ title: 'Residents by citizenship', confidence: 'official', note: 'No recent official count of residents by citizenship.', segments: [] },
{ title: 'Religion', year: '2020', confidence: 'estimate', pie: true, source: { name: 'Pew Research Center, Religious Composition by Country 2010–2020', url: 'https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/' }, note: 'Pew figure. Christians are split between Catholics and a large, growing Protestant side.', segments: [
{ label: 'Christian', value: 84.8, color: '#8c3b2e', icon: 'christian' },
{ label: 'Other religions', value: 2.0, color: '#9a7f6a', icon: 'other' },
{ label: 'No religion', value: 13.2, color: '#c9b99a', icon: 'none' },
] },
], stats: [
{ label: 'Foreign residents', value: 'No comparable figure', note: 'No recent count by citizenship.', confidence: 'unavailable' },
{ label: 'Born abroad', value: '42,000 (0.6%)', year: '2020', note: 'People born in another country.', confidence: 'estimate', source: UNDESA },
{ label: 'Largest foreign group', value: 'Honduras, 13,100', year: '2020', note: 'People born in Honduras.', confidence: 'estimate', source: UNDESA },
], items: [
{ name: 'Honduras', detail: '13,100 (2020)' },
{ name: 'Costa Rica', detail: '11,300 (2020)' },
{ name: 'United States', detail: '3,800 (2020)' },
{ name: 'El Salvador', detail: '2,600 (2020)' },
{ name: 'Guatemala', detail: '1,800 (2020)' },
] },
];
