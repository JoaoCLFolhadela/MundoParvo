import type { StatSection, Source } from '../../types';
// Company logos from Wikimedia Commons / Wikipedia, shown to identify each firm
import galpLogo from './logos/galp.svg';
import edpLogo from './logos/edp.png';

const INE_GDP_2025: Source = {
  name: 'INE via RTP (Feb 2026)',
  url: 'https://www.rtp.pt/noticias/economia/ine-confirma-que-economia-portuguesa-cresceu-19-em-2025_n1721966',
};

const INE_ANNUAL_2025: Source = {
  name: 'INE annual national accounts, via GEE (Mar 2026)',
  url: 'https://www.gee.gov.pt/pt/docs/publicacoes/estatisticas-de-conjuntura/contas-nacionais-trimestrais-economicas/2026-11/10527-etc-contas-nacionais-trimestrais-economicas-dados-anuais-2016-a-2025/file',
};

const INE_JOBS_2025: Source = {
  name: 'INE via ECO (Feb 2026)',
  url: 'https://eco.sapo.pt/2026/02/04/desemprego-recua-para-6-em-2025-abaixo-de-todas-as-previsoes/',
};

const INE_CPI_2025: Source = {
  name: 'INE via Dinheiro Vivo (Jan 2026)',
  url: 'https://dinheirovivo.dn.pt/economia/taxa-de-inflao-baixa-para-23-em-2025',
};

const FITCH_2026: Source = {
  name: 'Portuguese Government (Sep 2026)',
  url: 'https://portugal.gov.pt/pt/gc25/comunicacao/noticias/fitch-sobe-rating-de-portugal-para-a-1',
};

const GOV_ACCOUNTS_2025: Source = {
  name: 'Portuguese Government (Mar 2026)',
  url: 'https://portugal.gov.pt/en/gc25/communication/news/national-accounts-with-a-two-billion-euro-surplus',
};

const INE_GROUPS_2024: Source = {
  name: 'INE via Dinheiro Vivo',
  url: 'https://dinheirovivo.dn.pt/empresas/empresas-integradas-em-grupos-representaram-593-do-vab-em-2024',
};

const IBERINFORM_5000: Source = {
  name: 'Iberinform via HR Portugal (Mar 2026)',
  url: 'https://hrportugal.sapo.pt/?p=441677',
};

const ECO_PSI_2025: Source = {
  name: 'ECO (Mar 2026)',
  url: 'https://eco.sapo.pt/2026/03/23/trio-com-lucros-acima-de-mil-milhoes-leva-cotadas-do-psi-a-novo-ano-de-resultados-recorde/',
};

const BCP_2025: Source = {
  name: 'Jornal Económico (Feb 2026)',
  url: 'https://jornaleconomico.sapo.pt/?p=1382681',
};

