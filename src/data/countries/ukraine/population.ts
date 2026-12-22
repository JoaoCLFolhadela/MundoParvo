import type { StatSection, Source } from '../../types';
import { shared } from './shared';

const WB_AGE: Source = {
  name: 'World Bank (SP.POP.0014.TO.ZS, SP.POP.65UP.TO.ZS), UN population estimates, 2025',
  url: 'https://data.worldbank.org/indicator/SP.POP.0014.TO.ZS?locations=UA',
};
const FACTBOOK: Source = {
  name: 'CIA World Factbook (final edition, Jan 2026): Ukraine',
  url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/up.json',
};
const OPENDATABOT: Source = {
  name: 'Opendatabot, birth and death registrations 2025 (Ministry of Justice registers)',
  url: 'https://opendatabot.ua/en/analytics/birth-death-2025-12',
};
const EU_PROTECTION: Source = {
  name: 'Brussels Times, citing Eurostat: Ukraine war refugees in Europe, 31 July 2026',
  url: 'https://www.brusselstimes.com/2312031/ukraine-war-refugees-in-europe-rise-to-4-43-million-germany-hosts-most',
};
const UNN_PAY: Source = {
  name: 'UNN, citing the State Statistics Service: average salary in Ukraine, April 2026',
  url: 'https://unn.ua/en/news/average-salary-in-ukraine-how-incomes-changed-in-2026',
};
const SLOVOIDILO_PAY: Source = {
  name: 'Slovo i Dilo, citing the State Statistics Service: average salary, October 2026',
  url: 'https://ru.slovoidilo.ua/2026/11/30/novost/obshhestvo/gosstat-nazval-srednyuyu-zarplatu-shtatnogo-rabotnika-oktyabr',
};
const WB_POVERTY: Source = {
  name: 'World Bank, Listening to Ukraine survey (spring 2026 update), as reported by UA.NEWS',
  url: 'https://ua.news/en/ukraine/riven-bidnosti-v-ukrayini-zris-do-41-6-svitovii-bank',
};
const UN_STOCK: Source = {
  name: 'UN DESA International Migrant Stock 2024, via PopulationPyramid.net',
  url: 'https://www.populationpyramid.net/immigration-statistics/en/ukraine/2024/',
};
const RAZUMKOV: Source = {
  name: 'Razumkov Centre: religion and church survey 2025 (government-controlled areas)',
  url: 'https://razumkov.org.ua/images/2026/03/01/2025-Religion-ENGL.pdf',
};

