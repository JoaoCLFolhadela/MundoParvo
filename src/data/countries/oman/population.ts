import type { StatSection } from '../../types';
import { shared, sharedCharts } from './shared';

export const population: StatSection[] = [
{ title: 'Census', stats: [
{ ...shared['Population'], note: "World Bank figure. It includes a large foreign workforce." },
{ ...shared['Births minus deaths'], note: "Deaths are few because the population is young." },
{"label": "Net migration", "value": "+114,000", "year": "2025", "note": "A modelled international figure. It swings with building work and contracts.", "confidence": "estimate", "source": {"name": "World Bank / UN population figures", "url": "https://data.worldbank.org/indicator/SM.POP.NETM?locations=OM"}},
{ ...shared['Median age'], note: "Half the people are older." },
], bars: [
{ ...sharedCharts['Age structure'], note: 'Working-age foreigners swell the middle group.' },
] },
{ title: 'Standard of living', livingTier: true, stats: [
shared['Human Development Index'],
{ ...shared['Life expectancy'], note: "Average of men and women." },
{"label": "Minimum wage", "value": "€748", "year": "2026", "note": "325 rials a month for Omani citizens in private firms. Foreign workers are not covered.", "confidence": "estimate", "source": {"name": "Playroll: minimum wage in Oman", "url": "https://www.playroll.com/minimum-wage/oman"}},
{"label": "Monthly pay", "value": "No comparable figure", "note": "No comparable average of full-time pay was found. Pay differs greatly between citizens and foreign workers.", "confidence": "unavailable"},
{"label": "At risk of poverty", "value": "No comparable figure", "note": "No household income survey is published on a comparable basis.", "confidence": "unavailable"},
] },
{ title: 'Safety & fairness', stats: [
shared['Murder rate'],
shared['Rich–poor gap'],
{ ...shared['House price rise'], note: "No comparable national index was found." },
shared['Corruption'],
] },
{ title: 'Peoples', intro: 'More than a third of residents are foreigners who came to work, above all from South Asia.', bars: [
{"title": "Residents by citizenship", "year": "2020", "confidence": "estimate", "source": {"name": "CIA World Factbook: Oman", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/mu.json"}, "note": "Factbook figures.", "segments": [{"label": "Omani citizens", "value": 56.4, "color": "#8c3b2e"}, {"label": "Foreign nationals", "value": 43.6, "color": "#d9b23d"}]},
{"title": "Religion", "year": "2020", "confidence": "estimate", "pie": true, "source": {"name": "Pew Research Center, Religious Composition by Country 2010–2020", "url": "https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/"}, "note": "Everyone living there, foreigners included. Most citizens are Ibadi or Sunni Muslims.", "segments": [{"label": "Muslim", "value": 81.9, "color": "#2f6b5a", "icon": "muslim"}, {"label": "Hindu", "value": 9.5, "color": "#c98b3a", "icon": "hindu"}, {"label": "Christian", "value": 8.2, "color": "#8c3b2e", "icon": "christian"}, {"label": "Other religions", "value": 0.4, "color": "#9a7f6a", "icon": "other"}]},
], stats: [
{"label": "Foreign residents", "value": "44%", "year": "2020", "note": "Residents without Omani citizenship.", "confidence": "estimate", "source": {"name": "CIA World Factbook: Oman", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/mu.json"}},
{"label": "Born abroad", "value": "2.3 M (43%)", "year": "2024", "note": "Modelled international figure.", "confidence": "estimate", "source": {"name": "World Bank / UN migrant stock", "url": "https://data.worldbank.org/indicator/SM.POP.TOTL?locations=OM"}},
{"label": "Largest foreign group", "value": "India, 466,000", "year": "2014", "note": "From the 2014 census. Newer work-permit counts put Bangladeshis as large or larger.", "confidence": "estimate", "source": {"name": "Wikipedia: Demographics of Oman", "url": "https://en.wikipedia.org/wiki/Demographics_of_Oman"}},
], items: [{"name": "India", "detail": "466,000 (2014)"}, {"name": "Bangladesh", "detail": "107,000 (2014)"}, {"name": "Pakistan", "detail": "85,000 (2014)"}, {"name": "Egypt", "detail": "30,000 (2014)"}, {"name": "Indonesia", "detail": "25,000 (2014)"}] },
];
