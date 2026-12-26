import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';
// Company logos from Wikimedia Commons / Wikipedia, shown to identify each firm
import galpLogo from './logos/galp.svg';
import edpLogo from './logos/edp.png';

const INE_GDP_2025: Source = {
  name: 'INE via RTP (Feb 2026)',
  url: 'https://www.rtp.pt/noticias/economia/ine-confirma-que-economia-portuguesa-cresceu-19-em-2025_n1721966',
};

const FITCH_2026: Source = {
  name: 'Portuguese Government (Sep 2026)',
  url: 'https://portugal.gov.pt/pt/gc25/comunicacao/noticias/fitch-sobe-rating-de-portugal-para-a-1',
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

export const economy: StatSection[] = [
    {
      title: 'Treasury',
      stats: [
        { ...shared['GDP'], note: 'Current prices.' },
        { ...shared['GDP per capita'], note: 'GDP divided by the number of residents.' },
        { ...shared['GDP growth'], note: 'Third year in a row of slowing growth.' },
        { ...shared['Unemployment'], note: 'Lowest yearly rate since 2011. Youth (under 25): 19.5%.' },
        shared['Inflation'],
        { ...shared['Exports'], note: 'Goods and services.' },
        { ...shared['Public debt'], note: 'Below 90% of GDP for the first time in 16 years.' },
        { ...shared['Budget balance'], note: 'A surplus of more than €2 bn.' },
        {
          label: 'Credit rating',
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
      title: 'Spending',
      stats: [
        shared['Military spending'],
        shared['Education spending'],
        shared['Health spending'],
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
        { ...shared['Power produced'], note: 'Electricity generated in Portugal.' },
        { ...shared['Power per capita'], note: 'Electricity generated divided by residents.' },
        { ...shared['Renewable electricity'], note: 'Share of electricity generated.' },
        { ...shared['Energy use per capita'], note: 'All primary energy (power, heating, transport fuel), divided by residents.' },
        shared['CO2 per capita'],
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
        { ...shared['Power imports'], note: 'Mostly from Spain.' },
      ],
      bars: [
        { ...sharedCharts['Where power comes from'], note: 'Share of electricity generated, by source.' },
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
          note: '(€36.0 + 19.5 + 15.6 + 11.4 + 3.7 bn) = €86.2 bn in worldwide sales ÷ GDP of €308.5 bn. Much is earned abroad. The top 5,000 firms together sell more than GDP (105%, Iberinform 2024); stock-market (PSI) firms sell 29% of GDP (ECO).',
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
