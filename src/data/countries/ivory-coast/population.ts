import type { StatSection } from '../../types';
import { shared, sharedCharts } from './shared';

export const population: StatSection[] = [
{ title: 'Census', stats: [
shared['Population'],
{ ...shared['Births minus deaths'], note: 'A very young population keeps growing fast.' },
{ label: 'Net migration', value: '+11,300', year: '2025', note: 'Slightly more people arrived than left. A modelled international figure.', confidence: 'estimate', source: { name: 'World Bank / UN population figures', url: 'https://data.worldbank.org/indicator/SM.POP.NETM?locations=CI' } },
{ ...shared['Median age'], note: 'Half the people are younger.' },
], bars: [
{ ...sharedCharts['Age structure'], note: 'World Bank figures from UN projections.' },
] },
{ title: 'Standard of living', livingTier: true, stats: [
shared['Human Development Index'],
{ ...shared['Life expectancy'], note: 'Average of men and women.' },
{ label: 'Minimum wage', value: '€114 / month', year: '2026', note: '75,000 CFA francs, raised from 60,000 at the start of 2023. Farm work has a lower floor. Converted at 657.5 CFA francs per euro, the 2025 average used across this atlas.', confidence: 'computed', source: { name: 'AllAfrica: new minimum wage of 75,000 CFA francs', url: 'https://fr.allafrica.com/stories/202212210548.html' } },
{ label: 'Monthly pay', value: 'No comparable figure', note: 'No recent official average of full-time pay was found. Most people work informally.', confidence: 'unavailable' },
{ label: 'At risk of poverty', value: '18.1%', year: '2021', note: 'Share of people under 60% of the middle consumption, per person, so not the same as EU figures.', confidence: 'computed', source: { name: 'World Bank Poverty and Inequality Platform', url: 'https://pip.worldbank.org/' } },
] },
{ title: 'Safety & fairness', stats: [
{ ...shared['Murder rate'], note: 'No recent figure that can be compared was found.' },
shared['Rich–poor gap'],
{ ...shared['House price rise'], note: 'No official house price index was found.' },
shared['Corruption'],
] },
{ title: 'Peoples', intro: 'Some sixty peoples in four great families: Akan (such as the Baoulé) in the south and centre, Kru in the southwest, Mande and Gur in the north and west. Cocoa and coffee drew millions of neighbours to settle.', bars: [
{ title: 'Residents by citizenship', year: '2021', confidence: 'official', source: { name: '2021 census (RGPH), via KOACI', url: 'https://www.koaci.com/article/2022/07/06/cote-divoire/societe/cote-divoire-recensement-2021-sur-une-population-de-29-millions-dhabitants-le-pays-compte-56-millions-d-etrangers-soit-un-taux-de-22-avec-plus-dhommes-que-de-femmes_161404.html' }, note: '2021 census: about 6.4 million foreigners among 29.4 million residents.', segments: [
{ label: 'Ivorian citizens', value: 78.0, color: '#2f6b5a' },
{ label: 'Foreign nationals', value: 22.0, color: '#d9b23d' },
] },
{ title: 'Religion', year: '2020', confidence: 'estimate', pie: true, source: { name: 'Pew Research Center, Religious Composition by Country 2010–2020', url: 'https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/' }, note: 'Pew figure. Many people also keep older African beliefs.', segments: [
{ label: 'Muslim', value: 46.3, color: '#3d7a4a', icon: 'muslim' },
{ label: 'Christian', value: 44.9, color: '#8c3b2e', icon: 'christian' },
{ label: 'Other religions', value: 3.2, color: '#9a7f6a', icon: 'other' },
{ label: 'No religion', value: 5.6, color: '#c9b99a', icon: 'none' },
] },
], stats: [
{ label: 'Foreign residents', value: '22%', year: '2021', note: 'Residents without Ivorian citizenship, about 6.4 million. Many were born in the country.', confidence: 'official', source: { name: '2021 census (RGPH), via KOACI', url: 'https://www.koaci.com/article/2022/07/06/cote-divoire/societe/cote-divoire-recensement-2021-sur-une-population-de-29-millions-dhabitants-le-pays-compte-56-millions-d-etrangers-soit-un-taux-de-22-avec-plus-dhommes-que-de-femmes_161404.html' } },
{ label: 'Born abroad', value: '2.9 M (9%)', year: '2024', note: 'A modelled international figure. Far fewer than the foreigners, since nationality passes by parentage.', confidence: 'estimate', source: { name: 'World Bank / UN migrant stock', url: 'https://data.worldbank.org/indicator/SM.POP.TOTL.ZS?locations=CI' } },
{ label: 'Largest foreign group', value: 'Burkina Faso', note: 'Roughly a third to a half of foreign Africans.', confidence: 'estimate', source: { name: 'Wikipedia: Demographics of Ivory Coast', url: 'https://en.wikipedia.org/wiki/Demographics_of_Ivory_Coast' } },
], items: [
{ name: 'Burkina Faso', detail: 'By far the largest group' },
{ name: 'Mali', detail: 'Northern neighbour' },
{ name: 'Guinea', detail: 'Western neighbour' },
{ name: 'Ghana', detail: 'Eastern neighbour' },
{ name: 'Niger', detail: 'Traders and workers' },
] },
];
