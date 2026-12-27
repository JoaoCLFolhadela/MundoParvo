import type { StatSection } from '../../types';
import { shared, sharedCharts } from './shared';


export const population: StatSection[] = [
{ title: 'Census', stats: [
{ ...shared['Population'], note: 'World Bank mid-year figure.' },
{ ...shared['Births minus deaths'], note: 'Deaths now outnumber births.' },
{ label: 'Net migration', value: '+28,000', year: '2025', note: 'More people arrived than left. A modelled international figure.', confidence: 'estimate', source: { name: 'World Bank / UN population figures', url: 'https://data.worldbank.org/indicator/SM.POP.NETM?locations=TH' } },
{ ...shared['Median age'], note: 'Half the people are older.' },
], bars: [
{ ...sharedCharts['Age structure'], note: 'World Bank figures from UN projections.' },
] },
{ title: 'Standard of living', livingTier: true, stats: [
shared['Human Development Index'],
{ ...shared['Life expectancy'], note: 'Average of men and women. Women live longer.' },
{ label: 'Minimum wage', value: '€236 / month', year: '2025', note: 'The law sets a daily rate by province, from 337 to 400 baht in 2025. Shown is the lowest rate over 26 working days. Converted at 37.16 baht per euro, the 2025 average used across this atlas.', confidence: 'computed', source: { name: 'DLA Piper: minimum wage across all provinces', url: 'https://www.dlapiper.com/en/insights/publications/2025/07/thailand-increases-minimum-wage-across-all-provinces' } },
{ label: 'Monthly pay', value: '€424', year: '2024', note: 'Average wage of employees, 15,738 baht, late 2024. It includes part-time workers. Before tax. Converted at 37.16 baht per euro, the 2025 average used across this atlas.', confidence: 'computed', source: { name: 'National Statistical Office labour force survey, via CEIC', url: 'https://www.ceicdata.com/en/thailand/labour-force-survey-age-15-and-over-average-monthly-wage-isic-rev-4-quarterly' } },
{ label: 'At risk of poverty', value: '17.5%', year: '2024', note: 'Share of people under 60% of the middle consumption, per person, so a little different from EU figures.', confidence: 'computed', source: { name: 'World Bank Poverty and Inequality Platform', url: 'https://pip.worldbank.org/' } },
] },
{ title: 'Safety & fairness', stats: [
{ ...shared['Murder rate'], note: 'The latest international figure is from 2011, too old to compare.' },
shared['Rich–poor gap'],
{ ...shared['House price rise'], note: 'Not in the international series used here.' },
shared['Corruption'],
] },
{ title: 'Peoples', intro: 'Most people are Thai speakers of related regional cultures, central, northeastern (Isan, close to Lao), northern and southern. There are large Chinese-Thai and Malay communities and hill peoples such as the Karen and Hmong.', bars: [
{ title: 'Residents by citizenship', year: '2015', confidence: 'estimate', source: { name: 'CIA World Factbook: Thailand', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/th.json' }, note: 'Groups by nationality. Numbers of migrant workers change quickly.', segments: [
{ label: 'Thai citizens', value: 97.5, color: '#2f6b5a' },
{ label: 'Foreign nationals', value: 2.5, color: '#d9b23d' },
] },
{ title: 'Religion', year: '2020', confidence: 'estimate', pie: true, source: { name: 'Pew Research Center, Religious Composition by Country 2010–2020', url: 'https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/' }, note: 'Pew figure. Many Buddhists also honour spirits.', segments: [
{ label: 'Buddhist', value: 94.4, color: '#c98b3a', icon: 'buddhist' },
{ label: 'Muslim', value: 4.5, color: '#2f6b5a', icon: 'muslim' },
{ label: 'Christian', value: 1.0, color: '#8c3b2e', icon: 'christian' },
{ label: 'Other or none', value: 0.1, color: '#9a7f6a', icon: 'other' },
] },
], stats: [
{ label: 'Foreign residents', value: '2.5%', year: '2015', note: 'Residents without Thai citizenship.', confidence: 'estimate', source: { name: 'CIA World Factbook: Thailand', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/th.json' } },
{ label: 'Born abroad', value: '3.2 M (4.4%)', year: '2024', note: 'People born in another country, a modelled international figure.', confidence: 'estimate', source: { name: 'World Bank / UN migrant stock', url: 'https://data.worldbank.org/indicator/SM.POP.TOTL.ZS?locations=TH' } },
{ label: 'Largest foreign group', value: 'Myanmar, 1.7 million', year: '2024', note: 'Counted by country of birth.', confidence: 'estimate', source: { name: 'UN migrant stock 2024, via PopulationPyramid.net', url: 'https://www.populationpyramid.net/immigration-statistics/en/thailand/2024/' } },
], items: [
{ name: 'Myanmar', detail: '1,708,695 born there (2024)' },
{ name: 'Cambodia', detail: '375,635 (2024)' },
{ name: 'Laos', detail: '285,819 (2024)' },
{ name: 'United Kingdom', detail: '116,582 (2024)' },
{ name: 'Japan', detail: '104,515 (2024)' },
] },
];
