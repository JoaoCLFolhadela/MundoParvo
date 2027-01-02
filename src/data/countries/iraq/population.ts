import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const FX = 'Converted at 1,468.93 dinars per euro, the 2025 average used across this atlas.';
const UN: Source = { name: 'UN International Migrant Stock 2024, via PopulationPyramid.net', url: 'https://www.populationpyramid.net/immigration-statistics/en/iraq/2024/' };

export const population: StatSection[] = [
{ title: 'Census', stats: [
{ ...shared['Population'], note: 'World Bank figure. The 2024 census, the first full one in decades, counted about 46 million.' },
{ ...shared['Births minus deaths'], note: 'One of the faster growing countries in the region.' },
{ label: 'Net migration', indicator: 'netMigration', value: '−1,064', year: '2025', note: 'Slightly more people left than arrived. A modelled international figure.', confidence: 'estimate', source: { name: 'World Bank: net migration', url: 'https://data.worldbank.org/indicator/SM.POP.NETM?locations=IQ' } },
{ ...shared['Median age'], note: 'Half the people are younger.' },
], bars: [
{ ...sharedCharts['Age structure'], note: 'World Bank figures from UN projections.' },
] },
{ title: 'Standard of living', livingTier: true, stats: [
shared['Human Development Index'],
{ ...shared['Life expectancy'], note: 'Average of men and women.' },
{ label: 'Minimum wage', value: '€238 / month', year: '2026', note: `National minimum of 350,000 dinars a month, set in 2018. The Kurdistan Region sets 450,000. ${FX}`, confidence: 'computed', source: { name: 'WageIndicator: minimum wage in Iraq', url: 'https://wageindicator.org/salary/minimum-wage/iraq' } },
{ label: 'Monthly pay', value: 'No comparable figure', note: 'No recent official average of full-time pay was found.', confidence: 'unavailable' },
{ label: 'At risk of poverty', value: '13.9%', year: '2023', note: 'Share of people under 60% of the middle consumption, per person, so not the same as EU figures.', confidence: 'computed', source: { name: 'World Bank Poverty and Inequality Platform', url: 'https://pip.worldbank.org/' } },
] },
{ title: 'Safety & fairness', stats: [
{ ...shared['Murder rate'], note: 'No recent comparable figure; the last international one is from 2013.' },
shared['Rich–poor gap'],
{ ...shared['House price rise'], note: 'No official house price index was found.' },
shared['Corruption'],
] },
{ title: 'Peoples', intro: 'Mostly Arabs, with a large Kurdish minority in the north and Turkmen, Assyrians, Yazidis, Shabaks, Mandaeans and others. There are no recent official figures by ethnic group.', bars: [
{ title: 'Residents by citizenship', confidence: 'official', note: 'No recent official count by citizenship was found.', segments: [] },
{ title: 'Religion', year: '2020', confidence: 'estimate', pie: true, source: { name: 'Pew Research Center, Religious Composition by Country 2010–2020', url: 'https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/' }, note: 'Pew figure. Most Muslims are Shia and a large minority Sunni. The Christian community has shrunk sharply since 2003.', segments: [
{ label: 'Muslim', value: 99.5, color: '#3d7a5a', icon: 'muslim' },
{ label: 'Christian', value: 0.4, color: '#8c3b2e', icon: 'christian' },
{ label: 'Other religions', value: 0.1, color: '#9a7f6a', icon: 'other' },
] },
], stats: [
{ label: 'Foreign residents', value: 'No comparable figure', note: 'No recent official count by citizenship was found.', confidence: 'unavailable' },
{ label: 'Born abroad', indicator: 'bornAbroad', value: '371,000 (0.8%)', year: '2024', note: 'Includes refugees.', confidence: 'estimate', source: { name: 'World Bank: international migrant stock', url: 'https://data.worldbank.org/indicator/SM.POP.TOTL?locations=IQ' } },
{ label: 'Largest foreign group', value: 'Syria, 258,000', year: '2024', note: 'By country of birth, mostly refugees, many of them Syrian Kurds.', confidence: 'estimate', source: UN },
], items: [
{ name: 'Syria', detail: '258,000 (2024)' },
{ name: 'Turkey', detail: '21,000 (2024)' },
{ name: 'Iran', detail: '14,700 (2024)' },
{ name: 'Egypt', detail: '14,700 (2024)' },
{ name: 'Palestine', detail: '12,300 (2024)' },
] },
];
