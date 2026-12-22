import type { StatSection, Source } from '../../types';
import { POWER_SOURCES } from '../../energy';
import { shared } from './shared';

const NOK = 'at 11.747 kroner per euro (2025 average, World Bank)';

const IMF_WEO: Source = {
  name: 'IMF DataMapper (World Economic Outlook): general government gross debt and net lending, % of GDP',
  url: 'https://www.imf.org/external/datamapper/GGXWDG_NGDP',
};
const WIKI_ECON: Source = {
  name: 'Wikipedia: Economy of Norway (credit ratings of S&P, Moody’s, Fitch and Scope)',
  url: 'https://en.wikipedia.org/wiki/Economy_of_Norway',
};
const EUROSTAT_GVA_2025: Source = {
  name: 'Eurostat, value added by industry (nama_10_a10), 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/nama_10_a10/default/table',
};
const EUROSTAT_SIZE_2024: Source = {
  name: 'Eurostat, business economy by firm size (sbs_sc_ovw), 2024',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/sbs_sc_ovw/default/table',
};
const EUROSTAT_GOV_2025: Source = {
  name: 'Eurostat, general government balance (gov_10a_main), 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/gov_10a_main/default/table',
};
const SSB_TRADE: Source = {
  name: 'Statistics Norway (SSB), external trade in goods, 2025',
  url: 'https://www.ssb.no/en/utenriksokonomi/utenrikshandel/statistikk/utenrikshandel-med-varer',
};
const OWID_ENERGY: Source = {
  name: 'Our World in Data energy dataset (Ember, Energy Institute)',
  url: 'https://github.com/owid/energy-data',
};

/** Power source inks, the same as the map's Energy layers */
const POWER = Object.fromEntries(POWER_SOURCES.map((p) => [p.id, p.colour])) as Record<(typeof POWER_SOURCES)[number]['id'], string>;

