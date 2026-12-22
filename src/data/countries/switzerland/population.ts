import type { StatSection, Source } from '../../types';
import { shared } from './shared';

const EUROSTAT_BALANCE_2025: Source = {
  name: 'Eurostat, demographic balance 2025 (demo_gind)',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/demo_gind/default/table',
};
const EUROSTAT_AGE_2025: Source = {
  name: 'Eurostat, population structure indicators (demo_pjanind), 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/demo_pjanind/default/table',
};
const EUROSTAT_POVERTY_2024: Source = {
  name: 'Eurostat, at-risk-of-poverty rate (tessi010), 2024',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/tessi010/default/table',
};
const EUROSTAT_CITIZENSHIP_2025: Source = {
  name: 'Eurostat, residents by citizenship and birthplace (migr_pop1ctz, migr_pop3ctb)',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/migr_pop1ctz/default/table',
};
const FSO_NET_MIGRATION_2025: Source = {
  name: 'Federal Statistical Office via Swissinfo (2026)',
  url: 'https://www.swissinfo.ch/eng/various/net-immigration-to-switzerland-declined-10-5-in-2025/90974969',
};
const FSO_WAGES_2024: Source = {
  name: 'Federal Statistical Office, Swiss Earnings Structure Survey 2024 (25 Nov 2025)',
  url: 'https://www.admin.ch/en/newnsb/CzozNgBTCJOrNyvwsItyp',
};
const FSO_RELIGION_2024: Source = {
  name: 'Federal Statistical Office survey 2024, via Wikipedia: Religion in Switzerland',
  url: 'https://en.wikipedia.org/wiki/Religion_in_Switzerland',
};
const FSO_WAGES: Source = {
  name: 'Federal Statistical Office, Swiss wage structure survey 2022, via Wikipedia',
  url: 'https://en.wikipedia.org/wiki/Economy_of_Switzerland',
};

const RELIGION_COLORS = {
  catholic: '#7a2e3a', protestant: '#4f6b7a', christian: '#a8a27a',
  muslim: '#2f6b5a', other: '#c98b3a', none: '#c9b99a',
};

