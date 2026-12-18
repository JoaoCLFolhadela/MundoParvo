import type { StatSection, Source } from '../../types';

const CSO_PME_2026: Source = {
  name: 'CSO, Population and Migration Estimates April 2026',
  url: 'https://www-cloud.cso.ie/en/releasesandpublications/ep/p-pme/populationandmigrationestimatesapril2026/keyfindings/',
};
const FACTBOOK: Source = {
  name: 'CIA World Factbook, Ireland (final edition, Jan 2026)',
  url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/ei.json',
};
const UNDP_HDI: Source = {
  name: 'UNDP Human Development Report, via Our World in Data',
  url: 'https://ourworldindata.org/grapher/human-development-index',
};
const WB_LIFE: Source = {
  name: 'World Bank (SP.DYN.LE00.IN)',
  url: 'https://data.worldbank.org/indicator/SP.DYN.LE00.IN?locations=IE',
};
const IBEC_MIN_WAGE: Source = {
  name: 'Ibec, National Minimum Wage 2026',
  url: 'https://www.ibec.ie/employer-hub/latest-hr-and-ir-news/news/2025/12/22/national-minimum-wage-increases-to-14-euro-15-cent-per-hour-from-january-1-2026',
};
const CSO_EARNINGS: Source = {
  name: 'CSO, Earnings and Labour Costs Q4 2025, via Irish Examiner',
  url: 'https://www.irishexaminer.com/business/economy/arid-41799242.html',
};
const CSO_SILC_2025: Source = {
  name: 'CSO, Survey on Income and Living Conditions 2025',
  url: 'https://www.cso.ie/en/releasesandpublications/ep/p-silc/surveyonincomeandlivingconditionssilc2025/keyfindings',
};
const CSO_CENSUS_2022: Source = {
  name: 'CSO, Census 2022 Summary Results: Migration and Diversity',
  url: 'https://www.cso.ie/en/releasesandpublications/ep/p-cpsr/censusofpopulation2022-summaryresults/migrationanddiversity/',
};
const CSO_CITIZENSHIP_2022: Source = {
  name: 'CSO, Census 2022 Profile 5: citizenship',
  url: 'https://www.cso.ie/en/releasesandpublications/ep/p-cpp5/censusofpopulation2022profile5-diversitymigrationethnicityirishtravellersreligion/citizenship/',
};
const WIKI_RELIGION: Source = {
  name: 'CSO Census 2022 religion results, as summarised on Wikipedia: Republic of Ireland',
  url: 'https://en.wikipedia.org/wiki/Republic_of_Ireland',
};

const RELIGION_COLORS = {
  catholic: '#7a2e3a', protestant: '#4f6b7a', christian: '#a8a27a',
  other: '#c98b3a', none: '#c9b99a', unstated: '#8a8a7a',
};

