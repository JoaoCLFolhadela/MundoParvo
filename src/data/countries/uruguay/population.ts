import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const CENSUS: Source = { name: 'INE 2023 Census, via El Economista', url: 'https://eleconomista.com.ar/internacional/censo-uruguay-casi-llega-35-millones-habitantes-acoge-31894-argentinos-n80308' };

export const population: StatSection[] = [
{ title: 'Census', stats: [
shared['Population'],
{ ...shared['Births minus deaths'], note: 'Families have become small and the population is old for the region.' },
{ label: 'Net migration', value: '−1,300', year: '2025', note: 'Slightly more people left than arrived. A modelled international figure.', confidence: 'estimate', source: { name: 'World Bank / UN population figures', url: 'https://data.worldbank.org/indicator/SM.POP.NETM?locations=UY' } },
{ ...shared['Median age'], note: 'Half the people are older.' },
], bars: [
{ ...sharedCharts['Age structure'], note: 'World Bank figures from UN projections.' },
] },
{ title: 'Standard of living', livingTier: true, stats: [
shared['Human Development Index'],
{ ...shared['Life expectancy'], note: 'Average of men and women. Women live several years longer.' },
{ label: 'Minimum wage', value: '€545 / month', year: '2026', note: 'National minimum of 25,383 pesos a month from July 2026. Converted at 46.54 pesos per euro, the 2025 average.', confidence: 'computed', source: { name: 'Government of Uruguay: minimum wage 2026', url: 'https://www.gub.uy/presidencia/comunicacion/noticias/salario-minimo-aumento-enero-julio-2026' } },
{ label: 'Monthly pay', value: 'No comparable figure', note: 'The statistics office publishes a wage index, not an average full-time wage.', confidence: 'unavailable' },
{ label: 'At risk of poverty', value: '24.0%', year: '2024', note: 'Share of people under 60% of the middle income, per person, so a little different from EU figures.', confidence: 'computed', source: { name: 'World Bank Poverty and Inequality Platform', url: 'https://pip.worldbank.org/' } },
] },
{ title: 'Safety & fairness', stats: [
shared['Murder rate'],
shared['Rich–poor gap'],
shared['House price rise'],
shared['Corruption'],
] },
{ title: 'Peoples', intro: 'Most Uruguayans descend from Spanish and Italian immigrants, with African and Indigenous roots too. Recent arrivals come mainly from elsewhere in Latin America.', bars: [
{ title: 'Residents by citizenship', confidence: 'official', note: 'No checked official split by citizenship was found.', segments: [] },
{ title: 'Religion', year: '2020', confidence: 'estimate', pie: true, source: { name: 'Pew Research Center, Religious Composition by Country 2010–2020', url: 'https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/' }, note: 'Pew figure. Uruguay is the least religious country in South America.', segments: [
{ label: 'Christian', value: 44.4, color: '#8c3b2e', icon: 'christian' },
{ label: 'Jewish', value: 0.6, color: '#4f6b7a', icon: 'jewish' },
{ label: 'Other religions', value: 2.6, color: '#9a7f6a', icon: 'other' },
{ label: 'No religion', value: 52.4, color: '#c9b99a', icon: 'none' },
] },
], stats: [
{ label: 'Foreign residents', value: 'No comparable figure', note: 'No checked official count of residents without Uruguayan citizenship was found.', confidence: 'unavailable' },
{ label: 'Born abroad', value: '160,000 (4.7%)', year: '2024', note: 'A United Nations figure, which can differ from the national census.', confidence: 'estimate', source: { name: 'World Bank / UN migrant stock', url: 'https://data.worldbank.org/indicator/SM.POP.TOTL.ZS?locations=UY' } },
{ label: 'Largest foreign group', value: 'Argentina, 31,900', year: '2023', note: 'People born in Argentina, from the 2023 census.', confidence: 'official', source: CENSUS },
], items: [
{ name: 'Argentina', detail: '31,900 (2023)' },
{ name: 'Venezuela', detail: 'Fast-growing since the 2010s' },
{ name: 'Brazil', detail: 'Long settled, many near the border' },
{ name: 'Cuba', detail: 'Mostly recent arrivals' },
{ name: 'Spain', detail: 'An older immigrant generation' },
] },
];
