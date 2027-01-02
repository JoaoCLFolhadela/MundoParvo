import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const UN: Source = { name: 'UN DESA International Migrant Stock, via Wikipedia: Demographics of Yemen', url: 'https://en.wikipedia.org/wiki/Demographics_of_Yemen' };
const REF: Source = { name: 'UNHCR: Yemen', url: 'https://data.unhcr.org/en/country/yem' };

export const population: StatSection[] = [
{ title: 'Census', stats: [
shared['Population'],
{ ...shared['Births minus deaths'], note: 'Families are large and the population is very young.' },
{ label: 'Net migration', value: 'No comparable figure', note: 'War has moved millions, mostly within the country, and counts are unreliable.', confidence: 'unavailable' },
{ ...shared['Median age'], note: 'Half the people are younger.' },
], bars: [
{ ...sharedCharts['Age structure'], note: 'World Bank figures from UN projections.' },
] },
{ title: 'Standard of living', livingTier: true, stats: [
shared['Human Development Index'],
{ ...shared['Life expectancy'], note: 'Average of men and women. Women live several years longer.' },
{ label: 'Minimum wage', value: 'No comparable figure', note: 'A public sector floor exists in law, but the split currency and unpaid salaries leave no figure that can be compared.', confidence: 'unavailable' },
{ label: 'Monthly pay', value: 'No comparable figure', note: 'No recent official figure. Many public workers have gone unpaid or seen pay lose most of its value.', confidence: 'unavailable' },
{ label: 'At risk of poverty', value: 'No comparable figure', note: 'No recent household survey. Aid agencies report that most people need help.', confidence: 'unavailable' },
] },
{ title: 'Safety & fairness', stats: [
{ ...shared['Murder rate'], note: 'No recent figure, and war deaths are a separate matter.' },
{ ...shared['Rich–poor gap'], note: 'No recent household survey.' },
{ ...shared['House price rise'], note: 'No house price index is published.' },
shared['Corruption'],
] },
{ title: 'Peoples', intro: 'Nearly all Yemenis are Arabs. Tribal ties are strong in the north, and the Mahra in the east and the people of Socotra have their own languages. Millions have been uprooted inside the country by war, and migrants from the Horn of Africa cross it on the way to Saudi Arabia.', bars: [
{ title: 'Residents by citizenship', confidence: 'official', note: 'No reliable count of residents by citizenship.', segments: [] },
{ title: 'Religion', year: '2020', confidence: 'estimate', pie: true, source: { name: 'Pew Research Center, Religious Composition by Country 2010–2020', url: 'https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/' }, note: 'Pew figure. Roughly two thirds of Muslims are Sunni, and the rest Shia, mostly Zaydi, in the north.', segments: [
{ label: 'Muslim', value: 99.9, color: '#3d7a57', icon: 'muslim' },
{ label: 'Christian', value: 0.1, color: '#8c3b2e', icon: 'christian' },
] },
], stats: [
{ label: 'Foreign residents', value: 'No comparable figure', note: 'No recent census; the last was in 2004.', confidence: 'unavailable' },
{ label: 'Born abroad', value: '1.0%', year: '2024', note: 'A modelled United Nations figure that includes refugees.', confidence: 'estimate', source: UN },
{ label: 'Largest foreign group', value: 'Somalia', note: 'Somalis are the largest group of registered refugees.', confidence: 'estimate', source: REF },
], items: [
{ name: 'Somalia', detail: 'Most of the registered refugees' },
{ name: 'Ethiopia', detail: 'Refugees and many migrants in transit' },
{ name: 'Iraq', detail: 'A smaller refugee community' },
{ name: 'Syria', detail: 'Arrived after war began there' },
{ name: 'Eritrea', detail: 'A small refugee community' },
] },
];
