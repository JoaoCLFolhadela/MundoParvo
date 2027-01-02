import type { StatSection } from '../../types';
import { shared, sharedCharts } from './shared';

export const population: StatSection[] = [
{ title: 'Census', stats: [
shared['Population'],
{ ...shared['Births minus deaths'], note: "Families are large and the population is very young." },
{"label": "Net migration", "value": "−13,000", "year": "2025", "note": "More people left than arrived. A modelled figure; movement inside the country because of the conflict is not counted.", "confidence": "estimate", "source": {"name": "CIA World Factbook: Burkina Faso", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/africa/uv.json"}},
{ ...shared['Median age'], note: "Half the people are younger than this." },
], bars: [
{ ...sharedCharts['Age structure'], note: 'World Bank figures from UN projections.' },
] },
{ title: 'Standard of living', livingTier: true, stats: [
shared['Human Development Index'],
{ ...shared['Life expectancy'], note: "Average of men and women." },
{"label": "Minimum wage", "value": "€69 / month", "year": "2023", "note": "National minimum of 45,000 CFA francs a month for formal jobs; most workers are outside its reach. Converted at 655.957 CFA francs per euro, a fixed rate.", "confidence": "computed", "source": {"name": "Benin Web TV: minimum wage rises to 45,000 francs", "url": "https://beninwebtv.bj/burkina-faso-le-smig-passe-a-45-000-fcfa/"}},
{"label": "Monthly pay", "value": "No comparable figure", "note": "No recent official average of gross full-time pay was found. Most work is on farms or informal.", "confidence": "unavailable"},
{"label": "At risk of poverty", "value": "No comparable figure", "note": "No figure on the same basis was found. In 2021, 43.2% lived below the national poverty line.", "confidence": "unavailable"},
] },
{ title: 'Safety & fairness', stats: [
{ ...shared['Murder rate'], note: "People killed on purpose in a year, for every 100,000. The figure is old and leaves out war deaths, which have since risen sharply." },
shared['Rich–poor gap'],
{ ...shared['House price rise'], note: "No house price index is published." },
shared['Corruption'],
] },
{ title: 'Peoples', intro: 'The Mossi are about half the people. Others include Fulani, Gurunsi, Bissa, Gurma, Bobo, Senufo and Lobi, among some sixty groups.', bars: [
{"title": "Residents by citizenship", "year": "2021", "confidence": "estimate", "source": {"name": "CIA World Factbook: Burkina Faso", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/africa/uv.json"}, "note": "Share of residents counted as foreign.", "segments": [{"label": "Burkinabè citizens", "value": 99.3, "color": "#2f6b5a"}, {"label": "Foreign nationals", "value": 0.7, "color": "#d9b23d"}]},
{"title": "Religion", "year": "2020", "confidence": "estimate", "pie": true, "source": {"name": "Pew Research Center, Religious Composition by Country 2010–2020", "url": "https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/"}, "note": "Pew figure. Many people also keep traditional beliefs and rites.", "segments": [{"label": "Muslim", "value": 67.4, "color": "#2f6b5a", "icon": "muslim"}, {"label": "Christian", "value": 28, "color": "#8c3b2e", "icon": "christian"}, {"label": "Other religions", "value": 4, "color": "#9a7f6a", "icon": "other"}, {"label": "No religion", "value": 0.6, "color": "#c9b99a", "icon": "none"}]},
], stats: [
{"label": "Foreign residents", "value": "0.7%", "year": "2021", "note": "Residents counted as foreign.", "confidence": "estimate", "source": {"name": "CIA World Factbook: Burkina Faso", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/africa/uv.json"}},
{"label": "Born abroad", "value": "No comparable figure", "note": "No recent count on a comparable basis was checked.", "confidence": "unavailable"},
{"label": "Largest foreign group", "value": "No comparable figure", "note": "No recent official count by nationality was found.", "confidence": "unavailable"},
], items: [{"name": "Côte d’Ivoire", "detail": "Many are children of Burkinabè who had moved there."}, {"name": "Mali", "detail": "Includes refugees from the conflict across the northern border."}, {"name": "Ghana", "detail": "Neighbours with family and trade ties to the south."}, {"name": "Niger", "detail": "Traders and herders from the east."}, {"name": "Togo", "detail": "Workers and traders from the south-east."}] },
];
