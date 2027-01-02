import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const FB: Source = { name: 'CIA World Factbook: Hong Kong', url: 'https://github.com/factbook/factbook.json' };
const CENSUS: Source = { name: '2021 Population Census, via Wikipedia: Demographics of Hong Kong', url: 'https://en.wikipedia.org/wiki/Demographics_of_Hong_Kong' };

export const population: StatSection[] = [
{ title: 'Census', stats: [
shared['Population'],
{ ...shared['Births minus deaths'], note: 'Births are among the fewest anywhere for each woman.' },
{ label: 'Net migration', value: '+17,900', year: '2025', note: 'More people arrived than left. A modelled international figure.', confidence: 'estimate', source: { name: 'World Bank / UN population figures', url: 'https://data.worldbank.org/indicator/SM.POP.NETM?locations=HK' } },
{ ...shared['Median age'], note: 'Half the people are older.' },
], bars: [
{ ...sharedCharts['Age structure'], note: 'World Bank figures from UN projections.' },
] },
{ title: 'Standard of living', livingTier: true, stats: [
shared['Human Development Index'],
{ ...shared['Life expectancy'], note: 'Average of men and women. Women live several years longer.' },
{ label: 'Minimum wage', value: '€4.89 an hour', year: '2026', note: 'The statutory minimum is hourly: 43.1 Hong Kong dollars from 1 May 2026.', confidence: 'computed', source: { name: 'HKSAR Government: new minimum wage rate', url: 'https://www.info.gov.hk/gia/general/202605/01/P2026043000261.htm' } },
{ label: 'Monthly pay', value: '€2,406', year: '2025', note: 'The middle wage, 21,200 Hong Kong dollars, not an average, and counting part-time staff too. May–June 2025, before tax.', confidence: 'computed', source: { name: 'Census and Statistics Department: Annual Earnings and Hours Survey', url: 'https://www.info.gov.hk/gia/general/202603/23/P2026032300370.htm' } },
{ label: 'At risk of poverty', value: 'No comparable figure', note: 'No figure on the same basis as other countries was found.', confidence: 'unavailable' },
] },
{ title: 'Safety & fairness', stats: [
shared['Murder rate'],
{ ...shared['Rich–poor gap'], note: 'No figure on the international basis; local census measures show a very wide gap.' },
{ ...shared['House price rise'], note: 'Not in the international series used here.' },
shared['Corruption'],
] },
{ title: 'Peoples', intro: 'Most people are of southern Chinese origin, many descended from migrants from Guangdong. The largest minorities are domestic workers from the Philippines and Indonesia.', bars: [
{ title: 'Residents by citizenship', confidence: 'official', note: 'No breakdown by citizenship was found; the census counts ethnic groups instead.', segments: [] },
{ title: 'Religion', year: '2020', confidence: 'estimate', pie: true, source: { name: 'Pew Research Center, Religious Composition by Country 2010–2020', url: 'https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/' }, note: 'Pew figure. Many people who name no religion still keep Buddhist, Taoist or ancestral customs.', segments: [
{ label: 'Christian', value: 18.7, color: '#8c3b2e', icon: 'christian' },
{ label: 'Buddhist', value: 8.4, color: '#c98b3a', icon: 'buddhist' },
{ label: 'Muslim', value: 0.3, color: '#3f7a5a', icon: 'muslim' },
{ label: 'Hindu', value: 0.3, color: '#d9b23d', icon: 'hindu' },
{ label: 'Other religions', value: 0.9, color: '#9a7f6a', icon: 'other' },
{ label: 'No religion', value: 71.3, color: '#c9b99a', icon: 'none' },
] },
], stats: [
{ label: 'Foreign residents', value: 'No comparable figure', note: 'The census counts ethnicity, not citizenship: in 2021 about 8% of residents were not ethnic Chinese.', confidence: 'unavailable', source: FB },
{ label: 'Born abroad', value: '3.06 M (41.3%)', year: '2024', note: 'Born outside Hong Kong, mostly in mainland China.', confidence: 'estimate', source: { name: 'World Bank / UN migrant stock', url: 'https://data.worldbank.org/indicator/SM.POP.TOTL.ZS?locations=HK' } },
{ label: 'Largest foreign group', value: 'Filipinos, 201,000', year: '2021', note: 'By ethnic group, not passport. Most work in private homes on fixed contracts.', confidence: 'official', source: CENSUS },
], items: [
{ name: 'Filipino', detail: '201,300 (2021)' },
{ name: 'Indonesian', detail: '142,100 (2021)' },
{ name: 'White', detail: '61,600 (2021)' },
{ name: 'Indian', detail: '42,600 (2021)' },
{ name: 'Nepalese', detail: '29,700 (2021)' },
] },
];