export const economy: StatSection[] = [
    {
      title: 'Treasury',
      stats: [
        {
          label: 'GDP (nominal)', indicator: 'gdp',
          value: '€306.7 bn',
          year: '2025',
          confidence: 'official',
          note: '€306,738 million at current prices, up 5.9% on 2024.',
          source: INE_ANNUAL_2025,
        },
        {
          label: 'GDP per person', indicator: 'gdpPerCapita',
          value: '€26,850',
          year: '2025',
          confidence: 'computed',
          note: '€306,738 million ÷ 11,424,031 people (end of 2025).',
        },
        {
          label: 'Real GDP growth', indicator: 'gdpGrowth',
          value: '+1.9%',
          year: '2025',
          confidence: 'official',
          note: 'Third year in a row of slowing growth.',
          source: INE_GDP_2025,
        },
        {
          label: 'Public debt', indicator: 'debt',
          value: '89.7% of GDP',
          year: '2025',
          confidence: 'official',
          note: 'Below 90% of GDP for the first time in 16 years.',
          source: GOV_ACCOUNTS_2025,
        },
        {
          label: 'Budget balance',
          value: '+0.7% surplus',
          year: '2025',
          confidence: 'official',
          note: 'A surplus of more than €2 bn.',
          source: GOV_ACCOUNTS_2025,
        },
        {
          label: 'Unemployment', indicator: 'unemployment',
          value: '6.0%',
          year: '2025',
          confidence: 'official',
          note: 'Lowest yearly rate since 2011. Youth (under 25): 19.5%.',
          source: INE_JOBS_2025,
        },
        {
          label: 'Inflation (CPI)', indicator: 'inflation',
          value: '2.3%',
          year: '2025',
          confidence: 'official',
          note: 'Yearly average of the national CPI, down from 2.4% in 2024. The EU-harmonised index (HICP) averaged about 2.2% (bank estimate, not checked against Eurostat).',
          source: INE_CPI_2025,
        },
        {
          label: 'Exports', indicator: 'exports',
          value: '43.6% of GDP',
          year: '2025',
          confidence: 'computed',
          note: 'Goods and services exports of €133.9 bn ÷ GDP of €306.7 bn (INE annual accounts).',
          source: INE_ANNUAL_2025,
        },
        {
          label: 'Credit rating (Fitch)',
          value: 'A+',
          year: '2026',
          confidence: 'official',
          note: 'Raised from A in September 2026, on lower debt and stronger public finances.',
          source: FITCH_2026,
        },
        { label: 'Currency', value: 'Euro (€)', note: 'Since 1999.', confidence: 'official' },
      ],
    },
    {
      title: 'Great companies',
      companies: [
        {
          name: 'Jerónimo Martins', initials: 'JM', color: '#2f5d3a', sector: 'Food retail',
          figure: '€36 bn', figureLabel: 'sales 2025', detail: 'Pingo Doce, Recheio; mostly Poland (Biedronka)',
          note: '11.7% of GDP in size, but most sales are in Poland. In Portugal, Pingo Doce (€5.3 bn) + Recheio (€1.4 bn) = €6.7 bn, about 2.2% of GDP.',
          confidence: 'official', sourceName: 'Forbes Portugal, Jan 2026',
        },
        {
          name: 'Galp', logo: galpLogo, initials: 'G', color: '#c8602a', sector: 'Oil & energy',
          figure: '€19.5 bn', figureLabel: 'sales 2025', detail: 'Record profit €1.15 bn',
          note: 'Turnover worldwide is about 6.4% of GDP in size; profit about 0.4% of GDP.',
          confidence: 'official', sourceName: 'Galp 4Q25 results',
        },
        {
          name: 'EDP', logo: edpLogo, initials: 'EDP', color: '#a3321f', sector: 'Electricity',
          figure: '€15.6 bn', figureLabel: 'revenue 2025', detail: 'Profit €1.15 bn',
          note: 'Revenue worldwide is about 5.1% of GDP in size (StockAnalysis figure, not the company report); profit about 0.4% of GDP.',
          confidence: 'estimate', sourceName: 'StockAnalysis',
        },
        {
          name: 'Sonae', initials: 'S', color: '#1f4f8a', sector: 'Retail & investments',
          figure: '€11.4 bn', figureLabel: 'sales 2025', detail: 'Continente; ~80% of sales in Portugal',
          note: '3.7% of GDP in size.',
          confidence: 'official', sourceName: 'ECO, Mar 2026',
        },
        {
          name: 'Millennium BCP', initials: 'BCP', color: '#7a2a4a', sector: 'Banking',
          figure: '€3.7 bn', figureLabel: 'banking income 2025', detail: 'Largest private bank; record profit €1.02 bn',
          note: 'Banks have no "sales": this is net interest income (€2,898 m) + fees (€847 m). About 1.2% of GDP in size; profit about 0.3% of GDP.',
          confidence: 'computed', source: BCP_2025,
        },
      ],
      shareTitle: 'Their share of the economy',
      intro:
        'How much of the economy the biggest firms account for. Sales are not value added, so they can rival GDP.',
      bars: [
        {
          title: 'Who makes the business economy',
          year: '2024',
          confidence: 'official',
          source: INE_GROUPS_2024,
          note: 'Share of business value added (GVA). Groups are 7.9% of firms but 59.3% of GVA, 63.6% of turnover and 40.6% of jobs; multinationals make 85.4% of group GVA.',
          segments: [
            { label: 'Multinationals', value: 50.6, color: '#8c3b2e' },
            { label: 'Domestic groups', value: 8.7, color: '#c98b3a' },
            { label: 'Independent firms', value: 40.7, color: '#a8a27a' },
          ],
        },
      ],
      stats: [
        {
          label: 'Top 5,000 firms',
          value: '105% of GDP',
          year: '2024',
          confidence: 'computed',
          note: 'Over €305 bn in sales vs GDP of about €290 bn. Sales count what firms buy from each other, so they can top GDP. 1.19 million jobs.',
          source: IBERINFORM_5000,
        },
        {
          label: 'Stock-market firms (PSI)',
          value: '29% of GDP',
          year: '2025',
          confidence: 'computed',
          note: '€89.9 bn in worldwide sales by the non-financial PSI companies, vs GDP of €306.7 bn.',
          source: ECO_PSI_2025,
        },
      ],
    },
  ];
