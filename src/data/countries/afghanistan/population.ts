import type { StatSection } from '../../types';
import { shared, sharedCharts } from './shared';

export const population: StatSection[] = [
{ title: 'Census', stats: [
{ ...shared["Population"], note: "World Bank figure. There has been no full census since 1979, and other counts run higher." },
{ ...shared["Births minus deaths"], note: "Families are large, so the country grows fast." },
{ label: "Net migration", value: "No comparable figure", note: "Millions have been sent or gone back from Iran and Pakistan since 2023, and yearly models do not keep up.", confidence: 'unavailable' },
{ ...shared["Median age"], note: "Half the people are younger than this." },
], bars: [
{ ...sharedCharts['Age structure'], note: 'World Bank figures from UN projections.' },
] },
{ title: 'Standard of living', livingTier: true, stats: [
shared["Human Development Index"],
{ ...shared["Life expectancy"], note: "Average of men and women." },
{ label: "Minimum wage", value: "€77 / month", year: "2024", note: "5,500 afghanis, set for permanent government workers. Most private and informal work has no enforced floor. Converted at 71.3 afghanis per euro, the rate in November 2026.", confidence: 'estimate', source: { name: "WageIndicator: Afghanistan minimum wage (ILOSTAT)", url: "https://wage.is/afghanistan/" } },
{ label: "Monthly pay", value: "No comparable figure", note: "No official average wage is published.", confidence: 'unavailable' },
{ label: "At risk of poverty", value: "No comparable figure", note: "No recent survey on a comparable basis. United Nations agencies report that most households struggle to cover basic needs.", confidence: 'unavailable' },
] },
{ title: 'Safety & fairness', stats: [
shared['Murder rate'],
shared['Rich–poor gap'],
shared['House price rise'],
shared['Corruption'],
] },
{ title: 'Peoples', intro: 'Pashtuns are usually counted as the largest group, followed by Tajiks, Hazaras and Uzbeks, with Turkmen, Aimaq, Baluch, Nuristanis and others. No reliable figures on ethnicity exist.', bars: [
{ title: 'Residents by citizenship', confidence: 'official', note: 'No reliable count of residents by citizenship exists.', segments: [] },
{ title: 'Religion', year: '2020', confidence: 'estimate', pie: true, source: { name: "Pew Research Center, Religious Composition by Country 2010–2020", url: "https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/" }, note: 'Most are Sunni; perhaps one in ten or a little more are Shia, mainly Hazaras.', segments: [
{ label: "Muslim", value: 99.9, color: '#2f6b5a', icon: 'muslim' },
{ label: "Other religions", value: 0.1, color: '#9a7f6a', icon: 'other' },
] },
], stats: [
{ label: "Foreign residents", value: "No comparable figure", note: "No current count of residents without Afghan citizenship.", confidence: 'unavailable' },
{ label: "Born abroad", value: "98,000 (0.2%)", year: "2024", note: "International figure. It includes people born to Afghan refugees in other countries only if they are counted as migrants.", confidence: 'estimate', source: { name: "World Bank / UN migrant stock", url: "https://data.worldbank.org/indicator/SM.POP.TOTL.ZS?locations=AF" } },
{ label: "Largest foreign group", value: "Pakistan", note: "Mostly families who fled fighting across the border into Khost and Paktika from 2014.", confidence: 'estimate', source: { name: "Wikipedia: Afghanistan–Pakistan relations", url: "https://en.wikipedia.org/wiki/Afghanistan–Pakistan_relations" } },
], items: [
{ name: 'Pakistan', detail: 'Mostly refugees in the southeast' },
{ name: 'Iran', detail: 'No current count' },
{ name: 'Tajikistan', detail: 'No current count' },
{ name: 'Uzbekistan', detail: 'No current count' },
{ name: 'China', detail: 'Mainly business visitors; no current count' },
] },
];
