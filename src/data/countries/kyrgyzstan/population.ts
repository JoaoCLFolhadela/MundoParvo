import type { StatSection } from '../../types';
import { shared, sharedCharts } from './shared';

export const population: StatSection[] = [
{ title: 'Census', stats: [
shared["Population"],
{ ...shared["Births minus deaths"], note: "Far more births than deaths." },
{"label": "Net migration", "value": "+1,800", "year": "2025", "note": "A modelled international figure. Many Kyrgyz work abroad, mostly in Russia.", "confidence": "estimate", "source": {"name": "World Bank (SM.POP.NETM)", "url": "https://data.worldbank.org/indicator/SM.POP.NETM?locations=KG"}},
{ ...shared["Median age"], note: "Half the people are older." },
], bars: [
{ ...sharedCharts['Age structure'], note: 'World Bank figures from UN projections.' },
] },
{ title: 'Standard of living', livingTier: true, stats: [
shared["Human Development Index"],
{ ...shared["Life expectancy"], note: "Average of men and women. Women live several years longer." },
{"label": "Minimum wage", "value": "€29 / month", "year": "2025", "note": "National figure of 2,865 soms, used mainly as a base for official calculations; real pay is far higher. Converted at 98.7 soms per euro, the 2025 average.", "confidence": "estimate", "source": {"name": "Economist.kg: minimum wage for 2025", "url": "https://economist.kg/ekonomika/2024/09/13/v-2025-ghodu-minimalnaia-zarplata-kyrghyzstantsiev-sostavit-2-865-somov/"}},
{"label": "Monthly pay", "value": "€570", "year": "2026", "note": "Mean gross wage reported by employers, 56,273 soms, January to October. Much informal work is left out. Converted at 98.7 soms per euro, the 2025 average.", "confidence": "computed", "source": {"name": "24.kg: average monthly salary", "url": "https://24.kg/en/article/average-monthly-salary-in-kyrgyzstan-rises-to-56273-soms"}},
{"label": "At risk of poverty", "value": "No comparable figure", "note": "The national poverty line, which cannot be compared with other countries, put 24% of people below it in 2025.", "confidence": "unavailable", "source": {"name": "World Bank (SI.POV.NAHC)", "url": "https://data.worldbank.org/indicator/SI.POV.NAHC?locations=KG"}},
] },
{ title: 'Safety & fairness', stats: [
shared["Murder rate"],
shared["Rich–poor gap"],
shared["House price rise"],
shared["Corruption"],
] },
{ title: 'Peoples', intro: 'Mostly Kyrgyz, with a large Uzbek community in the south and smaller Russian, Dungan, Uyghur and Tajik ones.', bars: [
{"title": "Residents by citizenship", "confidence": "official", "note": "No recent official split by citizenship was found.", "segments": []},
{"title": "Religion", "year": "2020", "confidence": "estimate", "pie": true, "source": {"name": "Pew Research Center, Religious Composition by Country 2010–2020", "url": "https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/"}, "note": "Pew figure. Most Muslims are Sunni.", "segments": [{"label": "Muslim", "value": 91.7, "color": "#2f6b5a", "icon": "muslim"}, {"label": "Christian", "value": 5.7, "color": "#8c3b2e", "icon": "christian"}, {"label": "Other religions", "value": 1.4, "color": "#9a7f6a", "icon": "other"}, {"label": "No religion", "value": 1.2, "color": "#c9b99a", "icon": "none"}]},
], items: [
{"name": "Russia", "detail": "Among the main countries of birth"},
{"name": "Uzbekistan", "detail": "Among the main countries of birth"},
{"name": "Tajikistan", "detail": "Among the main countries of birth"},
{"name": "Kazakhstan", "detail": "Among the main countries of birth"},
{"name": "Ukraine", "detail": "Among the main countries of birth"},
], stats: [
{"label": "Foreign residents", "value": "No comparable figure", "note": "No recent official count of foreign citizens was found.", "confidence": "unavailable"},
{"label": "Born abroad", "value": "195,000 (2.7%)", "year": "2024", "note": "United Nations figure. Many were born elsewhere in the former Soviet Union.", "confidence": "estimate", "source": {"name": "World Bank (SM.POP.TOTL)", "url": "https://data.worldbank.org/indicator/SM.POP.TOTL?locations=KG"}},
{"label": "Largest foreign group", "value": "No comparable figure", "note": "No recent official count by country was found.", "confidence": "unavailable"},
] },
];
