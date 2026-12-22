import type { StatSection, Source } from '../../types';
import { shared } from './shared';

const EUROSTAT_DEMO_2025: Source = {
  name: 'Eurostat, population change (demo_gind), 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/demo_gind/default/table',
};
const EUROSTAT_AGE_2025: Source = {
  name: 'Eurostat, population structure indicators (demo_pjanind), 1 January 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/demo_pjanind/default/table',
};
const EUROSTAT_MIN_WAGE: Source = {
  name: 'Eurostat, minimum wages (earn_mw_cur), second half of 2026',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/earn_mw_cur/default/table',
};
const EUROSTAT_PAY_2022: Source = {
  name: 'Eurostat, structure of earnings survey, monthly earnings (earn_ses_monthly), 2022',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/earn_ses_monthly/default/table',
};
const EUROSTAT_POVERTY_2025: Source = {
  name: 'Eurostat, at-risk-of-poverty rate by threshold (ilc_li02), 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/ilc_li02/default/table',
};
const EUROSTAT_CITIZENSHIP_2025: Source = {
  name: 'Eurostat, population by citizenship (migr_pop1ctz), 1 January 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/migr_pop1ctz/default/table',
};
const EUROSTAT_BIRTH_2025: Source = {
  name: 'Eurostat, population by country of birth (migr_pop3ctb), 1 January 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/migr_pop3ctb/default/table',
};
const EUROSTAT_PERMITS_2025: Source = {
  name: 'Eurostat, valid residence permits by citizenship (migr_resvalid), end of 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/migr_resvalid/default/table',
};
const PEW_RELIGION: Source = {
  name: 'Pew Research Center, Religious Composition by Country 2010–2020 (2025)',
  url: 'https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/',
};

const RELIGION_COLORS = { orthodox: '#6a4c93', muslim: '#2f6b5a', other: '#c98b3a', none: '#c9b99a' };

