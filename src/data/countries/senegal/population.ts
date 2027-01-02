import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const UNSTOCK: Source = { name: 'World Bank: international migrant stock (UN figures)', url: 'https://data.worldbank.org/indicator/SM.POP.TOTL?locations=SN' };
const CENSUS: Source = { name: 'ANSD 2023 census, via Ndarinfo', url: 'https://www.ndarinfo.com/Diversite-des-etrangers-au-Senegal-en-2023-les-ressortissants-guineens-arrivent-en-tete-avec-403-Ansd_a38644.html' };

export const population: StatSection[] = [
{ title: 'Census', stats: [
shared['Population'],
{ ...shared['Births minus deaths'], note: 'Families are large, so the population grows fast.' },
{ label: 'Net migration', value: '−12,600', year: '2025', note: 'More people left than arrived. A modelled international figure.', confidence: 'estimate', source: { name: 'World Bank / UN population figures', url: 'https://data.worldbank.org/indicator/SM.POP.NETM?locations=SN' } },
{ ...shared['Median age'], note: 'Half the people are younger.' },
], bars: [
{ ...sharedCharts['Age structure'], note: 'World Bank figures from UN projections.' },
] },
{ title: 'Standard of living', livingTier: true, stats: [
shared['Human Development Index'],
{ ...shared['Life expectancy'], note: 'Average of men and women. Women live longer.' },
{ label: 'Minimum wage', value: '€98 / month', year: '2023', note: 'General minimum of 370.526 CFA francs an hour over a 40-hour week. Farm work has a lower floor. Converted at 655.957 CFA francs per euro.', confidence: 'computed', source: { name: 'Financial Afrik: minimum wage raise of 2023', url: 'https://www.financialafrik.com/2023/08/20/le-senegal-augmente-son-smig-de-11/' } },
{ label: 'Monthly pay', value: 'No comparable figure', note: 'No recent official average of gross full-time pay was found. Much work is informal.', confidence: 'unavailable' },
{ label: 'At risk of poverty', value: '18.1%', year: '2021', note: 'Share under 60% of the middle level of consumption, per person, so not the same as the national poverty line.', confidence: 'computed', source: { name: 'World Bank Poverty and Inequality Platform', url: 'https://pip.worldbank.org/' } },
] },
{ title: 'Safety & fairness', stats: [
shared['Murder rate'],
shared['Rich–poor gap'],
shared['House price rise'],
shared['Corruption'],
] },
{ title: 'Peoples', intro: 'The Wolof are the largest people, followed by the Pulaar speakers and the Serer, with Mandinka, Jola, Soninke and others. Wolof serves as the common language.', bars: [
{ title: 'Residents by citizenship', year: '2024', confidence: 'estimate', source: UNSTOCK, note: 'Uses the share of residents born abroad as a stand-in for foreign citizens.', segments: [
{ label: 'Senegalese citizens', value: 98.5, color: '#2f6b5a' },
{ label: 'Foreign nationals', value: 1.5, color: '#d9b23d' },
] },
{ title: 'Religion', year: '2020', confidence: 'estimate', pie: true, source: { name: 'Pew Research Center, Religious Composition by Country 2010–2020', url: 'https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/' }, note: 'Pew figure.', segments: [
{ label: 'Muslim', value: 97.6, color: '#2f6b5a', icon: 'muslim' },
{ label: 'Christian', value: 2.4, color: '#8c3b2e', icon: 'christian' },
] },
], stats: [
{ label: 'Foreign residents', value: '1.5%', year: '2024', note: 'Based on residents born abroad, about 282,000 people.', confidence: 'estimate', source: UNSTOCK },
{ label: 'Born abroad', value: '282,000 (1.5%)', year: '2024', note: 'People living in Senegal who were born in another country.', confidence: 'official', source: UNSTOCK },
{ label: 'Largest foreign group', value: 'Guinea, 40.3%', year: '2023', note: 'Share of all foreigners counted in the 2023 census.', confidence: 'official', source: CENSUS },
], items: [
{ name: 'Guinea', detail: '40.3% of foreigners (2023)' },
{ name: 'Mali', detail: 'Neighbour to the east' },
{ name: 'The Gambia', detail: 'Neighbour almost enclosed by Senegal' },
{ name: 'Guinea-Bissau', detail: 'Neighbour to the south' },
{ name: 'Mauritania', detail: 'Neighbour to the north' },
] },
];
