import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const FENA_MIN_WAGE: Source = {
  name: 'FENA: Federation of BiH sets the 2026 minimum wage at KM 1,027',
  url: 'https://fena.ba/article/1659228/fbih-government-minimum-wage-in-the-federation-of-bih-set-at-km-1-027-for-2026',
};
const WB_POVERTY: Source = {
  name: 'World Bank (SI.POV.NAHC), national poverty line, Household Budget Survey 2015',
  url: 'https://data.worldbank.org/indicator/SI.POV.NAHC?locations=BA',
};
const UN_STOCK: Source = {
  name: 'UN DESA International Migrant Stock 2024, via World Bank (SM.POP.TOTL) and Prague Process',
  url: 'https://www.pragueprocess.eu/en/countries/838-bosnia-and-herzegovina',
};
const CENSUS: Source = {
  name: 'Agency for Statistics of Bosnia and Herzegovina, 2013 census (via CIA World Factbook)',
  url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/bk.json',
};

const RELIGION_COLORS = {
  catholic: '#7a2e3a', orthodox: '#a8a27a', muslim: '#2f6b5a', other: '#c98b3a', none: '#c9b99a',
};

export const population: StatSection[] = [
  {
    title: 'Census',
    intro:
      'The last census was in 2013 (3,531,159 residents) and none has been held since, so every later figure is an estimate. The World Bank figure below is lower than the Factbook estimate (3.65 million) because emigration is hard to count.',
    stats: [
      { ...shared['Population'], note: 'The true count is disputed.' },
      { ...shared['Births minus deaths'], note: 'Fertility is about 1.2 children per woman, one of the lowest in the world.' },
      { ...shared['Net migration'], note: 'Many young and skilled workers head to Germany, Austria, Croatia and Slovenia. Remittances are about 11% of GDP.' },
      { ...shared['Median age'], note: 'Half the people are older.' },
    ],
    bars: [
      sharedCharts['Age structure'],
    ],
  },
  {
    title: 'Standard of living',
    // Overall tier medallion (HDI × 100) leads the section
    livingTier: true,
    stats: [
      { ...shared['Human Development Index'], note: 'High, but below most EU members.' },
      { ...shared['Life expectancy'], note: 'Women live about six years longer than men.' },
      {
        label: 'Minimum wage', value: '€525 net a month', year: '2026', confidence: 'official',
        note: 'The Federation of BiH minimum of KM 1,027 net for 2026. Republika Srpska set KM 1,000 (€511) and Brčko sets its own, so there is no state-wide minimum.',
        source: FENA_MIN_WAGE,
      },
      { label: 'Monthly pay', value: '€1,246', year: '2025', confidence: 'computed', note: 'Average gross monthly wage in legal entities in 2025, about KM 2,437 (mean of the two half-year figures), converted at the fixed rate of KM 1.95583 per euro. The informal sector is not counted.', source: { name: 'Agency for Statistics of BiH, average gross wages, first half of 2026', url: 'https://bhas.gov.ba/data/Publikacije/Saopstenja/2026/LAB_05_2026_H1_1_BS.pdf' } },
      {
        label: 'At risk of poverty', value: '16.9%', year: '2015', confidence: 'estimate',
        note: 'Share below the national poverty line (Household Budget Survey 2015), the latest figure found and not the EU at-risk-of-poverty measure. Old; newer surveys were not available here.',
        source: WB_POVERTY,
      },
    ],
  },
  {
    title: 'Safety & fairness',
    stats: [
      shared['Murder rate'],
      shared['Rich–poor gap'],
      shared['House price rise'],
      shared['Corruption'],
    ],
  },
  {
    title: 'Peoples',
    intro:
      'Bosnia and Herzegovina has three "constituent peoples" in its constitution: Bosniaks, Serbs and Croats, plus "Others" (Jews, Roma and everyone else). The 2013 census counted Bosniaks 50.1%, Serbs 30.8%, Croats 15.4% and others 2.7%. Ethnic and religious identity are closely linked, and the census results were contested by Republika Srpska. Foreigners are few.',
    bars: [
      {
        title: 'Residents by citizenship',
        year: '2024',
        confidence: 'estimate',
        source: UN_STOCK,
        note: 'No citizenship count is published. Foreign-born residents are 1.1% of the population (UN DESA stock of 34,120), so the rest is shown as born in the country. Many Bosnian-born people also hold the citizenship of Croatia or Serbia.',
        segments: [
          { label: 'Born in the country', value: 98.9, color: '#2f6b5a' },
          { label: 'Born abroad', value: 1.1, color: '#d9b23d' },
        ],
      },
      {
        title: 'Religion',
        year: '2013',
        confidence: 'official',
        pie: true,
        source: CENSUS,
        note: '2013 census (Factbook): Muslim 50.7%, Orthodox 30.7%, Roman Catholic 15.2%, atheist 0.8% and agnostic 0.3%, other 1.2%. Undeclared (1.1%) is left out and the rest rescaled to 100%.',
        segments: [
          { label: 'Muslim', value: 51.3, color: RELIGION_COLORS.muslim, icon: 'muslim' },
          { label: 'Orthodox', value: 31.0, color: RELIGION_COLORS.orthodox, icon: 'christian' },
          { label: 'Catholic', value: 15.4, color: RELIGION_COLORS.catholic, icon: 'catholic' },
          { label: 'Other religions', value: 1.2, color: RELIGION_COLORS.other, icon: 'other' },
          { label: 'No religion', value: 1.1, color: RELIGION_COLORS.none, icon: 'none' },
        ],
      },
    ],
    stats: [
      {
        label: 'Foreign residents', value: '14,909 permits', year: '2024', confidence: 'estimate',
        note: 'Temporary residence permits issued to foreigners in 2024 (plus 430 permanent permits), a flow rather than a count of residents. Work permits rose to 6,085 in 2024, mostly for Serbia, Türkiye, China, India and Croatia.',
        source: UN_STOCK,
      },
      {
        label: 'Born abroad', value: '34,120 (1.1%)', year: '2024', confidence: 'official',
        note: 'UN DESA international migrant stock, falling slowly from 38,597 in 2015. Mostly people from former Yugoslav republics.',
        source: UN_STOCK,
      },
      {
        label: 'Largest foreign group', value: 'Croatia, 33% of migrants', year: '2024', confidence: 'computed',
        note: 'Croatia 33.2% (about 11,300 people), Serbia 28% (about 9,600), Montenegro 12% (about 4,100), of the migrant stock. Work-permit holders add Türkiye and China.',
        source: UN_STOCK,
      },
    ],
    items: [
      { name: 'Croatia', detail: '33.2% of the 34,120 foreign-born (2024)' },
      { name: 'Serbia', detail: '28% of the foreign-born (2024)' },
      { name: 'Montenegro', detail: '12% of the foreign-born (2024)' },
      { name: 'Türkiye', detail: 'Among the top work-permit nationalities in 2024; no residents count found' },
      { name: 'China', detail: 'Among the top work-permit nationalities in 2024; no residents count found' },
    ],
  },
];
