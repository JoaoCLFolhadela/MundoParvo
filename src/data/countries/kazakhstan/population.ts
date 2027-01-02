import type { StatSection } from '../../types';
import { shared, sharedCharts } from './shared';

export const population: StatSection[] = [
{ title: 'Census', stats: [
shared['Population'],
{ ...shared["Births minus deaths"], note: "Families are large by the standards of the region’s northern neighbours." },
{"label": "Net migration", "value": "−8,800", "year": "2025", "note": "Slightly more people left than arrived. A modelled international figure.", "confidence": "estimate", "source": {"name": "World Bank / UN population figures", "url": "https://data.worldbank.org/indicator/SM.POP.NETM?locations=KZ"}},
{ ...shared["Median age"], note: "Half the people are older." },
], bars: [{ ...sharedCharts['Age structure'], note: 'World Bank figures from UN projections.' }] },
{ title: 'Standard of living', livingTier: true, stats: [
shared['Human Development Index'],
{ ...shared["Life expectancy"], note: "Average of men and women." },
{"label": "Minimum wage", "value": "€144 / month", "year": "2026", "note": "National minimum of 85,000 tenge a month. Converted at 588.74 tenge per euro, the 2025 average.", "confidence": "computed", "source": {"name": "Bureau of National Statistics of Kazakhstan", "url": "https://stat.gov.kz/en/industries/labor-and-income/stat-wags/publications/519860/"}},
{"label": "Monthly pay", "value": "€826", "year": "2026", "note": "Mean monthly pay before tax, 486,388 tenge, April to June 2026. Converted at 588.74 tenge per euro, the 2025 average.", "confidence": "computed", "source": {"name": "Bureau of National Statistics of Kazakhstan", "url": "https://stat.gov.kz/en/industries/labor-and-income/stat-wags/publications/519860/"}},
{"label": "At risk of poverty", "value": "7.8%", "year": "2021", "note": "Share of people under 60% of the middle level of consumption, per person, so not the same as EU income figures.", "confidence": "computed", "source": {"name": "World Bank Poverty and Inequality Platform", "url": "https://pip.worldbank.org/"}},
] },
{ title: 'Safety & fairness', stats: [
shared['Murder rate'],
shared['Rich–poor gap'],
shared['House price rise'],
shared['Corruption'],
] },
{ title: 'Peoples', intro: 'Kazakhs are about seven in ten, followed by Russians, Uzbeks and many smaller peoples, several of them descended from those deported here under Stalin.', bars: [
{"title": "Residents by citizenship", "confidence": "official", "note": "No comparable current count by citizenship was found.", "segments": []},
{"title": "Religion", "year": "2020", "confidence": "estimate", "pie": true, "source": {"name": "Pew Research Center, Religious Composition by Country 2010–2020", "url": "https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/"}, "segments": [{"label": "Muslim", "value": 77.9, "color": "#2f6b4a", "icon": "muslim"}, {"label": "Christian", "value": 19.3, "color": "#8c3b2e", "icon": "christian"}, {"label": "Buddhist", "value": 0.1, "color": "#c98b3a", "icon": "buddhist"}, {"label": "Other religions", "value": 0.2, "color": "#9a7f6a", "icon": "other"}, {"label": "No religion", "value": 2.5, "color": "#c9b99a", "icon": "none"}]},
], stats: [
{"label": "Foreign residents", "value": "No comparable figure", "note": "No comparable current count of residents without Kazakh citizenship was found.", "confidence": "unavailable"},
{"label": "Born abroad", "value": "2.1 M (10.1%)", "year": "2024", "note": "Many were born in other Soviet republics.", "confidence": "estimate", "source": {"name": "World Bank / UN migrant stock", "url": "https://data.worldbank.org/indicator/SM.POP.TOTL.ZS?locations=KZ"}},
{"label": "Largest foreign group", "value": "Uzbekistan, 744,000", "year": "2024", "note": "By country of birth, whatever their citizenship.", "confidence": "estimate", "source": {"name": "UN International Migrant Stock 2024, via PopulationPyramid.net", "url": "https://www.populationpyramid.net/immigration-statistics/en/kazakhstan/2024/"}},
], items: [
{"name": "Uzbekistan", "detail": "744,000 born there (2024)"},
{"name": "Russia", "detail": "552,000 born there (2024)"},
{"name": "China", "detail": "196,000 born there (2024)"},
{"name": "Turkmenistan", "detail": "117,000 born there (2024)"},
{"name": "Kyrgyzstan", "detail": "100,000 born there (2024)"},
] },
];
