import type { StatSection } from '../../types';
import { shared, sharedCharts } from './shared';

export const population: StatSection[] = [
{ title: 'Census', stats: [
shared['Population'],
{ ...shared["Births minus deaths"], note: "Families are much smaller than a generation ago." },
{"label": "Net migration", "value": "−40,000", "year": "2025", "note": "More people left than arrived. A modelled figure that may miss many who fled or left for work.", "confidence": "estimate", "source": {"name": "World Bank / UN population figures", "url": "https://data.worldbank.org/indicator/SM.POP.NETM?locations=MM"}},
{ ...shared["Median age"], note: "Half the people are older." },
], bars: [
{ ...sharedCharts['Age structure'], note: 'World Bank figures from UN projections.' },
] },
{ title: 'Standard of living', livingTier: true, stats: [
shared['Human Development Index'],
{ ...shared["Life expectancy"], note: "Average of men and women." },
{"label": "Minimum wage", "value": "€49 / month", "year": "2026", "note": "Set by the day: 7,800 kyat since October 2025, here for 26 days. Firms with under 10 workers are exempt. About 4,100 kyat per euro: the market rate of December 2026. The official rate (2,100 per dollar) is far lower.", "confidence": "computed", "source": {"name": "The Star: minimum wage set at 7,800 kyat a day", "url": "https://www.thestar.com.my/aseanplus/aseanplus-news/2026/01/02/minimum-wage-for-workers-in-myanmar-set-at-ks-7800-per-day"}},
{"label": "Monthly pay", "value": "No comparable figure", "note": "No reliable official average of full-time pay is published.", "confidence": "unavailable"},
{"label": "At risk of poverty", "value": "13.8%", "year": "2017", "note": "Share under 60% of the middle consumption, per person. Measured before the pandemic and the coup; poverty has risen sharply since.", "confidence": "computed", "source": {"name": "World Bank Poverty and Inequality Platform", "url": "https://pip.worldbank.org/"}},
] },
{ title: 'Safety & fairness', stats: [
{ ...shared["Murder rate"], note: "Does not count deaths in the civil war." },
shared['Rich–poor gap'],
shared['House price rise'],
shared['Corruption'],
] },
{ title: 'Peoples', intro: 'The Bamar are about two thirds of the people. The state recognises 135 ethnic groups, among them the Shan, Karen, Rakhine and Mon. The Rohingya are not recognised, and most now live as refugees abroad, mainly in Bangladesh.', bars: [
{"title": "Residents by citizenship", "confidence": "official", "note": "No reliable count of residents by citizenship is published.", "segments": []},
{"title": "Religion", "year": "2020", "confidence": "estimate", "pie": true, "source": {"name": "Pew Research Center, Religious Composition by Country 2010–2020", "url": "https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/"}, "note": "Pew figures. Buddhism is mostly of the Theravada school.", "segments": [{"label": "Buddhist", "value": 89.0, "color": "#c98b3a", "icon": "buddhist"}, {"label": "Christian", "value": 6.1, "color": "#8c3b2e", "icon": "christian"}, {"label": "Muslim", "value": 3.3, "color": "#2f6b5a", "icon": "muslim"}, {"label": "Hindu", "value": 0.4, "color": "#4f6b7a", "icon": "hindu"}, {"label": "Other religions", "value": 1.1, "color": "#9a7f6a", "icon": "other"}, {"label": "No religion", "value": 0.1, "color": "#c9b99a", "icon": "none"}]},
], stats: [
{"label": "Foreign residents", "value": "No comparable figure", "note": "No reliable count of foreign citizens is published.", "confidence": "unavailable"},
{"label": "Born abroad", "value": "79,000 (0.1%)", "year": "2024", "note": "A modelled international figure.", "confidence": "estimate", "source": {"name": "World Bank / UN migrant figures", "url": "https://data.worldbank.org/indicator/SM.POP.TOTL.ZS?locations=MM"}},
{"label": "Largest foreign group", "value": "China, 36,000", "year": "2024", "note": "People born in China. A UN estimate.", "confidence": "estimate", "source": {"name": "UN migrant stock 2024, via PopulationPyramid.net", "url": "https://www.populationpyramid.net/immigration-statistics/en/myanmar/2024/"}},
], items: [
{ name: 'China', detail: '36,300 (2024)' },
{ name: 'India', detail: '28,300 (2024)' },
{ name: 'Pakistan', detail: '3,200 (2024)' },
{ name: 'Bangladesh', detail: '1,100 (2024)' },
{ name: 'No fifth group', detail: 'The UN figures name only four countries' },
] },
];
