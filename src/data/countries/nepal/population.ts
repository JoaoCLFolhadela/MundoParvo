import type { StatSection } from '../../types';
import { shared, sharedCharts } from './shared';

export const population: StatSection[] = [
{ title: "Census", stats: [
shared['Population'],
{ ...shared['Births minus deaths'], note: "Families have shrunk fast, so the gap is narrowing." },
{"label": "Net migration", "value": "−365,000", "year": "2025", "note": "More people left than arrived, many of them to work abroad. A modelled international figure.", "confidence": "estimate", "source": {"name": "World Bank / UN population figures", "url": "https://data.worldbank.org/indicator/SM.POP.NETM?locations=NP"}},
{ ...shared['Median age'], note: "Half the people are older." },
], bars: [{ ...sharedCharts['Age structure'], note: 'World Bank figures from UN projections.' }] },
{ title: "Standard of living", stats: [
shared['Human Development Index'],
{ ...shared['Life expectancy'], note: "Average of men and women." },
{"label": "Minimum wage", "value": "€124 / month", "year": "2025", "note": "19,550 rupees a month in the private sector, including the living allowance, since July 2025. Converted at 157.19 rupees per euro, the 2025 average.", "confidence": "computed", "source": {"name": "The Kathmandu Post: minimum wages", "url": "https://kathmandupost.com/money/2026/11/16/rs43-500-is-new-minimum-monthly-wage-for-public-project-workers-twice-the-private-sector-rate"}},
{"label": "Monthly pay", "value": "No comparable figure", "note": "No recent official average of full-time pay was found.", "confidence": "unavailable"},
{"label": "At risk of poverty", "value": "15.6%", "year": "2022", "note": "Share under 60% of the middle level of consumption, per person, so not like EU figures.", "confidence": "computed", "source": {"name": "World Bank Poverty and Inequality Platform", "url": "https://pip.worldbank.org/"}},
], livingTier: true },
{ title: "Safety & fairness", stats: [
shared['Murder rate'],
shared['Rich–poor gap'],
shared['House price rise'],
shared['Corruption'],
] },
{ title: "Peoples", intro: "More than a hundred caste and ethnic groups were counted in the 2021 census. The largest are Chhetri (17%), hill Brahmin (11%), Magar, Tharu and Tamang.", stats: [
{"label": "Foreign residents", "value": "No comparable figure", "note": "No reliable recent count by citizenship was found. Indians cross an open border freely.", "confidence": "unavailable"},
{"label": "Born abroad", "value": "471,000 (1.6%)", "year": "2024", "note": "A modelled international figure.", "confidence": "estimate", "source": {"name": "World Bank / UN migrant stock", "url": "https://data.worldbank.org/indicator/SM.POP.TOTL.ZS?locations=NP"}},
{"label": "Largest foreign group", "value": "India", "year": "2024", "note": "Most people born abroad were born in India.", "confidence": "estimate", "source": {"name": "UN International Migrant Stock", "url": "https://www.un.org/development/desa/pd/content/international-migrant-stock"}},
], bars: [
{"title": "Residents by citizenship", "confidence": "official", "note": "No comparable split by citizenship was found.", "segments": []},
{"title": "Religion", "year": "2020", "confidence": "estimate", "pie": true, "source": {"name": "Pew Research Center, Religious Composition by Country 2010–2020", "url": "https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/"}, "note": "Pew figure. The other religions are mainly Kirat.", "segments": [{"label": "Hindu", "value": 81.2, "color": "#d9822b", "icon": "hindu"}, {"label": "Buddhist", "value": 8.2, "color": "#c98b3a", "icon": "buddhist"}, {"label": "Muslim", "value": 5.1, "color": "#2f6b5a", "icon": "muslim"}, {"label": "Christian", "value": 1.8, "color": "#8c3b2e", "icon": "christian"}, {"label": "Other religions", "value": 3.8, "color": "#9a7f6a", "icon": "other"}]},
], items: [
{"name": "India", "detail": "By far the largest, with an open border."},
{"name": "China", "detail": "Workers, traders and families from the north."},
{"name": "Bhutan", "detail": "Refugees who arrived in the 1990s; most later resettled elsewhere."},
{"name": "Pakistan", "detail": "A small community."},
{"name": "Bangladesh", "detail": "A small community, including students."},
] },
];
