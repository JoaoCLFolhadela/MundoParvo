import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const CENSUS: Source = { name: 'INE Cabo Verde 2021 Census, via RTP', url: 'https://www.rtp.pt/noticias/mundo/ine-um-terco-dos-estrangeiros-residentes-em-cabo-verde-e-da-guine-bissau_n1396294' };

export const population: StatSection[] = [
{ title: 'Census', stats: [
{ ...shared['Population'], note: 'World Bank figure. About half live on Santiago.' },
{ ...shared['Births minus deaths'], note: 'Families are getting smaller.' },
{ label: 'Net migration', value: '−1,300', year: '2025', note: 'More people left than arrived. A modelled international figure.', confidence: 'estimate', source: { name: 'World Bank / UN population figures', url: 'https://data.worldbank.org/indicator/SM.POP.NETM?locations=CV' } },
{ ...shared['Median age'], note: 'Half the people are older.' },
], bars: [
{ ...sharedCharts['Age structure'], note: 'World Bank figures from UN projections.' },
] },
{ title: 'Standard of living', livingTier: true, stats: [
shared['Human Development Index'],
{ ...shared['Life expectancy'], note: 'Average of men and women. Women live longer.' },
{ label: 'Minimum wage', value: '€154 / month', year: '2025', note: 'Private sector minimum of 17,000 escudos a month from January 2025; the public sector floor is 19,000. Converted at 110.6 escudos per euro.', confidence: 'computed', source: { name: 'Forbes África Lusófona: new minimum wage', url: 'https://forbesafricalusofona.com/cabo-verde-tem-novo-salario-minimo/' } },
{ label: 'Monthly pay', value: 'No comparable figure', note: 'No official mean pay per full-time employee was found.', confidence: 'unavailable' },
{ label: 'At risk of poverty', value: '23.9%', year: '2015', note: 'Share of people under 60% of the middle consumption, per person.', confidence: 'computed', source: { name: 'World Bank Poverty and Inequality Platform', url: 'https://pip.worldbank.org/' } },
] },
{ title: 'Safety & fairness', stats: [
shared['Murder rate'],
shared['Rich–poor gap'],
shared['House price rise'],
shared['Corruption'],
] },
{ title: 'Peoples', intro: 'Most Cape Verdeans descend from both Portuguese settlers and Africans brought as slaves, a mix that gave rise to the Creole language and culture.', bars: [
{ title: 'Residents by citizenship', year: '2021', confidence: 'computed', source: CENSUS, note: 'Census 2021: 10,875 foreigners among 491,233 residents.', segments: [
{ label: 'Cape Verdean citizens', value: 97.8, color: '#2f6b5a' },
{ label: 'Foreign nationals', value: 2.2, color: '#d9b23d' },
] },
{ title: 'Religion', year: '2020', confidence: 'estimate', pie: true, source: { name: 'Pew Research Center, Religious Composition by Country 2010–2020', url: 'https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/' }, note: 'Pew figure. Most Christians are Catholic.', segments: [
{ label: 'Christian', value: 78.4, color: '#8c3b2e', icon: 'christian' },
{ label: 'No religion', value: 21.6, color: '#c9b99a', icon: 'none' },
] },
], stats: [
{ label: 'Foreign residents', value: '2.2%', year: '2021', note: 'Residents with foreign citizenship, 10,875 people.', confidence: 'computed', source: CENSUS },
{ label: 'Born abroad', value: '16,500 (3.1%)', year: '2024', note: 'A modelled international figure.', confidence: 'estimate', source: { name: 'World Bank: migrant stock', url: 'https://data.worldbank.org/indicator/SM.POP.TOTL.ZS?locations=CV' } },
{ label: 'Largest foreign group', value: 'Guinea-Bissau, 3,700', year: '2021', note: 'About a third of all foreigners.', confidence: 'computed', source: CENSUS },
], items: [
{ name: 'Guinea-Bissau', detail: '33.7% of foreigners (2021)' },
{ name: 'Senegal', detail: '11.3% of foreigners (2021)' },
{ name: 'Portugal', detail: '10.0% of foreigners (2021)' },
{ name: 'China', detail: '7.1% of foreigners (2021)' },
{ name: 'São Tomé and Príncipe', detail: 'Also among the main origins' },
] },
];
