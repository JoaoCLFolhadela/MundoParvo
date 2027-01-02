import type { StatSection } from '../../types';
import { shared, sharedCharts } from './shared';

export const population: StatSection[] = [
{ title: "Census", stats: [
{ ...shared['Population'], note: "World Bank figure. Most residents are foreigners, and men far outnumber women." },
{ ...shared['Births minus deaths'], note: "Deaths are few because the population is so young." },
{"label": "Net migration", "value": "+159,000", "year": "2025", "note": "More people arrived than left. A modelled international figure.", "confidence": "estimate", "source": {"name": "World Bank / UN population figures", "url": "https://data.worldbank.org/indicator/SM.POP.NETM?locations=AE"}},
{ ...shared['Median age'], note: "Half the people are older." },
], bars: [
{ ...sharedCharts['Age structure'], note: "Working-age foreigners swell the middle group." },
] },
{ title: "Standard of living", livingTier: true, stats: [
shared['Human Development Index'],
{ ...shared['Life expectancy'], note: "Average of men and women." },
{"label": "Minimum wage", "value": "No national minimum", "year": "2026", "note": "Only Emiratis in private firms have one: 6,000 dirhams (€1,446) a month since January 2026. Foreign workers have none.", "confidence": "official", "source": {"name": "EY: minimum salary for Emirati private-sector employees", "url": "https://taxnews.ey.com/news/2026-0219-uae-raises-minimum-salary-for-emirati-employees-in-the-private-sector-effective-1-january-2026"}},
{"label": "Monthly pay", "value": "No comparable figure", "note": "No official national average of full-time pay was found. Pay differs greatly between jobs and nationalities.", "confidence": "unavailable"},
{"label": "At risk of poverty", "value": "16.5%", "year": "2018", "note": "Share of people under 60% of the middle income, per person. Household surveys may miss workers in labour camps.", "confidence": "computed", "source": {"name": "World Bank Poverty and Inequality Platform", "url": "https://pip.worldbank.org/"}},
] },
{ title: "Safety & fairness", stats: [
shared['Murder rate'],
shared['Rich–poor gap'],
{ ...shared['House price rise'], note: "No comparable national index is published." },
shared['Corruption'],
] },
{ title: 'Peoples', intro: 'Emirati citizens are a small minority. Most residents came to work, above all from South Asia, and few can ever become citizens.', bars: [
{"title": "Residents by citizenship", "year": "2015", "confidence": "estimate", "source": {"name": "CIA World Factbook: United Arab Emirates", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/ae.json"}, "note": "No current official split is published. Factbook figures for 2015.", "segments": [{"label": "Emirati citizens", "value": 11.6, "color": "#2f6b5a"}, {"label": "Foreign nationals", "value": 88.4, "color": "#d9b23d"}]},
{"title": "Religion", "year": "2020", "confidence": "estimate", "pie": true, "source": {"name": "Pew Research Center, Religious Composition by Country 2010–2020", "url": "https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/"}, "note": "Everyone living there, foreigners included. Nearly all citizens are Muslim.", "segments": [{"label": "Muslim", "value": 72.9, "color": "#2f6b5a", "icon": "muslim"}, {"label": "Christian", "value": 14.3, "color": "#8c3b2e", "icon": "christian"}, {"label": "Hindu", "value": 11.7, "color": "#c98b3a", "icon": "hindu"}, {"label": "Buddhist", "value": 0.2, "color": "#d9b23d", "icon": "buddhist"}, {"label": "Other religions", "value": 0.4, "color": "#9a7f6a", "icon": "other"}, {"label": "No religion", "value": 0.3, "color": "#c9b99a", "icon": "none"}]},
], stats: [
{"label": "Foreign residents", "value": "88%", "year": "2019", "note": "Residents without Emirati citizenship, from United Nations data.", "confidence": "estimate", "source": {"name": "CIA World Factbook: United Arab Emirates", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/ae.json"}},
{"label": "Born abroad", "value": "8.2 M (74%)", "year": "2024", "note": "Modelled international figure. Lower than the foreign share partly because many foreigners were born in the country.", "confidence": "estimate", "source": {"name": "World Bank / UN migrant stock", "url": "https://data.worldbank.org/indicator/SM.POP.TOTL?locations=AE"}},
{"label": "Largest foreign group", "value": "India, 4.3 million", "year": "2025", "note": "Figure given by diplomats; the government publishes no count by nationality.", "confidence": "estimate", "source": {"name": "Wikipedia: Demographics of the United Arab Emirates", "url": "https://en.wikipedia.org/wiki/Demographics_of_the_United_Arab_Emirates"}},
], items: [{"name": "India", "detail": "4.3 million (2025)"}, {"name": "Pakistan", "detail": "1.7 million (2025)"}, {"name": "Bangladesh", "detail": "1.2 million (2024)"}, {"name": "Philippines", "detail": "700,000 (2026)"}, {"name": "Iran", "detail": "600,000 (2025)"}] },
];
