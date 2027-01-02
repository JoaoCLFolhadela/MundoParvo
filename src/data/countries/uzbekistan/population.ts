import type { StatSection } from '../../types';
import { shared, sharedCharts } from './shared';

export const population: StatSection[] = [
 { title: "Census", bars: [
 { ...sharedCharts["Age structure"], note: "World Bank figures from UN projections." },
], stats: [
 shared["Population"],
 { ...shared["Births minus deaths"], note: "Families are larger than in most of the region." },
 {"label": "Net migration", "value": "−7,000", "year": "2025", "note": "A modelled international figure. It misses much seasonal work abroad.", "confidence": "estimate", "source": {"name": "World Bank / UN population figures", "url": "https://data.worldbank.org/indicator/SM.POP.TOTL?locations=UZ"}},
 { ...shared["Median age"], note: "Half the people are younger." },
] },
 { title: "Standard of living", livingTier: true, stats: [
 shared["Human Development Index"],
 { ...shared["Life expectancy"], note: "Average of men and women." },
 {"label": "Minimum wage", "value": "€96 / month", "year": "2026", "note": "National minimum of 1,360,000 soums, from September 2026. Converted at 14,214 soums per euro, the 2025 average used across this atlas.", "confidence": "computed", "source": {"name": "Zamin: pay changes from 1 September", "url": "https://zamin.uz/en/society/219239-how-will-salaries-stipends-and-fines-change-starting-from-september-1.html"}},
 {"label": "Monthly pay", "value": "€449", "year": "2025", "note": "Average gross pay, 6.38 million soums, at enterprises and organisations covered by official reports; small firms and farms are largely left out. Converted at 14,214 soums per euro, the 2025 average used across this atlas.", "confidence": "computed", "source": {"name": "Kun.uz: average monthly wage, from the statistics committee", "url": "https://kun.uz/en/news/2026/01/27/average-monthly-wage-in-uzbekistan-rises-to-uzs-638-million"}},
 {"label": "At risk of poverty", "value": "18.8%", "year": "2025", "note": "Share of people under 60% of the middle income, per person, so a little different from EU figures.", "confidence": "computed", "source": {"name": "World Bank Poverty and Inequality Platform", "url": "https://pip.worldbank.org/"}},
] },
 { title: "Safety & fairness", stats: [
 shared["Murder rate"],
 shared["Rich–poor gap"],
 shared["House price rise"],
 shared["Corruption"],
] },
 { title: "Peoples", intro: "Mostly Uzbeks, with Tajik, Kazakh, Russian, Karakalpak and Tatar communities. Karakalpakstan in the west is a self-governing republic.", bars: [
 {"title": "Residents by citizenship", "confidence": "official", "note": "No recent official split by citizenship was found.", "segments": []},
 {"title": "Religion", "year": "2020", "confidence": "estimate", "pie": true, "source": {"name": "Pew Research Center, Religious Composition by Country 2010–2020", "url": "https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/"}, "note": "Pew figure. Most Muslims are Sunni.", "segments": [{"label": "Muslim", "value": 95.6, "color": "#2f6b5a", "icon": "muslim"}, {"label": "Christian", "value": 2.8, "color": "#8c3b2e", "icon": "christian"}, {"label": "Other religions", "value": 1.0, "color": "#9a7f6a", "icon": "other"}, {"label": "No religion", "value": 0.6, "color": "#c9b99a", "icon": "none"}]},
], items: [
 {"name": "Russia", "detail": "Among the main countries of birth"},
 {"name": "Tajikistan", "detail": "Among the main countries of birth"},
 {"name": "Kazakhstan", "detail": "Among the main countries of birth"},
 {"name": "Ukraine", "detail": "Among the main countries of birth"},
 {"name": "Turkmenistan", "detail": "Among the main countries of birth"},
], stats: [
 {"label": "Foreign residents", "value": "No comparable figure", "note": "No recent official count of foreign citizens was found.", "confidence": "unavailable"},
 {"label": "Born abroad", "value": "1.15 M (3.2%)", "year": "2024", "note": "United Nations figure. Many were born elsewhere in the former Soviet Union.", "confidence": "estimate", "source": {"name": "World Bank / UN population figures", "url": "https://data.worldbank.org/indicator/SM.POP.TOTL?locations=UZ"}},
 {"label": "Largest foreign group", "value": "No comparable figure", "note": "No recent official count by country was found.", "confidence": "unavailable"},
] },
];
