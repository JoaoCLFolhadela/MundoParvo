import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const DESA: Source = { name: 'UN International Migrant Stock 2024, via PopulationPyramid.net', url: 'https://www.populationpyramid.net/immigration-statistics/en/honduras/2024/' };

export const population: StatSection[] = [
{ title: 'Census', stats: [
shared['Population'],
{ ...shared['Births minus deaths'], note: 'A young population keeps births far ahead of deaths.' },
{ label: 'Net migration', value: '−4,800', year: '2025', note: 'More people left than arrived. A modelled international figure.', confidence: 'estimate', source: { name: 'World Bank / UN population figures', url: 'https://data.worldbank.org/indicator/SM.POP.NETM?locations=HN' } },
{ ...shared['Median age'], note: 'Half the people are older.' },
], bars: [
{ ...sharedCharts['Age structure'], note: 'World Bank figures from UN projections.' },
] },
{ title: 'Standard of living', livingTier: true, stats: [
shared['Human Development Index'],
{ ...shared['Life expectancy'], note: 'Average of men and women. Women live several years longer.' },
{ label: 'Minimum wage', value: '€327–658 / month', year: '2026', note: 'Set by line of work and firm size: from 9,597 lempiras for small farms to 19,299 in finance. Converted at 29.32 lempiras per euro.', confidence: 'computed', source: { name: 'Bloomberg Línea: 2026 minimum wage table', url: 'https://www.bloomberglinea.com/latinoamerica/honduras/salario-minimo-2026-en-honduras-estos-son-los-nuevos-montos-por-actividad-economica/' } },
{ label: 'Monthly pay', value: '€353', year: '2026', note: 'Average labour income of all working people, 10,356 lempiras. It includes part-time and self-employed work, so it is not a full-time wage. Converted at 29.32 lempiras per euro.', confidence: 'computed', source: { name: 'INE household survey, via Estrategia & Negocios', url: 'https://www.revistaeyn.com/empresasymanagement/ingreso-laboral-en-honduras-crece-69-pero-pobreza-alcanza-a-611-de-hogares-FA32105653' } },
{ label: 'At risk of poverty', value: '29.3%', year: '2024', note: 'Share of people under 60% of the middle income, per person. The national poverty line counts far more, about six in ten.', confidence: 'computed', source: { name: 'World Bank Poverty and Inequality Platform', url: 'https://pip.worldbank.org/' } },
] },
{ title: 'Safety & fairness', stats: [
shared['Murder rate'],
shared['Rich–poor gap'],
shared['House price rise'],
shared['Corruption'],
] },
{ title: 'Peoples', intro: 'Most Hondurans are mestizo. The Lenca, Miskito, Tolupán, Pech, Tawahka, Maya Chortí and Nahua are native peoples, and the Garífuna and English-speaking islanders live along the Caribbean.', bars: [
{ title: 'Residents by citizenship', confidence: 'official', note: 'No recent official count by citizenship was found.', segments: [] },
{ title: 'Religion', year: '2020', confidence: 'estimate', pie: true, source: { name: 'Pew Research Center, Religious Composition by Country 2010–2020', url: 'https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/' }, note: 'Pew figure. Christians are split between evangelical churches and Catholics.', segments: [
{ label: 'Christian', value: 88.4, color: '#8c3b2e', icon: 'christian' },
{ label: 'Other religions', value: 1.8, color: '#9a7f6a', icon: 'other' },
{ label: 'No religion', value: 9.8, color: '#c9b99a', icon: 'none' },
] },
], stats: [
{ label: 'Foreign residents', value: 'No comparable figure', note: 'No recent official count by citizenship was found.', confidence: 'unavailable' },
{ label: 'Born abroad', value: '40,000 (0.4%)', year: '2024', note: 'UN count of residents born in another country.', confidence: 'estimate', source: { name: 'World Bank / UN migrant stock', url: 'https://data.worldbank.org/indicator/SM.POP.TOTL?locations=HN' } },
{ label: 'Largest foreign group', value: 'El Salvador, 9,200', year: '2024', note: 'By country of birth.', confidence: 'estimate', source: DESA },
], items: [
{ name: 'El Salvador', detail: '9,200 (2024)' },
{ name: 'Nicaragua', detail: '8,100 (2024)' },
{ name: 'United States', detail: '7,100 (2024)' },
{ name: 'Guatemala', detail: '4,800 (2024)' },
{ name: 'Mexico', detail: '1,600 (2024)' },
] },
];
