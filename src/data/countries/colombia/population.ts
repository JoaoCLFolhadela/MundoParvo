import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const FX = 'Converted at 4,580 pesos per euro, the 2025 average used across this atlas.';
const OECD: Source = { name: 'OECD International Migration Outlook 2026, via Crónica del Quindío', url: 'https://cronicadelquindio.com/actualidad/colombia/estados-unidos-desplazo-a-venezuela-como-principal-origen-de-inmigrantes-en-colombia/' };

export const population: StatSection[] = [
{ title: 'Census', stats: [
shared['Population'],
{ ...shared['Births minus deaths'], note: 'Births have been falling quickly.' },
{ label: 'Net migration', value: '+129,000', year: '2025', note: 'More people arrived than left. A modelled international figure.', confidence: 'estimate', source: { name: 'World Bank / UN population figures', url: 'https://data.worldbank.org/indicator/SM.POP.NETM?locations=CO' } },
{ ...shared['Median age'], note: 'Half the people are older.' },
], bars: [
{ ...sharedCharts['Age structure'], note: 'World Bank figures from UN projections.' },
] },
{ title: 'Standard of living', livingTier: true, stats: [
shared['Human Development Index'],
{ ...shared['Life expectancy'], note: 'Average of men and women. Women live longer.' },
{ label: 'Minimum wage', value: '€382 / month', year: '2026', note: `1,750,905 pesos a month, plus a transport allowance for lower earners (not included). A rise takes effect in January 2027. ${FX}`, confidence: 'computed', source: { name: 'Decree 0159 of 2026', url: 'https://cancilleria.gov.co/normograma/compilacion/docs/decreto_0159_2026.htm' } },
{ label: 'Monthly pay', value: 'No comparable figure', note: 'No official average for full-time employees was found.', confidence: 'unavailable' },
{ label: 'At risk of poverty', value: '29.1%', year: '2024', note: 'Share of people under 60% of the middle income, per person, so a little different from EU figures.', confidence: 'computed', source: { name: 'World Bank Poverty and Inequality Platform', url: 'https://pip.worldbank.org/' } },
] },
{ title: 'Safety & fairness', stats: [
shared['Murder rate'],
shared['Rich–poor gap'],
{ ...shared['House price rise'], note: 'No figure on the same basis as other countries.' },
shared['Corruption'],
] },
{ title: 'Peoples', intro: 'Colombians descend from Indigenous peoples, Spanish settlers and enslaved Africans. In the 2018 census about 7% identified as Afro-Colombian and 4% as Indigenous; most of the rest are of mixed or European descent.', bars: [
{ title: 'Residents by citizenship', confidence: 'official', note: 'No comparable count of residents by citizenship was found.', segments: [] },
{ title: 'Religion', year: '2020', confidence: 'estimate', pie: true, source: { name: 'Pew Research Center, Religious Composition by Country 2010–2020', url: 'https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/' }, note: 'Pew figure. Most Christians are Catholic, and evangelical churches have grown.', segments: [
{ label: 'Christian', value: 86.3, color: '#8c3b2e', icon: 'christian' },
{ label: 'Other religions', value: 3.8, color: '#9a7f6a', icon: 'other' },
{ label: 'No religion', value: 9.9, color: '#c9b99a', icon: 'none' },
] },
], stats: [
{ label: 'Foreign residents', value: 'No comparable figure', note: 'Official counts follow country of birth, not citizenship.', confidence: 'unavailable' },
{ label: 'Born abroad', value: '3.1 M (5.8%)', year: '2024', note: 'Many are children of Colombians or have taken Colombian nationality.', confidence: 'estimate', source: { name: 'World Bank: international migrant stock', url: 'https://data.worldbank.org/indicator/SM.POP.TOTL?locations=CO' } },
{ label: 'Largest foreign group', value: 'Venezuela, 2.9 M', year: '2024', note: 'People born in Venezuela, most of whom left during its crisis.', confidence: 'estimate', source: OECD },
], items: [
{ name: 'Venezuela', detail: '2.9 million (2024)' },
{ name: 'United States', detail: '22,500 (2024)' },
{ name: 'Ecuador', detail: 'No recent count' },
{ name: 'Spain', detail: 'No recent count' },
{ name: 'Peru', detail: 'No recent count' },
] },
];
