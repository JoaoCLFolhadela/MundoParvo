import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const EUROSTAT_CITIZENSHIP_2025: Source = {
  name: 'Eurostat, population by citizenship (migr_pop1ctz), 1 January 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/migr_pop1ctz/default/table',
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
      shared['Population'],
      { ...shared['Births minus deaths'], note: 'The under-15s fell below one million for the first time since 2014.' },
      { ...shared['Net migration'], note: 'Net migration, not births, drives growth.' },
      { ...shared['Median age'], note: 'Half the people are older. Among the youngest in the EU.' },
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
      { ...shared['Human Development Index'], note: 'Very high (UNDP).' },
      { ...shared['Life expectancy'], note: 'Both sexes combined.' },
      { ...shared['Minimum wage'], note: 'About €2,391 a month for a 39-hour week (×39 h ×52 ÷ 12). A 2027 rate of €14.94 has been reported.' },
      { label: 'Monthly pay', value: '€5,366', year: '2025', confidence: 'computed', note: 'Average gross salary per full-time worker, €64,387 a year ÷ 12 (Eurostat). A mean, so most people earn less. The same measure for every EU country.', source: { name: 'Eurostat, average full-time adjusted salary (nama_10_fte)', url: 'https://ec.europa.eu/eurostat/databrowser/view/nama_10_fte/default/table' } },
      { ...shared['At risk of poverty'], note: 'The line is €19,060 a year (€1,588 a month) for one adult, 60% of median income.' },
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
      { ...shared['Born abroad'], note: 'People born outside Ireland on 1 January 2025, including returning Irish and those born in Northern Ireland and Britain.' },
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
