import type { StatSection } from '../../types';
import { shared } from './shared';

export const population: StatSection[] = [
{ title: 'Census', stats: [
shared['Population'],
{ ...shared['Births minus deaths'], note: 'Deaths now outnumber births.' },
{ label: 'Net migration', value: '+28,000', year: '2025', note: 'About 1.2 more arrivals than departures per 1,000 people, times the population.', confidence: 'computed', source: { name: 'CIA World Factbook: Taiwan', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/tw.json' } },
{ ...shared['Median age'], note: 'Half the people are older.' },
], bars: [
{ title: 'Age structure', year: '2024', confidence: 'estimate', source: { name: 'CIA World Factbook: Taiwan', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/tw.json' }, note: 'Factbook figures. The population is ageing fast.', segments: [
{ label: '0–14', value: 12.1, color: '#c9a400' },
{ label: '15–64', value: 69.0, color: '#4f6b7a' },
{ label: '65+', value: 18.8, color: '#8c3b2e' },
] },
] },
{ title: 'Standard of living', livingTier: true, stats: [
{ ...shared['Human Development Index'], note: 'Worked out by Taiwan’s statistics office on the United Nations method.' },
{ ...shared['Life expectancy'], note: 'Average of men and women. Women live about six years longer.' },
{ label: 'Minimum wage', value: '€838 / month', year: '2026', note: 'Statutory monthly minimum of 29,500 New Taiwan dollars. Converted at 35.2 New Taiwan dollars per euro, the 2025 average.', confidence: 'computed', source: { name: 'Jibble: Taiwan minimum wage 2026', url: 'https://www.jibble.io/news/taiwan-minimum-wage-increase-2026' } },
{ label: 'Monthly pay', value: '€1,800', year: '2025', note: 'Average total earnings of employees with bonuses and overtime, before tax: one twelfth of 760,632 New Taiwan dollars a year. Includes part-time staff. Converted at 35.2 New Taiwan dollars per euro, the 2025 average.', confidence: 'computed', source: { name: 'DGBAS earnings figures, via Taipei Times', url: 'https://www.taipeitimes.com/News/biz/archives/2026/02/12/2003852169' } },
{ label: 'At risk of poverty', value: '15.3%', year: '2021', note: 'Share of people under 60% of the middle income, per person, so a little different from EU figures.', confidence: 'computed', source: { name: 'World Bank Poverty and Inequality Platform', url: 'https://pip.worldbank.org/' } },
] },
{ title: 'Safety & fairness', stats: [
shared['Murder rate'],
shared['Rich–poor gap'],
shared['House price rise'],
shared['Corruption'],
] },
{ title: 'Peoples', intro: 'Most people are Han Chinese, descended from settlers from Fujian and Guangdong and from those who came after 1945. Sixteen Indigenous peoples are officially recognised, about 2% of the population.', bars: [
{ title: 'Residents by citizenship', year: '2025', confidence: 'computed', source: { name: 'National Immigration Agency, via Wikipedia: Demographics of Taiwan', url: 'https://en.wikipedia.org/wiki/Demographics_of_Taiwan' }, note: 'About 1,033,000 foreign residents in a population of 23.3 million.', segments: [
{ label: 'Taiwanese citizens', value: 95.6, color: '#2f6b5a' },
{ label: 'Foreign nationals', value: 4.4, color: '#d9b23d' },
] },
{ title: 'Religion', year: '2020', confidence: 'estimate', pie: true, source: { name: 'Pew Research Center, Religious Composition by Country 2010–2020', url: 'https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/' }, note: 'Pew figure. Other religions include Taoism and folk religion, which many people mix with Buddhism.', segments: [
{ label: 'Christian', value: 5.5, color: '#8c3b2e', icon: 'christian' },
{ label: 'Muslim', value: 0.5, color: '#2f6b5a', icon: 'muslim' },
{ label: 'Buddhist', value: 19.2, color: '#c98b3a', icon: 'buddhist' },
{ label: 'Other religions', value: 51.7, color: '#9a7f6a', icon: 'other' },
{ label: 'No religion', value: 23.1, color: '#c9b99a', icon: 'none' },
] },
], stats: [
{ label: 'Foreign residents', value: '4.4%', year: '2025', note: 'Holders of foreign nationality with residence, about 1,033,000 people.', confidence: 'computed', source: { name: 'National Immigration Agency, via Wikipedia: Demographics of Taiwan', url: 'https://en.wikipedia.org/wiki/Demographics_of_Taiwan' } },
{ label: 'Born abroad', value: 'No comparable figure', note: 'No current count of everyone born abroad on a comparable basis was found.', confidence: 'unavailable' },
{ label: 'Largest foreign group', value: 'Indonesia, 352,095', year: '2025', note: 'Many work as carers or in factories.', confidence: 'official', source: { name: 'National Immigration Agency, via Wikipedia: Demographics of Taiwan', url: 'https://en.wikipedia.org/wiki/Demographics_of_Taiwan' } },
], items: [
{ name: 'Indonesia', detail: '352,095 (2025)' },
{ name: 'Vietnam', detail: '311,681 (2025)' },
{ name: 'Philippines', detail: '194,516 (2025)' },
{ name: 'Thailand', detail: '82,870 (2025)' },
{ name: 'Malaysia', detail: '19,522 (2025)' },
] },
];
