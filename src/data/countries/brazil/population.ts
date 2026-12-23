import type { StatSection, Source } from '../../types';
import { shared } from './shared';

const FX = 'Converted at 6.31 reais per euro, the 2025 average used across this atlas.';
const CENSUS: Source = { name: 'IBGE 2022 Census, via Agência Brasil', url: 'https://agenciabrasil.ebc.com.br/geral/noticia/2025-06/venezuelanos-sao-maior-grupo-de-imigrantes-do-brasil' };
const WB_AGE: Source = { name: 'World Bank, population by age group', url: 'https://data.worldbank.org/indicator/SP.POP.65UP.TO.ZS?locations=BR' };

export const population: StatSection[] = [
{ title: 'Census', stats: [
{ ...shared['Population'], note: 'World Bank mid-year figure. The 2022 census counted 203.1 million.' },
{ label: 'Births minus deaths', value: '+1,078,000', year: '2024', note: 'Births of 12.1 and deaths of 7.1 per 1,000 people. The gap is narrowing as families get smaller.', confidence: 'computed', source: { name: 'World Bank birth and death rates', url: 'https://data.worldbank.org/indicator/SP.DYN.CBRT.IN?locations=BR' } },
{ label: 'Net migration', value: '−217,000', year: '2025', note: 'More people left than arrived. A modelled international estimate.', confidence: 'estimate', source: { name: 'World Bank / UN population estimates', url: 'https://data.worldbank.org/indicator/SM.POP.NETM?locations=BR' } },
{ label: 'Median age', value: '35.4 years', year: '2025', note: 'Half the people are older.', confidence: 'estimate', source: { name: 'CIA World Factbook: Brazil', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/south-america/br.json' } },
], bars: [
{ title: 'Age structure', year: '2025', confidence: 'estimate', source: WB_AGE, note: 'World Bank estimates from UN projections.', segments: [
{ label: 'Under 15', value: 19.4, color: '#7da64a' },
{ label: '15–64', value: 69.1, color: '#c98b3a' },
{ label: '65+', value: 11.5, color: '#8c3b2e' },
] },
] },
{ title: 'Standard of living', livingTier: true, stats: [
shared['Human Development Index'],
{ ...shared['Life expectancy'], note: 'Average of men and women. Women live about seven years longer.' },
{ label: 'Minimum wage', value: '€257 / month', year: '2026', note: `National minimum of 1,621 reais a month, paid with a thirteenth salary each year (not included here). Some states set higher floors. ${FX}`, confidence: 'computed', source: { name: 'TNH1: minimum wage of 1,621 reais', url: 'https://www.tnh1.com.br/variedades/enquanto-o-salario-minimo-e-de-r-1-621-esse-foi-o-salario-padrao-dos-brasileiros-em-2025/' } },
{ label: 'Monthly pay', value: '€564', year: '2025', note: `Average usual earnings from all jobs, 3,560 reais. It covers all workers, part-time, self-employed and informal included, so it is not a full-time wage. Before tax. ${FX}`, confidence: 'computed', source: { name: 'IBGE household survey, via Correio Braziliense', url: 'https://www.correiobraziliense.com.br/economia/2026/05/7415178-renda-do-brasileiro-bate-recorde-em-2025-aponta-ibge.html' } },
{ label: 'At risk of poverty', value: '27.8%', year: '2024', note: 'Share of people under 60% of the middle income, per person, so a little different from EU figures.', confidence: 'computed', source: { name: 'World Bank Poverty and Inequality Platform', url: 'https://pip.worldbank.org/' } },
] },
{ title: 'Safety & fairness', stats: [
shared['Murder rate'],
shared['Rich–poor gap'],
shared['House price rise'],
shared['Clean government'],
] },
{ title: 'Peoples', intro: 'Brazilians descend from Indigenous peoples, Portuguese settlers, enslaved Africans and later arrivals from Europe, the Middle East and Japan. In the 2022 census most called themselves mixed (45%) or white (43%), 10% Black and under 1% Indigenous or Asian.', bars: [
{ title: 'Residents by citizenship', year: '2022', confidence: 'computed', source: CENSUS, note: 'Census 2022: about 793,000 foreigners among 203 million residents.', segments: [
{ label: 'Brazilian citizens', value: 99.6, color: '#2f6b5a' },
{ label: 'Foreign nationals', value: 0.4, color: '#d9b23d' },
] },
{ title: 'Religion', year: '2020', confidence: 'estimate', pie: true, source: { name: 'Pew Research Center, Religious Composition by Country 2010–2020', url: 'https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/' }, note: 'Pew estimate. The 2022 census found 57% Catholic and 27% evangelical among people aged 10 and over.', segments: [
{ label: 'Christian', value: 80.7, color: '#8c3b2e', icon: 'christian' },
{ label: 'Buddhist', value: 0.1, color: '#c98b3a', icon: 'buddhist' },
{ label: 'Other religions', value: 5.7, color: '#9a7f6a', icon: 'other' },
{ label: 'No religion', value: 13.5, color: '#c9b99a', icon: 'none' },
] },
], stats: [
{ label: 'Foreign residents', value: '0.4%', year: '2022', note: 'Residents without Brazilian citizenship, about 793,000 people.', confidence: 'computed', source: CENSUS },
{ label: 'Born abroad', value: '1.0 M (0.5%)', year: '2022', note: 'Foreigners and naturalised Brazilians. The first rise since 1960.', confidence: 'official', source: CENSUS },
{ label: 'Largest foreign group', value: 'Venezuela, 271,500', year: '2022', note: 'People from Venezuela, who passed the Portuguese as the largest group.', confidence: 'official', source: CENSUS },
], items: [
{ name: 'Venezuela', detail: '271,500 (2022)' },
{ name: 'Portugal', detail: '104,300 (2022)' },
{ name: 'Bolivia', detail: '80,300 (2022)' },
{ name: 'Paraguay', detail: '58,300 (2022)' },
{ name: 'Haiti', detail: '57,400 (2022)' },
] },
];
