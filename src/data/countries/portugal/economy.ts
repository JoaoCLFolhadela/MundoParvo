import type { StatSection, Source } from '../../types';
import { POWER_SOURCES } from '../../energy';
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




const BCP_2025: Source = {
  name: 'Jornal Económico (Feb 2026)',
  url: 'https://jornaleconomico.sapo.pt/?p=1382681',
};

const EUROSTAT_SIZE_2023: Source = {
  name: 'Eurostat, business economy by firm size, 2023',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/sbs_sc_ovw/default/table',
};

const EUROSTAT_GVA_2025: Source = {
  name: 'Eurostat, value added by industry (nama_10_a10), 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/nama_10_a10/default/table',
};

const INE_TRADE_2025: Source = {
  name: 'INE via GEE, international trade summary (2026)',
  url: 'https://gee.gov.pt/pt/lista-publicacoes/sintese-de-comercio-internacional/2026-6/10515-seci-n-2-2026/file',
};

const SECTOR_COLORS = {
  farming: '#6f7a5a', industry: '#8c3b2e', construction: '#a8a27a',
  trade: '#c98b3a', state: '#4f6b7a', other: '#9a7f6a',
};

const OWID_ENERGY: Source = {
  name: 'Our World in Data energy dataset (Ember, Energy Institute)',
  url: 'https://github.com/owid/energy-data',
};

const GND: Source = {
  name: 'GeoNuclearData (from IAEA PRIS)',
  url: 'https://github.com/cristianst85/GeoNuclearData',
};

