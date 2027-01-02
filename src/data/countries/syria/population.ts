import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const UNRWA: Source = { name: 'UNRWA: Palestine refugees in Syria', url: 'https://www.unrwa.org/where-we-work/syria' };

export const population: StatSection[] = [
{ title: 'Census', stats: [
{ ...shared['Population'], note: 'World Bank figure. War, flight and return make any count uncertain.' },
{ ...shared['Births minus deaths'] },
{ label: 'Net migration', value: 'No comparable figure', note: 'Large movements of refugees out and back make yearly figures unreliable.', confidence: 'unavailable' },
{ ...shared['Median age'], note: 'Half the people are older.' },
], bars: [
{ ...sharedCharts['Age structure'], note: 'World Bank figures from UN projections.' },
] },
{ title: 'Standard of living', livingTier: true, stats: [
shared['Human Development Index'],
{ ...shared['Life expectancy'], note: 'Average of men and women.' },
{ label: 'Minimum wage', value: '€73 / month', year: '2026', note: 'At most about 12,560 new pounds a month, roughly 83 US dollars, at 1.13 dollars per euro.', confidence: 'estimate', source: { name: 'Euronews: a year after Syria cut two zeros', url: 'https://euronews.com/2026/12/24/year-after-syria-cuts-two-zeros-new-pound-weakens-as-inflation-hits-38' } },
{ label: 'Monthly pay', value: 'No comparable figure', note: 'No recent official average was found. Public pay was raised sharply after 2024 but remains very low.', confidence: 'unavailable' },
{ label: 'At risk of poverty', value: 'No comparable figure', note: 'No share under 60% of the middle income is published. The World Bank reports very widespread poverty.', confidence: 'unavailable' },
] },
{ title: 'Safety & fairness', stats: [
shared['Murder rate'],
{ ...shared['Rich–poor gap'] },
shared['House price rise'],
shared['Corruption'],
] },
{ title: 'Peoples', intro: 'Most Syrians are Arabs, with Kurds the largest minority, and Armenians, Assyrians, Turkmen and Circassians besides. Sunni Muslims are the majority, alongside Alawites, Druze, Ismailis, Shia and several Christian churches.', bars: [
{ title: 'Residents by citizenship', confidence: 'official', note: 'No reliable recent count of residents by citizenship exists.', segments: [] },
{ title: 'Religion', year: '2020', confidence: 'estimate', pie: true, source: { name: 'Pew Research Center, Religious Composition by Country 2010–2020', url: 'https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/' }, note: 'Pew figures. Muslims include Sunnis, Alawites and other groups; other estimates put Christians and Druze differently.', segments: [
{ label: 'Muslim', value: 94.2, color: '#2f6b4a', icon: 'muslim' },
{ label: 'Christian', value: 3.8, color: '#8c3b2e', icon: 'christian' },
{ label: 'No religion', value: 2.0, color: '#c9b99a', icon: 'none' },
] },
], stats: [
{ label: 'Foreign residents', value: 'No comparable figure', note: 'No reliable recent count exists.', confidence: 'unavailable' },
{ label: 'Born abroad', value: 'No comparable figure', note: 'No reliable recent count exists.', confidence: 'unavailable' },
{ label: 'Largest foreign group', value: 'Palestinians', note: 'Most are refugees of 1948 and their descendants, around 440,000 living in the country.', confidence: 'estimate', source: UNRWA },
], items: [
{ name: 'Palestinians', detail: 'Around 440,000, registered with UNRWA.' },
{ name: 'Iraqis', detail: 'Refugees who came mostly after 2003.' },
{ name: 'Afghans', detail: 'A small refugee community.' },
{ name: 'Sudanese', detail: 'A small refugee community.' },
{ name: 'Somalis', detail: 'A small refugee community.' },
] },
];
