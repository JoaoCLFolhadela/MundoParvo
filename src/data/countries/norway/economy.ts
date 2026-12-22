import type { StatSection, Source } from '../../types';
import { POWER_SOURCES } from '../../energy';
import { shared } from './shared';

const NOK = 'at 11.747 kroner per euro (2025 average, World Bank)';

const IMF_WEO: Source = {
  name: 'IMF DataMapper (World Economic Outlook): general government gross debt and net lending, % of GDP',
  url: 'https://www.imf.org/external/datamapper/GGXWDG_NGDP',
};
const IMF_BALANCE: Source = {
  name: 'IMF DataMapper (World Economic Outlook): general government net lending/borrowing, % of GDP',
  url: 'https://www.imf.org/external/datamapper/GGXCNL_NGDP',
};
const WIKI_ECON: Source = {
  name: 'Wikipedia: Economy of Norway (credit ratings of S&P, Moody’s, Fitch and Scope)',
  url: 'https://en.wikipedia.org/wiki/Economy_of_Norway',
};
const FACTBOOK: Source = {
  name: 'CIA World Factbook (final edition, Jan 2026): Norway',
  url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/no.json',
};
const SSB_TRADE: Source = {
  name: 'Statistics Norway (SSB), external trade in goods, 2025',
  url: 'https://www.ssb.no/en/utenriksokonomi/utenrikshandel/statistikk/utenrikshandel-med-varer',
};
const SSB_FIRMS: Source = {
  name: 'Statistics Norway (SSB), active enterprises and employed persons by size, 2024',
  url: 'https://www.ssb.no/en/virksomheter-foretak-og-regnskap/virksomheter-og-foretak/statistikk/foretak',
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
        value: '+10.6% surplus',
        year: '2025',
        confidence: 'estimate',
        note: 'IMF estimate of the general government balance, inflated by oil and gas income. Excluding oil, the state runs a large structural deficit of 12.6% of trend mainland GDP (IMF, 2026), financed by up to 3% a year from the wealth fund.',
        source: IMF_BALANCE,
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
    title: 'Industry & trade',
    stats: [],
    bars: [
      {
        title: 'What it makes',
        pie: true,
        year: '2024',
        confidence: 'estimate',
        source: FACTBOOK,
        note: 'Share of GDP by sector of origin, CIA Factbook 2024 estimate. The Factbook says figures may not total 100% because some consumption is not allocated to a sector, so the remaining 9.2% is shown as taxes and unallocated. Industry includes oil and gas extraction, shipping-related manufacturing, metals and construction.',
        segments: [
          { label: 'Farming, forestry & fishing', value: 2.0, color: '#6f7a5a' },
          { label: 'Industry, oil & construction', value: 37.0, color: '#8c3b2e' },
          { label: 'Services', value: 51.8, color: '#4f6b7a' },
          { label: 'Taxes & unallocated', value: 9.2, color: '#9a7f6a' },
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
        value: '10% of use',
        year: '2023',
        confidence: 'computed',
        note: 'Gross imports of 13.2 TWh against use of 127.3 TWh. Norway is still a net exporter: it sold 31.0 TWh abroad, mostly to Sweden, Denmark, the Netherlands, Germany and the UK, and buys back power when its reservoirs are low.',
        source: FACTBOOK,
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
        source: SSB_FIRMS,
        note: 'Share of jobs, not of value added (value added by size class was not available for Norway): of 1,677,808 people employed in active enterprises, by enterprise size in number of employees. Firms with 10 or more are not split further by SSB.',
        segments: [
          { label: '10 or more employed', value: 77.9, color: '#8c3b2e' },
          { label: '5–9 employed', value: 9.4, color: '#c98b3a' },
          { label: '1–4 employed', value: 12.7, color: '#6f7a5a' },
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
        value: 'Not available',
        year: '2024',
        confidence: 'estimate',
        note: 'The share of business value added made by firms with 250 or more people could not be retrieved for Norway (Eurostat’s database was unreachable and SSB publishes size bands of 10 or more). 77.9% of jobs are in firms with 10 or more employees. Flagged as a gap.',
        source: SSB_FIRMS,
      },
    ],
  },
];
