import type { StatSection, Source } from '../../types';

const DESTATIS_POP_TABLE_2025: Source = {
  name: 'Destatis, population by nationality and sex 2025',
  url: 'https://www.destatis.de/EN/Themes/Society-Environment/Population/Current-Population/Tables/census-sex-and-citizenship-2025.html',
};
const DESTATIS_POP_2025: Source = {
  name: 'Destatis press release (Jun 2026)',
  url: 'https://www.destatis.de/DE/Presse/Pressemitteilungen/2026/06/PD26_203_124.html',
};
const DESTATIS_65_PLUS: Source = {
  name: 'Destatis, older people',
  url: 'https://destatis.de/DE/Themen/Querschnitt/Demografischer-Wandel/Aeltere-Menschen/bevoelkerung-ab-65-j.html',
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

const EUROSTAT_CITIZENSHIP_2025: Source = {
  name: 'Eurostat, residents by citizenship and birthplace, 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/migr_pop1ctz/default/table',
};
const EUROSTAT_AGE_2025: Source = {
  name: 'Eurostat, population structure, 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/demo_pjanind/default/table',
};

const RELIGION_COLORS = {
  catholic: '#7a2e3a', protestant: '#4f6b7a', christian: '#a8a27a',
  muslim: '#2f6b5a', other: '#c98b3a', none: '#c9b99a',
};

export const population: StatSection[] = [
    {
      title: 'Census',
      stats: [
        { label: 'Population', indicator: 'population', value: '83,467,117', year: '2025', confidence: 'official', note: 'On 31 Dec 2025; down about 110,000 (−0.1%), the first fall since 2020.', source: DESTATIS_POP_TABLE_2025 },
        { label: 'Births minus deaths', value: '−352,000', year: '2025', confidence: 'official', note: 'Largest gap since the war. 654,241 births; about 1.01 M deaths.', source: DESTATIS_POP_2025 },
        { label: 'Net migration', value: '+235,000', year: '2025', confidence: 'official', note: 'Down from +430,000 in 2024; no longer enough to offset the gap.', source: DESTATIS_POP_2025 },
        { label: 'Median age', value: '45.5 years', year: '2025', confidence: 'official', note: 'Half the people are older. Destatis puts the average age at 45.0 in 2025, up from 43.9 in 2011.', source: EUROSTAT_AGE_2025 },
        { label: 'Aged 65 and over', value: '23%', year: '2025', confidence: 'official', note: 'About 19.3 million people.', source: DESTATIS_65_PLUS },
      ],
      bars: [
        {
          title: 'Age structure',
          year: '2025',
          confidence: 'official',
          source: EUROSTAT_AGE_2025,
          note: 'On 1 January 2025. Destatis bands for 2025: under 20 18.6%, 20–59 50.5%, 60+ 30.9%.',
          segments: [
            { label: 'Under 15', value: 13.9, color: '#7da64a' },
            { label: '15–64', value: 63.4, color: '#c98b3a' },
            { label: '65+', value: 22.7, color: '#8c3b2e' },
          ],
        },
      ],
    },
    {
      title: 'Standard of living',
      // Overall tier medallion (HDI × 100) leads the section
      livingTier: true,
      stats: [
        { label: 'Human Development Index', indicator: 'hdi', value: '0.963', year: '2025', confidence: 'official', note: 'Very high (UNDP HDR 2026).', source: UNDP_HDR_2026 },
        { label: 'Life expectancy at birth', indicator: 'lifeExpectancy', value: '81.4 years', year: '2025', confidence: 'computed', note: '(79.1 men + 83.6 women) ÷ 2; Destatis gives no combined figure. Both are record highs.', source: DESTATIS_LIFE_2025 },
        { label: 'Minimum wage', value: '€13.90 / hour', year: '2026', confidence: 'official', note: 'About €2,410 a month full-time (×40 h ×52 ÷ 12). Rises to €14.60 in 2027.', source: GOV_MIN_WAGE_2026 },
        { label: 'Avg. monthly pay', value: '€4,851', year: '2025', confidence: 'official', note: 'Gross, full-time workers, excluding bonuses. Men €5,046, women €4,435.', source: DESTATIS_PAY_2025 },
        { label: 'At risk of poverty', value: '16.1%', year: '2025', confidence: 'official', note: 'About 13.3 M people; line is €1,446/month for one person. Up from 15.5%.', source: DESTATIS_POVERTY_2025 },
      ],
    },
    {
      title: 'Peoples',
      intro:
        "Germany does not record ethnicity. Destatis counts origin by 'immigration history' (Einwanderungsgeschichte): people who moved to Germany since 1950, or whose parents both did. The bar and the born-abroad count use Eurostat's citizenship and country-of-birth figures, which every EU country reports the same way.",
      bars: [
        {
          title: 'Residents by citizenship',
          year: '2025',
          confidence: 'computed',
          source: EUROSTAT_CITIZENSHIP_2025,
          note: 'Share of residents on 1 January 2025. Destatis microcensus by immigration history: none 68.6%, immigrated 19.8%, both parents immigrated 6.5%, one parent 5.0%.',
          segments: [
            { label: 'German', value: 85.2, color: '#2f6b5a' },
            { label: 'Other EU', value: 5.2, color: '#d9b23d' },
            { label: 'Non-EU', value: 9.6, color: '#a8a27a' },
          ],
        },
        {
          title: 'Religion',
          year: '2023',
          confidence: 'estimate',
          pie: true,
          source: { name: 'fowid (Forschungsgruppe Weltanschauungen in Deutschland), via Giordano Bruno Stiftung', url: 'https://www.giordano-bruno-stiftung.de/en/node/3394' },
          note: 'End of 2023. Protestant means members of the EKD churches. The census only records church membership, so these shares combine church statistics with estimates.',
          segments: [
            { label: 'Catholic', value: 24.0, color: RELIGION_COLORS.catholic, icon: 'catholic' },
            { label: 'Protestant', value: 21.9, color: RELIGION_COLORS.protestant, icon: 'protestant' },
            { label: 'Muslim', value: 3.8, color: RELIGION_COLORS.muslim, icon: 'muslim' },
            { label: 'Other religions', value: 4.1, color: RELIGION_COLORS.other, icon: 'other' },
            { label: 'No religion', value: 46.2, color: RELIGION_COLORS.none, icon: 'none' },
          ],
        },
      ],
      stats: [
        { label: 'Foreign residents', value: '12.4 M (14.9%)', year: '2025', confidence: 'official', note: '12,430,895 people without German citizenship on 31 Dec 2025.', source: DESTATIS_POP_TABLE_2025 },
        { label: 'Born abroad', value: '17.2 M (20.5%)', year: '2025', confidence: 'official', note: '17,153,545 people born outside Germany on 1 January 2025. Counting children of two immigrants, 21.8 M (26.3%) have an immigration history (Destatis microcensus), up from 16.0% in 2005.', source: EUROSTAT_CITIZENSHIP_2025 },
        { label: 'Largest foreign group', value: 'Turkish, 1.39 M', year: '2025', confidence: 'official', note: '1,385,000 Turkish citizens in 2025, about 11% of foreign nationals. Foreign nationals grew only +39,000 in 2025, after +283,000 in 2024. Top-5 counts below are from the same release.', source: DESTATIS_POP_2025 },
      ],
      items: [
        { name: 'Turkey', detail: '1,385,000 residents (Destatis, 2025)' },
        { name: 'Ukraine', detail: '1,167,000 residents (Destatis, 2025)' },
        { name: 'Syria', detail: '856,000 residents (Destatis, 2025)' },
        { name: 'Romania', detail: '763,000 residents (Destatis, 2025)' },
        { name: 'Poland', detail: '700,000 residents (Destatis, 2025)' },
      ],
    },
  ];
