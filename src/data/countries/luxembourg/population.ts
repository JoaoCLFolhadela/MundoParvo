import type { StatSection, Source } from '../../types';

const EUROSTAT_POP: Source = {
  name: 'Eurostat, population change (demo_gind), 2025–2026',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/demo_gind/default/table',
};
const EUROSTAT_AGE: Source = {
  name: 'Eurostat, population structure indicators (demo_pjanind), 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/demo_pjanind/default/table',
};
const UNDP_HDR_2026: Source = {
  name: 'UNDP Human Development Report 2026',
  url: 'https://hdr.undp.org/sites/default/files/2026_HDR/HDR26_Statistical_Annex_HDI_Table.pdf',
};
const EUROSTAT_LIFE: Source = {
  name: 'Eurostat, life expectancy (demo_mlexpec), 2024',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/demo_mlexpec/default/table',
};
const EUROSTAT_MINWAGE: Source = {
  name: 'Eurostat, minimum wages (earn_mw_cur), 2026-S2',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/earn_mw_cur/default/table',
};
const EUROSTAT_PAY: Source = {
  name: 'Eurostat, average full-time adjusted salary per employee (nama_10_fte), 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/nama_10_fte/default/table',
};
const EUROSTAT_POVERTY: Source = {
  name: 'Eurostat, at-risk-of-poverty rate (ilc_li02), 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/ilc_li02/default/table',
};
const EUROSTAT_CITIZENSHIP_2025: Source = {
  name: 'Eurostat, residents by citizenship and birthplace (migr_pop1ctz, migr_pop3ctb), 1 Jan 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/migr_pop1ctz/default/table',
};

const RELIGION_COLORS = {
  christian: '#a8a27a', muslim: '#2f6b5a', other: '#c98b3a', none: '#c9b99a',
};

