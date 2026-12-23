import type { StatSection } from '../../types';
import { shared } from './shared';

export const population: StatSection[] = [
{ title: 'Census', stats: [
{ ...shared["Population"], note: "World Bank mid-year figure. The fourth most populous country. More than half live on Java." },
{"label": "Births minus deaths", "value": "+2,325,000", "year": "2024", "note": "Births of 15.8 and deaths of 7.6 per 1,000 people.", "confidence": "computed", "source": {"name": "World Bank birth and death rates", "url": "https://data.worldbank.org/indicator/SP.DYN.CBRT.IN?locations=ID"}},
{"label": "Net migration", "value": "−40,000", "year": "2025", "note": "Slightly more people left than arrived. A modelled international estimate.", "confidence": "estimate", "source": {"name": "World Bank / UN population estimates", "url": "https://data.worldbank.org/indicator/SM.POP.NETM?locations=ID"}},
{"label": "Median age", "value": "31.8 years", "year": "2025", "note": "Half the people are older.", "confidence": "estimate", "source": {"name": "CIA World Factbook: Indonesia", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/id.json"}},
], bars: [{"title": "Age structure", "year": "2025", "confidence": "estimate", "source": {"name": "World Bank, population by age group", "url": "https://data.worldbank.org/indicator/SP.POP.65UP.TO.ZS?locations=ID"}, "note": "World Bank estimates from UN projections.", "segments": [{"label": "Under 15", "value": 24.2, "color": "#7da64a"}, {"label": "15–64", "value": 68.3, "color": "#c98b3a"}, {"label": "65+", "value": 7.5, "color": "#8c3b2e"}]}] },
{ title: 'Standard of living', livingTier: true, stats: [
shared['Human Development Index'],
{ ...shared["Life expectancy"], note: "Average of men and women." },
{"label": "Minimum wage", "value": "No national minimum", "year": "2026", "note": "Each province sets its own, and many districts set higher ones. In 2026 they run from about €124 a month (West Java province) to €308 (Jakarta). Higher rates apply from January 2027. Converted at 18,620 rupiah per euro, the 2025 average used across this atlas.", "confidence": "official", "source": {"name": "Bisnis: provincial minimum wages 2026", "url": "https://ekonomi.bisnis.com/read/20251226/12/1939732/daftar-ump-2026-tertinggi-dan-terendah-di-indonesia-jakarta-paling-atas"}},
{"label": "Monthly pay", "value": "€179", "year": "2025", "note": "Average wage of employees, 3.33 million rupiah. Includes part-time staff; the self-employed, a large share of workers, are not counted. Converted at 18,620 rupiah per euro, the 2025 average used across this atlas.", "confidence": "computed", "source": {"name": "BPS: labour force survey, November 2025", "url": "https://www.bps.go.id/en/pressrelease/2026/02/05/2547"}},
{"label": "At risk of poverty", "value": "13.8%", "year": "2025", "note": "Share of people under 60% of the middle level of consumption, per person, so a little different from EU figures. The national poverty line gave about 9% in 2024.", "confidence": "computed", "source": {"name": "World Bank Poverty and Inequality Platform", "url": "https://pip.worldbank.org/"}},
] },
{ title: 'Safety & fairness', stats: [
shared['Murder rate'],
shared['Rich–poor gap'],
shared['House price rise'],
shared['Corruption'],
] },
{ title: 'Peoples', intro: 'Hundreds of peoples live across the islands. The Javanese are about 40% and the Sundanese about 15%.', bars: [{"title": "Residents by citizenship", "confidence": "official", "note": "No recent official count of residents by citizenship was found.", "segments": []}, {"title": "Religion", "year": "2020", "confidence": "estimate", "pie": true, "source": {"name": "Pew Research Center, Religious Composition by Country 2010–2020", "url": "https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/"}, "note": "Pew estimate.", "segments": [{"label": "Muslim", "value": 87.0, "color": "#2f6b5a", "icon": "muslim"}, {"label": "Christian", "value": 10.3, "color": "#8c3b2e", "icon": "christian"}, {"label": "Hindu", "value": 1.6, "color": "#d9822b", "icon": "hindu"}, {"label": "Buddhist", "value": 0.7, "color": "#c98b3a", "icon": "buddhist"}, {"label": "Other religions", "value": 0.4, "color": "#9a7f6a", "icon": "other"}, {"label": "No religion", "value": 0.1, "color": "#c9b99a", "icon": "none"}]}], stats: [
{"label": "Foreign residents", "value": "No comparable figure", "note": "No recent official count of all foreign residents was found. There were 183,964 foreign workers with permits at the end of 2024.", "confidence": "official"},
{"label": "Born abroad", "value": "446,000 (0.2%)", "year": "2024", "note": "A modelled international estimate.", "confidence": "estimate", "source": {"name": "World Bank / UN migrant stock", "url": "https://data.worldbank.org/indicator/SM.POP.TOTL.ZS?locations=ID"}},
{"label": "Largest foreign group", "value": "China, 101,953", "year": "2024", "note": "Counts foreign workers with permits, not all residents.", "confidence": "official", "source": {"name": "Ministry of Manpower data, via Databoks", "url": "https://databoks.katadata.co.id/en/employment/statistics/67b84970f0c58/more-than-half-of-foreign-workers-in-indonesia-originated-from-china-in-2024"}},
], items: [{"name": "China", "detail": "101,953 workers (2024)"}, {"name": "Japan", "detail": "14,982 workers (2024)"}, {"name": "South Korea", "detail": "12,948 workers (2024)"}, {"name": "India", "detail": "9,388 workers (2024)"}, {"name": "Malaysia", "detail": "6,274 workers (2024)"}] },
];
