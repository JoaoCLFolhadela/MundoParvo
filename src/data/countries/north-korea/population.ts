import type { StatSection } from '../../types';
import { shared, sharedCharts } from './shared';

export const population: StatSection[] = [
{ title: 'Census', stats: [
{ ...shared["Population"], note: "An international figure. The last census was held in 2008." },
{ ...shared["Births minus deaths"], note: "Families are small, and the government urges women to have more children." },
{ label: "Net migration", value: "No comparable figure", note: "Leaving without permission is a crime, and no migration figures are published.", confidence: "unavailable" },
{ ...shared["Median age"], note: "Half the people are older." },
], bars: [
{ ...sharedCharts['Age structure'], note: 'International projections.' },
] },
{ title: 'Standard of living', livingTier: true, stats: [
{ label: "Human Development Index", value: "No comparable figure", note: "The United Nations lacks the data to score the country.", confidence: "unavailable" },
{ ...shared["Life expectancy"], note: "A modelled figure. Women live several years longer than men." },
{ label: "Minimum wage", value: "No comparable figure", note: "No national minimum in money is published. State pay is set centrally and comes with rations.", confidence: "unavailable" },
{ label: "Monthly pay", value: "No comparable figure", note: "No wage statistics are published. Many households live partly from market trade.", confidence: "unavailable" },
{ label: "At risk of poverty", value: "No comparable figure", note: "No income survey is published. United Nations agencies have reported widespread food shortage.", confidence: "unavailable" },
] },
{ title: 'Safety & fairness', stats: [
{ ...shared["Murder rate"], note: "Crime figures are not published." },
{ ...shared["Rich–poor gap"], note: "No income figures are published. Gaps between Pyongyang and the countryside are wide." },
{ ...shared["House price rise"], note: "Homes are allotted by the state; an informal market exists but is not measured." },
shared['Corruption'],
] },
{ title: 'Peoples', intro: 'Almost everyone is Korean. There is a small Chinese community and a few people of Japanese origin.', bars: [
{ title: 'Residents by citizenship', confidence: 'official', note: 'No count of foreign residents is published; their number is very small.', segments: [] },
{ title: 'Religion', year: '2020', confidence: 'estimate', pie: true, source: { name: "Pew Research Center, Religious Composition by Country 2010–2020", url: "https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/" }, note: 'Outside figures. Free religious life is barely possible, so they are very uncertain. Other religions include folk belief and Chondoism.', segments: [
{ label: 'Christian', value: 0.4, color: '#8c3b2e', icon: 'christian' },
{ label: 'Buddhist', value: 1.5, color: '#c98b3a', icon: 'buddhist' },
{ label: 'Other religions', value: 25.2, color: '#9a7f6a', icon: 'other' },
{ label: 'No religion', value: 72.8, color: '#c9b99a', icon: 'none' },
] },
], stats: [
{ label: "Foreign residents", value: "No comparable figure", note: "No count is published.", confidence: "unavailable" },
{ label: "Born abroad", value: "No comparable figure", note: "No count is published.", confidence: "unavailable" },
{ label: "Largest foreign group", value: "Chinese", note: "Long-settled families. No current count is published.", confidence: "estimate", source: { name: "CIA World Factbook: North Korea", url: "https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/kn.json" } },
], items: [
{ name: 'Chinese', detail: 'Long-settled families, the main foreign community' },
{ name: 'Japanese', detail: 'A few, many of whom came with Korean spouses from 1959' },
{ name: 'Russians', detail: 'Diplomats, specialists and students' },
{ name: 'Other diplomats', detail: 'Staff of the small number of open embassies' },
{ name: 'Foreign students', detail: 'Small groups, mostly from China' },
] },
];
