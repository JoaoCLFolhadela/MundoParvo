import type { StatSection, Source } from '../../types';

const DESTATIS_POP_TABLE_2025: Source = {
  name: 'Destatis, population by nationality and sex 2025',
  url: 'https://www.destatis.de/EN/Themes/Society-Environment/Population/Current-Population/Tables/census-sex-and-citizenship-2025.html',
};
const DESTATIS_POP_2025: Source = {
  name: 'Destatis press release (Jun 2026)',
  url: 'https://www.destatis.de/DE/Presse/Pressemitteilungen/2026/06/PD26_203_124.html',
};
const DESTATIS_AGE_GROUPS_2025: Source = {
  name: 'Destatis, population by age group 2025',
  url: 'https://www.destatis.de/DE/Themen/Gesellschaft-Umwelt/Bevoelkerung/Bevoelkerungsstand/Tabellen/liste-altersgruppen-basis-2022.html',
};
const DESTATIS_65_PLUS: Source = {
  name: 'Destatis, older people',
  url: 'https://destatis.de/DE/Themen/Querschnitt/Demografischer-Wandel/Aeltere-Menschen/bevoelkerung-ab-65-j.html',
};
const DESTATIS_AVG_AGE: Source = {
  name: 'Destatis press release (Oct 2026)',
  url: 'https://www.destatis.de/DE/Presse/Pressemitteilungen/2026/10/PD26_N067_12.html',
};
const DESTATIS_ORIGIN_2025: Source = {
  name: 'Destatis microcensus, press release (Apr 2026)',
  url: 'https://www.destatis.de/DE/Presse/Pressemitteilungen/2026/04/PD26%5F128%5F125.html',
};
const UNDP_HDR_2026: Source = {
  name: 'UNDP Human Development Report 2026',
  url: 'https://hdr.undp.org/sites/default/files/2026_HDR/HDR26_Statistical_Annex_HDI_Table.pdf',
};
const DESTATIS_LIFE_2025: Source = {
  name: 'Destatis press release (Jul 2026)',
  url: 'https://www.destatis.de/DE/Presse/Pressemitteilungen/2026/07/PD26_236_12621.html',
};
const GOV_MIN_WAGE_2026: Source = {
  name: 'Federal Government of Germany',
  url: 'https://www.bundesregierung.de/breg-de/aktuelles/mindestlohn-steigt-2391010',
};
const DESTATIS_PAY_2025: Source = {
  name: 'Destatis, average gross monthly earnings',
  url: 'https://www.destatis.de/DE/Themen/Arbeit/Verdienste/Verdienste-Branche-Berufe/Tabellen/liste-bruttomonatsverdienste.html',
};
const DESTATIS_POVERTY_2025: Source = {
  name: 'Destatis, EU-SILC 2025 first results (Feb 2026)',
  url: 'https://www.destatis.de/DE/Presse/Pressemitteilungen/2026/02/PD26_039_63.html',
};

