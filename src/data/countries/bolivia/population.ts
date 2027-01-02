import type { StatSection } from '../../types';
import { shared, sharedCharts } from './shared';

export const population: StatSection[] = [
{ title: 'Census', stats: [
{ ...shared['Population'], note: 'World Bank figure. The 2024 census counted 11.4 million.' },
{ ...shared['Births minus deaths'], note: 'Still a young, growing population.' },
{ label: 'Net migration', value: '−3,179', year: '2025', note: 'Slightly more people left than arrived. A modelled international figure.', confidence: 'estimate', source: { name: 'World Bank (SM.POP.NETM)', url: 'https://data.worldbank.org/indicator/SM.POP.NETM?locations=BO' } },
{ ...shared['Median age'], note: 'Half the people are older.' },
], bars: [
{ ...sharedCharts['Age structure'], note: 'World Bank figures from UN projections.' },
] },
{ title: 'Standard of living', livingTier: true, stats: [
shared['Human Development Index'],
{ ...shared['Life expectancy'], note: 'Average of men and women. Among the lowest in South America.' },
{ label: 'Minimum wage', value: '€265 / month', year: '2026', note: 'National minimum of 3,300 bolivianos a month, converted at 12.43 per euro (December 2026).', confidence: 'computed', source: { name: 'Bloomberg Línea: Bolivia raises the minimum wage 20%', url: 'https://www.bloomberglinea.com/latinoamerica/bolivia/rodrigo-paz-aumenta-un-20-el-salario-minimo-en-bolivia/' } },
{ label: 'Monthly pay', value: 'No comparable figure', note: 'No recent official mean wage for full-time employees was found.', confidence: 'unavailable' },
{ label: 'At risk of poverty', value: 'No comparable figure', note: 'No figure on the same basis was found. By the national poverty line, 37.7% were poor in 2022.', confidence: 'unavailable' },
] },
{ title: 'Safety & fairness', stats: [
shared['Murder rate'],
shared['Rich–poor gap'],
shared['House price rise'],
shared['Corruption'],
] },
{ title: 'Peoples', intro: 'Most Bolivians have Indigenous roots, mixed or not. Quechua and Aymara are the largest peoples of the highlands and valleys, and dozens of others live mainly in the lowlands.', bars: [
{ title: 'Residents by citizenship', confidence: 'official', note: 'No count of residents by citizenship was found.', segments: [
] },
{ title: 'Religion', year: '2020', confidence: 'estimate', pie: true, source: { name: 'Pew Research Center, Religious Composition by Country 2010–2020', url: 'https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/' }, note: 'Pew figure. Most Christians are Catholic; Andean rites are often practised alongside.', segments: [
{ label: 'Christian', value: 88.9, color: '#8c3b2e', icon: 'christian' },
{ label: 'Other religions', value: 1.5, color: '#9a7f6a', icon: 'other' },
{ label: 'No religion', value: 9.6, color: '#c9b99a', icon: 'none' },
] },
], stats: [
{ label: 'Foreign residents', value: 'No comparable figure', note: 'The census figure found counts birthplace, not citizenship.', confidence: 'unavailable' },
{ label: 'Born abroad', value: '0.18 M (1.5%)', year: '2024', note: '175,017 people, up from about 119,000 in 2012.', confidence: 'computed', source: { name: 'INE census 2024, via Urbe Bolivia', url: 'https://urbe.bo/bolivia-pais-de-llegada-la-inmigracion-crecio-50-en-12-anos-y-cambia-el-mapa-demografico/' } },
{ label: 'Largest foreign group', value: 'Argentina, 58,886', year: '2024', note: 'People born in Argentina, including children of Bolivians who came home.', confidence: 'official', source: { name: 'INE census 2024, via Urbe Bolivia', url: 'https://urbe.bo/bolivia-pais-de-llegada-la-inmigracion-crecio-50-en-12-anos-y-cambia-el-mapa-demografico/' } },
], items: [
{ name: 'Argentina', detail: '58,886 (2024)' },
{ name: 'Brazil', detail: '28,399 (2024)' },
{ name: 'Mexico', detail: '19,320 (2024)' },
{ name: 'Peru', detail: '17,548 (2024)' },
{ name: 'Spain', detail: '12,067 (2024)' },
] },
];
