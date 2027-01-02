import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const FX = 'Converted at 146.1 shillings per euro, the 2025 average.';
const UN: Source = { name: 'UN International Migrant Stock, via PopulationPyramid.net', url: 'https://www.populationpyramid.net/immigration-statistics/en/kenya/2020/' };

export const population: StatSection[] = [
{ title: 'Census', stats: [
shared['Population'],
{ ...shared['Births minus deaths'], note: 'One of the faster growing populations, though families are getting smaller.' },
{ label: 'Net migration', value: '−27,000', year: '2025', note: 'Slightly more people left than arrived. A modelled international figure.', confidence: 'estimate', source: { name: 'World Bank / UN population figures', url: 'https://data.worldbank.org/indicator/SM.POP.NETM?locations=KE' } },
{ ...shared['Median age'], note: 'Half the people are younger.' },
], bars: [
{ ...sharedCharts['Age structure'], note: 'World Bank figures from UN projections.' },
] },
{ title: 'Standard of living', livingTier: true, stats: [
shared['Human Development Index'],
{ ...shared['Life expectancy'], note: 'Average of men and women.' },
{ label: 'Minimum wage', value: '€124 / month', year: '2026', note: `General labourer in the main cities, 18,047 shillings from May 2026. Rates differ by job and place, and are much lower in rural areas. ${FX}`, confidence: 'estimate', source: { name: 'K24 Digital: 2026 wage order', url: 'https://k24.digital/lifestyle/money/12-salary-increase-takes-effect-how-much-entry-level-workers-will-earn/amp' } },
{ label: 'Monthly pay', value: '€396', year: '2025', note: `Mean earnings per employee in the formal sector, 694,253 shillings a year before tax. Informal workers, the large majority, are left out. ${FX}`, confidence: 'computed', source: { name: 'KNBS Economic Survey 2026, via AllAfrica', url: 'https://allafrica.com/stories/202604300121.html' } },
{ label: 'At risk of poverty', value: '16.5%', year: '2022', note: 'Share under 60% of the middle consumption, per person, so not comparable with EU income figures. Many more live on very little.', confidence: 'computed', source: { name: 'World Bank Poverty and Inequality Platform', url: 'https://pip.worldbank.org/' } },
] },
{ title: 'Safety & fairness', stats: [
shared['Murder rate'],
shared['Rich–poor gap'],
shared['House price rise'],
shared['Corruption'],
] },
{ title: 'Peoples', intro: 'Dozens of peoples share the country. In 2019 the largest were the Kikuyu (17%), Luhya (14%), Kalenjin (13%), Luo (11%) and Kamba (10%), with Somali, Kisii, Mijikenda, Meru, Maasai and Turkana among the others.', bars: [
{ title: 'Residents by citizenship', confidence: 'official', note: 'No comparable official count of residents by citizenship was found.', segments: [] },
{ title: 'Religion', year: '2020', confidence: 'estimate', pie: true, source: { name: 'Pew Research Center, Religious Composition by Country 2010–2020', url: 'https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/' }, note: 'Pew figure. Most Christians are Protestant or evangelical; Muslims live mainly on the coast and in the northeast.', segments: [
{ label: 'Christian', value: 85.7, color: '#8c3b2e', icon: 'christian' },
{ label: 'Muslim', value: 10.9, color: '#3d7a4a', icon: 'muslim' },
{ label: 'Other religions', value: 1.8, color: '#9a7f6a', icon: 'other' },
{ label: 'No religion', value: 1.6, color: '#c9b99a', icon: 'none' },
] },
], stats: [
{ label: 'Foreign residents', value: 'No comparable figure', note: 'No recent official count by citizenship was found. Many of the foreigners are refugees.', confidence: 'unavailable' },
{ label: 'Born abroad', value: '1.0 M (1.8%)', year: '2024', note: 'A modelled international figure.', confidence: 'estimate', source: { name: 'World Bank / UN migrant stock', url: 'https://data.worldbank.org/indicator/SM.POP.TOTL.ZS?locations=KE' } },
{ label: 'Largest foreign group', value: 'Somalia, 425,000', year: '2020', note: 'By country of birth. Many fled war and drought.', confidence: 'estimate', source: UN },
], items: [
{ name: 'Somalia', detail: '425,000 (2020)' },
{ name: 'Uganda', detail: '291,000 (2020)' },
{ name: 'South Sudan', detail: '122,000 (2020)' },
{ name: 'DR Congo', detail: '44,000 (2020)' },
{ name: 'Tanzania', detail: '35,000 (2020)' },
] },
];
