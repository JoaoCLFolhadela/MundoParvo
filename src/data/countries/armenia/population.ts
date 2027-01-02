import type { StatSection } from '../../types';
import { shared, sharedCharts } from './shared';

const FX = 'Converted at 437 drams per euro, the 2025 average.';

export const population: StatSection[] = [
{ title: 'Census', stats: [
{ ...shared['Population'], note: 'Eurostat figure for the start of the year.' },
{ ...shared['Births minus deaths'], note: 'The margin has narrowed as families get smaller.' },
{ ...shared['Net migration'], note: 'More people arrived than left.' },
{ ...shared['Median age'], note: 'Half the people are older.' },
], bars: [
{ ...sharedCharts['Age structure'], note: 'World Bank figures.' },
] },
{ title: 'Standard of living', livingTier: true, stats: [
shared['Human Development Index'],
{ ...shared['Life expectancy'], note: 'Average of men and women. Women live several years longer.' },
{ label: 'Minimum wage', value: '€172 / month', year: '2026', note: `National minimum of 75,000 drams a month, before tax. ${FX}`, confidence: 'computed', source: { name: 'Trading Economics: Armenia minimum wages', url: 'https://tradingeconomics.com/armenia/minimum-wages' } },
{ label: 'Monthly pay', value: '€706', year: '2026', note: `Average gross monthly wage of employees in October 2026, 308,334 drams. ${FX}`, confidence: 'estimate', source: { name: 'Trading Economics: Armenia wages', url: 'https://tradingeconomics.com/armenia/minimum-wages' } },
{ label: 'At risk of poverty', value: 'No comparable figure', note: 'Armenia measures poverty against its own national line, which cannot be compared with other countries.', confidence: 'unavailable' },
] },
{ title: 'Safety & fairness', stats: [
shared['Murder rate'],
shared['Rich–poor gap'],
{ ...shared['House price rise'], note: 'No comparable house price index was found.' },
shared['Corruption'],
] },
{ title: 'Peoples', intro: 'Nearly all residents are Armenians. Yazidis are the largest minority, followed by Russians, with smaller groups of Assyrians, Kurds, Ukrainians and Greeks.', bars: [
{ title: 'Residents by citizenship', confidence: 'official', note: 'No comparable official count of residents by citizenship was found.', segments: [] },
{ title: 'Religion', year: '2020', confidence: 'estimate', pie: true, source: { name: 'Pew Research Center, Religious Composition by Country 2010–2020', url: 'https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/' }, note: 'Pew figure. Most Christians belong to the Armenian Apostolic Church.', segments: [
{ label: 'Christian', value: 97.2, color: '#8c3b2e', icon: 'christian' },
{ label: 'Other religions', value: 1.4, color: '#9a7f6a', icon: 'other' },
{ label: 'No religion', value: 1.0, color: '#c9b99a', icon: 'none' },
] },
], stats: [
{ label: 'Foreign residents', value: 'No comparable figure', note: 'No official count of residents by citizenship was found.', confidence: 'unavailable' },
{ label: 'Born abroad', value: '275,000 (9.2%)', year: '2024', note: 'A modelled international figure. Many are ethnic Armenians born in neighbouring countries.', confidence: 'estimate', source: { name: 'World Bank / UN migrant stock', url: 'https://data.worldbank.org/indicator/SM.POP.TOTL.ZS?locations=AM' } },
{ label: 'Largest foreign group', value: 'No comparable figure', note: 'No recent count by origin was checked.', confidence: 'unavailable' },
], items: [
{ name: 'Azerbaijan', detail: 'Mostly Armenians who fled during the conflict from 1988' },
{ name: 'Georgia', detail: 'Many are ethnic Armenians' },
{ name: 'Russia', detail: 'Including arrivals since 2022' },
{ name: 'Iran', detail: 'Including students and workers' },
{ name: 'Syria', detail: 'Many are Armenians who left during the war' },
] },
];