export const population: StatSection[] = [
    {
      title: 'Census',
      stats: [
        { label: 'Population', indicator: 'population', value: '83,467,117', year: '2025', confidence: 'official', note: 'On 31 Dec 2025; down about 110,000 (−0.1%), the first fall since 2020.', source: DESTATIS_POP_TABLE_2025 },
        { label: 'Foreign residents', value: '12.4 M (14.9%)', year: '2025', confidence: 'official', note: '12,430,895 people without German citizenship on 31 Dec 2025.', source: DESTATIS_POP_TABLE_2025 },
        { label: 'Births minus deaths', value: '−352,000', year: '2025', confidence: 'official', note: 'Largest gap since the war. 654,241 births; about 1.01 M deaths.', source: DESTATIS_POP_2025 },
        { label: 'Net migration', value: '+235,000', year: '2025', confidence: 'official', note: 'Down from +430,000 in 2024; no longer enough to offset the gap.', source: DESTATIS_POP_2025 },
        { label: 'Average age', value: '45.0 years', year: '2025', confidence: 'official', note: 'Up from 43.9 in 2011.', source: DESTATIS_AVG_AGE },
        { label: 'Aged 65 and over', value: '23%', year: '2025', confidence: 'official', note: 'About 19.3 million people.', source: DESTATIS_65_PLUS },
      ],
      bars: [
        {
          title: 'Age structure',
          year: '2025',
          confidence: 'computed',
          source: DESTATIS_AGE_GROUPS_2025,
          note: 'Destatis age bands: 20–59 = 24.2% (20–39) + 26.3% (40–59); 60+ = 23.9% (60–79) + 7.0% (80+).',
          segments: [
            { label: 'Under 20', value: 18.6, color: '#7da64a' },
            { label: '20–59', value: 50.5, color: '#c98b3a' },
            { label: '60+', value: 30.9, color: '#8c3b2e' },
          ],
        },
      ],
    },
    {
      title: 'Peoples',
      intro:
        "Germany does not record ethnicity. Destatis counts origin by 'immigration history' (Einwanderungsgeschichte): people who moved to Germany since 1950, or whose parents both did. It now leads over the older, broader 'migration background' (Migrationshintergrund); people with only one immigrant parent are shown apart.",
      bars: [
        {
          title: 'Residents by immigration history',
          year: '2025',
          confidence: 'official',
          source: DESTATIS_ORIGIN_2025,
          note: 'Microcensus, people in private households (82.7 M). Shares as published; they add to 99.9% by rounding.',
          segments: [
            { label: 'No immigration history', value: 68.6, color: '#2f6b5a' },
            { label: 'Immigrated', value: 19.8, color: '#d9b23d' },
            { label: 'Both parents immigrated', value: 6.5, color: '#c98b3a' },
            { label: 'One parent immigrated', value: 5.0, color: '#a8a27a' },
          ],
        },
      ],
      stats: [
        { label: 'With immigration history', value: '21.8 M (26.3%)', year: '2025', confidence: 'official', note: '16.4 M immigrated themselves; 5.4 M are children of two immigrants. 16.0% in 2005.', source: DESTATIS_ORIGIN_2025 },
        { label: 'Foreign nationals', value: '12.4 M', year: '2025', confidence: 'official', note: 'Only +39,000 in 2025, after +283,000 in 2024. Top-5 counts below are from the same release.', source: DESTATIS_POP_2025 },
      ],
      items: [
        { name: 'Turkey', detail: '1,385,000 residents (Destatis, end 2025)' },
        { name: 'Ukraine', detail: '1,167,000 residents (Destatis, end 2025)' },
        { name: 'Syria', detail: '856,000 residents (Destatis, end 2025)' },
        { name: 'Romania', detail: '763,000 residents (Destatis, end 2025)' },
        { name: 'Poland', detail: '700,000 residents (Destatis, end 2025)' },
      ],
    },
    {
      title: 'Standard of living',
      stats: [
        { label: 'Human Development Index', value: '0.963', year: '2025', confidence: 'official', note: 'Very high, 6th (UNDP HDR 2026).', source: UNDP_HDR_2026 },
        { label: 'Life expectancy at birth', indicator: 'lifeExpectancy', value: '81.4 years', year: '2025', confidence: 'computed', note: '(79.1 men + 83.6 women) ÷ 2; Destatis gives no combined figure. Both are record highs.', source: DESTATIS_LIFE_2025 },
        { label: 'Minimum wage', value: '€13.90 / hour', year: '2026', confidence: 'official', note: 'About €2,410 a month full-time (×40 h ×52 ÷ 12). Rises to €14.60 in 2027.', source: GOV_MIN_WAGE_2026 },
        { label: 'Avg. monthly pay', value: '€4,851', year: '2025', confidence: 'official', note: 'Gross, full-time workers, excluding bonuses. Men €5,046, women €4,435.', source: DESTATIS_PAY_2025 },
        { label: 'At risk of poverty', value: '16.1%', year: '2025', confidence: 'official', note: 'About 13.3 M people; line is €1,446/month for one person. Up from 15.5%.', source: DESTATIS_POVERTY_2025 },
      ],
    },
  ];
