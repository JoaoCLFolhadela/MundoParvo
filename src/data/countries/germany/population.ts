import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const DESTATIS_POP_TABLE_2025: Source = {
  name: 'Destatis, population by nationality and sex 2025',
  url: 'https://www.destatis.de/EN/Themes/Society-Environment/Population/Current-Population/Tables/census-sex-and-citizenship-2025.html',
};
const DESTATIS_POP_2025: Source = {
  name: 'Destatis press release (Jun 2026)',
  url: 'https://www.destatis.de/DE/Presse/Pressemitteilungen/2026/06/PD26_203_124.html',
};

const EUROSTAT_CITIZENSHIP_2025: Source = {
  name: 'Eurostat, residents by citizenship and birthplace, 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/migr_pop1ctz/default/table',
};

const RELIGION_COLORS = {
  catholic: '#7a2e3a', protestant: '#4f6b7a', christian: '#a8a27a',
  muslim: '#2f6b5a', other: '#c98b3a', none: '#c9b99a',
};

export const population: StatSection[] = [
    {
      title: 'Census',
      stats: [
        shared['Population'],
        { ...shared['Births minus deaths'], note: 'Far more people die than are born.' },
        { ...shared['Net migration'], note: 'It is no longer enough to offset the gap.' },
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
        { ...shared['Human Development Index'], note: 'Very high (UNDP HDR 2026).' },
        shared['Life expectancy'],
        { ...shared['Minimum wage'], note: 'Set at €13.90 an hour. Rises to €14.60 in 2027.' },
        { label: 'Monthly pay', value: '€4,697', year: '2025', confidence: 'computed', note: 'Average gross salary per full-time worker, €56,360 a year ÷ 12 (Eurostat). A mean, so most people earn less. The same measure for every EU country.', source: { name: 'Eurostat, average full-time adjusted salary (nama_10_fte)', url: 'https://ec.europa.eu/eurostat/databrowser/view/nama_10_fte/default/table' } },
        { ...shared['At risk of poverty'], note: 'About 13.3 M people; the line is €1,446 a month for one person.' },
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
        { ...shared['Born abroad'], note: '17,153,545 people born outside Germany on 1 January 2025. Counting children of two immigrants, 26.3% have an immigration history.' },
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
