import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const FX = 'Converted at 1,075 pesos per euro, the 2025 average used across this atlas.';
const CENSUS: Source = { name: 'INE: immigration in the 2024 census', url: 'https://www.ine.gob.cl/sala-de-prensa/prensa/general/noticia/2026/10/30/ine-publica-documento-de-caracterizaci%C3%B3n-sociodemogr%C3%A1fica-de-la-poblaci%C3%B3n-inmigrante-internacional' };

export const population: StatSection[] = [
{ title: 'Census', stats: [
shared['Population'],
{ ...shared['Births minus deaths'], note: 'Births have fallen quickly; families are very small now.' },
{ label: 'Net migration', value: '+51,700', year: '2025', note: 'More people arrived than left. A modelled international figure.', confidence: 'estimate', source: { name: 'World Bank / UN population figures', url: 'https://data.worldbank.org/indicator/SM.POP.NETM?locations=CL' } },
{ ...shared['Median age'], note: 'Half the people are older.' },
], bars: [
{ ...sharedCharts['Age structure'], note: 'World Bank figures from UN projections.' },
] },
{ title: 'Standard of living', livingTier: true, stats: [
shared['Human Development Index'],
{ ...shared['Life expectancy'], note: 'Average of men and women, among the longest in the Americas.' },
{ label: 'Minimum wage', value: '€501 / month', year: '2026', note: `539,000 pesos a month for workers aged 18 to 65; lower for younger and older workers. ${FX}`, confidence: 'computed', source: { name: 'Ministry of Labour: minimum wage', url: 'https://www.mintrab.gob.cl/reajuste-al-ingreso-minimo-mensual/' } },
{ label: 'Monthly pay', value: '€896', year: '2025', note: `Average income from the main job, 962,945 pesos, after pension and health deductions. It covers all workers, part-time and self-employed included. ${FX}`, confidence: 'computed', source: { name: 'INE: supplementary income survey 2025', url: 'https://www.ine.gob.cl/sala-de-prensa/prensa/general/noticia/2026/07/14/la-mitad-de-las-personas-ocupadas-en-chile-percibieron-ingresos-menores-o-iguales-a-$680.000-en-2025' } },
{ label: 'At risk of poverty', value: '21.5%', year: '2024', note: 'Share of people under 60% of the middle income, per person, so a little different from EU figures.', confidence: 'computed', source: { name: 'World Bank Poverty and Inequality Platform', url: 'https://pip.worldbank.org/' } },
] },
{ title: 'Safety & fairness', stats: [
shared['Murder rate'],
shared['Rich–poor gap'],
shared['House price rise'],
shared['Corruption'],
] },
{ title: 'Peoples', intro: 'Most Chileans have mixed European and Indigenous roots. The Mapuche are by far the largest Indigenous people, alongside Aymara, Diaguita, Rapa Nui and others.', bars: [
{ title: 'Residents by citizenship', confidence: 'official', note: 'No current official count by citizenship was found; the census figures here go by country of birth.', segments: [] },
{ title: 'Religion', year: '2020', confidence: 'estimate', pie: true, source: { name: 'Pew Research Center, Religious Composition by Country 2010–2020', url: 'https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/' }, segments: [
{ label: 'Christian', value: 68.4, color: '#8c3b2e', icon: 'christian' },
{ label: 'Other religions', value: 1.4, color: '#9a7f6a', icon: 'other' },
{ label: 'No religion', value: 30.3, color: '#c9b99a', icon: 'none' },
] },
], stats: [
{ label: 'Foreign residents', value: 'No comparable figure', note: 'No current official count of residents without Chilean citizenship was found.', confidence: 'unavailable' },
{ label: 'Born abroad', value: '1.6 M (8.8%)', year: '2024', note: 'Census count of immigrants, about double the 2017 figure.', confidence: 'official', source: CENSUS },
{ label: 'Largest foreign group', value: 'Venezuela, 669,400', year: '2024', note: 'By country of birth. Venezuelans have passed Peruvians.', confidence: 'official', source: { name: 'Emol: 2024 census results', url: 'https://www.emol.com/noticias/Nacional/2025/04/30/1165017/censo-segunda-entrega-fecundidad-migracion.html' } },
], items: [
{ name: 'Venezuela', detail: '669,400 born there (2024)' },
{ name: 'Peru', detail: '253,400 born there (2024)' },
{ name: 'Colombia', detail: '197,800 born there (2024)' },
{ name: 'Bolivia', detail: '168,900 born there (2024)' },
{ name: 'Haiti', detail: '80,400 born there (2024)' },
] },
];
