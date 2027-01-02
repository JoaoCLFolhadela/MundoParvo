import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const FX = 'Converted at 3.10 lari per euro, the 2025 average.';
const UNDESA: Source = { name: 'UN DESA International Migrant Stock, via World Bank (SM.POP.TOTL)', url: 'https://data.worldbank.org/indicator/SM.POP.TOTL?locations=GE' };
const NONE = 'No recent count by nationality was found.';

export const population: StatSection[] = [
{ title: 'Census', stats: [
{ ...shared['Population'], note: 'Abkhazia and South Ossetia, outside government control, are generally not counted.' },
{ ...shared['Births minus deaths'], note: 'More people die than are born.' },
{ ...shared['Net migration'], note: 'Arrivals minus departures, as reported to Eurostat.' },
{ ...shared['Median age'], note: 'Half the people are older.' },
], bars: [
{ ...sharedCharts['Age structure'] },
] },
{ title: 'Standard of living', livingTier: true, stats: [
shared['Human Development Index'],
{ ...shared['Life expectancy'], note: 'Average of men and women. Women live several years longer.' },
{ label: 'Minimum wage', value: 'No comparable figure', note: 'There is no working national minimum. An old private-sector floor of 20 lari a month, set in 1999, has no practical effect.', confidence: 'unavailable' },
{ label: 'Monthly pay', value: '€799', year: '2026', note: `Average monthly salary of employees, 2,475.8 lari, third quarter of 2026. Before tax; it is not limited to full-time workers. ${FX}`, confidence: 'computed', source: { name: 'Geostat, via Georgia Today', url: 'https://georgiatoday.ge/geostat-average-monthly-salary-in-georgia-rises-9-to-gel-2475-8-in-q3-2026/' } },
{ label: 'At risk of poverty', value: '19.2%', year: '2024', note: 'Share of people under 60% of the middle consumption, per person, so a little different from EU figures.', confidence: 'computed', source: { name: 'World Bank Poverty and Inequality Platform', url: 'https://pip.worldbank.org/' } },
] },
{ title: 'Safety & fairness', stats: [
shared['Murder rate'],
shared['Rich–poor gap'],
shared['House price rise'],
shared['Corruption'],
] },
{ title: 'Peoples', intro: 'At the 2014 census about 87% of residents were Georgians, 6% Azerbaijanis and 5% Armenians, not counting Abkhazia and South Ossetia.', bars: [
{ title: 'Residents by citizenship', confidence: 'official', note: 'No recent census count of residents by citizenship was found.', segments: [] },
{ title: 'Religion', year: '2020', confidence: 'estimate', pie: true, source: { name: 'Pew Research Center, Religious Composition by Country 2010–2020', url: 'https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/' }, note: 'Pew figure. Most Christians belong to the Georgian Orthodox Church.', segments: [
{ label: 'Christian', value: 88.2, color: '#8c3b2e', icon: 'christian' },
{ label: 'Muslim', value: 10.5, color: '#2f6b5a', icon: 'muslim' },
{ label: 'Other religions', value: 0.3, color: '#9a7f6a', icon: 'other' },
{ label: 'No religion', value: 1.1, color: '#c9b99a', icon: 'none' },
] },
], stats: [
{ label: 'Foreign residents', value: 'No comparable figure', note: 'No recent count by citizenship was found.', confidence: 'unavailable' },
{ label: 'Born abroad', value: '82,000 (2.1%)', year: '2024', note: 'People living in Georgia who were born elsewhere. A modelled international figure.', confidence: 'estimate', source: UNDESA },
{ label: 'Largest foreign group', value: 'No comparable figure', note: NONE, confidence: 'unavailable' },
], items: [
{ name: 'Russia', detail: 'Many came after 2022.' },
{ name: 'Ukraine', detail: 'Includes people who fled the war.' },
{ name: 'Armenia', detail: 'A neighbour with long family ties.' },
{ name: 'Azerbaijan', detail: 'A neighbour with long family ties.' },
{ name: 'India', detail: 'Many students and workers.' },
] },
];