export const population: StatSection[] = [
  {
    title: 'Census',
    stats: [
      { ...shared['Population'], note: 'World Bank mid-year figure. Eurostat counts 10,372,335 on 1 January 2025 and 10,366,586 on 1 January 2026. The population peaked near 11 million in 2011 and has shrunk since.' },
      { label: 'Births minus deaths', value: '−55,386', year: '2025', confidence: 'official', note: '65,439 births and 120,825 deaths: nearly two deaths for every birth. Net migration only partly fills the gap.', source: EUROSTAT_DEMO_2025 },
      { label: 'Net migration', value: '+49,637', year: '2025', confidence: 'official', note: 'Net migration including statistical adjustment (Eurostat). Total population fell by 5,749 over 2025.', source: EUROSTAT_DEMO_2025 },
      { label: 'Median age', value: '47.2 years', year: '2025', confidence: 'official', note: 'Half the people are older. One of the oldest populations in the EU.', source: EUROSTAT_AGE_2025 },
    ],
    bars: [
      {
        title: 'Age structure',
        year: '2025',
        confidence: 'computed',
        source: EUROSTAT_AGE_2025,
        note: 'On 1 January 2025. Ages 15–64 are what is left after under-15s (12.8%) and 65+ (23.7%).',
        segments: [
          { label: 'Under 15', value: 12.8, color: '#7da64a' },
          { label: '15–64', value: 63.5, color: '#c98b3a' },
          { label: '65+', value: 23.7, color: '#8c3b2e' },
        ],
      },
    ],
  },
  {
    title: 'Standard of living',
    livingTier: true,
    stats: [
      { ...shared['Human Development Index'] },
      { ...shared['Life expectancy'] },
      { label: 'Minimum wage', value: '€1,073 / month', year: '2026', confidence: 'official', note: 'Since 1 April 2026 the statutory minimum is €920 a month, paid 14 times a year; spread over 12 months that is €1,073.', source: EUROSTAT_MIN_WAGE },
      { label: 'Monthly pay', value: '€1,584', year: '2022', confidence: 'official', note: 'Mean gross monthly earnings of full-time employees (Eurostat structure of earnings survey; the 2022 edition is the latest). The median is €1,274.', source: EUROSTAT_PAY_2022 },
      { label: 'At risk of poverty', value: '19.6%', year: '2025', confidence: 'official', note: 'People below 60% of median income. Counting social exclusion and material deprivation too, 27.5% are at risk (AROPE), among the highest in the EU.', source: EUROSTAT_POVERTY_2025 },
    ],
  },
  {
    title: 'Safety & fairness',
    stats: [
      shared['Murder rate'],
      shared['Rich–poor gap'],
      shared['House price rise'],
      shared['Clean government'],
    ],
  },
  {
    title: 'Peoples',
    intro:
      'Greece is among the most homogeneous countries in Europe: the census does not record ethnicity or mother tongue. The bar and counts use citizenship and country of birth (Eurostat). Albanians, who came after 1990, are by far the largest immigrant group; the officially recognised minority is the Muslim minority of Thrace (Turkish, Pomak and Roma).',
    bars: [
      {
        title: 'Residents by citizenship',
        year: '2025',
        confidence: 'computed',
        source: EUROSTAT_CITIZENSHIP_2025,
        note: 'Share of residents on 1 January 2025: 9,635,274 Greek, 114,128 other EU, 622,933 non-EU.',
        segments: [
          { label: 'Greek', value: 92.9, color: '#2f6b5a' },
          { label: 'Other EU', value: 1.1, color: '#d9b23d' },
          { label: 'Non-EU', value: 6.0, color: '#a8a27a' },
        ],
      },
      {
        title: 'Religion',
        year: '2020',
        confidence: 'estimate',
        pie: true,
        source: PEW_RELIGION,
        note: 'Pew Research estimate for 2020: Christian (almost all Greek Orthodox) 89.4%. The CIA Factbook gives Greek Orthodox 81–90% and no religion 4–15%. Greece does not ask about religion in the census; the Church of Greece is the established church.',
        segments: [
          { label: 'Orthodox Christian', value: 89.4, color: RELIGION_COLORS.orthodox, icon: 'christian' },
          { label: 'Muslim', value: 5.1, color: RELIGION_COLORS.muslim, icon: 'muslim' },
          { label: 'Other religions', value: 0.7, color: RELIGION_COLORS.other, icon: 'other' },
          { label: 'No religion', value: 4.8, color: RELIGION_COLORS.none, icon: 'none' },
        ],
      },
    ],
    stats: [
      { label: 'Foreign residents', value: '0.74 M (7.1%)', year: '2025', confidence: 'official', note: '737,061 people without Greek citizenship on 1 January 2025: 114,128 from other EU countries and 622,933 from outside the EU. Naturalised Greeks are not counted.', source: EUROSTAT_CITIZENSHIP_2025 },
      { label: 'Born abroad', value: '1.14 M (11.0%)', year: '2025', confidence: 'official', note: '1,142,215 people were born outside Greece: 233,614 in another EU country, 908,601 elsewhere. Many are ethnic Greeks from Albania and the former Soviet Union who hold Greek citizenship.', source: EUROSTAT_BIRTH_2025 },
      { label: 'Largest foreign group', value: 'Albanians, 303,440', year: '2025', confidence: 'official', note: 'Valid residence permits held by Albanian citizens at the end of 2025: 43% of the 713,407 permits. Eurostat has no citizenship breakdown of residents for Greece, and EU citizens (Bulgarians, Romanians) do not need permits, so they are not counted.', source: EUROSTAT_PERMITS_2025 },
    ],
    items: [
      { name: 'Albania', detail: '303,440 residence permits (Eurostat, end of 2025)' },
      { name: 'China', detail: '56,933 residence permits (Eurostat, end of 2025)' },
      { name: 'Pakistan', detail: '35,587 residence permits (Eurostat, end of 2025)' },
      { name: 'Afghanistan', detail: '34,785 residence permits (Eurostat, end of 2025)' },
      { name: 'Georgia', detail: '25,219 residence permits (Eurostat, end of 2025)' },
    ],
  },
];
