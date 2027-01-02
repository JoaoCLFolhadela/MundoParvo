import type { StatSection } from '../../types';
import { shared, sharedCharts } from './shared';

export const population: StatSection[] = [
{ title: 'Census', stats: [
{ ...shared['Population'], note: "World Bank figure. Most residents are foreigners, and men far outnumber women." },
{ ...shared['Births minus deaths'], note: "Deaths are few because the population is so young." },
{"label": "Net migration", "value": "+36,000", "year": "2025", "note": "A modelled international figure. It swings widely with building work and contracts.", "confidence": "estimate", "source": {"name": "World Bank / UN population figures", "url": "https://data.worldbank.org/indicator/SM.POP.NETM?locations=QA"}},
{ ...shared['Median age'], note: "Half the people are older." },
], bars: [
{ ...sharedCharts['Age structure'], note: 'Working-age foreigners swell the middle group.' },
] },
{ title: 'Standard of living', livingTier: true, stats: [
shared['Human Development Index'],
{ ...shared['Life expectancy'], note: "Average of men and women." },
{"label": "Minimum wage", "value": "€243", "year": "2026", "note": "1,000 riyals basic a month, plus 500 for housing and 300 for food when the employer provides neither.", "confidence": "official", "source": {"name": "MultiScholar: Qatar minimum wage 2026", "url": "https://multischolar.com/qatar-minimum-wage-2026-1000-basic-500-housing-300-food/"}},
{"label": "Monthly pay", "value": "No comparable figure", "note": "No comparable average of full-time pay was found. Pay differs greatly between jobs and nationalities.", "confidence": "unavailable"},
{"label": "At risk of poverty", "value": "No comparable figure", "note": "No household income survey is published on a comparable basis.", "confidence": "unavailable"},
] },
{ title: 'Safety & fairness', stats: [
shared['Murder rate'],
shared['Rich–poor gap'],
{ ...shared['House price rise'], note: "No comparable national index was found." },
shared['Corruption'],
] },
{ title: 'Peoples', intro: 'Qatari citizens are a small minority. Most residents came to work, above all from South Asia, and very few can ever become citizens.', bars: [
{"title": "Residents by citizenship", "year": "2015", "confidence": "estimate", "source": {"name": "CIA World Factbook: Qatar", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/qa.json"}, "note": "No current official split is published. Factbook figures for 2015.", "segments": [{"label": "Qatari citizens", "value": 11.6, "color": "#8c3b2e"}, {"label": "Foreign nationals", "value": 88.4, "color": "#d9b23d"}]},
{"title": "Religion", "year": "2020", "confidence": "estimate", "pie": true, "source": {"name": "Pew Research Center, Religious Composition by Country 2010–2020", "url": "https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/"}, "note": "Everyone living there, foreigners included. Nearly all citizens are Muslim.", "segments": [{"label": "Muslim", "value": 76.1, "color": "#2f6b5a", "icon": "muslim"}, {"label": "Christian", "value": 12.5, "color": "#8c3b2e", "icon": "christian"}, {"label": "Hindu", "value": 10.7, "color": "#c98b3a", "icon": "hindu"}, {"label": "Other religions", "value": 0.4, "color": "#9a7f6a", "icon": "other"}]},
], stats: [
{"label": "Foreign residents", "value": "88%", "year": "2015", "note": "Residents without Qatari citizenship.", "confidence": "estimate", "source": {"name": "CIA World Factbook: Qatar", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/qa.json"}},
{"label": "Born abroad", "value": "2.3 M (77%)", "year": "2024", "note": "Modelled international figure.", "confidence": "estimate", "source": {"name": "World Bank / UN migrant stock", "url": "https://data.worldbank.org/indicator/SM.POP.TOTL?locations=QA"}},
{"label": "Largest foreign group", "value": "India, 700,000", "year": "2019", "note": "A private count; the government publishes none by nationality.", "confidence": "estimate", "source": {"name": "Wikipedia: Demographics of Qatar", "url": "https://en.wikipedia.org/wiki/Demographics_of_Qatar"}},
], items: [{"name": "India", "detail": "700,000 (2019)"}, {"name": "Bangladesh", "detail": "400,000 (2019)"}, {"name": "Nepal", "detail": "400,000 (2019)"}, {"name": "Egypt", "detail": "300,000 (2019)"}, {"name": "Philippines", "detail": "236,000 (2019)"}] },
];
