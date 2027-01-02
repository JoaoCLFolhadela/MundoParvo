import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const FX = 'Converted at 70.04 pesos per euro, the 2025 average used across this atlas.';
const ENI: Source = { name: 'ONE: second National Immigrant Survey (ENI-2017)', url: 'https://www.one.gob.do/media/orcb0gse/eni-2017-finalweb.pdf' };

export const population: StatSection[] = [
{ title: 'Census', stats: [
shared['Population'],
{ ...shared['Births minus deaths'], note: 'Births still far outnumber deaths.' },
{ label: 'Net migration', value: '−35,300', year: '2025', note: 'More people left than arrived. A modelled international figure.', confidence: 'estimate', source: { name: 'World Bank / UN population figures', url: 'https://data.worldbank.org/indicator/SM.POP.NETM?locations=DO' } },
{ ...shared['Median age'], note: 'Half the people are older.' },
], bars: [
{ ...sharedCharts['Age structure'], note: 'World Bank figures from UN projections.' },
] },
{ title: 'Standard of living', livingTier: true, stats: [
shared['Human Development Index'],
{ ...shared['Life expectancy'], note: 'Average of men and women.' },
{ label: 'Minimum wage', value: '€428 / month', year: '2026', note: `For large private firms, 29,988 pesos from February 2026. Smaller firms have lower floors, down to 16,993 pesos for the smallest. ${FX}`, confidence: 'computed', source: { name: 'Revista Mercado: minimum wage 2026', url: 'https://revistamercado.do/money-invest/daily-news/salario-minimo-en-rd/' } },
{ label: 'Monthly pay', value: '€536', year: '2025', note: `Mean salary declared to social security, 37,573 pesos in June 2025. Registered jobs only, before tax; many people work informally for less. ${FX}`, confidence: 'computed', source: { name: 'Acento: social security average salary', url: 'https://acento.com.do/economia/salario-promedio-cotizable-es-de-rd-37-mil-en-el-sistema-de-seguridad-social-9547416.html' } },
{ label: 'At risk of poverty', value: '22.3%', year: '2024', note: 'Share of people under 60% of the middle income, per person, so a little different from EU figures.', confidence: 'computed', source: { name: 'World Bank Poverty and Inequality Platform', url: 'https://pip.worldbank.org/' } },
] },
{ title: 'Safety & fairness', stats: [
shared['Murder rate'],
shared['Rich–poor gap'],
shared['House price rise'],
shared['Corruption'],
] },
{ title: 'Peoples', intro: 'Most Dominicans have mixed Spanish and African ancestry, with a Taíno strand. In a 2014 count most called themselves mixed (70%), 16% Black and 14% white.', bars: [
{ title: 'Residents by citizenship', year: '2024', confidence: 'estimate', source: { name: 'World Bank / UN migrant stock', url: 'https://data.worldbank.org/indicator/SM.POP.TOTL?locations=DO' }, note: 'Shown by place of birth, the nearest measure to citizenship found.', segments: [
{ label: 'Born in the country', value: 93.5, color: '#2f6b5a' },
{ label: 'Born abroad', value: 6.5, color: '#d9b23d' },
] },
{ title: 'Religion', year: '2020', confidence: 'estimate', pie: true, source: { name: 'Pew Research Center, Religious Composition by Country 2010–2020', url: 'https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/' }, note: 'Pew figure. Surveys differ on the split between Catholics and evangelicals.', segments: [
{ label: 'Christian', value: 77.7, color: '#8c3b2e', icon: 'christian' },
{ label: 'Other religions', value: 2.7, color: '#9a7f6a', icon: 'other' },
{ label: 'No religion', value: 19.6, color: '#c9b99a', icon: 'none' },
] },
], stats: [
{ label: 'Foreign residents', value: 'No comparable figure', note: 'No recent count of residents by citizenship was found.', confidence: 'unavailable' },
{ label: 'Born abroad', value: '739,000 (6.5%)', year: '2024', note: 'A modelled international figure. The 2017 immigrant survey counted fewer.', confidence: 'estimate', source: { name: 'World Bank / UN migrant stock', url: 'https://data.worldbank.org/indicator/SM.POP.TOTL?locations=DO' } },
{ label: 'Largest foreign group', value: 'Haiti, 497,800', year: '2017', note: 'People born in Haiti. Large deportation drives since then have changed the number.', confidence: 'estimate', source: ENI },
], items: [
{ name: 'Haiti', detail: '497,800 (2017)' },
{ name: 'Venezuela', detail: '25,900 (2017)' },
{ name: 'United States', detail: '10,000 (2017)' },
{ name: 'Spain', detail: '7,600 (2017)' },
{ name: 'Italy', detail: 'No checked count' },
] },
];
