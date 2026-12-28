import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';
// Company logos from Wikimedia Commons, shown to identify each firm
import hsbcLogo from './logos/hsbc.svg';

const ONS_GDP_2025: Source = {
  name: 'ONS, GDP at current market prices (YBHA), annual',
  url: 'https://www.ons.gov.uk/economy/grossdomesticproductgdp/timeseries/ybha/ukea',
};

const WIKI_ECONOMY: Source = {
  name: 'Wikipedia, Economy of the United Kingdom (citing ONS trade figures)',
  url: 'https://en.wikipedia.org/wiki/Economy_of_the_United_Kingdom',
};

const FITCH_2026: Source = {
  name: 'The National, UK retains high Fitch rating (Aug 2026)',
  url: 'https://thenationalnews.com/business/economy/2026/08/15/uk-retains-high-fitch-rating-but-rising-energy-prices-set-to-tame-economic-growth',
};

const GOV_BPE_2026: Source = {
  name: 'DBT, Business population estimates for the UK and regions 2026',
  url: 'https://www.gov.uk/government/statistics/business-population-estimates-2026/business-population-estimates-for-the-uk-and-regions-2026-statistical-release',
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
        shared['GDP'],
        shared['GDP per capita'],
        shared['GDP growth'],
        shared['Unemployment'],
        shared['Inflation'],
        { ...shared['Exports'], note: 'Goods and services. Services are a large part of it; financial services alone sold £105.1 bn abroad.' },
        { ...shared['Public debt'], note: 'The UK usually quotes net debt, which is lower.' },
        shared['Budget balance'],
        {
          label: 'Credit rating',
          value: 'AA−',
          year: '2026',
          confidence: 'official',
          note: 'Fourth-highest grade, affirmed in August 2026. Fitch cites a large, diversified economy and sterling’s reserve-currency status, and does not expect fiscal rules to change under the new prime minister.',
          source: FITCH_2026,
        },
        { label: 'Currency', value: 'Pound sterling (£)', note: 'The UK kept the pound and never joined the euro; Bank of England rate held at 4% on 17 December 2026.', confidence: 'official' },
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
          year: '2023',
          confidence: 'computed',
          source: WIKI_ECONOMY,
          note: 'Share of gross value added by industry (ONS Blue Book). Industry & energy is "production": manufacturing, mining and utilities. Other: information 6.1%, finance 8.2%, property 13.9%, professional services 13.6%, other services 3.0%; shown as the remainder after rounding.',
          segments: [
            { label: 'Farming & fishing', value: 0.7, color: SECTOR_COLORS.farming },
            { label: 'Industry & energy', value: 13.5, color: SECTOR_COLORS.industry },
            { label: 'Construction', value: 5.9, color: SECTOR_COLORS.construction },
            { label: 'Trade, transport & tourism', value: 16.1, color: SECTOR_COLORS.trade },
            { label: 'State, schools & health', value: 18.9, color: SECTOR_COLORS.state },
            { label: 'Finance, property & other', value: 44.9, color: SECTOR_COLORS.other },
          ],
        },
        {
          title: 'What it exports',
          pie: true,
          year: '2024',
          confidence: 'computed',
          source: WIKI_ECONOMY,
          note: '£364.3 bn of goods only. Services are left out. Next: drinks and tobacco £12.0 bn, scientific instruments £11.6 bn.',
          segments: [
            { label: 'Cars', value: 8.6, color: '#8c3b2e' },
            { label: 'Machinery & generators', value: 8.2, color: '#c98b3a' },
            { label: 'Medicines', value: 6.9, color: '#6f7a5a' },
            { label: 'Crude oil', value: 3.6, color: '#4f6b7a' },
            { label: 'Aircraft', value: 3.5, color: '#a8a27a' },
            { label: 'Other', value: 69.2, color: '#d8cdb0' },
          ],
        },
      ],
    },
    {
      title: 'Energy',
      stats: [
        { ...shared['Power produced'], note: 'Electricity generated in the UK; net imports come on top.' },
        { ...shared['Power per capita'], note: 'Electricity generated divided by residents.' },
        { ...shared['Renewable electricity'], note: 'Share of electricity generated: wind, solar, bioenergy and hydro.' },
        { ...shared['Energy use per capita'], note: 'All primary energy (power, heating, transport fuel), divided by residents.' },
        shared['CO2 per capita'],
        {
          label: 'Top power source',
          value: 'Gas, 30.4%',
          year: '2024',
          confidence: 'official',
          note: 'Wind was a close second with 29.3%, then nuclear 14.3% and bioenergy 14.1%. Coal ended in 2024: the last coal plant, Ratcliffe-on-Soar, closed in September 2024, leaving 0.7% from stocks and imports.',
          source: OWID_ENERGY,
        },
        {
          label: 'Nuclear reactors',
          value: '9 operating',
          year: '2024',
          confidence: 'official',
          note: 'At Hartlepool (2), Heysham (4), Torness (2) and Sizewell B (1). Two more are under construction at Hinkley Point C. Nuclear made 14.3% of power in 2024. Listing as of March 2024.',
          source: GND,
        },
        { ...shared['Power imports'], note: 'Power comes in over interconnectors from France, Norway, Belgium and others.' },
      ],
      bars: [
        { ...sharedCharts['Where power comes from'], note: 'Share of electricity generated, by source.' },
      ],
    },
    {
      title: 'Great companies',
      companies: [
        {
          name: 'Shell', initials: 'S', color: '#c8960c', sector: 'Oil & gas',
          figure: '€236.2 bn', figureLabel: 'revenue 2025', detail: 'Net income €16.0 bn; headquartered in London',
          note: 'US$266.9 bn revenue and US$18.1 bn net income, converted at US$1.13 per euro (2025 average). About 6.7% of UK GDP in size, but most of it is earned abroad.',
          confidence: 'official', sourceName: 'Shell plc 2025 results',
        },
        {
          name: 'BP', initials: 'BP', color: '#2e8b3a', sector: 'Oil & gas',
          figure: '€167.6 bn', figureLabel: 'revenue 2025', detail: 'Net income only €1.1 bn',
          note: 'US$189.3 bn revenue and US$1.3 bn net income, converted at US$1.13 per euro. About 4.7% of UK GDP in size; profit fell back sharply.',
          confidence: 'official', sourceName: 'BP annual results 2025',
        },
        {
          name: 'Tesco', initials: 'T', color: '#00539f', sector: 'Supermarkets',
          figure: '€84.9 bn', figureLabel: 'sales, year to Feb 2026', detail: 'Operating profit €3.7 bn; about 330,000 staff',
          note: '£72.9 bn of group sales and £3.2 bn operating profit, converted at £0.858 per euro. Its sales equal about 2.4% of UK GDP in size; most are made in the UK and Ireland.',
          confidence: 'official', sourceName: 'Tesco plc results FY2025/26',
        },
        {
          name: 'HSBC', logo: hsbcLogo, initials: 'H', color: '#db0011', sector: 'Banking',
          figure: '€60.4 bn', figureLabel: 'revenue 2025', detail: 'Net income €20.5 bn; most business is in Asia',
          note: 'US$68.3 bn revenue and US$23.1 bn net income, converted at US$1.13 per euro. London-headquartered, but earns most of its profit in Hong Kong and Asia.',
          confidence: 'official', sourceName: 'HSBC annual results 2025',
        },
        {
          name: 'AstraZeneca', initials: 'AZ', color: '#830051', sector: 'Medicines',
          figure: '€52.0 bn', figureLabel: 'revenue 2025', detail: 'Net income €9.1 bn; based in Cambridge',
          note: 'US$58.7 bn revenue and US$10.2 bn net income, converted at US$1.13 per euro. Unilever (€50.5 bn) was just behind; Glencore, which is run from Switzerland, is left out.',
          confidence: 'official', sourceName: 'AstraZeneca annual results 2025',
        },
      ],
      shareTitle: 'Their share of the economy',
      intro:
        'How much of the economy the biggest firms account for. Sales are not value added, so they can rival GDP. Ranked by 2025 revenue among firms headquartered in the UK.',
      bars: [
        {
          title: 'Who makes the business economy', measure: 'by sales',
          year: '2026',
          confidence: 'official',
          source: GOV_BPE_2026,
          note: 'Share of turnover in the private sector by firm size (people employed), at the start of 2026. Excludes finance and insurance. The small band (0–49) includes owner-only firms with no employees.',
          segments: [
            { label: 'Large (250+)', value: 50, color: '#8c3b2e' },
            { label: 'Medium (50–249)', value: 17, color: '#c98b3a' },
            { label: 'Small & micro (0–49)', value: 33, color: '#6f7a5a' },
          ],
        },
      ],
      stats: [
        {
          label: 'Top 5 firms',
          value: '17% of GDP',
          year: '2025',
          confidence: 'computed',
          note: '(€236.2 + 167.6 + 84.9 + 60.4 + 52.0 bn) = €601 bn in worldwide sales ÷ GDP of €3,548 bn. Much is earned abroad.',
          source: ONS_GDP_2025,
        },
        {
          label: 'Large firms',
          value: '50% of turnover',
          year: '2026',
          confidence: 'official',
          note: 'Firms with 250 or more people made £2.8 trillion of the private sector’s £5.5 trillion turnover (excluding finance), yet employ 40% of workers (11.3 million). Small and medium firms employ 60%.',
          source: GOV_BPE_2026,
        },
      ],
    },
  ];
