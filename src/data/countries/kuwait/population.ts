import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const PACI: Source = { name: 'Public Authority for Civil Information, via Times Kuwait', url: 'https://timeskuwait.com/kuwait-population-reaches-5-31-million-with-expatriates-accounting-for-70-of-residents/' };

export const population: StatSection[] = [
{ title: 'Census', stats: [
{ ...shared['Population'], note: 'World Bank figure. The civil register counted about 5.3 million in June 2026.' },
{ ...shared['Births minus deaths'], note: 'Deaths are few because the population is so young.' },
{ label: 'Net migration', value: '−21,000', year: '2025', note: 'A modelled figure. It swings widely with work permits and residency rules.', confidence: 'estimate', source: { name: 'CIA World Factbook: Kuwait (net migration rate)', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/ku.json' } },
{ ...shared['Median age'], note: 'Half the people are older.' },
], bars: [
{ ...sharedCharts['Age structure'], note: 'Working-age foreigners swell the middle group.' },
] },
{ title: 'Standard of living', livingTier: true, stats: [
shared['Human Development Index'],
{ ...shared['Life expectancy'], note: 'Average of men and women.' },
{ label: 'Minimum wage', value: '€216 / month', year: '2026', note: '75 dinars in private firms, at 0.347 dinars per euro. Citizens are paid far more, largely in state jobs.', confidence: 'estimate', source: { name: 'US Department of State: human rights report, Kuwait', url: 'https://www.state.gov/reports/2023-country-reports-on-human-rights-practices/kuwait/' } },
{ label: 'Monthly pay', value: 'No comparable figure', note: 'No comparable average of full-time pay was found. Pay differs greatly between citizens and foreigners.', confidence: 'unavailable' },
{ label: 'At risk of poverty', value: 'No comparable figure', note: 'No household income survey is published on a comparable basis.', confidence: 'unavailable' },
] },
{ title: 'Safety & fairness', stats: [
shared['Murder rate'],
shared['Rich–poor gap'],
{ ...shared['House price rise'], note: 'No comparable national index was found.' },
shared['Corruption'],
] },
{ title: 'Peoples', intro: 'Kuwaiti citizens are under a third of residents. Most others came to work, above all from India and Egypt, and very few can ever become citizens.', bars: [
{ title: 'Residents by citizenship', year: '2026', confidence: 'computed', source: PACI, note: 'Civil register, June 2026: about 1.56 million Kuwaitis and 3.74 million foreigners.', segments: [
{ label: 'Kuwaiti citizens', value: 29.5, color: '#2f6b5a' },
{ label: 'Foreign nationals', value: 70.5, color: '#d9b23d' },
] },
{ title: 'Religion', year: '2020', confidence: 'estimate', pie: true, source: { name: 'Pew Research Center, Religious Composition by Country 2010–2020', url: 'https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/' }, note: 'Everyone living there, foreigners included. Nearly all citizens are Muslim.', segments: [
{ label: 'Muslim', value: 80.2, color: '#2f6b5a', icon: 'muslim' },
{ label: 'Christian', value: 10.5, color: '#8c3b2e', icon: 'christian' },
{ label: 'Hindu', value: 8.4, color: '#c98b3a', icon: 'hindu' },
{ label: 'Other religions', value: 0.5, color: '#9a7f6a', icon: 'other' },
{ label: 'No religion', value: 0.2, color: '#c9b99a', icon: 'none' },
] },
], stats: [
{ label: 'Foreign residents', value: '70%', year: '2026', note: 'Residents without Kuwaiti citizenship, about 3.74 million people.', confidence: 'official', source: PACI },
{ label: 'Born abroad', value: 'No comparable figure', note: 'No current count by place of birth was found.', confidence: 'unavailable' },
{ label: 'Largest foreign group', value: 'India, 1.06 million', year: '2026', note: 'Indians are about a fifth of all residents.', confidence: 'official', source: PACI },
], items: [
{ name: 'India', detail: '1.06 million (2026)' },
{ name: 'Egypt', detail: '670,000 (2026)' },
{ name: 'Bangladesh', detail: '333,100 (2026)' },
{ name: 'Philippines', detail: '226,500 (2026)' },
{ name: 'Syria', detail: 'About 4% of residents (2026)' },
] },
];
