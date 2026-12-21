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
  name: 'Eurostat, minimum wages (earn_mw_cur), first half of 2026',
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
const EUROSTAT_AROPE_2025: Source = {
  name: 'Eurostat, people at risk of poverty or social exclusion (ilc_peps01n), 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/ilc_peps01n/default/table',
};
const EUROSTAT_CITIZENSHIP_2025: Source = {
  name: 'Eurostat, population by citizenship (migr_pop1ctz), 1 January 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/migr_pop1ctz/default/table',
};
const EUROSTAT_BIRTH_2025: Source = {
  name: 'Eurostat, population by country of birth (migr_pop3ctb), 1 January 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/migr_pop3ctb/default/table',
};
const FACTBOOK_RELIGION: Source = {
  name: 'CIA World Factbook (final edition, Jan 2026): Slovakia, religions (2021 census)',
  url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/lo.json',
};

const RELIGION_COLORS = {
  catholic: '#7a2e3a', protestant: '#4f6b7a', christian: '#a8a27a',
  muslim: '#2f6b5a', other: '#c98b3a', none: '#c9b99a',
};

export const population: StatSection[] = [
  {
    title: 'Census',
    stats: [
      { ...shared['Population'], note: 'World Bank mid-year figure. Eurostat counts 5,419,451 on 1 January 2025 and 5,409,407 on 1 January 2026: the population is shrinking.' },
      { label: 'Births minus deaths', value: '−11,501', year: '2025', confidence: 'official', note: '42,019 births and 53,520 deaths: a natural decrease for several years. ', source: EUROSTAT_DEMO_2025 },
      { label: 'Net migration', value: '+1,457', year: '2025', confidence: 'official', note: 'Net migration including statistical adjustment (Eurostat): 106,836 people left or were removed from the register and 95,539 arrived on one count, so the effect is small. Total population fell by 10,044.', source: EUROSTAT_DEMO_2025 },
      { label: 'Median age', value: '43.0 years', year: '2025', confidence: 'official', note: 'Half the people are older. The CIA Factbook gives 43.1 in 2025 (women 44.4, men 41.3).', source: EUROSTAT_AGE_2025 },
    ],
    bars: [
      {
        title: 'Age structure',
        year: '2025',
        confidence: 'computed',
        source: EUROSTAT_AGE_2025,
        note: 'On 1 January 2025. Ages 15–64 are what is left after under-15s (15.8%) and 65+ (18.8%).',
        segments: [
          { label: 'Under 15', value: 15.8, color: '#7da64a' },
          { label: '15–64', value: 65.4, color: '#c98b3a' },
          { label: '65+', value: 18.8, color: '#8c3b2e' },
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
      { label: 'Minimum wage', value: '€915 / month', year: '2026', confidence: 'official', note: 'Gross national minimum monthly wage for a full-time worker (Eurostat), up from €816 in 2025.', source: EUROSTAT_MIN_WAGE },
      { label: 'Monthly pay', value: '€1,498', year: '2022', confidence: 'official', note: 'Mean gross monthly earnings of full-time employees (Eurostat structure of earnings survey; the 2022 edition is the latest). The median was €1,281. Pay in Bratislava is much higher than in the east; the national statistics office reports a higher average that includes bonuses.', source: EUROSTAT_PAY_2022 },
      { label: 'At risk of poverty', value: '12.2%', year: '2025', confidence: 'official', note: 'People below 60% of median income after transfers. Counting social exclusion and material deprivation too, 16.7% are at risk (AROPE).', source: EUROSTAT_POVERTY_2025 },
    ],
  },
  {
    title: 'Peoples',
    intro:
      'Slovakia is a nation-state with large minorities: Hungarians in the south (7.8% by nationality in 2021), Roma (officially 1.2%, though experts say 7–11% in reality) and smaller Czech, Ruthenian, Ukrainian and other groups. The bar and counts use citizenship and country of birth (Eurostat), which every EU country reports the same way, so they miss minorities who hold Slovak citizenship.',
    bars: [
      {
        title: 'Residents by citizenship',
        year: '2025',
        confidence: 'computed',
        source: EUROSTAT_CITIZENSHIP_2025,
        note: 'Share of residents on 1 January 2025: 5,350,766 Slovak, 39,933 other EU, 25,736 non-EU, the rest stateless or unknown (3,016).',
        segments: [
          { label: 'Slovak', value: 98.7, color: '#2f6b5a' },
          { label: 'Other EU', value: 0.7, color: '#d9b23d' },
          { label: 'Non-EU', value: 0.5, color: '#a8a27a' },
          { label: 'Stateless & unknown', value: 0.1, color: '#c9b99a' },
        ],
      },
      {
        title: 'Religion',
        year: '2021',
        confidence: 'official',
        pie: true,
        source: FACTBOOK_RELIGION,
        note: '2021 census as given by the CIA Factbook: Roman Catholic 55.8%, Greek Catholic 4.0%, Evangelical (Lutheran) 5.3%, Reformed 1.6%, others 3.0%, no religion 23.8%, unspecified 6.5%. Catholics and Greek Catholics are shown separately; Lutherans and Reformed are grouped as Protestant.',
        segments: [
          { label: 'Roman Catholic', value: 55.8, color: RELIGION_COLORS.catholic, icon: 'catholic' },
          { label: 'Greek Catholic', value: 4.0, color: '#b0505a', icon: 'catholic' },
          { label: 'Protestant', value: 6.9, color: RELIGION_COLORS.protestant, icon: 'protestant' },
          { label: 'Other religions', value: 3.0, color: RELIGION_COLORS.other, icon: 'other' },
          { label: 'No religion', value: 23.8, color: RELIGION_COLORS.none, icon: 'none' },
          { label: 'Unspecified', value: 6.5, color: '#d8cdb0' },
        ],
      },
    ],
    stats: [
      { label: 'Foreign residents', value: '65,673 (1.2%)', year: '2025', confidence: 'official', note: '65,673 people without Slovak citizenship on 1 January 2025 (5,419,451 minus 5,350,766 minus 3,012 of unknown citizenship). Naturalised Slovaks are not counted, and the figure is among the lowest in the EU.', source: EUROSTAT_CITIZENSHIP_2025 },
      { label: 'Born abroad', value: '215,941 (4.0%)', year: '2025', confidence: 'official', note: '215,941 people were born outside Slovakia: 154,484 in another EU country (mostly Czechia), 61,457 elsewhere. Many hold Slovak citizenship, including children of returning Slovaks.', source: EUROSTAT_BIRTH_2025 },
      { label: 'Largest foreign group', value: 'Czechs, 10,696', year: '2025', confidence: 'official', note: 'Czech citizens, 0.2% of residents, ahead of Ukrainians and Hungarians. Ukrainians rose after 2022 and are the largest group from outside the EU.', source: EUROSTAT_CITIZENSHIP_2025 },
    ],
    items: [
      { name: 'Czechia', detail: '10,696 residents (Eurostat, 2025)' },
      { name: 'Ukraine', detail: '8,242 residents (Eurostat, 2025)' },
      { name: 'Hungary', detail: '7,520 residents (Eurostat, 2025)' },
      { name: 'Romania', detail: '4,526 residents (Eurostat, 2025)' },
      { name: 'Poland', detail: '4,519 residents (Eurostat, 2025)' },
    ],
  },
];
