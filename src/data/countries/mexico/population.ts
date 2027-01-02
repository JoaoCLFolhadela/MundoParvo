import type { StatSection } from '../../types';
import { shared, sharedCharts } from './shared';

export const population: StatSection[] = [
{ title: 'Census', stats: [{ ...shared['Population'], note: 'World Bank mid-year figure.' }, shared['Births minus deaths'], { label: 'Net migration', value: '−108,000', year: '2025', note: 'More people left than arrived. An international figure.', confidence: 'estimate', source: { name: 'World Bank / UN net migration', url: 'https://data.worldbank.org/indicator/SM.POP.NETM?locations=MX' } }, { ...shared['Median age'], note: 'Half the people are older.' }], bars: [
{ ...sharedCharts['Age structure'], note: 'World Bank figures from UN projections.' }
] },
{ title: 'Standard of living', livingTier: true, stats: [shared['Human Development Index'], { ...shared['Life expectancy'], note: 'Average of men and women.' }, { label: 'Minimum wage', value: '€441 / month', year: '2026', note: '315.04 pesos a day, times 365 divided by 12. The northern border zone has a higher rate. From January 2027 it rises 10.5% to 10,589 pesos a month. Converted at 21.74 pesos per euro, the 2025 average.', confidence: 'computed', source: { name: 'Basham: the 2027 minimum wage increase (with 2026 rates)', url: 'https://basham.com.mx/en/government-announces-the-2027-minimum-wage-increase/' } }, { label: 'Monthly pay', value: '€842', year: '2025', note: 'OECD average gross wage of a full-time worker, 219,608 pesos a year, divided by 12. Before tax. Informal workers often earn less. Converted at 21.74 pesos per euro, the 2025 average.', confidence: 'computed', source: { name: 'OECD, Taxing Wages 2026', url: 'https://www.oecd.org/en/publications/taxing-wages-2026_3a5169ef-en/full-report/overview_d93131c3.html' } }, { label: 'At risk of poverty', value: '22.7%', year: '2024', note: 'Share of people under 60% of the middle income, per person, so a little different from EU figures.', confidence: 'computed', source: { name: 'World Bank Poverty and Inequality Platform', url: 'https://pip.worldbank.org/' } }] },
{ title: 'Safety & fairness', stats: [shared['Murder rate'], shared['Rich–poor gap'], shared['House price rise'], shared['Corruption']] },
{ title: 'Peoples', intro: 'Most Mexicans have mixed Indigenous and European roots. Millions speak an Indigenous language, with Nahuatl and Maya the largest.', bars: [
{ title: 'Residents by citizenship', confidence: 'estimate', source: { name: 'INEGI 2020 census, via Wikipedia: Immigration to Mexico', url: 'https://en.wikipedia.org/wiki/Immigration_to_Mexico' }, note: 'No comparable figure: the 2020 census asked where people were born, not their citizenship.', segments: [] },
{ title: 'Religion', pie: true, year: '2020', confidence: 'estimate', source: { name: 'Pew Research Center, Religious Composition by Country 2010–2020', url: 'https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/' }, note: 'Pew figure. The 2020 census counted 77.7% as Catholic. There is no official church.', segments: [
{ label: 'Christian', value: 89.2, color: '#8c3b2e', icon: 'christian' },
{ label: 'No religion', value: 10.6, color: '#c9b99a', icon: 'none' },
{ label: 'Other religions', value: 0.2, color: '#9a7f6a', icon: 'other' }
] }
], stats: [
{ label: 'Foreign residents', value: 'No comparable figure', note: 'The census does not ask citizenship. About 1.2 million residents were born abroad (2020), many of them Mexican citizens born in the United States.', confidence: 'unavailable' },
{ label: 'Born abroad', value: '1.7 M (1.3%)', year: '2024', note: 'International figure. The 2020 census counted 1,212,252.', confidence: 'estimate', source: { name: 'World Bank / UN migrant stock', url: 'https://data.worldbank.org/indicator/SM.POP.TOTL.ZS?locations=MX' } },
{ label: 'Largest foreign group', value: 'USA, 797,000', year: '2020', note: 'Residents born in the United States, many of them children of Mexican parents.', confidence: 'official', source: { name: 'INEGI 2020 census, via Wikipedia: Immigration to Mexico', url: 'https://en.wikipedia.org/wiki/Immigration_to_Mexico' } }
], items: [
{ name: 'United States', detail: '797,000 born there (2020)' },
{ name: 'Guatemala', detail: '57,000 born there (2020)' },
{ name: 'Venezuela', detail: '53,000 born there (2020)' },
{ name: 'Colombia', detail: '36,000 born there (2020)' },
{ name: 'Honduras', detail: '35,000 born there (2020)' }
] }
];
