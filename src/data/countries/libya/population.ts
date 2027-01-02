import type { StatSection } from '../../types';
import { shared, sharedCharts } from './shared';

export const population: StatSection[] = [
{ title: "Census", stats: [
shared["Population"],
shared["Births minus deaths"],
{"label": "Net migration", "value": "No comparable figure", "note": "Large and fast-changing movements across open borders are not reliably counted.", "confidence": "unavailable"},
{ ...shared["Median age"], note: "Half the people are older." },
], bars: [
{ ...sharedCharts['Age structure'], note: 'World Bank figures from UN projections.' },
] },
{ title: 'Standard of living', livingTier: true, stats: [
shared["Human Development Index"],
{ ...shared["Life expectancy"], note: "Average of men and women." },
{"label": "Minimum wage", "value": "€164 / month", "year": "2026", "note": "1,000 dinars a month, set in May 2023. Converted at about 6.1 dinars per euro, the 2025 official rate. The currency has lost value since, and the street rate is far weaker.", "confidence": "computed", "source": {"name": "WageIndicator: minimum wage in Libya", "url": "https://wageindicator.org/salary/minimum-wage/libya"}},
{"label": "Monthly pay", "value": "No comparable figure", "note": "No recent official figure for average pay was found.", "confidence": "unavailable"},
{"label": "At risk of poverty", "value": "No comparable figure", "note": "There has been no recent household income survey that can be compared.", "confidence": "unavailable"},
] },
{ title: "Safety & fairness", stats: [
{ ...shared["Murder rate"], note: "No recent reliable count." },
{ ...shared["Rich–poor gap"], note: "No recent reliable survey." },
{ ...shared["House price rise"], note: "No official index." },
shared["Corruption"],
] },
{ title: 'Peoples', intro: 'Most Libyans are Arabs or Arabised Amazigh. Amazigh (Berber), Tuareg and Tebu communities keep their own languages, mainly in the western mountains and the far south.', bars: [
{"title": "Residents by citizenship", "year": "2026", "confidence": "computed", "source": {"name": "IOM Displacement Tracking Matrix, round 62, via Agenzia Nova", "url": "https://www.agenzianova.com/en/news/IOM-943-748-migrants-in-Libya--325-000-Sudanese-driven-by-war/"}, "note": "About 944,000 migrants counted by the UN migration agency, set against the World Bank population of 7.46 million.", "segments": [{"label": "Libyan citizens", "value": 87.3, "color": "#2f6b5a"}, {"label": "Foreign nationals", "value": 12.7, "color": "#d9b23d"}]},
{"title": "Religion", "year": "2020", "confidence": "estimate", "pie": true, "source": {"name": "Pew Research Center, Religious Composition by Country 2010–2020", "url": "https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/"}, "note": "Pew figure. Nearly all Libyans are Sunni Muslims; Christians and Buddhists are mostly foreign workers.", "segments": [{"label": "Muslim", "value": 98.9, "color": "#2f6b5a", "icon": "muslim"}, {"label": "Christian", "value": 0.6, "color": "#8c3b2e", "icon": "christian"}, {"label": "Buddhist", "value": 0.3, "color": "#c98b3a", "icon": "buddhist"}]},
], stats: [
{"label": "Foreign residents", "value": "12.7%", "year": "2026", "note": "About 944,000 migrants, with or without papers, many only passing through.", "confidence": "computed", "source": {"name": "IOM Displacement Tracking Matrix, round 62, via Agenzia Nova", "url": "https://www.agenzianova.com/en/news/IOM-943-748-migrants-in-Libya--325-000-Sudanese-driven-by-war/"}},
{"label": "Born abroad", "value": "No comparable figure", "note": "No recent official count by birthplace.", "confidence": "unavailable"},
{"label": "Largest foreign group", "value": "Sudan, 325,443", "year": "2026", "note": "Many fled the war in Sudan.", "confidence": "official", "source": {"name": "IOM Displacement Tracking Matrix, round 62, via Agenzia Nova", "url": "https://www.agenzianova.com/en/news/IOM-943-748-migrants-in-Libya--325-000-Sudanese-driven-by-war/"}},
], items: [
{"name": "Sudan", "detail": "325,443 (2026)"},
{"name": "Niger", "detail": "192,941 (2026)"},
{"name": "Egypt", "detail": "188,387 (2026)"},
{"name": "Chad", "detail": "90,973 (2026)"},
{"name": "Nigeria", "detail": "Fewer than from Chad"},
] },
];
