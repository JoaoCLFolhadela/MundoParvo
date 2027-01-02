import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const FB: Source = { name: 'CIA World Factbook: Cambodia', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/cb.json' };

export const population: StatSection[] = [
{ title: 'Census', stats: [
shared['Population'],
{ ...shared["Births minus deaths"], note: "A young population means far more births than deaths." },
{ label: "Net migration", value: "−2.6 per 1,000", year: "2025", note: "More people leave than arrive; many Cambodians work in neighbouring countries.", confidence: 'estimate', source: FB },
{ ...shared["Median age"], note: "Half the people are older." },
], bars: [
{ ...sharedCharts['Age structure'], note: 'World Bank figures from UN projections.' },
] },
{ title: 'Standard of living', livingTier: true, stats: [
shared['Human Development Index'],
{ ...shared["Life expectancy"], note: "Average of men and women." },
{ label: "Minimum wage", value: "No national minimum", year: "2026", note: "A legal minimum covers only clothing, footwear and travel goods factories: 210 US dollars (€186) a month in 2026, rising to 212 dollars in 2027.", confidence: 'official', source: { name: 'The Star: Cambodia raises garment minimum wage', url: 'https://www.thestar.com.my/aseanplus/aseanplus-news/2026/09/30/cambodia-raises-monthly-minimum-wage-for-garment-workers-to-us212-for-2027' } },
{ label: "Monthly pay", value: "No comparable figure", note: "No current mean full-time wage from the statistics office could be read.", confidence: 'unavailable' },
{ label: "At risk of poverty", value: "No comparable figure", note: "Cambodia uses its own poverty line, which cannot be compared with the measure used here.", confidence: 'unavailable' },
] },
{ title: 'Safety & fairness', stats: [
{ ...shared['Murder rate'], note: 'No recent international figure.' },
{ ...shared['Rich–poor gap'], note: 'No recent international figure.' },
{ ...shared['House price rise'], note: 'No official house price index.' },
shared['Corruption'],
] },
{ title: 'Peoples', intro: 'Most people are Khmer. The Cham, who are mainly Muslim, the Vietnamese, the Chinese and many small highland peoples are the main minorities.', bars: [
{ title: 'Residents by citizenship', confidence: 'official', note: 'No current count of residents by citizenship was found.', segments: [] },
{ title: 'Religion', year: '2020', confidence: 'estimate', pie: true, source: { name: 'Pew Research Center, Religious Composition by Country 2010–2020', url: 'https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/' }, note: 'Pew figure. Theravada Buddhism is the state religion.', segments: [
{ label: 'Buddhist', value: 97.1, color: '#c98b3a', icon: 'buddhist' },
{ label: 'Muslim', value: 2.0, color: '#2f6b5a', icon: 'muslim' },
{ label: 'Christian', value: 0.3, color: '#8c3b2e', icon: 'christian' },
{ label: 'Other religions', value: 0.5, color: '#9a7f6a', icon: 'other' },
{ label: 'No religion', value: 0.1, color: '#c9b99a', icon: 'none' },
] },
], stats: [
{ label: "Foreign residents", value: "No comparable figure", note: "No current count of foreign citizens was found.", confidence: 'unavailable' },
{ label: "Born abroad", value: "No comparable figure", note: "No current count was found.", confidence: 'unavailable' },
{ label: "Largest foreign group", value: "Vietnam", note: "Long-settled Vietnamese families and newer arrivals. Many lack papers, so no firm count exists.", confidence: 'estimate', source: { name: 'Wikipedia: Demographics of Cambodia', url: 'https://en.wikipedia.org/wiki/Demographics_of_Cambodia' } },
], items: [
{ name: 'Vietnam', detail: 'The largest group; no firm count' },
{ name: 'China', detail: 'Business and building workers; no current count' },
{ name: 'Thailand', detail: 'No current count' },
{ name: 'Laos', detail: 'No current count' },
{ name: 'Philippines', detail: 'No current count' },
] },
];
