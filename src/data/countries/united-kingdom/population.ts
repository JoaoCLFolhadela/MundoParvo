import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const ONS_LTIM_2025: Source = {
  name: 'ONS, long-term international migration, provisional: year ending December 2025',
  url: 'https://www.ons.gov.uk/peoplepopulationandcommunity/populationandmigration/internationalmigration/bulletins/longterminternationalmigrationprovisional/yearendingdecember2025',
};
const GOV_NLW_2026: Source = {
  name: 'GOV.UK, National Living Wage increases to £12.71 per hour',
  url: 'https://www.gov.uk/government/news/national-living-wage-increases-to-1271-per-hour',
};
const DWP_HBAI_2025: Source = {
  name: 'DWP, Households below average income, FYE 2025',
  url: 'https://www.gov.uk/government/statistics/households-below-average-income-for-financial-years-ending-1995-to-2025/households-below-average-income-an-analysis-of-the-uk-income-distribution-fye-1995-to-fye-2025',
};
const MIGOBS: Source = {
  name: 'Migration Observatory (Oxford), Migrants in the UK: an overview',
  url: 'https://migrationobservatory.ox.ac.uk/resources/briefings/migrants-in-the-uk-an-overview/',
};
const PEW_2020: Source = {
  name: 'Pew Research Center, Religious Composition by Country 2010–2020 (2025)',
  url: 'https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/',
};

const RELIGION_COLORS = {
  christian: '#a8a27a', muslim: '#2f6b5a', hindu: '#c98b3a', other: '#7a2e3a', none: '#c9b99a',
};

export const population: StatSection[] = [
    {
      title: 'Census',
      stats: [
        shared['Population'],
        shared['Births minus deaths'],
        shared['Net migration'],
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
        { label: 'Minimum wage', value: '€14.81 / hour', year: '2026', confidence: 'computed', note: '£12.71 an hour (National Living Wage, ages 21 and over, from 1 April 2026), converted at £0.858 per euro. Younger workers get lower rates.', source: GOV_NLW_2026 },
        { label: 'Monthly pay', value: '€4,516', year: '2025', confidence: 'computed', note: 'Average gross wage per full-time equivalent employee, £46,511 a year ÷ 12 (OECD, from national accounts), converted at £0.858 per euro (2025 average, World Bank). A mean, so most people earn less.', source: { name: 'OECD, Average annual wages per full-time equivalent employee, 2025 (datasets/oecd-average-wages copy)', url: 'https://github.com/datasets/oecd-average-wages' } },
        { label: 'At risk of poverty', value: '16%', year: '2025', confidence: 'official', note: 'Share of people below 60% of median income before housing costs, in the year to March 2025 (up from 15%). After housing costs it is 20%. Unlike the EU, the UK is not covered by EU-SILC.', source: DWP_HBAI_2025 },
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
        "The UK has no single annual count of citizenship: ONS dropped its nationality survey tables in 2022. The bar uses country of birth (ONS, mid-2024, provisional), which is the closest regular measure, and the born-abroad count comes from the same release. The census records ethnic group too: in 2021 White British was 76% of the population of England and Wales, Asian 8.6% and Black 3.7%.",
      bars: [
        {
          title: 'Residents by citizenship',
          year: '2024',
          confidence: 'computed',
          source: ONS_LTIM_2025,
          note: 'Shown by country of birth, not citizenship: 13.1 million UK residents were born abroad on 30 June 2024: 3.87 million in the EU and other European countries (EU+) and 9.24 million elsewhere. Shares of a population of 69.3 million.',
          segments: [
            { label: 'Born in the UK', value: 81.1, color: '#2f6b5a' },
            { label: 'Born in EU+', value: 5.6, color: '#d9b23d' },
            { label: 'Born outside EU+', value: 13.3, color: '#a8a27a' },
          ],
        },
        {
          title: 'Religion',
          year: '2020',
          confidence: 'estimate',
          pie: true,
          source: PEW_2020,
          note: 'Pew estimate for 2020. Other religions: Buddhist 0.5%, Jewish 0.4%, others 1.5% (rounded to 2.3% here so the total is 100). The 2021 census in England and Wales found Christian 46.2%, no religion 37.2%, Muslim 6.5%, Hindu 1.7%, with 6% not answering.',
          segments: [
            { label: 'Christian', value: 49.4, color: RELIGION_COLORS.christian, icon: 'christian' },
            { label: 'Muslim', value: 6.4, color: RELIGION_COLORS.muslim, icon: 'muslim' },
            { label: 'Hindu', value: 1.7, color: RELIGION_COLORS.hindu, icon: 'hindu' },
            { label: 'Other religions', value: 2.3, color: RELIGION_COLORS.other, icon: 'other' },
            { label: 'No religion', value: 40.2, color: RELIGION_COLORS.none, icon: 'none' },
          ],
        },
      ],
      stats: [
        { label: 'Foreign residents', value: '9.6%', year: '2021', confidence: 'official', note: 'Share of residents with a non-UK nationality in the 2021/22 censuses. For England and Wales the Migration Observatory estimates 14.4% in 2024, up from 11.5% in 2021, after the post-Brexit surge in arrivals.', source: MIGOBS },
        { label: 'Born abroad', value: '13.1 M (19%)', year: '2024', confidence: 'official', note: 'Provisional ONS estimate for 30 June 2024; 70% were born outside the EU. The 2021/22 censuses counted 10.7 million (16%).', source: MIGOBS },
        { label: 'Largest foreign group', value: 'India-born, 9% of migrants', year: '2021', confidence: 'official', note: 'By country of birth in the 2021/22 censuses: India 9%, Poland 8%, Pakistan 6%, Romania 5%, Ireland 4% of all foreign-born residents, together about a third. The list below follows the same ranking.', source: MIGOBS },
      ],
      items: [
        { name: 'India', detail: 'About 9% of the foreign-born (2021/22 census)' },
        { name: 'Poland', detail: 'About 8% of the foreign-born (2021/22 census)' },
        { name: 'Pakistan', detail: 'About 6% of the foreign-born (2021/22 census)' },
        { name: 'Romania', detail: 'About 5% of the foreign-born (2021/22 census)' },
        { name: 'Ireland', detail: 'About 4% of the foreign-born (2021/22 census)' },
      ],
    },
  ];