export const population: StatSection[] = [
  {
    title: 'Census',
    stats: [
      { label: 'Population', indicator: 'population', value: '5,525,600', year: '2026', confidence: 'official', note: 'April 2026 estimate, up 66,900 (+1.2%) in a year. The 2022 census counted 5,149,139.', source: CSO_PME_2026 },
      { label: 'Births minus deaths', value: '+18,800', year: '2026', confidence: 'official', note: '54,300 births and 35,400 deaths in the year to April 2026. The under-15s fell below one million for the first time since 2014.', source: CSO_PME_2026 },
      { label: 'Net migration', value: '+48,100', year: '2026', confidence: 'official', note: '110,600 arrived and 62,500 left; down from +59,700 a year earlier. Net migration, not births, drives growth.', source: CSO_PME_2026 },
      { label: 'Median age', value: '40.5 years', year: '2025', confidence: 'estimate', note: 'Half the people are older. Factbook estimate; among the youngest in the EU.', source: FACTBOOK },
      { label: 'Aged 65 and over', value: '16.1%', year: '2026', confidence: 'official', note: '891,100 people, April 2026.', source: CSO_PME_2026 },
    ],
    bars: [
      {
        title: 'Age structure',
        year: '2026',
        confidence: 'computed',
        source: CSO_PME_2026,
        note: 'April 2026: 992,400 aged 0–14 and 891,100 aged 65+ of 5,525,600; 15–64 is the remainder (computed).',
        segments: [
          { label: 'Under 15', value: 18.0, color: '#7da64a' },
          { label: '15–64', value: 65.9, color: '#c98b3a' },
          { label: '65+', value: 16.1, color: '#8c3b2e' },
        ],
      },
    ],
  },
  {
    title: 'Standard of living',
    // Overall tier medallion (HDI × 100) leads the section
    livingTier: true,
    stats: [
      { label: 'Human Development Index', indicator: 'hdi', value: '0.956', year: '2025', confidence: 'official', note: 'Very high (UNDP).', source: UNDP_HDI },
      { label: 'Life expectancy at birth', indicator: 'lifeExpectancy', value: '83.0 years', year: '2024', confidence: 'official', note: 'Both sexes combined; the Factbook gives 80.3 for men and 83.9 for women (2024 estimate).', source: WB_LIFE },
      { label: 'Minimum wage', value: '€14.15 / hour', year: '2026', confidence: 'official', note: 'About €2,391 a month for a 39-hour week (×39 h ×52 ÷ 12). A 2027 rate of €14.94 has been reported.', source: IBEC_MIN_WAGE },
      { label: 'Avg. monthly pay', value: '€4,385', year: '2025', confidence: 'computed', note: 'Gross average for all employees in Q4 2025: €1,011.88 a week × 52 ÷ 12. Hourly earnings were €31.22.', source: CSO_EARNINGS },
      { label: 'At risk of poverty', value: '12.6%', year: '2025', confidence: 'official', note: 'Up from 11.7%. The line is €19,060 a year (€1,588 a month) for one adult, 60% of median income.', source: CSO_SILC_2025 },
    ],
  },
  {
    title: 'Peoples',
    intro:
      'Ireland’s census asks about citizenship, birthplace and ethnic or cultural background. The bar and counts use the April 2022 census, the latest full count; the 2027 census will update them. Irish Travellers are recognised as an ethnic minority since 2017.',
    bars: [
      {
        title: 'Residents by citizenship',
        year: '2022',
        confidence: 'computed',
        source: CSO_CITIZENSHIP_2022,
        note: 'Share of the 5,149,139 people counted in April 2022. Non-Irish citizens: 631,785 (12.3%), of whom other EU 312,909 and UK 83,347; the rest (235,529) from the rest of the world. Irish citizens include dual citizens.',
        segments: [
          { label: 'Irish', value: 87.7, color: '#2f6b5a' },
          { label: 'Other EU', value: 6.1, color: '#d9b23d' },
          { label: 'UK', value: 1.6, color: '#4f6b7a' },
          { label: 'Rest of world', value: 4.6, color: '#a8a27a' },
        ],
      },
      {
        title: 'Religion',
        year: '2022',
        confidence: 'official',
        pie: true,
        source: WIKI_RELIGION,
        note: 'Census 2022. Catholic 3,515,861; Church of Ireland 124,749; Orthodox 100,165; Muslim 81,930; Hindu 33,043; no religion 736,210. Other religions here include Muslim and Hindu; other Christian includes Orthodox. Church attendance is far lower than affiliation.',
        segments: [
          { label: 'Catholic', value: 69.1, color: RELIGION_COLORS.catholic, icon: 'catholic' },
          { label: 'Church of Ireland', value: 2.5, color: RELIGION_COLORS.protestant, icon: 'protestant' },
          { label: 'Other Christian', value: 4.1, color: RELIGION_COLORS.christian, icon: 'christian' },
          { label: 'Other religions', value: 3.1, color: RELIGION_COLORS.other, icon: 'other' },
          { label: 'No religion', value: 14.5, color: RELIGION_COLORS.none, icon: 'none' },
          { label: 'Not stated', value: 6.7, color: RELIGION_COLORS.unstated },
        ],
      },
    ],
    stats: [
      { label: 'Foreign residents', value: '631,785 (12.3%)', year: '2022', confidence: 'official', note: 'Non-Irish citizens counted in the April 2022 census, up from 11% in 2016. Another 18,566 Ukrainians were present on census night but not counted as usual residents.', source: CSO_CITIZENSHIP_2022 },
      { label: 'Born abroad', value: '1,017,437 (20%)', year: '2022', confidence: 'official', note: 'People usually resident who were born outside Ireland, including returning Irish and those born in Northern Ireland and Britain.', source: CSO_CENSUS_2022 },
      { label: 'Largest foreign group', value: 'Polish, 15% of foreigners', year: '2022', confidence: 'official', note: 'About 95,000 people by that share (15% of 631,785); the CSO gives the share, not an exact count. The UK follows with 83,347.', source: CSO_CENSUS_2022 },
    ],
    items: [
      { name: 'Poland', detail: '15% of non-Irish citizens (Census 2022)' },
      { name: 'United Kingdom', detail: '83,347 citizens, 13% (Census 2022)' },
      { name: 'India', detail: '7% of non-Irish citizens (Census 2022)' },
      { name: 'Romania', detail: '7% of non-Irish citizens (Census 2022)' },
      { name: 'Lithuania', detail: '5% of non-Irish citizens (Census 2022)' },
    ],
  },
];
