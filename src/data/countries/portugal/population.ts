import type { StatSection, Source } from '../../types';

const INE_POP_2025: Source = {
  name: 'INE via ECO News (Jun 2026)',
  url: 'https://econews.pt/2026/06/22/portugals-population-reaches-11-4-million-in-2025/',
};
const INE_AGE_2025: Source = {
  name: 'INE via RTP (Jun 2026)',
  url: 'https://www.rtp.pt/noticias/pais/populacao-residente-em-portugal-atinge-114-milhoes-14-sao-estrangeiros_n1748664',
};
const UNDP_HDR_2026: Source = {
  name: 'UNDP Human Development Report 2026',
  url: 'https://hdr.undp.org/sites/default/files/2026_HDR/HDR26_Statistical_Annex_HDI_Table.pdf',
};
const INE_LIFE_2025: Source = {
  name: 'INE via RTP (Oct 2026)',
  url: 'https://www.rtp.pt/noticias/pais/esperanca-de-vida-a-nascenca-aumenta-mais-de-tres-meses-no-trienio-2023-2025_n1775612',
};
const GOV_MIN_WAGE_2026: Source = {
  name: 'Government of Portugal',
  url: 'https://portugal.gov.pt/en/gc25/communication/news/government-increases-minimum-wage-to-920-euros-in-2026',
};
const INE_POVERTY_2026: Source = {
  name: 'INE survey on income and living conditions, via RTP (Dec 2026)',
  url: 'https://www.rtp.pt/noticias/pais/quase-dois-milhoes-de-pessoas-em-risco-de-pobreza-em-portugal_n1784517',
};
const INE_WAGE_Q3_2026: Source = {
  name: 'INE via ComparaJá (Nov 2026)',
  url: 'https://www.comparaja.pt/mercado-trabalho/noticias/salarios-reais-sobem-1-5-face-a-inflacao-em-2026',
};

const EUROSTAT_CITIZENSHIP_2025: Source = {
  name: 'Eurostat, residents by citizenship and birthplace, 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/migr_pop1ctz/default/table',
};
const EUROSTAT_AGE_2025: Source = {
  name: 'Eurostat, population structure, 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/demo_pjanind/default/table',
};

const RELIGION_COLORS = {
  catholic: '#7a2e3a', protestant: '#4f6b7a', christian: '#a8a27a',
  muslim: '#2f6b5a', other: '#c98b3a', none: '#c9b99a',
};