export const population: StatSection[] = [
  {
    title: 'Census',
    stats: [
      { label: 'Population', indicator: 'population', value: '690,959', year: '2026', confidence: 'official', note: 'On 1 January 2026; 681,973 a year earlier.', source: EUROSTAT_POP },
      { label: 'Births minus deaths', value: '+2,043', year: '2025', confidence: 'official', note: '6,439 births and 4,396 deaths. Fertility is only 1.25 children per woman (2024), so the natural surplus is thin.', source: EUROSTAT_POP },
      { label: 'Net migration', value: '+6,943', year: '2025', confidence: 'official', note: 'Net migration plus statistical adjustment. About 41,200 people arrived in 2025. Immigration drives almost all growth.', source: EUROSTAT_POP },
      { label: 'Median age', value: '39.8 years', year: '2025', confidence: 'official', note: 'Half the people are older. One of the youngest in the EU, kept low by incoming workers.', source: EUROSTAT_AGE },
      { label: 'Aged 65 and over', value: '15.2%', year: '2025', confidence: 'official', source: EUROSTAT_AGE },
    ],
    bars: [
      {
        title: 'Age structure',
        year: '2025',
        confidence: 'computed',
        source: EUROSTAT_AGE,
        note: '15–64 is 100% − 15.7% (under 15) − 15.2% (65 and over), both from Eurostat.',
        segments: [
          { label: 'Under 15', value: 15.7, color: '#7da64a' },
          { label: '15–64', value: 69.1, color: '#c98b3a' },
          { label: '65+', value: 15.2, color: '#8c3b2e' },
        ],
      },
    ],
  },
  {
    title: 'Standard of living',
    // Overall tier medallion (HDI × 100) leads the section
    livingTier: true,
    stats: [
      { label: 'Human Development Index', indicator: 'hdi', value: '0.938', year: '2025', confidence: 'official', note: 'Very high (UNDP HDR 2026).', source: UNDP_HDR_2026 },
      { label: 'Life expectancy at birth', indicator: 'lifeExpectancy', value: '83.2 years', year: '2024', confidence: 'official', note: '83.1 in 2023.', source: EUROSTAT_LIFE },
      { label: 'Minimum wage', value: '€2,771 / mo', year: '2026', confidence: 'official', note: 'Gross, unskilled worker aged 18 or over, as of the second half of 2026 (indexed to prices). Skilled workers get 20% more. The highest in the EU.', source: EUROSTAT_MINWAGE },
      { label: 'Avg. monthly pay', value: '€7,134', year: '2025', confidence: 'computed', note: '€85,609 a year ÷ 12: average gross wages and salaries per full-time-equivalent employee (national accounts). Pulled up by finance; the median worker earns less.', source: EUROSTAT_PAY },
      { label: 'At risk of poverty', value: '14.8%', year: '2025', confidence: 'official', note: 'After social transfers, 60% of median income. It was 18.1% in 2024; the large fall may reflect a survey revision, so treat the trend with care.', source: EUROSTAT_POVERTY },
    ],
  },
  {
    title: 'Peoples',
    intro:
      'Luxembourg has no ethnic census. Residents are counted by citizenship, and just over half were born abroad. Almost half the country’s residents are foreign nationals, the highest share in the EU.',
    bars: [
      {
        title: 'Residents by citizenship',
        year: '2025',
        confidence: 'computed',
        source: EUROSTAT_CITIZENSHIP_2025,
        note: 'Share of 681,973 residents on 1 January 2025: Luxembourgish 361,247; other EU 244,291; non-EU (the rest) 76,435. Naturalised citizens count as Luxembourgish.',
        segments: [
          { label: 'Luxembourgish', value: 53.0, color: '#2f6b5a' },
          { label: 'Other EU', value: 35.8, color: '#d9b23d' },
          { label: 'Non-EU', value: 11.2, color: '#a8a27a' },
        ],
      },
      {
        title: 'Religion',
        year: '2020',
        confidence: 'estimate',
        pie: true,
        source: { name: 'Pew Research Center, religious composition 2020 (via Wikipedia, Religions by country)', url: 'https://en.wikipedia.org/wiki/Religions_by_country' },
        note: 'Survey-based estimate: the state has not been allowed to collect religion statistics since 1979. Other surveys differ: Catholics 46% and non-religious 38% (2021 poll cited on Wikipedia). "Other religions" bundles Buddhists, Jews, Hindus and others.',
        segments: [
          { label: 'Christian', value: 66.7, color: RELIGION_COLORS.christian, icon: 'christian' },
          { label: 'Muslim', value: 1.6, color: RELIGION_COLORS.muslim, icon: 'muslim' },
          { label: 'Other religions', value: 6.3, color: RELIGION_COLORS.other, icon: 'other' },
          { label: 'No religion', value: 25.4, color: RELIGION_COLORS.none, icon: 'none' },
        ],
      },
    ],
    stats: [
      { label: 'Foreign residents', value: '0.32 M (47.0%)', year: '2025', confidence: 'computed', note: '320,726 people: 681,973 residents minus 361,247 Luxembourgish citizens (1 January 2025). 244,291 are from other EU countries.', source: EUROSTAT_CITIZENSHIP_2025 },
      { label: 'Born abroad', value: '0.35 M (51.5%)', year: '2025', confidence: 'official', note: '351,387 people born outside Luxembourg on 1 January 2025, naturalised citizens included; 329,990 were born in the country.', source: EUROSTAT_CITIZENSHIP_2025 },
      { label: 'Largest foreign group', value: 'Portuguese, 89,671', year: '2025', confidence: 'official', note: '13.1% of all residents and 28.0% of foreign residents. Portuguese-born residents number 71,676; many came as workers from the 1960s.', source: EUROSTAT_CITIZENSHIP_2025 },
    ],
    items: [
      { name: 'Portugal', detail: '89,671 residents (Eurostat, 1 Jan 2025)' },
      { name: 'France', detail: '49,185 residents (Eurostat, 1 Jan 2025)' },
      { name: 'Italy', detail: '25,374 residents (Eurostat, 1 Jan 2025)' },
      { name: 'Belgium', detail: '18,582 residents (Eurostat, 1 Jan 2025)' },
      { name: 'Germany', detail: '12,288 residents (Eurostat, 1 Jan 2025)' },
    ],
  },
];
