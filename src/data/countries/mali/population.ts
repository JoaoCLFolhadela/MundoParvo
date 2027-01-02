import type { StatSection } from '../../types';
import { shared, sharedCharts } from './shared';

export const population: StatSection[] = [
{ title: "Census", stats: [
{ ...shared["Population"], note: "Most people live in the southern half of the country." },
{ ...shared["Births minus deaths"], note: "Births far outnumber deaths." },
{"label": "Net migration", "value": "−2.8 per 1,000", "year": "2025", "note": "More people leave than arrive. A modelled figure, yearly, per 1,000 residents.", "confidence": "estimate", "source": {"name": "CIA World Factbook: Mali", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/africa/ml.json"}},
{ ...shared["Median age"], note: "Half the people are younger. One of the youngest populations in the world." },
], bars: [
{ ...sharedCharts['Age structure'], note: 'World Bank figures from UN projections.' },
] },
{ title: "Standard of living", livingTier: true, stats: [
shared["Human Development Index"],
{ ...shared["Life expectancy"], note: "Average of men and women." },
{"label": "Minimum wage", "value": "€61 / month", "year": "2026", "note": "Statutory minimum of 40,000 CFA francs a month, in force since 2016. Converted at 655.957 CFA francs per euro, a fixed rate.", "confidence": "computed", "source": {"name": "WageIndicator: minimum wage in Mali", "url": "https://wageindicator.org/salary/minimum-wage/mali"}},
{"label": "Monthly pay", "value": "No comparable figure", "note": "No recent official average full-time wage was found. Most work is informal.", "confidence": "unavailable"},
{"label": "At risk of poverty", "value": "No comparable figure", "note": "No figure on the 60% of middle income basis. A national poverty line counted 44.6% as poor in 2021.", "confidence": "unavailable"},
] },
{ title: "Safety & fairness", stats: [
{ ...shared["Murder rate"], note: "No recent reliable national count. The war makes violent deaths hard to record." },
shared["Rich–poor gap"],
{ ...shared["House price rise"], note: "No official house price index was found." },
shared["Corruption"],
] },
{ title: 'Peoples', intro: 'Bambara are the largest group, about a third, followed by Fulani, Soninke, Senufo, Malinke, Dogon, Songhai and others, including the Tuareg of the north.', bars: [{"title": "Residents by citizenship", "confidence": "official", "note": "No recent comparable count of residents by citizenship was found.", "segments": []}, {"title": "Religion", "year": "2020", "confidence": "estimate", "pie": true, "source": {"name": "Pew Research Center, Religious Composition by Country 2010–2020", "url": "https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/"}, "note": "Pew figure. Most Muslims are Sunni. Traditional beliefs often mix with both Islam and Christianity.", "segments": [{"label": "Muslim", "value": 94.2, "color": "#2f6b5a", "icon": "muslim"}, {"label": "Christian", "value": 2.6, "color": "#8c3b2e", "icon": "christian"}, {"label": "Other religions", "value": 0.8, "color": "#9a7f6a", "icon": "other"}, {"label": "No religion", "value": 2.5, "color": "#c9b99a", "icon": "none"}]}], stats: [
{"label": "Foreign residents", "value": "No comparable figure", "note": "No recent official count was found.", "confidence": "unavailable"},
{"label": "Born abroad", "value": "No comparable figure", "note": "No recent official count was found.", "confidence": "unavailable"},
{"label": "Largest foreign group", "value": "No comparable figure", "note": "Most newcomers are from neighbouring West African countries.", "confidence": "unavailable"},
], items: [{"name": "Côte d’Ivoire", "detail": "No recent comparable count"}, {"name": "Burkina Faso", "detail": "No recent comparable count"}, {"name": "Niger", "detail": "No recent comparable count"}, {"name": "Guinea", "detail": "No recent comparable count"}, {"name": "Mauritania", "detail": "No recent comparable count"}] },
];
