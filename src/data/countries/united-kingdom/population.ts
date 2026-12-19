import type { StatSection, Source } from '../../types';

const ONS_MIDYEAR_2025: Source = {
  name: 'ONS, population estimates for the UK, mid-2025 (Oct 2026)',
  url: 'https://www.ons.gov.uk/peoplepopulationandcommunity/populationandmigration/populationestimates/bulletins/annualmidyearpopulationestimates/mid2025',
};
const ONS_LTIM_2025: Source = {
  name: 'ONS, long-term international migration, provisional: year ending December 2025',
  url: 'https://www.ons.gov.uk/peoplepopulationandcommunity/populationandmigration/internationalmigration/bulletins/longterminternationalmigrationprovisional/yearendingdecember2025',
};
const WB_AGE: Source = {
  name: 'World Bank, World Development Indicators (population by age group)',
  url: 'https://data.worldbank.org/indicator/SP.POP.65UP.TO.ZS?locations=GB',
};
const UNDP_HDR_2026: Source = {
  name: 'UNDP Human Development Report 2026',
  url: 'https://hdr.undp.org/sites/default/files/2026_HDR/HDR26_Statistical_Annex_HDI_Table.pdf',
};
const ONS_LIFE_TABLES: Source = {
  name: 'ONS, National life tables, UK: 2022 to 2024',
  url: 'https://www.ons.gov.uk/peoplepopulationandcommunity/birthsdeathsandmarriages/lifeexpectancies/bulletins/nationallifetablesunitedkingdom/2022to2024',
};
const GOV_NLW_2026: Source = {
  name: 'GOV.UK, National Living Wage increases to £12.71 per hour',
  url: 'https://www.gov.uk/government/news/national-living-wage-increases-to-1271-per-hour',
};
const ONS_ASHE_2025: Source = {
  name: 'ONS, Annual Survey of Hours and Earnings 2025',
  url: 'https://www.ons.gov.uk/employmentandlabourmarket/peopleinwork/earningsandworkinghours/bulletins/annualsurveyofhoursandearnings/2025',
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
        { label: 'Population', indicator: 'population', value: '69,483,900', year: '2025', confidence: 'official', note: 'Mid-2025: England 58.83 M, Scotland 5.55 M, Wales 3.18 M, Northern Ireland 1.93 M. Up 227,700 (+0.33%), the slowest growth since mid-2020. A provisional mid-2026 figure is 69.56 M.', source: ONS_MIDYEAR_2025 },
        { label: 'Births minus deaths', value: '+4,900', year: '2025', confidence: 'official', note: 'Year to mid-2025: 652,400 births (the fewest in at least 43 years) minus 647,500 deaths. Provisional figures for the year to mid-2026 show deaths nearly equal to births again.', source: ONS_MIDYEAR_2025 },
        { label: 'Net migration', value: '+222,900', year: '2025', confidence: 'official', note: 'Year to mid-2025: 886,200 arrivals, 663,400 departures; down from +651,700 a year earlier. Provisional figures fall further: +171,000 in the year to December 2025 and +77,000 to June 2026.', source: ONS_MIDYEAR_2025 },
        { label: 'Median age', value: '40.9 years', year: '2025', confidence: 'official', note: 'Half the people are older. England 40.6, Wales 43.2, Scotland 43.1, Northern Ireland 40.6.', source: ONS_MIDYEAR_2025 },
        { label: 'Aged 65 and over', value: '19.7%', year: '2025', confidence: 'estimate', note: 'World Bank figure based on UN estimates. ONS gives 19.1% for England and 22.2% for Wales (mid-2025); it publishes no UK-wide share in the release.', source: WB_AGE },
      ],
      bars: [
        {
          title: 'Age structure',
          year: '2025',
          confidence: 'estimate',
          source: WB_AGE,
          note: 'World Bank figures based on UN estimates: ages 0–14 17.0%, 65 and over 19.7%; 15–64 is the remainder. ONS counts the under-16s as 17.9% in England and 16.5% in Wales.',
          segments: [
            { label: 'Under 15', value: 17.0, color: '#7da64a' },
            { label: '15–64', value: 63.3, color: '#c98b3a' },
            { label: '65+', value: 19.7, color: '#8c3b2e' },
          ],
        },
      ],
    },
    {
      title: 'Standard of living',
      // Overall tier medallion (HDI × 100) leads the section
      livingTier: true,
      stats: [
        { label: 'Human Development Index', indicator: 'hdi', value: '0.948', year: '2025', confidence: 'official', note: 'Very high (UNDP HDR 2026).', source: UNDP_HDR_2026 },
        { label: 'Life expectancy at birth', indicator: 'lifeExpectancy', value: '81.1 years', year: '2024', confidence: 'computed', note: '(79.1 men + 83.0 women) ÷ 2, period life expectancy 2022 to 2024; ONS gives no combined figure.', source: ONS_LIFE_TABLES },
        { label: 'Minimum wage', value: '€14.81 / hour', year: '2026', confidence: 'computed', note: '£12.71 an hour (National Living Wage, ages 21 and over, from 1 April 2026), converted at £0.858 per euro. Younger workers get lower rates.', source: GOV_NLW_2026 },
        { label: 'Avg. monthly pay', value: '€3,791', year: '2025', confidence: 'computed', note: 'Median gross pay of full-time employees: £39,039 a year ÷ 12 = £3,253 a month, converted at £0.858 per euro. The median is lower than a true average.', source: ONS_ASHE_2025 },
        { label: 'At risk of poverty', value: '16%', year: '2025', confidence: 'official', note: 'Share of people below 60% of median income before housing costs, in the year to March 2025 (up from 15%). After housing costs it is 20%. Unlike the EU, the UK is not covered by EU-SILC.', source: DWP_HBAI_2025 },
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
