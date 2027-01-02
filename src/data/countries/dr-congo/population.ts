import type { StatSection } from '../../types';
import { shared, sharedCharts } from './shared';

export const population: StatSection[] = [
{ title: 'Census', stats: [
{ ...shared["Population"], note: "No full census has been held since 1984, so this is a projection." },
{ ...shared["Births minus deaths"], note: "Families are very large." },
{"label": "Net migration", "value": "−27,000", "year": "2025", "note": "More people left than arrived. A modelled international figure.", "confidence": "estimate", "source": {"name": "World Bank / UN population figures", "url": "https://data.worldbank.org/indicator/SM.POP.NETM?locations=CD"}},
{ ...shared["Median age"], note: "Half the people are younger. One of the youngest countries anywhere." },
], bars: [
{ ...sharedCharts['Age structure'], note: 'World Bank figures from UN projections.' },
] },
{ title: 'Standard of living', livingTier: true, stats: [
shared["Human Development Index"],
{ ...shared["Life expectancy"], note: "Average of men and women." },
{"label": "Minimum wage", "value": "€184 / month", "year": "2026", "note": "21,500 francs a day, counted over 26 working days. Much work is informal and paid less. Converted at 3,043 francs per euro, the 2025 average used across this atlas.", "confidence": "computed", "source": {"name": "WageIndicator: DR Congo minimum wage from January 2026", "url": "https://wageindicator.org/work/minimum-wage/updates/2026/minimum-wage-increased-in-congo-drc-from-01-january-2026-january-01-2026"}},
{"label": "Monthly pay", "value": "No comparable figure", "note": "No recent official average wage was found.", "confidence": "unavailable"},
{"label": "At risk of poverty", "value": "22.3%", "year": "2020", "note": "Share under 60% of the middle consumption, per person. Most people are poor by world standards.", "confidence": "computed", "source": {"name": "World Bank Poverty and Inequality Platform", "url": "https://pip.worldbank.org/"}},
] },
{ title: "Safety & fairness", stats: [
shared["Murder rate"],
shared["Rich–poor gap"],
shared["House price rise"],
shared["Corruption"],
] },
{ title: 'Peoples', intro: 'More than 200 peoples, most speaking Bantu languages. The Luba, Mongo and Kongo are among the largest.', bars: [
{"title": "Residents by citizenship", "confidence": "official", "note": "No recent official count was found.", "segments": []},
{"title": "Religion", "year": "2020", "confidence": "estimate", "pie": true, "source": {"name": "Pew Research Center, Religious Composition by Country 2010–2020", "url": "https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/"}, "note": "Pew figure. Catholics, Protestants and African-founded churches such as the Kimbanguists are all large.", "segments": [{"label": "Christian", "value": 96.3, "color": "#8c3b2e", "icon": "christian"}, {"label": "Muslim", "value": 1.3, "color": "#2f6b5a", "icon": "muslim"}, {"label": "Other religions", "value": 1.3, "color": "#9a7f6a", "icon": "other"}, {"label": "No religion", "value": 1.2, "color": "#c9b99a", "icon": "none"}]},
], stats: [
{"label": "Foreign residents", "value": "No comparable figure", "note": "No recent count of residents by citizenship. About 603,000 refugees and asylum seekers lived here in March 2026.", "confidence": "unavailable", "source": {"name": "UNHCR: DR Congo at a glance, 31 March 2026", "url": "https://www.ecoi.net/en/file/local/2139546/COD_DRC_at_a_glance_31_March_2026_A3L.pdf"}},
{"label": "Born abroad", "value": "1.1 M (1.0%)", "year": "2024", "note": "A modelled international figure.", "confidence": "estimate", "source": {"name": "World Bank / UN migrant stock", "url": "https://data.worldbank.org/indicator/SM.POP.TOTL.ZS?locations=CD"}},
{"label": "Largest foreign group", "value": "No comparable figure", "note": "No full count by country. Among refugees, people from the Central African Republic and Rwanda are the largest groups.", "confidence": "unavailable", "source": {"name": "UNHCR: DR Congo at a glance, 31 March 2026", "url": "https://www.ecoi.net/en/file/local/2139546/COD_DRC_at_a_glance_31_March_2026_A3L.pdf"}},
], items: [{"name": "Central African Republic", "detail": "Refugees along the northern border."}, {"name": "Rwanda", "detail": "Refugees, mostly in the eastern Kivu provinces."}, {"name": "South Sudan", "detail": "Refugees in the northeast."}, {"name": "Burundi", "detail": "Refugees, mostly in South Kivu."}, {"name": "Angola", "detail": "A large neighbour with long ties across the border."}] },
];
