import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const INE_POP_2025: Source = {
  name: 'INE via ECO News (Jun 2026)',
  url: 'https://econews.pt/2026/06/22/portugals-population-reaches-11-4-million-in-2025/',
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
        shared['Births minus deaths'],
        { ...shared['Net migration'], note: 'Migration is the only reason the population grows.' },
        { ...shared['Median age'], note: 'Half the people are older. Ageing index 188.8: 189 people aged 65+ for every 100 under 15 (INE, 2025).' },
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
        { ...shared['Human Development Index'], note: 'Very high.' },
        shared['Life expectancy'],
        { ...shared['Minimum wage'], note: 'Set at €920, paid 14 times a year.' },
        { label: 'Monthly pay', value: '€2,184', year: '2025', confidence: 'computed', note: 'Average gross salary per full-time worker, €26,202 a year ÷ 12 (Eurostat). A mean, so most people earn less. The same measure for every EU country.', source: { name: 'Eurostat, average full-time adjusted salary (nama_10_fte)', url: 'https://ec.europa.eu/eurostat/databrowser/view/nama_10_fte/default/table' } },
        { ...shared['At risk of poverty'], note: 'After social transfers.' },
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
        "Portugal's census does not record ethnicity. Residents are counted by nationality, and naturalised citizens count as Portuguese. INE estimates and AIMA's residence-permit register give slightly different numbers.",
      bars: [
        {
          title: 'Residents by citizenship',
          year: '2025',
          confidence: 'computed',
          source: EUROSTAT_CITIZENSHIP_2025,
          note: 'Share of residents on 1 January 2025. Naturalised citizens count as Portuguese.',
          segments: [
            { label: 'Portuguese', value: 86.5, color: '#2f6b5a' },
            { label: 'Other EU', value: 1.4, color: '#d9b23d' },
            { label: 'Non-EU', value: 12.1, color: '#a8a27a' },
          ],
        },
        {
          title: 'Religion',
          year: '2021',
          confidence: 'official',
          pie: true,
          source: { name: 'INE, Censos 2021', url: 'https://tabulador.ine.pt/indicador/?id=0011644&lang=EN' },
          note: 'Residents aged 15 and over who answered the optional religion question (97.5% did). Other Christian: Jehovah\'s Witnesses 0.72%, Orthodox 0.69%, other 1.04%. Other religions: Hindu 0.22%, Buddhist 0.19%, Jewish 0.03%, other 0.28%.',
          segments: [
            { label: 'Catholic', value: 80.2, color: RELIGION_COLORS.catholic, icon: 'catholic' },
            { label: 'Protestant', value: 2.1, color: RELIGION_COLORS.protestant, icon: 'protestant' },
            { label: 'Other Christian', value: 2.4, color: RELIGION_COLORS.christian, icon: 'christian' },
            { label: 'Muslim', value: 0.4, color: RELIGION_COLORS.muslim, icon: 'muslim' },
            { label: 'Other religions', value: 0.7, color: RELIGION_COLORS.other, icon: 'other' },
            { label: 'No religion', value: 14.1, color: RELIGION_COLORS.none, icon: 'none' },
          ],
        },
      ],
      stats: [
        { label: 'Foreign residents', value: '1.6 M (14%)', year: '2025', confidence: 'official', note: '1,597,539 people; 89.5% of them come from outside the EU.', source: INE_POP_2025 },
        { ...shared['Born abroad'], note: '2,296,974 people born outside Portugal on 1 January 2025, Portuguese citizens born abroad included.' },
        { label: 'Largest foreign group', value: 'Brazilian, 574,195', year: '2025', confidence: 'official', note: '35.9% of all foreign residents (INE estimate). AIMA registered 1,585,854 foreigners by 31 Dec 2025, 493,622 of them Brazilian; the top-5 counts below are AIMA figures as reported by Lusa.', source: INE_POP_2025 },
      ],
      items: [
        { name: 'Brazil', detail: '493,622 residents (AIMA register, 2025)' },
        { name: 'Angola', detail: '99,050 residents (AIMA register, 2025)' },
        { name: 'India', detail: '91,405 residents (AIMA register, 2025)' },
        { name: 'Ukraine', detail: '84,889 residents (AIMA register, 2025)' },
        { name: 'Cape Verde', detail: '71,005 residents (AIMA register, 2025)' },
      ],
    },
  ];