export const population: StatSection[] = [
  {
    title: 'Census',
    intro:
      'Ukraine has not held a census since 2001 (48.2 million people, including Crimea). All current figures are modelled estimates, and war displacement, occupation and emigration make them uncertain.',
    stats: [
      {
        ...shared['Population'],
        confidence: 'estimate',
        note: 'World Bank figure based on UN estimates for the whole country within its 1991 borders. Ukrainian demographers give far lower numbers for the people actually living in the areas Kyiv controls: the Ptukha Institute’s director put it at 28.5 million in mid-2026, down from 29 million in July 2026. Millions live abroad (4.43 million under EU temporary protection in July 2026).',
      },
      {
        label: 'Births minus deaths',
        value: '−316,518',
        year: '2025',
        confidence: 'computed',
        note: '168,778 births and 485,296 deaths registered in 2025: roughly three deaths for each birth. Registrations cover Ukrainian-controlled territory only.',
        source: OPENDATABOT,
      },
      {
        label: 'Net migration',
        value: 'Net outflow, not counted',
        year: '2026',
        confidence: 'estimate',
        note: 'No official net figure exists. Eurostat counts 4.43 million Ukrainian citizens under EU temporary protection on 31 July 2026 (Germany 1.29 million, Poland 0.95 million, Czechia 0.40 million). The UN model behind the World Bank series shows +1.70 million for 2025, a sign that does not match the displacement reports and is not used here.',
        source: EU_PROTECTION,
      },
      {
        label: 'Median age',
        value: '44.6 years',
        year: '2025',
        confidence: 'estimate',
        note: 'Half the people are older. Men 41.4, women 49.2: the war has widened the gap. Factbook estimate.',
        source: FACTBOOK,
      },
    ],
    bars: [
      {
        title: 'Age structure',
        year: '2025',
        confidence: 'estimate',
        source: WB_AGE,
        note: 'UN-based estimate, before war losses and displacement of women, children and older people are fully counted. Ages 15–64 are what is left after under-15s (13.7%) and 65+ (19.0%).',
        segments: [
          { label: 'Under 15', value: 13.7, color: '#7da64a' },
          { label: '15–64', value: 67.3, color: '#c98b3a' },
          { label: '65+', value: 19.0, color: '#8c3b2e' },
        ],
      },
    ],
  },
  {
    title: 'Standard of living',
    livingTier: true,
    stats: [
      { ...shared['Human Development Index'], note: 'UNDP index. Scores fell after 2022 and are partly modelled.' },
      { ...shared['Life expectancy'], note: 'Modelled for the whole country; war deaths, frontline conditions and displacement make this uncertain.' },
      {
        label: 'Minimum wage',
        value: '€184 / month',
        year: '2026',
        confidence: 'official',
        note: '₴8,647 a month (₴52 an hour) from 1 January 2026 under the 2026 State Budget Law, converted at ₴47.1 per euro (2025 average; the hryvnia has since lost value).',
        source: UNN_PAY,
      },
      {
        label: 'Monthly pay',
        value: '€711',
        year: '2026',
        confidence: 'official',
        note: 'Average nominal salary of a full-time employee, ₴33,502 in October 2026 (State Statistics Service), at ₴47.1 per euro. Excludes occupied territories and the military.',
        source: SLOVOIDILO_PAY,
      },
      {
        label: 'At risk of poverty',
        value: '41.6%',
        year: '2025',
        confidence: 'estimate',
        note: 'Share of people living below the poverty line in the World Bank’s Listening to Ukraine phone surveys, up from 37% a year earlier. The survey’s line is not the EU 60%-of-median standard and results are not directly comparable. The official pre-war national rate was 23.2% (2020).',
        source: WB_POVERTY,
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
      'Ukraine publishes no citizenship split and no census since 2001. The bar shows the 2001 census by self-declared nationality (the census asked nationality, meaning ethnic belonging, not citizenship). The foreign-resident counts are small: most foreign-born people are Soviet-era migrants who stayed after 1991. Russian and Ukrainian are both widely spoken, and national identity has strengthened since 2014.',
    bars: [
      {
        title: 'Residents by citizenship',
        year: '2001',
        confidence: 'estimate',
        source: FACTBOOK,
        note: 'Census of 2001 (the latest), by nationality: Ukrainian 77.8%, Russian 17.3%, Belarusian 0.6%, Moldovan 0.5%, Crimean Tatar 0.5%, Bulgarian 0.4%, Hungarian 0.3%, Romanian 0.3%, Polish 0.3%, Jewish 0.2%, others 1.8%. Covers Crimea and the occupied east as then counted. Many Russians have since left or changed declared identity.',
        segments: [
          { label: 'Ukrainian', value: 77.8, color: '#2f6b8a' },
          { label: 'Russian', value: 17.3, color: '#8c3b2e' },
          { label: 'Other groups', value: 4.9, color: '#c9b99a' },
        ],
      },
      {
        title: 'Religion',
        year: '2025',
        confidence: 'estimate',
        pie: true,
        source: RAZUMKOV,
        note: 'Razumkov Centre survey in government-controlled areas. Orthodox Church of Ukraine (autocephalous since 2019) 42%, Orthodox with no church named 10%, Moscow-linked Ukrainian Orthodox Church 5%, Greek Catholic 12%, Roman Catholic 1%, Protestant 3%, "just Christian" 10%, no religion 15.5%. Muslims (Crimean Tatars) and Jews are under 1% each and too few to analyse; the remaining 1.5% are other or no answer.',
        segments: [
          { label: 'Orthodox (OCU)', value: 42, color: '#2f6b8a', icon: 'christian' },
          { label: 'Orthodox, church not named', value: 10, color: '#6f98b0', icon: 'christian' },
          { label: 'Orthodox (Moscow-linked UOC)', value: 5, color: '#4f6b7a', icon: 'christian' },
          { label: 'Greek & Roman Catholic', value: 13, color: '#7a2e3a', icon: 'catholic' },
          { label: 'Protestant', value: 3, color: '#a8a27a', icon: 'protestant' },
          { label: 'Just Christian', value: 10, color: '#c98b3a', icon: 'christian' },
          { label: 'No religion', value: 15.5, color: '#c9b99a', icon: 'none' },
          { label: 'Other or no answer', value: 1.5, color: '#9a7f6a', icon: 'other' },
        ],
      },
    ],
    stats: [
      {
        label: 'Foreign residents',
        value: '48,000 temporary residents',
        year: '2026',
        confidence: 'estimate',
        note: 'Foreigners living on temporary permits, down from nearly 189,000 before the full-scale invasion (State Migration Service via Komersant). Holders of permanent residence are counted separately and not totalled here.',
        source: { name: 'Komersant: labour migration during the war', url: 'https://komersant.ua/en/trudova-mihratsiia-pid-chas-viyny-stalo-vidomo-skilky-inozemtsiv-pratsiuiut-v-ukraini/' },
      },
      {
        label: 'Born abroad',
        value: '4.63 M (12.2%)',
        year: '2024',
        confidence: 'estimate',
        note: 'UN estimate of the foreign-born population, nearly all born in other Soviet republics, mostly Russia (3.38 million). Refugee flows in 2022–26 are not captured.',
        source: UN_STOCK,
      },
      {
        label: 'Largest foreign group',
        value: 'Russian citizens, 155,233',
        year: '2026',
        confidence: 'official',
        note: 'State Migration Service count on 30 April 2026: 154,333 with permanent and 900 with temporary residence. Other nationalities were not published in the same release.',
        source: { name: 'Mezha: State Migration Service reports 155,233 Russian citizens reside in Ukraine', url: 'https://mezha.net/eng/bukvy/8b189fac_state_migration_service/' },
      },
    ],
    items: [
      { name: 'Russia', detail: '3,375,095 people born there (UN DESA, 2024)' },
      { name: 'Belarus', detail: '252,977 people born there (UN DESA, 2024)' },
      { name: 'Kazakhstan', detail: '228,982 people born there (UN DESA, 2024)' },
      { name: 'Uzbekistan', detail: '226,478 people born there (UN DESA, 2024)' },
      { name: 'Moldova', detail: '154,284 people born there (UN DESA, 2024)' },
    ],
  },
];
