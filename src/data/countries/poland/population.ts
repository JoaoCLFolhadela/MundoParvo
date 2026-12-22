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
const EUROSTAT_POVERTY: Source = {
  name: 'Eurostat, at-risk-of-poverty rate (ilc_li02), 2025; at risk of poverty or social exclusion (ilc_peps01n), 2025',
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
const EUROSTAT_TPS: Source = {
  name: 'Eurostat, beneficiaries of temporary protection (migr_asytpsm), November 2026',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/migr_asytpsm/default/table',
};
const FACTBOOK_RELIGION: Source = {
  name: 'CIA World Factbook (final edition, Jan 2026): Poland, religions (2021 census)',
  url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/pl.json',
};

const RELIGION_COLORS = {
  catholic: '#7a2e3a', other: '#c98b3a', none: '#c9b99a', refused: '#a8a27a',
};

export const population: StatSection[] = [
  {
    title: 'Census',
    stats: [
      { ...shared['Population'], note: 'World Bank mid-year figure. Eurostat counts 36,497,495 on 1 January 2025. The population is shrinking, down from about 38.5 million in 2011.' },
      { label: 'Births minus deaths', value: '−167,483', year: '2025', confidence: 'official', note: '238,264 births and 405,747 deaths: births fell by a third in ten years and are at their lowest since the war. Fertility is among the lowest in the EU.', source: EUROSTAT_DEMO_2025 },
      { label: 'Net migration', value: '+2,753', year: '2025', confidence: 'official', note: 'Net migration including statistical adjustment (Eurostat); the 2024 figure was +33,247. Large movements of Ukrainians in both directions since 2022 are only partly counted here. Total population fell by 164,700 (−4.5 per 1,000).', source: EUROSTAT_DEMO_2025 },
      { label: 'Median age', value: '43.4 years', year: '2025', confidence: 'official', note: 'Half the people are older. Poland is ageing quickly: the median was 38 in 2010.', source: EUROSTAT_AGE_2025 },
    ],
    bars: [
      {
        title: 'Age structure',
        year: '2025',
        confidence: 'computed',
        source: EUROSTAT_AGE_2025,
        note: 'On 1 January 2025. Ages 15–64 are what is left after under-15s (14.8%) and 65+ (21.0%).',
        segments: [
          { label: 'Under 15', value: 14.8, color: '#7da64a' },
          { label: '15–64', value: 64.2, color: '#c98b3a' },
          { label: '65+', value: 21.0, color: '#8c3b2e' },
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
      { label: 'Minimum wage', value: '€1,119 / month', year: '2026', confidence: 'official', note: 'Gross national minimum wage for a full-time worker (PLN 4,806 a month, second half of 2026), set by the government each year; one of the largest rises in the EU since 2015.', source: EUROSTAT_MIN_WAGE },
      { label: 'Monthly pay', value: '€1,414', year: '2022', confidence: 'official', note: 'Mean gross monthly earnings of full-time employees (Eurostat structure of earnings survey; the 2022 edition is the latest). Wages have risen sharply since: Statistics Poland reports the average in the enterprise sector well above PLN 8,000 in 2025, but that is a different measure.', source: EUROSTAT_PAY_2022 },
      { label: 'At risk of poverty', value: '13.2%', year: '2025', confidence: 'official', note: 'People below 60% of median income after transfers (Eurostat). 13.8% in 2024. Counting social exclusion and material deprivation too, 15.0% were at risk in 2025 (AROPE).', source: EUROSTAT_POVERTY },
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
      'Poland is one of the most homogeneous countries in Europe: after the Second World War border changes and the Holocaust, about 98% of residents hold Polish citizenship and Polish is the mother tongue of nearly everyone. Minorities are small: Silesians, Germans (Opole region), Ukrainians, Belarusians, Kashubians and Roma. Since 2022 several hundred thousand Ukrainians have arrived, and Poland now has the EU’s largest Ukrainian community, but Eurostat’s residence counts are much lower than Polish administrative data.',
    bars: [
      {
        title: 'Residents by citizenship',
        year: '2025',
        confidence: 'computed',
        source: EUROSTAT_CITIZENSHIP_2025,
        note: 'Share of residents on 1 January 2025: 36,069,586 Polish, 392,169 non-EU, 32,317 other EU, 3,423 stateless or unknown. Polish administrative registers, which include many Ukrainians under temporary protection, count more foreigners.',
        segments: [
          { label: 'Polish', value: 98.8, color: '#2f6b5a' },
          { label: 'Other EU', value: 0.1, color: '#d9b23d' },
          { label: 'Non-EU', value: 1.1, color: '#a8a27a' },
          { label: 'Stateless & unknown', value: 0.01, color: '#c9b99a' },
        ],
      },
      {
        title: 'Religion',
        year: '2021',
        confidence: 'official',
        pie: true,
        source: FACTBOOK_RELIGION,
        note: 'Census 2021 (Statistics Poland, as in the CIA Factbook). The question was voluntary and 20.9% declined to answer, so the true Catholic share is higher than shown: church-attendance surveys give around 71% Catholic. Other religions (each under 1%) are Orthodox, Jehovah’s Witnesses, Lutheran, Greek Catholic, Pentecostal and Muslim.',
        segments: [
          { label: 'Catholic', value: 70.7, color: RELIGION_COLORS.catholic, icon: 'catholic' },
          { label: 'Declined to answer', value: 20.9, color: RELIGION_COLORS.refused, icon: 'other' },
          { label: 'No religion', value: 6.9, color: RELIGION_COLORS.none, icon: 'none' },
          { label: 'Other religions', value: 1.5, color: RELIGION_COLORS.other, icon: 'christian' },
        ],
      },
    ],
    stats: [
      { label: 'Foreign residents', value: '425,104 (1.2%)', year: '2025', confidence: 'official', note: 'People without Polish citizenship on 1 January 2025 (36,497,495 minus 36,069,586). Under-counts: a further 835,590 Ukrainians held temporary protection in November 2026 and 1,055,532 residence permits were valid at the end of 2025.', source: EUROSTAT_CITIZENSHIP_2025 },
      { label: 'Born abroad', value: '940,259 (2.6%)', year: '2025', confidence: 'official', note: 'People born outside Poland: 239,532 in another EU country, 700,727 elsewhere. Many are returning Poles or Ukrainians.', source: EUROSTAT_BIRTH_2025 },
      { label: 'Largest foreign group', value: 'Ukrainians, 835,590', year: '2026', confidence: 'official', note: 'Ukrainians under EU temporary protection in November 2026 (Eurostat), the biggest group by far. A further 595,231 Ukrainians held valid residence permits at the end of 2025 (some overlap is not removed here). Belarusians are second.', source: EUROSTAT_TPS },
    ],
    items: [
      { name: 'Ukraine', detail: '595,231 valid permits (Eurostat, end 2025), plus 835,590 under temporary protection (November 2026)' },
      { name: 'Belarus', detail: '223,551 valid permits (Eurostat, end 2025)' },
      { name: 'Georgia', detail: '23,232 valid permits (Eurostat, end 2025)' },
      { name: 'India', detail: '22,578 valid permits (Eurostat, end 2025)' },
      { name: 'Russia', detail: '20,046 valid permits (Eurostat, end 2025)' },
    ],
  },
];