/** Power source inks, the same as the map's Energy layers */
const POWER = Object.fromEntries(POWER_SOURCES.map((p) => [p.id, p.colour])) as Record<(typeof POWER_SOURCES)[number]['id'], string>;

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
          label: 'GDP per capita', indicator: 'gdpPerCapita',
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
      title: 'Industry & trade',
      stats: [],
      bars: [
        {
          title: 'What it makes',
          pie: true,
          year: '2025',
          confidence: 'computed',
          source: EUROSTAT_GVA_2025,
          note: '€267.9 bn of value added. Other: property 11.2%, business services 9.8%, finance 5.8%, information 5.0%, arts 2.9%.',
          segments: [
            { label: 'Farming & fishing', value: 2.3, color: SECTOR_COLORS.farming },
            { label: 'Industry & energy', value: 15.9, color: SECTOR_COLORS.industry },
            { label: 'Construction', value: 5.5, color: SECTOR_COLORS.construction },
            { label: 'Trade, transport & tourism', value: 23.1, color: SECTOR_COLORS.trade },
            { label: 'State, schools & health', value: 18.5, color: SECTOR_COLORS.state },
            { label: 'Finance, property & other', value: 34.7, color: SECTOR_COLORS.other },
          ],
        },
        {
          title: 'What it exports',
          pie: true,
          year: '2025',
          confidence: 'computed',
          source: INE_TRADE_2025,
          note: '€79.3 bn of goods. Tourism, not a good, brought in a record €29.1 bn (Banco de Portugal).',
          segments: [
            { label: 'Chemicals & plastics', value: 16.0, color: '#8c3b2e' },
            { label: 'Machinery', value: 15.6, color: '#c98b3a' },
            { label: 'Food & farm goods', value: 14.7, color: '#4f6b7a' },
            { label: 'Vehicles', value: 12.4, color: '#6f7a5a' },
            { label: 'Metals', value: 9.8, color: '#a8a27a' },
            { label: 'Other', value: 31.5, color: '#d8cdb0' },
          ],
        },
      ],
    },
    {
      title: 'Energy',
      stats: [
        {
          label: 'Power produced', indicator: 'power',
          value: '47.3 TWh',
          year: '2024',
          confidence: 'official',
          note: 'Electricity generated in Portugal. 2025 rose to 51.1 TWh.',
          source: OWID_ENERGY,
        },
        {
          label: 'Power per capita', indicator: 'powerPerPerson',
          value: '4,534 kWh',
          year: '2024',
          confidence: 'computed',
          note: 'Electricity generated divided by residents.',
          source: OWID_ENERGY,
        },
        {
          label: 'Renewable electricity', indicator: 'renewableShare',
          value: '85.2%',
          year: '2024',
          confidence: 'official',
          note: 'Share of electricity generated. A dry 2025 fell to 81.0%; APREN puts mainland 2025 at 75.6%.',
          source: OWID_ENERGY,
        },
        {
          label: 'Energy use per capita', indicator: 'energyPerPerson',
          value: '25,499 kWh',
          year: '2023',
          confidence: 'computed',
          note: 'All primary energy (power, heating, transport fuel), divided by residents.',
          source: OWID_ENERGY,
        },
        {
          label: 'Top power source',
          value: 'Hydro, 31.5%',
          year: '2024',
          confidence: 'official',
          note: 'Wind followed close behind with 30.3%. In windier, drier 2025 wind came first (Electricity Maps, 30.3%).',
          source: OWID_ENERGY,
        },
        {
          label: 'Nuclear reactors',
          value: 'None, ever',
          year: '2026',
          confidence: 'official',
          note: 'Portugal has never built a nuclear power plant; a 1970s plan at Ferrel was dropped after protests.',
          source: GND,
        },
        {
          label: 'Power imports',
          value: '18% of use',
          year: '2024',
          confidence: 'computed',
          note: 'Net imports, mostly from Spain: 10.5 TWh of 57.7 TWh used.',
          source: OWID_ENERGY,
        },
      ],
      bars: [
        {
          title: 'Where power comes from',
          pie: true,
          year: '2024',
          confidence: 'official',
          source: OWID_ENERGY,
          note: 'Share of electricity generated, by source.',
          segments: [
            { label: 'Hydro', value: 31.5, color: POWER.hydro },
            { label: 'Wind', value: 30.3, color: POWER.wind },
            { label: 'Solar', value: 15.0, color: POWER.solar },
            { label: 'Gas', value: 11.9, color: POWER.gas },
            { label: 'Bioenergy', value: 7.9, color: POWER.bio },
            { label: 'Oil', value: 2.9, color: POWER.oil },
            { label: 'Geothermal & other', value: 0.4, color: POWER.other },
          ],
        },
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
          year: '2023',
          confidence: 'official',
          source: EUROSTAT_SIZE_2023,
          note: 'Share of value added in the business economy by firm size (people employed). Micro firms have under 10. Groups are 7.9% of firms but 59.3% of value added; multinationals alone make 50.6% (INE, 2024).',
          segments: [
            { label: 'Large (250+)', value: 35.2, color: '#8c3b2e' },
            { label: 'Medium (50–249)', value: 20.9, color: '#c98b3a' },
            { label: 'Small (10–49)', value: 19.5, color: '#a8a27a' },
            { label: 'Micro', value: 24.4, color: '#6f7a5a' },
          ],
        },
      ],
      stats: [
        {
          label: 'Top 5 firms',
          value: '28% of GDP',
          year: '2025',
          confidence: 'computed',
          note: '(€36.0 + 19.5 + 15.6 + 11.4 + 3.7 bn) = €86.2 bn in worldwide sales ÷ GDP of €306.7 bn. Much is earned abroad. The top 5,000 firms together sell more than GDP (105%, Iberinform 2024); stock-market (PSI) firms sell 29% of GDP (ECO).',
          source: INE_GDP_2025,
        },
        {
          label: 'Large firms',
          value: '35.2%',
          year: '2023',
          confidence: 'computed',
          note: 'Share of business value added made by firms with 250 or more people: €56.6 bn of €160.9 bn. Value added, not sales. Far below the EU’s big economies.',
          source: EUROSTAT_SIZE_2023,
        },
      ],
    },
  ];
