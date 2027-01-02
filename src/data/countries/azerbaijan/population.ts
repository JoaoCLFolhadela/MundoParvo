import type { StatSection } from '../../types';
import { shared, sharedCharts } from './shared';

export const population: StatSection[] = [
{ title: 'Census', stats: [
shared['Population'],
{ ...shared["Births minus deaths"], note: "Births have fallen sharply in recent years." },
{ ...shared["Net migration"], note: "About as many people arrive as leave." },
{ ...shared["Median age"], note: "Half the people are older." },
], bars: [
sharedCharts['Age structure'],
] },
{ title: 'Standard of living', livingTier: true, stats: [
shared['Human Development Index'],
{ ...shared["Life expectancy"], note: "Average of men and women. Women live about five years longer." },
{"label": "Minimum wage", "value": "€208 / month", "year": "2026", "note": "National minimum of 400 manat a month. Converted at 1.92 manat per euro, the 2025 average.", "confidence": "computed", "source": {"name": "Report: minimum wage in 2026", "url": "https://report.az/en/finance/minimum-wage-in-azerbaijan-may-remain-at-azn400-in-2026"}},
{"label": "Monthly pay", "value": "€572", "year": "2026", "note": "Mean gross pay of hired workers, 1,099 manat, January and February. Converted at 1.92 manat per euro, the 2025 average.", "confidence": "computed", "source": {"name": "Report: State Statistics Committee wage figure", "url": "https://report.az/en/finance/average-monthly-salary-in-azerbaijan-reaches-1-099-manats"}},
{"label": "At risk of poverty", "value": "No comparable figure", "note": "No recent figure on the share under 60% of the middle income was found.", "confidence": "unavailable"},
] },
{ title: 'Safety & fairness', stats: [
shared['Murder rate'],
shared['Rich–poor gap'],
shared['House price rise'],
shared['Corruption'],
] },
{ title: 'Peoples', intro: 'Azerbaijanis form the great majority, alongside Lezgins, Talysh, Russians, Avars and many smaller peoples. Most Armenians of Karabakh left in 2023.', bars: [
{ title: 'Residents by citizenship', year: '2024', confidence: 'official', note: 'No recent official split by citizenship was found.', segments: [] },
{ title: 'Religion', year: '2020', confidence: 'estimate', pie: true, source: { name: 'Pew Research Center, Religious Composition by Country 2010–2020', url: 'https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/' }, note: 'Most Muslims are Shia, with a large Sunni minority. Practice is often light.', segments: [
{ label: 'Muslim', value: 94.7, color: '#2f6b5a', icon: 'muslim' },
{ label: 'Christian', value: 0.4, color: '#8c3b2e', icon: 'christian' },
{ label: 'No religion', value: 4.7, color: '#c9b99a', icon: 'none' },
] },
], items: [
{ name: 'Russia', detail: 'Among the main countries of birth' },
{ name: 'Armenia', detail: 'Many are Azerbaijanis who left around 1990' },
{ name: 'Georgia', detail: 'Among the main countries of birth' },
{ name: 'Ukraine', detail: 'Among the main countries of birth' },
{ name: 'Uzbekistan', detail: 'Among the main countries of birth' },
], stats: [
{"label": "Foreign residents", "value": "No comparable figure", "note": "No recent official count of foreign citizens was found.", "confidence": "unavailable"},
{"label": "Born abroad", "value": "218,000 (2.1%)", "year": "2024", "note": "United Nations figure. Many were born elsewhere in the former Soviet Union.", "confidence": "estimate", "source": {"name": "World Bank: international migrant stock (United Nations)", "url": "https://data.worldbank.org/indicator/SM.POP.TOTL?locations=AZ"}, "indicator": "bornAbroad"},
{"label": "Largest foreign group", "value": "No comparable figure", "note": "No recent official count by country was found.", "confidence": "unavailable"},
] },
];
