import type { StatSection } from '../../types';
import { shared, sharedCharts } from './shared';

export const population: StatSection[] = [
{ title: 'Census', stats: [
{ ...shared['Population'], note: "No full census has been taken since 1975, so this rests on modelling." },
{ ...shared['Births minus deaths'], note: "One of the fastest-growing populations in the world." },
{"label": "Net migration", "value": "No comparable figure", "note": "War, drought and returns move many people, and they are poorly counted.", "confidence": "unavailable"},
{ ...shared['Median age'], note: "Half the people are younger than this." },
], bars: [
{ ...sharedCharts['Age structure'], note: 'World Bank figures from UN projections.' },
] },
{ title: 'Standard of living', livingTier: true, stats: [
{ ...shared['Human Development Index'], note: "Among the lowest measured." },
{ ...shared['Life expectancy'], note: "Average of men and women. Women live longer." },
{"label": "Minimum wage", "value": "No national minimum", "confidence": "estimate", "source": {"name": "Minimum-Wage.org: Somalia", "url": "https://www.minimum-wage.org/international/somalia"}},
{"label": "Monthly pay", "value": "No comparable figure", "note": "No official average wage is published.", "confidence": "unavailable"},
{"label": "At risk of poverty", "value": "No comparable figure", "note": "By the national poverty line, 54.4% were poor in 2022, a different measure.", "confidence": "unavailable", "source": {"name": "CIA World Factbook: Somalia", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/africa/so.json"}},
] },
{ title: 'Safety & fairness', stats: [
{"label": "Murder rate", "value": "No comparable figure", "note": "Killings are not fully recorded, and war deaths make comparison unfair.", "confidence": "unavailable"},
{"label": "Rich–poor gap", "value": "No comparable figure", "note": "No recent comparable survey.", "confidence": "unavailable"},
{"label": "House price rise", "value": "No comparable figure", "note": "No official house price index.", "confidence": "unavailable"},
shared['Corruption'],
] },
{ title: 'Peoples', intro: 'Most people are Somalis, who share a language and faith and are organised by clans. Smaller groups include Somali Bantu, Benadiri and people of Arab descent.', bars: [
{"title": "Residents by citizenship", "confidence": "official", "note": "No census counts residents by citizenship.", "segments": []},
{"title": "Religion", "year": "2020", "confidence": "estimate", "pie": true, "source": {"name": "Pew Research Center, Religious Composition by Country 2010–2020", "url": "https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/"}, "note": "Almost all are Sunni.", "segments": [{"label": "Muslim", "value": 99.8, "color": "#2f6b5a", "icon": "muslim"}, {"label": "Other religions", "value": 0.2, "color": "#9a7f6a", "icon": "other"}]},
], stats: [
{"label": "Foreign residents", "value": "No comparable figure", "note": "No census counts them.", "confidence": "unavailable"},
{"label": "Born abroad", "value": "No comparable figure", "note": "No reliable count.", "confidence": "unavailable"},
{"label": "Largest foreign group", "value": "Ethiopia", "note": "The largest group among refugees and asylum seekers.", "confidence": "estimate", "source": {"name": "UNHCR Somalia", "url": "https://data.unhcr.org/en/country/som"}},
], items: [
{ name: 'Ethiopia', detail: 'Most of the refugees and asylum seekers.' },
{ name: 'Yemen', detail: 'Many crossed the Gulf of Aden to escape war.' },
{ name: 'Syria', detail: 'A small community of refugees.' },
{ name: 'Eritrea', detail: 'A small number seeking asylum.' },
{ name: 'Kenya', detail: 'Traders and workers from next door.' },
] },
];
