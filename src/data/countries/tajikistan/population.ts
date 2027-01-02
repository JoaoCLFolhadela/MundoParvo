import type { StatSection } from '../../types';
import { shared, sharedCharts } from './shared';

export const population: StatSection[] = [
{ title: 'Census', stats: [
shared["Population"],
{ ...shared["Births minus deaths"], note: "Families are large, so the population grows quickly." },
{"label": "Net migration", "value": "−21,600", "year": "2025", "note": "More people left than arrived. A modelled international figure that misses much seasonal work abroad.", "confidence": "estimate", "source": {"name": "World Bank / UN population figures", "url": "https://data.worldbank.org/indicator/SM.POP.NETM?locations=TJ"}},
{ ...shared["Median age"], note: "Half the people are younger." },
], bars: [
{ ...sharedCharts['Age structure'], note: 'World Bank figures from UN projections.' },
] },
{ title: 'Standard of living', livingTier: true, stats: [
shared["Human Development Index"],
{ ...shared["Life expectancy"], note: "Average of men and women." },
{"label": "Minimum wage", "value": "€101 / month", "year": "2026", "note": "National minimum of 1,000 somoni a month. Converted at 9.90 somoni per euro, the National Bank rate of 28 December 2026.", "confidence": "computed", "source": {"name": "Asia-Plus: average salary and minimum wage, March 2026", "url": "https://asiaplus.news/en/2026/03/17/average-salary-in-tajikistan-rises-by-17-3-year-on-year/"}},
{"label": "Monthly pay", "value": "€315", "year": "2026", "note": "Average monthly wage in January 2026, 3,115 somoni, before tax. A single month, from official statistics. Converted at 9.90 somoni per euro, the National Bank rate of 28 December 2026.", "confidence": "computed", "source": {"name": "Asia-Plus: average salary and minimum wage, March 2026", "url": "https://asiaplus.news/en/2026/03/17/average-salary-in-tajikistan-rises-by-17-3-year-on-year/"}},
{"label": "At risk of poverty", "value": "20.8%", "year": "2024", "note": "Share of people under 60% of the middle consumption, per person, so a little different from EU figures.", "confidence": "computed", "source": {"name": "World Bank Poverty and Inequality Platform", "url": "https://pip.worldbank.org/"}},
] },
{ title: 'Safety & fairness', stats: [
shared["Murder rate"],
shared["Rich–poor gap"],
shared["House price rise"],
shared["Corruption"],
] },
{ title: 'Peoples', intro: 'Mostly Tajiks, who speak a form of Persian, with a large Uzbek minority. The Pamiri peoples of the high east have their own languages, and most follow the Ismaili branch of Islam.', bars: [
{"title": "Residents by citizenship", "confidence": "official", "note": "No recent official split by citizenship was found.", "segments": []},
{"title": "Religion", "year": "2020", "confidence": "estimate", "pie": true, "source": {"name": "Pew Research Center, Religious Composition by Country 2010–2020", "url": "https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/"}, "note": "Pew figure. Most Muslims are Sunni, with a Shia Ismaili minority in the Pamirs.", "segments": [{"label": "Muslim", "value": 98.9, "color": "#2f6b5a", "icon": "muslim"}, {"label": "Christian", "value": 1.0, "color": "#8c3b2e", "icon": "christian"}]},
], stats: [
{"label": "Foreign residents", "value": "No comparable figure", "note": "No recent official count by citizenship was found.", "confidence": "unavailable"},
{"label": "Born abroad", "value": "277,000 (2.6%)", "year": "2024", "note": "Many were born in other Soviet republics. A United Nations figure.", "confidence": "estimate", "source": {"name": "World Bank / UN migrant stock", "url": "https://data.worldbank.org/indicator/SM.POP.TOTL?locations=TJ"}},
{"label": "Largest foreign group", "value": "No comparable figure", "note": "No recent official count by country was found. Uzbeks, the largest minority, are mostly Tajik citizens.", "confidence": "unavailable"},
], items: [
{ name: 'Tajiks', detail: '84.3% (2014), with Pamiris and Yaghnobis' },
{ name: 'Uzbeks', detail: '13.8% (2014)' },
{ name: 'Kyrgyz', detail: 'Mainly in the eastern Pamirs' },
{ name: 'Russians', detail: 'Far fewer than in Soviet times' },
{ name: 'Turkmens', detail: 'A small group in the south' },
] },
];
