import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const EUROSTAT_CITIZENSHIP_2025: Source = {
  name: 'Eurostat, population by citizenship (migr_pop1ctz), 1 January 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/migr_pop1ctz/default/table',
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
      { ...shared['Population'], note: 'The population has been shrinking since 2011.' },
      { ...shared['Births minus deaths'], note: 'Births fell by a third in ten years and are at their lowest since the war. Fertility is among the lowest in the EU.' },
      { ...shared['Net migration'], note: 'Large movements of Ukrainians in both directions since 2022 are only partly counted here. Total population fell by 164,700.' },
      { ...shared['Median age'], note: 'Half the people are older. Poland is ageing quickly.' },
    ],
    bars: [
      sharedCharts['Age structure'],
    ],
  },
  {
    title: 'Standard of living',
    livingTier: true,
    stats: [
      { ...shared['Human Development Index'] },
      { ...shared['Life expectancy'] },
      { ...shared['Minimum wage'], note: 'Gross national minimum wage for a full-time worker (PLN 4,806 a month, second half of 2026), set by the government each year; one of the largest rises in the EU since 2015.' },
      { label: 'Monthly pay', value: '€1,988', year: '2025', confidence: 'computed', note: 'Average gross salary per full-time worker, €23,853 a year ÷ 12 (Eurostat). A mean, so most people earn less. The same measure for every EU country.', source: { name: 'Eurostat, average full-time adjusted salary (nama_10_fte)', url: 'https://ec.europa.eu/eurostat/databrowser/view/nama_10_fte/default/table' } },
      { ...shared['At risk of poverty'], note: 'People below 60% of median income after transfers. Counting social exclusion and material deprivation too, 15.0% were at risk in 2025 (AROPE).' },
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
      { ...shared['Born abroad'], note: 'People born outside Poland: 239,532 in another EU country, 700,727 elsewhere. Many are returning Poles or Ukrainians.' },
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