export const population: StatSection[] = [
    {
      title: 'Census',
      stats: [
        { label: 'Population', indicator: 'population', value: '11,424,031', year: '2025', confidence: 'official', source: INE_POP_2025 },
        { label: 'Births minus deaths', value: '−34,053', year: '2025', confidence: 'official', source: INE_POP_2025 },
        { label: 'Net migration', value: '+70,862', year: '2025', confidence: 'official', note: 'Migration is the only reason the population grows.', source: INE_POP_2025 },
        { label: 'Median age', value: '45.6 years', year: '2025', confidence: 'official', note: 'Half the people are older. Ageing index 188.8: 189 people aged 65+ for every 100 under 15 (INE, 2025).', source: EUROSTAT_AGE_2025 },
        { label: 'Aged 65 and over', value: '23.3%', year: '2025', confidence: 'computed', note: '100% − 12.4% (under 15) − 64.3% (15–64), both from INE.', source: INE_AGE_2025 },
      ],
      bars: [
        {
          title: 'Age structure',
          year: '2025',
          confidence: 'computed',
          source: INE_AGE_2025,
          segments: [
            { label: 'Under 15', value: 12.4, color: '#7da64a' },
            { label: '15–64', value: 64.3, color: '#c98b3a' },
            { label: '65+', value: 23.3, color: '#8c3b2e' },
          ],
        },
      ],
    },
    {
      title: 'Standard of living',
      // Overall tier medallion (HDI × 100) leads the section
      livingTier: true,
      stats: [
        { label: 'Human Development Index', indicator: 'hdi', value: '0.892', year: '2025', confidence: 'official', note: 'Very high (UNDP HDR 2026). Previous report (HDR 2025): 0.890, rank 40.', source: UNDP_HDR_2026 },
        { label: 'Life expectancy at birth', indicator: 'lifeExpectancy', value: '81.85 years', year: '2023–25', confidence: 'official', note: 'Men 79.22, women 84.26.', source: INE_LIFE_2025 },
        { label: 'Minimum wage', value: '€920 / mo', year: '2026', confidence: 'official', note: 'Paid 14 times a year: about €1,073 a month spread over 12 months.', source: GOV_MIN_WAGE_2026 },
        { label: 'Avg. monthly pay', value: '€1,696', year: '2026', confidence: 'official', note: 'Q3 2026, gross, per worker, total pay incl. bonuses; +4.9% on a year before.', source: INE_WAGE_Q3_2026 },
        { label: 'At risk of poverty', value: '16.6%', year: '2025', confidence: 'official', note: 'After social transfers; line is €778/month. Up from 15.4% a year before.', source: INE_POVERTY_2026 },
      ],
    },
    {
      title: 'Peoples',
      intro:
        "Portugal's census does not record ethnicity. Residents are counted by nationality, and naturalised citizens count as Portuguese. INE estimates and AIMA's residence-permit register give slightly different numbers.",
      bars: [
        {
          title: 'Residents by citizenship',
          year: '2025',
          confidence: 'computed',
          source: EUROSTAT_CITIZENSHIP_2025,
          note: 'Share of residents on 1 January 2025. Naturalised citizens count as Portuguese.',
          segments: [
            { label: 'Portuguese', value: 86.5, color: '#2f6b5a' },
            { label: 'Other EU', value: 1.4, color: '#d9b23d' },
            { label: 'Non-EU', value: 12.1, color: '#a8a27a' },
          ],
        },
        {
          title: 'Religion',
          year: '2021',
          confidence: 'official',
          pie: true,
          source: { name: 'INE, Censos 2021', url: 'https://tabulador.ine.pt/indicador/?id=0011644&lang=EN' },
          note: 'Residents aged 15 and over who answered the optional religion question (97.5% did). Other Christian: Jehovah\'s Witnesses 0.72%, Orthodox 0.69%, other 1.04%. Other religions: Hindu 0.22%, Buddhist 0.19%, Jewish 0.03%, other 0.28%.',
          segments: [
            { label: 'Catholic', value: 80.2, color: RELIGION_COLORS.catholic, icon: 'catholic' },
            { label: 'Protestant', value: 2.1, color: RELIGION_COLORS.protestant, icon: 'protestant' },
            { label: 'Other Christian', value: 2.4, color: RELIGION_COLORS.christian, icon: 'christian' },
            { label: 'Muslim', value: 0.4, color: RELIGION_COLORS.muslim, icon: 'muslim' },
            { label: 'Other religions', value: 0.7, color: RELIGION_COLORS.other, icon: 'other' },
            { label: 'No religion', value: 14.1, color: RELIGION_COLORS.none, icon: 'none' },
          ],
        },
      ],
      stats: [
        { label: 'Foreign residents', value: '1.6 M (14%)', year: '2025', confidence: 'official', note: '1,597,539 people; 89.5% of them come from outside the EU.', source: INE_POP_2025 },
        { label: 'Born abroad', value: '2.3 M (20.2%)', year: '2025', confidence: 'official', note: '2,296,974 people born outside Portugal on 1 January 2025, Portuguese citizens born abroad included.', source: EUROSTAT_CITIZENSHIP_2025 },
        { label: 'Largest foreign group', value: 'Brazilian, 574,195', year: '2025', confidence: 'official', note: '35.9% of all foreign residents (INE estimate). AIMA registered 1,585,854 foreigners by 31 Dec 2025, 493,622 of them Brazilian; the top-5 counts below are AIMA figures as reported by Lusa.', source: INE_POP_2025 },
      ],
      items: [
        { name: 'Brazil', detail: '493,622 residents (AIMA register, 2025)' },
        { name: 'Angola', detail: '99,050 residents (AIMA register, 2025)' },
        { name: 'India', detail: '91,405 residents (AIMA register, 2025)' },
        { name: 'Ukraine', detail: '84,889 residents (AIMA register, 2025)' },
        { name: 'Cape Verde', detail: '71,005 residents (AIMA register, 2025)' },
      ],
    },
  ];
