import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const HCP: Source = { name: 'Haut-Commissariat au Plan: foreign residents in the 2024 census', url: 'https://www.hcp.ma/file/246070' };

export const population: StatSection[] = [
{ title: 'Census', stats: [
{ ...shared['Population'], note: 'UN-based figure, counted without Western Sahara, whose status is disputed. The 2024 census, which covers it, counted about 36.8 million.' },
{ ...shared['Births minus deaths'], note: 'Families have become much smaller over two generations.' },
{ label: 'Net migration', value: '−56,000', year: '2025', note: 'More people left than arrived. A modelled international figure.', confidence: 'estimate', source: { name: 'World Bank / UN population figures', url: 'https://data.worldbank.org/indicator/SM.POP.NETM?locations=MA' } },
{ ...shared['Median age'], note: 'Half the people are older.' },
], bars: [
{ ...sharedCharts['Age structure'], note: 'World Bank figures from UN projections.' },
] },
{ title: 'Standard of living', livingTier: true, stats: [
shared['Human Development Index'],
{ ...shared['Life expectancy'], note: 'Average of men and women.' },
{ label: 'Minimum wage', value: '€324 / month', year: '2026', note: 'Outside farming: 17.92 dirhams an hour for 191 hours, about 3,423 dirhams. Farm work has a lower floor. Converted at 10.565 dirhams per euro.', confidence: 'computed', source: { name: 'Le360: minimum wage rise for 2026', url: 'https://fr.le360.ma/economie/voici-de-combien-vont-augmenter-le-smig-et-le-smag-au-maroc-en-2026_SHYRCHOG2NET3N524YQCDMNIQE/' } },
{ label: 'Monthly pay', value: '€582', year: '2025', note: 'Average gross pay declared to social security by private employers, 6,149 dirhams. Public servants and undeclared work are left out, and half earn far less. Converted at 10.565 dirhams per euro.', confidence: 'estimate', source: { name: 'CNSS annual report 2025, as reported in the press', url: 'https://www.nooralto.com/blog/salaire-moyen-maroc.html' } },
{ label: 'At risk of poverty', value: '18.6%', year: '2013', note: 'Share of people under 60% of the middle consumption, per person. The latest figure available on this basis.', confidence: 'computed', source: { name: 'World Bank Poverty and Inequality Platform', url: 'https://pip.worldbank.org/' } },
] },
{ title: 'Safety & fairness', stats: [
shared['Murder rate'],
{ ...shared['Rich–poor gap'], note: 'The latest comparable survey is from 2013, too old to show.' },
{ ...shared['House price rise'], note: 'No figure on the same basis as other countries.' },
shared['Corruption'],
] },
{ title: 'Peoples', intro: 'Most Moroccans have Arab and Amazigh roots, long mixed with Andalusian, Jewish and sub-Saharan African ones. A large diaspora lives abroad, mainly in Europe.', bars: [
{ title: 'Residents by citizenship', year: '2024', confidence: 'computed', source: HCP, note: 'Census 2024: 148,152 foreigners, about 0.4% of residents.', segments: [
{ label: 'Moroccan citizens', value: 99.6, color: '#2f6b5a' },
{ label: 'Foreign nationals', value: 0.4, color: '#d9b23d' },
] },
{ title: 'Religion', year: '2020', confidence: 'estimate', pie: true, source: { name: 'Pew Research Center, Religious Composition by Country 2010–2020', url: 'https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/' }, note: 'Pew figure. Islam is the state religion, mostly Sunni of the Maliki school. A few thousand Jews remain.', segments: [
{ label: 'Muslim', value: 99.7, color: '#2f6b5a', icon: 'muslim' },
{ label: 'Christian', value: 0.1, color: '#8c3b2e', icon: 'christian' },
{ label: 'Other religions', value: 0.1, color: '#9a7f6a', icon: 'other' },
{ label: 'No religion', value: 0.1, color: '#c9b99a', icon: 'none' },
] },
], stats: [
{ label: 'Foreign residents', value: '0.4%', year: '2024', note: 'Residents without Moroccan citizenship, about 148,000 people, up by three quarters in ten years.', confidence: 'official', source: HCP },
{ label: 'Born abroad', value: '111,000 (0.3%)', year: '2024', note: 'A modelled international figure, lower than the census count of foreigners.', confidence: 'estimate', source: { name: 'World Bank / UN migrant stock', url: 'https://data.worldbank.org/indicator/SM.POP.TOTL.ZS?locations=MA' } },
{ label: 'Largest foreign group', value: 'Senegal, 27,300', year: '2024', note: 'Citizens of Senegal, from their share of all foreigners.', confidence: 'computed', source: HCP },
], items: [
{ name: 'Senegal', detail: '27,300 (2024)' },
{ name: 'Côte d’Ivoire', detail: '25,600 (2024)' },
{ name: 'France', detail: '20,400 (2024)' },
{ name: 'Guinea', detail: '7,100 (2024)' },
{ name: 'Syria', detail: '4,400 (2024)' },
] },
];
