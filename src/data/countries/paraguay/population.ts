import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const CENSUS: Source = { name: 'INE 2022 Census, via Última Hora', url: 'https://www.ultimahora.com/datos-del-ine-detallan-que-hay-poco-mas-de-156-000-migran' };

export const population: StatSection[] = [
{ title: 'Census', stats: [
{ ...shared['Population'], note: 'International figure. The 2022 census counted about 6.1 million.' },
{ ...shared['Births minus deaths'], note: 'Births far outnumber deaths in this young country.' },
{ label: 'Net migration', value: '−500', year: '2025', note: 'Slightly more people left than arrived. A modelled figure.', confidence: 'estimate', source: { name: 'CIA World Factbook: Paraguay', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/south-america/pa.json' } },
{ ...shared['Median age'], note: 'Half the people are older.' },
], bars: [
{ ...sharedCharts['Age structure'], note: 'World Bank figures from UN projections.' },
] },
{ title: 'Standard of living', livingTier: true, stats: [
shared['Human Development Index'],
{ ...shared['Life expectancy'], note: 'Average of men and women.' },
{ label: 'Minimum wage', value: '€453 / month', year: '2026', note: 'National minimum of 3,044,000 guaraníes a month since July 2026. A thirteenth salary is paid each year (not included here). Converted at 6,723 guaraníes per euro.', confidence: 'computed', source: { name: 'Bloomberg Línea: the 2026 minimum wage', url: 'https://www.bloomberglinea.com/latinoamerica/como-queda-el-salario-minimo-en-paraguay-tras-el-reajuste-del-5-anunciado-por-pena/' } },
{ label: 'Monthly pay', value: 'No comparable figure', note: 'No confirmed average full-time gross wage was found.', confidence: 'unavailable' },
{ label: 'At risk of poverty', value: 'No comparable figure', note: 'Paraguay publishes a national poverty line, which is measured differently: 24.7% were below it in 2022.', confidence: 'unavailable' },
] },
{ title: 'Safety & fairness', stats: [
shared['Murder rate'],
shared['Rich–poor gap'],
shared['House price rise'],
shared['Corruption'],
] },
{ title: 'Peoples', intro: 'Most Paraguayans are of mixed Spanish and Guarani descent. There are also Indigenous peoples, Mennonite colonies in the Chaco, and families from Brazil, Argentina, Japan, Germany and elsewhere.', bars: [
{ title: 'Residents by citizenship', confidence: 'official', note: 'No comparable count of residents by citizenship was found; the census counted country of birth.', segments: [] },
{ title: 'Religion', year: '2020', confidence: 'estimate', pie: true, source: { name: 'Pew Research Center, Religious Composition by Country 2010–2020', url: 'https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/' }, note: 'Pew figure. Most Christians are Catholic.', segments: [
{ label: 'Christian', value: 93.6, color: '#8c3b2e', icon: 'christian' },
{ label: 'Other religions', value: 2.2, color: '#9a7f6a', icon: 'other' },
{ label: 'No religion', value: 4.2, color: '#c9b99a', icon: 'none' },
] },
], stats: [
{ label: 'Foreign residents', value: 'No comparable figure', note: 'The census counted people born abroad, not foreign citizens.', confidence: 'unavailable' },
{ label: 'Born abroad', value: '157,000 (2.6%)', year: '2022', note: 'People born in another country.', confidence: 'official', source: CENSUS },
{ label: 'Largest foreign group', value: 'Argentina, 65,000', year: '2022', note: 'By country of birth. Many are children of Paraguayans who had moved there.', confidence: 'official', source: CENSUS },
], items: [
{ name: 'Argentina', detail: '65,000 (2022)' },
{ name: 'Brazil', detail: '52,000 (2022)' },
{ name: 'Spain', detail: '4,200 (2022)' },
{ name: 'Venezuela', detail: '3,700 (2022)' },
{ name: 'Germany', detail: '3,200 (2022)' },
] },
];
