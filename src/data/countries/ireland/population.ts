import type { StatSection, Source } from '../../types';
import { shared } from './shared';

const CSO_PME_2026: Source = {
  name: 'CSO, Population and Migration Estimates April 2026',
  url: 'https://www-cloud.cso.ie/en/releasesandpublications/ep/p-pme/populationandmigrationestimatesapril2026/keyfindings/',
};
const UNDP_HDI: Source = {
  name: 'UNDP Human Development Report, via Our World in Data',
  url: 'https://ourworldindata.org/grapher/human-development-index',
};
const WB_LIFE: Source = {
  name: 'World Bank (SP.DYN.LE00.IN)',
  url: 'https://data.worldbank.org/indicator/SP.DYN.LE00.IN?locations=IE',
};
const EUROSTAT_AGE_2025: Source = {
  name: 'Eurostat, population structure indicators (demo_pjanind), 1 January 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/demo_pjanind/default/table',
};
const EUROSTAT_CITIZENSHIP_2025: Source = {
  name: 'Eurostat, population by citizenship (migr_pop1ctz), 1 January 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/migr_pop1ctz/default/table',
};
const EUROSTAT_BIRTH_2025: Source = {
  name: 'Eurostat, population by country of birth (migr_pop3ctb), 1 January 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/migr_pop3ctb/default/table',
};
const IBEC_MIN_WAGE: Source = {
  name: 'Ibec, National Minimum Wage 2026',
  url: 'https://www.ibec.ie/employer-hub/latest-hr-and-ir-news/news/2025/12/22/national-minimum-wage-increases-to-14-euro-15-cent-per-hour-from-january-1-2026',
};
const CSO_SILC_2025: Source = {
  name: 'CSO, Survey on Income and Living Conditions 2025',
  url: 'https://www.cso.ie/en/releasesandpublications/ep/p-silc/surveyonincomeandlivingconditionssilc2025/keyfindings',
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
      { ...shared['Population'], note: 'World Bank figure for mid-2025. The CSO estimate for April 2026 is 5,525,600, up 66,900 (+1.2%) in a year. The 2022 census counted 5,149,139.' },
      { label: 'Births minus deaths', value: '+18,800', year: '2026', confidence: 'official', note: '54,300 births and 35,400 deaths in the year to April 2026. The under-15s fell below one million for the first time since 2014.', source: CSO_PME_2026 },
      { label: 'Net migration', value: '+48,100', year: '2026', confidence: 'official', note: '110,600 arrived and 62,500 left; down from +59,700 a year earlier. Net migration, not births, drives growth.', source: CSO_PME_2026 },
      { label: 'Median age', value: '39.6 years', year: '2025', confidence: 'official', note: 'Half the people are older. Among the youngest in the EU.', source: EUROSTAT_AGE_2025 },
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
      { label: 'Life expectancy', indicator: 'lifeExpectancy', value: '83.0 years', year: '2024', confidence: 'official', note: 'Both sexes combined; the Factbook gives 80.3 for men and 83.9 for women (2024 estimate).', source: WB_LIFE },
      { label: 'Minimum wage', value: '€14.15 / hour', year: '2026', confidence: 'official', note: 'About €2,391 a month for a 39-hour week (×39 h ×52 ÷ 12). A 2027 rate of €14.94 has been reported.', source: IBEC_MIN_WAGE },
      { label: 'Monthly pay', value: '€5,366', year: '2025', confidence: 'computed', note: 'Average gross salary per full-time worker, €64,387 a year ÷ 12 (Eurostat). A mean, so most people earn less. The same measure for every EU country.', source: { name: 'Eurostat, average full-time adjusted salary (nama_10_fte)', url: 'https://ec.europa.eu/eurostat/databrowser/view/nama_10_fte/default/table' } },
      { label: 'At risk of poverty', value: '12.6%', year: '2025', confidence: 'official', note: 'Up from 11.7%. The line is €19,060 a year (€1,588 a month) for one adult, 60% of median income.', source: CSO_SILC_2025 },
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
      'Ireland’s census asks about citizenship, birthplace and ethnic or cultural background. The religion bar uses the April 2022 census, the latest full count. Citizenship and birthplace use Eurostat figures for 1 January 2025. Irish Travellers are recognised as an ethnic minority since 2017.',
    bars: [
      {
        title: 'Residents by citizenship',
        year: '2025',
        confidence: 'computed',
        source: EUROSTAT_CITIZENSHIP_2025,
        note: 'Share of residents on 1 January 2025: 4,565,956 Irish, 366,693 other EU, 91,315 UK and 416,314 others (including stateless). Irish citizens include dual citizens.',
        segments: [
          { label: 'Irish', value: 83.9, color: '#2f6b5a' },
          { label: 'Other EU', value: 6.7, color: '#d9b23d' },
          { label: 'UK', value: 1.7, color: '#4f6b7a' },
          { label: 'Rest of world', value: 7.7, color: '#a8a27a' },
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
      { label: 'Foreign residents', value: '874,322 (16.1%)', year: '2025', confidence: 'official', note: 'People without Irish citizenship, including stateless people, on 1 January 2025. The April 2022 census counted 631,785 (12.3%).', source: EUROSTAT_CITIZENSHIP_2025 },
      { label: 'Born abroad', value: '1,267,144 (23.3%)', year: '2025', confidence: 'official', note: 'People born outside Ireland on 1 January 2025, including returning Irish and those born in Northern Ireland and Britain.', source: EUROSTAT_BIRTH_2025 },
      { label: 'Largest foreign group', value: 'Poles, 103,748', year: '2025', confidence: 'official', note: 'Polish citizens, ahead of British (91,315) and Ukrainian (86,521) citizens.', source: EUROSTAT_CITIZENSHIP_2025 },
    ],
    items: [
      { name: 'Poland', detail: '103,748 residents (Eurostat, 2025)' },
      { name: 'United Kingdom', detail: '91,315 residents (Eurostat, 2025)' },
      { name: 'Ukraine', detail: '86,521 residents (Eurostat, 2025)' },
      { name: 'India', detail: '70,011 residents (Eurostat, 2025)' },
      { name: 'Romania', detail: '47,979 residents (Eurostat, 2025)' },
    ],
  },
];
