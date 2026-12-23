import type { StatSection } from '../../types';
import { shared } from './shared';

export const population: StatSection[] = [
{ title: 'Census', stats: [
{ ...shared["Population"], note: "World Bank mid-year figure. The last completed census, in 2011, counted 1.21 billion." },
{ label: "Births minus deaths", value: "+13.8 million", year: "2024", note: "Births of 16.0 and deaths of 6.6 per 1,000 people. Families now have about two children.", confidence: "computed", source: {"name": "World Bank birth and death rates", "url": "https://data.worldbank.org/indicator/SP.DYN.CBRT.IN?locations=IN"} },
{ label: "Net migration", value: "−496,000", year: "2025", note: "More people left than arrived. A modelled international estimate.", confidence: "estimate", source: {"name": "World Bank / UN population estimates", "url": "https://data.worldbank.org/indicator/SM.POP.NETM?locations=IN"} },
{ label: "Median age", value: "30.1 years", year: "2025", note: "Half the people are older.", confidence: "estimate", source: {"name": "CIA World Factbook: India", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/south-asia/in.json"} },
], bars: [
{ title: 'Age structure', year: '2025', confidence: 'estimate', source: {"name": "World Bank, population by age group", "url": "https://data.worldbank.org/indicator/SP.POP.65UP.TO.ZS?locations=IN"}, note: 'World Bank estimates from UN projections.', segments: [
{ label: "Under 15", value: 24.2, color: '#7da64a' },
{ label: "15–64", value: 68.4, color: '#c98b3a' },
{ label: "65+", value: 7.4, color: '#8c3b2e' },
] },
] },
{ title: 'Standard of living', livingTier: true, stats: [
shared['Human Development Index'],
{ ...shared["Life expectancy"], note: "Average of men and women." },
{ label: "Minimum wage", value: "No national minimum", year: "2026", note: "States and the central government set their own minimum wages by job and area. The 2019 Code on Wages provides for a national floor, but no binding figure under it was found.", confidence: "official", source: {"name": "PRS: Code on Wages (Central) Rules, 2026", "url": "https://prsindia.org/billtrack/code-on-wages-central-rules-2026"} },
{ label: "Monthly pay", value: "€246 (men)", year: "2025", note: "Average earnings of men in regular salaried jobs, 24,217 rupees; for women 18,353 rupees (€186). Casual and self-employed workers, who are most of the workforce, are left out, and part-timers are not separated. Converted at 98.49 rupees per euro, the 2025 average used across this atlas.", confidence: "computed", source: {"name": "MoSPI: Periodic Labour Force Survey, annual report 2025", "url": "https://www.mospi.gov.in/uploads/latestReleases/latest_release_1774607827733_3e8964a9-268b-4cc9-ad65-cfc8a9e32f08_Press_note_AR_PLFS_2025_23032025_V2.1_26032026_final.pdf"} },
{ label: "At risk of poverty", value: "7.1%", year: "2023", note: "Share of people under 60% of the middle consumption, per person, so a little different from EU figures. It is based on spending, not income, and measures distance from a low middle.", confidence: "computed", source: {"name": "World Bank Poverty and Inequality Platform", "url": "https://pip.worldbank.org/"} },
] },
{ title: 'Safety & fairness', stats: [
shared['Murder rate'],
{ ...shared["Rich–poor gap"], note: "The richest fifth get this many times more than the poorest fifth. Based on consumption, which usually shows a smaller gap than income." },
shared['House price rise'],
shared['Corruption'],
] },
{ title: 'Peoples', intro: 'A land of many languages, faiths and communities. Caste still shapes marriage and politics, and several hundred tribal groups are recognised.', bars: [
{ title: 'Residents by citizenship', confidence: 'official', note: 'No recent official count of foreign citizens was found.', segments: [] },
{ title: 'Religion', year: '2020', confidence: 'estimate', pie: true, source: { name: 'Pew Research Center, Religious Composition by Country 2010–2020', url: 'https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/' }, note: 'Pew estimate. Other religions include Sikhs and Jains. The 2011 census found 79.8% Hindu, 14.2% Muslim, 2.3% Christian and 1.7% Sikh.', segments: [
{ label: 'Hindu', value: 79.4, color: '#d9822b', icon: 'hindu' },
{ label: 'Muslim', value: 15.2, color: '#2f6b5a', icon: 'muslim' },
{ label: 'Christian', value: 2.2, color: '#8c3b2e', icon: 'christian' },
{ label: 'Buddhist', value: 0.7, color: '#c98b3a', icon: 'buddhist' },
{ label: 'Other religions', value: 2.5, color: '#9a7f6a', icon: 'other' },
] },
], stats: [
{ label: "Foreign residents", value: "No comparable figure", note: "No recent official count of residents without Indian citizenship was found.", confidence: "official" },
{ label: "Born abroad", value: "4.8 M (0.3%)", year: "2024", note: "Many were born in what became Pakistan or Bangladesh.", confidence: "estimate", source: {"name": "World Bank / UN migrant stock", "url": "https://data.worldbank.org/indicator/SM.POP.TOTL?locations=IN"} },
{ label: "Largest foreign group", value: "Bangladesh, 2.3 M", year: "2024", note: "People born in Bangladesh. A UN estimate built on old census data.", confidence: "estimate", source: {"name": "UN DESA International Migrant Stock 2024, via Migranto", "url": "https://migranto.io/country/india/immigrants"} },
], items: [
{ name: "Bangladesh", detail: "about 2,294,000 born there (2024 estimate)" },
{ name: "Pakistan", detail: "about 768,000 born there (2024 estimate)" },
{ name: "Nepal", detail: "about 664,000 born there (2024 estimate)" },
{ name: "Sri Lanka", detail: "about 254,000 born there (2024 estimate)" },
{ name: "Myanmar", detail: "about 133,000 born there (2024 estimate)" },
] },
];