export const economy: StatSection[] = [
  {
    title: 'Treasury',
    stats: [
      { ...shared['GDP'], note: 'World Bank figure converted to euros. About a third of output is oil and gas; mainland GDP, without them, is the better gauge of everyday activity.' },
      { ...shared['GDP per capita'], note: 'Among the highest in Europe, lifted by oil and gas revenue and a very productive workforce.' },
      shared['GDP growth'],
      { ...shared['Unemployment'], note: 'International (ILO) measure. Norway’s own register of jobseekers shows around 2%.' },
      shared['Inflation'],
      { ...shared['Exports'], note: 'Goods and services. Crude oil, natural gas and fish lead; mainland exports (without oil and gas) were NOK 768 bn in 2025.' },
      {
        label: 'Public debt',
        value: '54.0% of GDP',
        year: '2025',
        confidence: 'estimate',
        note: 'IMF estimate of general government gross debt; the series jumps between years because of how it counts state loans. The state also owns a sovereign wealth fund (the Government Pension Fund Global) worth many times annual GDP, so net debt is far below zero.',
        source: IMF_WEO,
      },
      {
        label: 'Budget balance',
        value: '+10.5% surplus',
        year: '2025',
        confidence: 'official',
        note: 'General government surplus, inflated by oil and gas income. Excluding oil, the state runs a large structural deficit of 12.6% of trend mainland GDP (IMF, 2026), financed by up to 3% a year from the wealth fund.',
        source: EUROSTAT_GOV_2025,
      },
      {
        label: 'Credit rating',
        value: 'AAA',
        year: '2026',
        confidence: 'official',
        note: 'The top grade from all of S&P (AAA), Moody’s (Aaa) and Fitch (AAA), all with a stable outlook, as is Scope (AAA).',
        source: WIKI_ECON,
      },
      { label: 'Currency', value: 'Norwegian krone (NOK)', note: `Not in the euro; Norway is in the EEA but not the EU. Conversions on this page use ${NOK}.`, confidence: 'official' },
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
        note: '€435 bn of value added. Industry includes oil and gas extraction; manufacturing alone makes 6.4%. Other: property 9.7%, business services 7.3%, information 4.5%, finance 4.1%, arts and other services 1.7%.',
        segments: [
          { label: 'Farming & fishing', value: 1.8, color: '#6f7a5a' },
          { label: 'Industry & energy', value: 32.6, color: '#8c3b2e' },
          { label: 'Construction', value: 5.2, color: '#a8a27a' },
          { label: 'Trade, transport & tourism', value: 12.4, color: '#c98b3a' },
          { label: 'State, schools & health', value: 20.7, color: '#4f6b7a' },
          { label: 'Finance, property & other', value: 27.3, color: '#9a7f6a' },
        ],
      },
      {
        title: 'What it exports',
        pie: true,
        year: '2025',
        confidence: 'computed',
        source: SSB_TRADE,
        note: 'Goods exports of NOK 1,778.8 bn (€151.4 bn) in 2025. The shares are for January to November 2025 (total NOK 1,640.8 bn), the latest breakdown on the SSB page: crude oil NOK 402 bn, natural gas NOK 527 bn, fish NOK 159 bn. Other: refined oil, aluminium and metals, machinery, ships, chemicals.',
        segments: [
          { label: 'Natural gas', value: 32.1, color: '#4f6b7a' },
          { label: 'Crude oil', value: 24.5, color: '#2e2a26' },
          { label: 'Fish & seafood', value: 9.7, color: '#6f7a5a' },
          { label: 'Metals, machinery & other', value: 33.7, color: '#c98b3a' },
        ],
      },
    ],
  },
  {
    title: 'Energy',
    stats: [
      {
        label: 'Power produced', indicator: 'power',
        value: '157.1 TWh',
        year: '2024',
        confidence: 'official',
        note: 'Electricity generated in Norway, almost all from hydropower and wind.',
        source: OWID_ENERGY,
      },
      {
        label: 'Power per capita', indicator: 'powerPerPerson',
        value: '28,170 kWh',
        year: '2024',
        confidence: 'computed',
        note: 'Electricity generated divided by residents; among the highest in the world, as aluminium and other power-hungry industry runs on cheap hydropower.',
        source: OWID_ENERGY,
      },
      {
        label: 'Renewable electricity', indicator: 'renewableShare',
        value: '98.6%',
        year: '2024',
        confidence: 'official',
        note: 'Share of electricity generated: hydro and wind, with a little solar and biomass.',
        source: OWID_ENERGY,
      },
      {
        label: 'Energy use per capita', indicator: 'energyPerPerson',
        value: '54,740 kWh',
        year: '2024',
        confidence: 'computed',
        note: 'All primary energy (power, heating, transport fuel and the energy used by the oil sector), divided by residents.',
        source: { name: 'Our World in Data: primary energy use per person (Energy Institute, EIA)', url: 'https://ourworldindata.org/grapher/energy-mix?metric=per_capita&source=total' },
      },
      shared['CO2 per capita'],
      {
        label: 'Top power source',
        value: 'Hydro, 88.8%',
        year: '2024',
        confidence: 'official',
        note: 'Wind followed with 9.3%. Norway has over 1,600 hydropower plants, many built into mountains and fed by glacial and snow melt.',
        source: OWID_ENERGY,
      },
      {
        label: 'Nuclear reactors',
        value: 'None',
        year: '2024',
        confidence: 'official',
        note: 'Norway has never had a nuclear power station. Its research reactors at Kjeller and Halden are shut.',
        source: { name: 'GeoNuclearData (from IAEA PRIS)', url: 'https://github.com/cristianst85/GeoNuclearData' },
      },
      {
        label: 'Power imports',
        value: 'Net exporter, 18 TWh',
        year: '2024',
        confidence: 'computed',
        note: 'Net exports of 18.4 TWh against 138.7 TWh used. Power is bought back when reservoirs are low. In 2025 net exports rose to 23.1 TWh.',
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
          { label: 'Hydro', value: 88.8, color: POWER.hydro },
          { label: 'Wind', value: 9.3, color: POWER.wind },
          { label: 'Gas', value: 0.9, color: POWER.gas },
          { label: 'Oil', value: 0.5, color: POWER.oil },
          { label: 'Solar', value: 0.3, color: POWER.solar },
          { label: 'Bioenergy', value: 0.2, color: POWER.bio },
        ],
      },
    ],
  },
  {
    title: 'Great companies',
    companies: [
      {
        name: 'Equinor', initials: 'EQ', color: '#e31836', sector: 'Oil, gas & offshore wind',
        figure: '€94.2 bn', figureLabel: 'revenue 2025', detail: 'State-controlled energy group; record oil and gas output; headquartered in Stavanger',
        note: 'Reported revenues of $106.5 bn, converted at $1.13 per euro (2025 average). Net operating income $25.4 bn, net income $5.06 bn. The Norwegian state owns about two thirds.',
        confidence: 'computed', sourceName: 'Equinor full-year 2025 results (Feb 2026), via Il Sole 24 Ore',
      },
      {
        name: 'Norsk Hydro', initials: 'H', color: '#00a0d2', sector: 'Aluminium & renewable energy',
        figure: '€17.7 bn', figureLabel: 'revenue 2025', detail: 'Aluminium, hydropower and recycling; about 32,000 employees',
        note: `Revenue NOK 207,971 m ${NOK}. Adjusted EBITDA NOK 28,889 m. The state holds about a third of the shares.`,
        confidence: 'computed', sourceName: 'Hydro at a glance factsheet, Feb 2026',
      },
      {
        name: 'Yara International', initials: 'Y', color: '#003e7e', sector: 'Fertiliser',
        figure: '€13.9 bn', figureLabel: 'revenue 2025', detail: 'The world’s largest producer of mineral fertiliser by market reach; headquartered in Oslo',
        note: 'Revenue and other income of $15.7 bn, converted at $1.13 per euro. EBITDA excluding special items $2.8 bn, net income $1.37 bn.',
        confidence: 'computed', sourceName: 'Yara full-year 2025 results (Feb 2026), via Agriland',
      },
      {
        name: 'DNB', initials: 'DNB', color: '#00343e', sector: 'Banking',
        figure: '€4.5 bn', figureLabel: 'pre-tax operating profit 2025', detail: 'Norway’s largest bank; NOK 53.4 bn operating profit before tax',
        note: `A bank reports income, not sales, so only profit is shown and it is not comparable with the industrial firms. NOK 53.4 bn ${NOK}. The state owns about a third.`,
        confidence: 'computed', sourceName: 'DNB Q4 2025 report (Feb 2026)',
      },
      {
        name: 'Telenor', initials: 'T', color: '#009ad8', sector: 'Telecoms',
        figure: '€2.9 bn', figureLabel: 'adjusted EBITDA 2025', detail: 'Mobile networks in Norway, Sweden, Denmark, Finland and Bangladesh (Grameenphone)',
        note: `Adjusted EBITDA NOK 34.5 bn ${NOK}; free cash flow before M&A NOK 12.9 bn. Group revenue for the full year was not retrieved, so profit is shown instead; the state owns over half.`,
        confidence: 'computed', sourceName: 'Telenor Q4 and full-year 2025 report (Feb 2026)',
      },
    ],
    shareTitle: 'Their share of the economy',
    intro:
      'How much of the economy the biggest firms account for. Sales are not value added, so they can rival GDP.',
    bars: [
      {
        title: 'Who makes the business economy',
        year: '2024',
        confidence: 'computed',
        source: EUROSTAT_SIZE_2024,
        note: 'Share of value added in the business economy by firm size (people employed): €356.1 bn in total, oil and gas extraction included. Micro firms have under 10 people; small 10–49.',
        segments: [
          { label: 'Large (250+)', value: 57.6, color: '#8c3b2e' },
          { label: 'Medium (50–249)', value: 14.7, color: '#c98b3a' },
          { label: 'Small (10–49)', value: 11.9, color: '#a8a27a' },
          { label: 'Micro', value: 15.8, color: '#6f7a5a' },
        ],
      },
    ],
    stats: [
      {
        label: 'Top 5 firms',
        value: '27% of GDP',
        year: '2025',
        confidence: 'computed',
        note: '(€94.2 + 17.7 + 13.9 bn) = €125.8 bn of 2025 sales of the three sales-reporting firms (Equinor, Hydro, Yara) ÷ GDP of €470 bn. DNB and Telenor report profit, not sales, so they are left out of the sum. Much is earned abroad.',
        source: { name: 'Company results for 2025 (see each card); GDP from World Bank', url: 'https://data.worldbank.org/indicator/NY.GDP.MKTP.CD' },
      },
      {
        label: 'Large firms',
        value: '57.6%',
        year: '2024',
        confidence: 'computed',
        note: 'Share of business value added made by the 819 firms with 250 or more people: €205.1 bn of €356.1 bn. Oil and gas companies weigh heavily.',
        source: EUROSTAT_SIZE_2024,
      },
    ],
  },
];
