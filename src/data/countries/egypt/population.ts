import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const FX = 'Converted at 55.62 Egyptian pounds per euro, the 2025 average used across this atlas.';
const UNHCR: Source = { name: 'UNHCR figures, via Ahram Online', url: 'https://english.ahram.org.eg/UI/Front/Inner.aspx?NewsContentID=585295' };

export const population: StatSection[] = [
{ title: 'Census', stats: [
shared['Population'],
{ ...shared['Births minus deaths'], note: 'Still large, but births have been falling for several years.' },
{ label: 'Net migration', value: 'No comparable figure', note: 'Arrivals from Sudan and returns since have been too large and poorly counted to give one fair yearly figure.', confidence: 'unavailable' },
{ ...shared['Median age'], note: 'Half the people are younger.' },
], bars: [
{ ...sharedCharts['Age structure'], note: 'World Bank figures from UN projections.' },
] },
{ title: 'Standard of living', livingTier: true, stats: [
shared['Human Development Index'],
{ ...shared['Life expectancy'], note: 'Average of men and women.' },
{ label: 'Minimum wage', value: '€126 / month', year: '2026', note: `Private-sector minimum of 7,000 pounds a month; public employees get at least 8,000. The private floor is due to rise to 8,500 in January 2027. ${FX}`, confidence: 'computed', source: { name: 'Egyptian Streets: private sector minimum wage', url: 'https://egyptianstreets.com/2026/11/16/egypt-sets-private-sector-minimum-wage-at-egp-8500-starting-2027/' } },
{ label: 'Monthly pay', value: '€114', year: '2024', note: `Average of 6,336 pounds in the statistics office’s yearly survey of public and private employers, which leaves out the large informal workforce. Before the 2025 and 2026 rises. ${FX}`, confidence: 'computed', source: { name: 'CAPMAS, via Al-Ahram Gate', url: 'https://gate.ahram.org.eg/News/5455433.aspx' } },
{ label: 'At risk of poverty', value: '10.3%', year: '2021', note: 'Share of people whose spending is under 60% of the middle level, per person. This measures the gap within the country; far more people are poor by the national poverty line.', confidence: 'computed', source: { name: 'World Bank Poverty and Inequality Platform', url: 'https://pip.worldbank.org/' } },
] },
{ title: 'Safety & fairness', stats: [
shared['Murder rate'],
shared['Rich–poor gap'],
shared['House price rise'],
shared['Corruption'],
] },
{ title: 'Peoples', intro: 'Most people are Egyptian Arabs. Nubians in the south, Bedouin in the Sinai and deserts, and Berber-speakers in Siwa keep their own traditions.', bars: [
{ title: 'Residents by citizenship', confidence: 'official', note: 'Counts of foreigners differ too widely to draw: about 1.1 million refugees are registered, while a 2022 study spoke of 9 million migrants.', segments: [] },
{ title: 'Religion', year: '2020', confidence: 'estimate', pie: true, source: { name: 'Pew Research Center, Religious Composition by Country 2010–2020', url: 'https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/' }, note: 'Pew figure; the census does not publish religion. Most Christians are Copts, and some counts put them near a tenth.', segments: [
{ label: 'Muslim', value: 95.2, color: '#2f6b5a', icon: 'muslim' },
{ label: 'Christian', value: 4.8, color: '#8c3b2e', icon: 'christian' },
] },
], stats: [
{ label: 'Foreign residents', value: 'No comparable figure', note: 'The UN refugee register and migration-agency counts differ many times over.', confidence: 'unavailable' },
{ label: 'Born abroad', value: 'No comparable figure', note: 'The international series and the migration-agency count differ too widely.', confidence: 'unavailable' },
{ label: 'Largest foreign group', value: 'Sudan', year: '2026', note: 'By far the largest group of registered refugees, swelled by the war that began in 2023.', confidence: 'official', source: UNHCR },
], items: [
{ name: 'Sudan', detail: '844,000 registered refugees (2026)' },
{ name: 'Syria', detail: '81,000 registered refugees (2026)' },
{ name: 'South Sudan', detail: '58,000 registered refugees (2026)' },
{ name: 'Eritrea', detail: '46,000 registered refugees (2026)' },
{ name: 'Yemen', detail: 'About 1 million migrants in all (2022)' },
] },
];
