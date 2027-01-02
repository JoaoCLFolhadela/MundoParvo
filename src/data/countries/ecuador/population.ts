import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const CENSUS: Source = { name: 'INEC 2022 Census, via El Universo', url: 'https://www.eluniverso.com/noticias/informes/como-ha-crecido-la-comunidad-extranjera-en-ecuador-el-censo-revelo-que-hay-232686-venezolanos-97832-colombianos-y-14424-estadounidenses-entre-los-mas-numerosos-nota/' };

export const population: StatSection[] = [
{ title: 'Census', stats: [
shared['Population'],
{ ...shared['Births minus deaths'], note: 'Families are getting smaller, so the gap is narrowing.' },
{ label: 'Net migration', value: '−17,200', year: '2025', note: 'More people left than arrived. A modelled international figure.', confidence: 'estimate', source: { name: 'World Bank / UN population figures', url: 'https://data.worldbank.org/indicator/SM.POP.NETM?locations=EC' } },
{ ...shared['Median age'], note: 'Half the people are older.' },
], bars: [
{ ...sharedCharts['Age structure'], note: 'World Bank figures from UN projections.' },
] },
{ title: 'Standard of living', livingTier: true, stats: [
shared['Human Development Index'],
{ ...shared['Life expectancy'], note: 'Average of men and women.' },
{ label: 'Minimum wage', value: '€427 / month', year: '2026', note: 'The unified basic wage of 482 US dollars a month, with thirteenth and fourteenth payments on top. Converted at 1.13 US dollars per euro.', confidence: 'computed', source: { name: 'El Universo: basic wage for 2026', url: 'https://www.eluniverso.com/noticias/economia/salario-basico-unificado-2026-482-ecuador-servicio-incrementos-multas-nota/' } },
{ label: 'Monthly pay', value: 'No comparable figure', note: 'No official mean gross pay for full-time employees was found.', confidence: 'unavailable' },
{ label: 'At risk of poverty', value: '26.3%', year: '2025', note: 'Share of people under 60% of the middle income, per person, so a little different from EU figures.', confidence: 'computed', source: { name: 'World Bank Poverty and Inequality Platform', url: 'https://pip.worldbank.org/' } },
] },
{ title: 'Safety & fairness', stats: [
{ ...shared['Murder rate'], note: 'People killed on purpose in a year, for every 100,000. Violence between drug gangs drove a sharp rise after 2020.' },
shared['Rich–poor gap'],
shared['House price rise'],
shared['Corruption'],
] },
{ title: 'Peoples', intro: 'Most Ecuadorians call themselves mestizo, of mixed Indigenous and European descent. Montubios of the coast, Indigenous peoples such as the Kichwa and Shuar, and Afro-Ecuadorians are also counted.', bars: [
{ title: 'Residents by citizenship', confidence: 'official', note: 'No comparable split by citizenship was found; the census counts people born abroad.', segments: [] },
{ title: 'Religion', year: '2020', confidence: 'estimate', pie: true, source: { name: 'Pew Research Center, Religious Composition by Country 2010–2020', url: 'https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/' }, note: 'Pew figure. Most Christians are Catholic, with a growing evangelical share.', segments: [
{ label: 'Christian', value: 88.5, color: '#8c3b2e', icon: 'christian' },
{ label: 'Other religions', value: 3.0, color: '#9a7f6a', icon: 'other' },
{ label: 'No religion', value: 8.4, color: '#c9b99a', icon: 'none' },
] },
], stats: [
{ label: 'Foreign residents', value: 'No comparable figure', note: 'The census figures found count people born abroad, not citizenship.', confidence: 'unavailable' },
{ label: 'Born abroad', value: '425,045 (2.5%)', year: '2022', note: 'Counted by the census. International models give a higher figure.', confidence: 'official', source: CENSUS },
{ label: 'Largest foreign group', value: 'Venezuela, 231,686', year: '2022', note: 'More than half of all residents born abroad.', confidence: 'official', source: CENSUS },
], items: [
{ name: 'Venezuela', detail: '231,686 (2022)' },
{ name: 'Colombia', detail: '97,832 (2022)' },
{ name: 'Spain', detail: 'Count not published' },
{ name: 'Peru', detail: 'Count not published' },
{ name: 'United States', detail: '14,424 (2022)' },
] },
];
