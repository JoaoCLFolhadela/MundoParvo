import type { StatSection } from '../../types';
import { shared, sharedCharts } from './shared';

const NONE = 'No published count';

export const population: StatSection[] = [
{ title: 'Census', stats: [
shared['Population'],
{ ...shared['Births minus deaths'], note: 'Families are getting smaller but the country is very young.' },
{ label: 'Net migration', value: '−17,079', year: '2025', note: 'More people left than arrived. A modelled international figure.', confidence: 'estimate', source: { name: 'World Bank / UN population figures', url: 'https://data.worldbank.org/indicator/SM.POP.NETM?locations=GH' } },
{ ...shared['Median age'], note: 'Half the people are younger.' },
], bars: [
{ ...sharedCharts['Age structure'], note: 'World Bank figures from UN projections.' },
] },
{ title: 'Standard of living', livingTier: true, stats: [
shared['Human Development Index'],
{ ...shared['Life expectancy'], note: 'Average of men and women.' },
{ label: 'Minimum wage', value: '€41 / month', year: '2026', note: 'The legal rate is daily, 21.77 cedis; a month is counted here as 27 working days. Converted at 14.19 cedis per euro. It rises in 2027.', confidence: 'computed', source: { name: 'Daily Graphic: daily minimum wage', url: 'https://www.graphic.com.gh/news/general-news/ghana-news-minimum-wage-rises-to-ghc25-04-in-2027-ghc28-79-for-2028.html' } },
{ label: 'Monthly pay', value: 'No comparable figure', note: 'The statistics office’s earnings figure covers all kinds of work, not the pay of full-time employees.', confidence: 'unavailable' },
{ label: 'At risk of poverty', value: '26.7%', year: '2016', note: 'Share of people under 60% of the middle level of consumption, per person, so a little different from EU figures.', confidence: 'computed', source: { name: 'World Bank Poverty and Inequality Platform', url: 'https://pip.worldbank.org/' } },
] },
{ title: 'Safety & fairness', stats: [
shared['Murder rate'],
shared['Rich–poor gap'],
shared['House price rise'],
shared['Corruption'],
] },
{ title: 'Peoples', intro: 'Many peoples share the country. In the 2021 figures the Akan were the largest group (46%), followed by the Mole-Dagbani, Ewe and Ga-Dangme.', bars: [
{ title: 'Residents by citizenship', confidence: 'official', note: 'No comparable split by citizenship was found.', segments: [] },
{ title: 'Religion', year: '2020', confidence: 'estimate', pie: true, source: { name: 'Pew Research Center, Religious Composition by Country 2010–2020', url: 'https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/' }, note: 'Pew figure. Traditional religions fall under other.', segments: [
{ label: 'Christian', value: 71.3, color: '#8c3b2e', icon: 'christian' },
{ label: 'Muslim', value: 19.9, color: '#2f6b5a', icon: 'muslim' },
{ label: 'Other religions', value: 7.8, color: '#9a7f6a', icon: 'other' },
{ label: 'No religion', value: 1.1, color: '#c9b99a', icon: 'none' },
] },
], stats: [
{ label: 'Foreign residents', value: 'No comparable figure', note: 'No recent share of non-citizens was found.', confidence: 'unavailable' },
{ label: 'Born abroad', value: '0.53 M (1.5%)', year: '2024', note: 'People living in Ghana who were born in another country. An international figure.', confidence: 'estimate', source: { name: 'World Bank: international migrant stock', url: 'https://data.worldbank.org/indicator/SM.POP.TOTL.ZS?locations=GH' } },
{ label: 'Largest foreign group', value: 'No comparable figure', note: 'Neighbouring West Africans make up much of the foreign population, but no recent count by country was found.', confidence: 'unavailable' },
], items: [
{ name: 'Togo', detail: NONE },
{ name: 'Nigeria', detail: NONE },
{ name: 'Côte d’Ivoire', detail: NONE },
{ name: 'Burkina Faso', detail: NONE },
{ name: 'Liberia', detail: NONE },
] },
];
