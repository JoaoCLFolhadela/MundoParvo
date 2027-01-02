import type { StatSection } from '../../types';
import { shared, sharedCharts } from './shared';

export const population: StatSection[] = [
{ title: 'Census', stats: [
{ ...shared['Population'], note: "A projection: the last census was in 2008, when South Sudan was still part of the country." },
{ ...shared['Births minus deaths'], note: "Modelled figure that may not fully reflect wartime deaths." },
{"label": "Net migration", "value": "No comparable figure", "note": "Millions have been uprooted since 2023, and flows across borders are poorly counted.", "confidence": "unavailable"},
{ ...shared['Median age'], note: "Half the people are younger." }
], bars: [
{ ...sharedCharts['Age structure'], note: 'World Bank figures from UN projections.' },
] },
{ title: 'Standard of living', livingTier: true, stats: [
shared['Human Development Index'],
{ ...shared['Life expectancy'], note: "Average of men and women, a modelled figure." },
{"label": "Minimum wage", "value": "No comparable figure", "note": "The legal floor of 425 pounds a month, set in 2013, is now worth under one euro after years of very high inflation.", "confidence": "unavailable", "source": {"name": "Wikipedia: Minimum wage in Sudan", "url": "https://en.wikipedia.org/wiki/Minimum_wage_in_Sudan"}},
{"label": "Monthly pay", "value": "No comparable figure", "note": "No recent national figure for average pay was found.", "confidence": "unavailable"},
{"label": "At risk of poverty", "value": "16.3%", "year": "2014", "note": "Share of people under 60% of the middle level of consumption, per person. Surveyed before the war; hardship is now far wider.", "confidence": "computed", "source": {"name": "World Bank Poverty and Inequality Platform", "url": "https://pip.worldbank.org/"}}
] },
{ title: 'Safety & fairness', stats: [
{ ...shared['Murder rate'], note: "No recent comparable count. War deaths are a separate and far larger toll." },
{ ...shared['Rich–poor gap'], note: "No recent comparable figure." },
{ ...shared['House price rise'], note: "No national house price index was found." },
shared['Corruption']
] },
{ title: 'Peoples', intro: 'Sudan has hundreds of peoples. Arabic-speaking Sudanese are the largest group, alongside Beja, Fur, Nubians, Nuba, Masalit, Zaghawa and many others.', bars: [
{ title: 'Residents by citizenship', confidence: 'official', note: 'No recent national count of residents by citizenship.', segments: [] },
{ title: 'Religion', year: '2020', confidence: 'estimate', pie: true, source: {"name": "Pew Research Center, Religious Composition by Country 2010–2020", "url": "https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/"}, note: 'Pew figure. Most Muslims are Sunni, and Sufi orders are widespread.', segments: [
{ label: 'Muslim', value: 98.8, color: '#2f6b5a', icon: 'muslim' },
{ label: 'Christian', value: 0.5, color: '#8c3b2e', icon: 'christian' },
{ label: 'Other religions', value: 0.1, color: '#9a7f6a', icon: 'other' },
{ label: 'No religion', value: 0.6, color: '#c9b99a', icon: 'none' },
] },
], stats: [
{"label": "Foreign residents", "value": "No comparable figure", "note": "Residents are not counted regularly by citizenship.", "confidence": "unavailable"},
{"label": "Born abroad", "value": "No comparable figure", "note": "War has moved people in and out too quickly for a reliable count.", "confidence": "unavailable"},
{"label": "Largest foreign group", "value": "South Sudan", "note": "Mostly refugees. Many have left or moved since the war began.", "confidence": "estimate", "source": {"name": "UNHCR: Sudan", "url": "https://www.unhcr.org/countries/sudan"}}
], items: [
{ name: 'South Sudan', detail: 'The largest refugee community' },
{ name: 'Eritrea', detail: 'Refugees, many in the east' },
{ name: 'Ethiopia', detail: 'Refugees and migrant workers' },
{ name: 'Central African Republic', detail: 'Refugees in the west and south' },
{ name: 'Chad', detail: 'Cross-border families and workers' },
] },
];