export const population: StatSection[] = [
  {
    title: 'Census',
    stats: [
      { ...shared['Population'] },
      {
        label: 'Births minus deaths', value: '+6,249', year: '2025', confidence: 'official',
        note: '78,153 births minus 71,904 deaths.',
        source: EUROSTAT_BALANCE_2025,
      },
      {
        label: 'Net migration', value: '+67,010', year: '2025', confidence: 'official',
        note: 'Migration drives population growth. The Federal Statistical Office counts net immigration of foreign residents alone at 74,675, down 10.5%.',
        source: EUROSTAT_BALANCE_2025,
      },
      {
        label: 'Median age', value: '42.9 years', year: '2025', confidence: 'official',
        note: 'Half the people are older.',
        source: EUROSTAT_AGE_2025,
      },
    ],
    bars: [
      {
        title: 'Age structure',
        year: '2025',
        confidence: 'computed',
        source: EUROSTAT_AGE_2025,
        note: '15–64 is 100% − 14.8% (under 15) − 19.5% (65+). For the first time there are more people aged 65 and over than under 20 (FSO, 2025).',
        segments: [
          { label: 'Under 15', value: 14.8, color: '#7da64a' },
          { label: '15–64', value: 65.7, color: '#c98b3a' },
          { label: '65+', value: 19.5, color: '#8c3b2e' },
        ],
      },
    ],
  },
  {
    title: 'Standard of living',
    // Overall tier medallion (HDI × 100) leads the section
    livingTier: true,
    stats: [
      { ...shared['Human Development Index'], note: 'Very high; 3rd in the world (UNDP HDR 2026).' },
      { ...shared['Life expectancy'], note: 'Among the longest in the world.' },
      {
        label: 'Minimum wage', value: 'None nationwide', year: '2026', confidence: 'official',
        note: 'Voters rejected a national minimum of CHF 22 an hour in 2014 (76.3% against). Pay floors come from collective agreements and a few cantons (Geneva CHF 23 an hour from 2021, indexed since; also Neuchâtel, Jura, Ticino and Basel-Stadt).',
        source: FSO_WAGES,
      },
      {
        label: 'Monthly pay', value: '€7,374', year: '2024', confidence: 'computed',
        note: 'Median gross monthly pay of CHF 7,024 (full-time equivalent), converted at CHF 0.9526 per euro (2024 average, Eurostat). Median, not mean.',
        source: FSO_WAGES_2024,
      },
      {
        label: 'At risk of poverty', value: '16.2%', year: '2024', confidence: 'official',
        note: 'After social transfers, below 60% of median income (EU definition).',
        source: EUROSTAT_POVERTY_2024,
      },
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
      'Switzerland has no ethnic census. Residents are counted by citizenship and birthplace, and naturalised citizens count as Swiss. Four national languages, not four peoples: German, French, Italian and Romansh regions.',
    bars: [
      {
        title: 'Residents by citizenship',
        year: '2025',
        confidence: 'computed',
        source: EUROSTAT_CITIZENSHIP_2025,
        note: 'Share of residents on 1 January 2025: Swiss 6,571,141; EU citizens 1,556,464; non-EU 920,762 (stateless and unknown, 2,662, are left out). Naturalised citizens count as Swiss.',
        segments: [
          { label: 'Swiss', value: 72.6, color: '#2f6b5a' },
          { label: 'EU', value: 17.2, color: '#d9b23d' },
          { label: 'Non-EU', value: 10.2, color: '#a8a27a' },
        ],
      },
      {
        title: 'Religion',
        year: '2024',
        confidence: 'estimate',
        pie: true,
        source: FSO_RELIGION_2024,
        note: 'Federal Statistical Office survey of residents aged 15 and over. Unknown 0.9% is left out and the others are scaled to 100%: other religions include Hindu, Buddhist and Jewish. Read through Wikipedia.',
        segments: [
          { label: 'Catholic', value: 30.3, color: RELIGION_COLORS.catholic, icon: 'catholic' },
          { label: 'Protestant', value: 18.9, color: RELIGION_COLORS.protestant, icon: 'protestant' },
          { label: 'Other Christian', value: 6.1, color: RELIGION_COLORS.christian, icon: 'christian' },
          { label: 'Muslim', value: 6.1, color: RELIGION_COLORS.muslim, icon: 'muslim' },
          { label: 'Other religions', value: 1.5, color: RELIGION_COLORS.other, icon: 'other' },
          { label: 'No religion', value: 37.1, color: RELIGION_COLORS.none, icon: 'none' },
        ],
      },
    ],
    stats: [
      {
        label: 'Foreign residents', value: '2.5 M (27.4%)', year: '2025', confidence: 'official',
        note: '2,477,226 people with a foreign passport on 1 January 2025 (stateless excluded); 63% are EU citizens.',
        source: EUROSTAT_CITIZENSHIP_2025,
      },
      {
        label: 'Born abroad', value: '2.9 M (31.7%)', year: '2025', confidence: 'official',
        note: '2,870,124 of 9,051,029 residents on 1 January 2025, Swiss citizens born abroad included.',
        source: EUROSTAT_CITIZENSHIP_2025,
      },
      {
        label: 'Largest foreign group', value: 'Italian, 350,958', year: '2025', confidence: 'official',
        note: 'EU/EFTA nationals at the end of 2025 (FSO): Italians 350,958, Germans 338,584, Portuguese 264,341, French 181,501. Fifth place, Kosovo, is the end-2023 FSO count (115,302, via IamExpat), the latest checked.',
        source: FSO_NET_MIGRATION_2025,
      },
    ],
    items: [
      { name: 'Italy', detail: '350,958 residents (end 2025)' },
      { name: 'Germany', detail: '338,584 residents (end 2025)' },
      { name: 'Portugal', detail: '264,341 residents (end 2025)' },
      { name: 'France', detail: '181,501 residents (end 2025)' },
      { name: 'Kosovo', detail: '115,302 residents (end 2023, latest checked)' },
    ],
  },
];
