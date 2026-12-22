import type { StatSection, Source } from '../../types';
import { shared } from './shared';
import { POWER_SOURCES } from '../../energy';

const FX_NOTE = 'Converted at the 2025 average of 98.086 lek per euro (ECB reference rates, via the project FX table), so 1 lek = €0.0102.';

const INSTAT_GDP: Source = {
  name: 'INSTAT, Gross Domestic Product 2025 (semi-final)',
  url: 'https://www.instat.gov.al/en/themes/economy-and-finance/national-accounts/publication/2026/gross-domestic-product-2025star/',
};
const INSTAT_TRADE: Source = {
  name: 'INSTAT, Foreign trade in goods 2025',
  url: 'https://www.instat.gov.al/media/ojph5m2i/tregtia-e-jashtme-2025-anglisht.pdf',
};
const INSTAT_REGISTER: Source = {
  name: 'INSTAT, Business registers 2024',
  url: 'https://www.instat.gov.al/media/15414/regjistrat-e-biznesit-2024.pdf',
};
const IMF_DEBT: Source = {
  name: 'IMF World Economic Outlook (GGXWDG_NGDP)',
  url: 'https://www.imf.org/external/datamapper/GGXWDG_NGDP',
};
const MOODYS: Source = {
  name: 'Albanian Daily News, Moody\'s affirms Ba3 (14 March 2026)',
  url: 'https://albaniandailynews.com/news/moody-s-reaffirms-albania-s-ba3-rating-forecasts-3-5-economic-growth-for-2026',
};
const BOA: Source = {
  name: 'ECB euro reference rates, 2025 average (lek)',
  url: 'https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/eurofxref-graph-all.en.html',
};
const OWID_ENERGY: Source = {
  name: 'Our World in Data energy dataset (Ember, Energy Institute)',
  url: 'https://github.com/owid/energy-data',
};
const FACTBOOK_ENERGY: Source = {
  name: 'CIA World Factbook (final edition, Jan 2026), Energy',
  url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/al.json',
};
const STATISTA_TOP: Source = {
  name: 'Statista, largest companies in Albania by revenue',
  url: 'https://statista.com/statistics/1317483/albania-largest-companies-by-revenue',
};
const TIRANA_TIMES: Source = {
  name: 'Tirana Times, top private companies by 2008 turnover',
  url: 'https://www.tiranatimes.com/?p=107800',
};

const SECTOR_COLORS = {
  farming: '#6f7a5a', industry: '#8c3b2e', construction: '#a8a27a',
  trade: '#c98b3a', state: '#4f6b7a', other: '#9a7f6a',
};
const POWER = Object.fromEntries(POWER_SOURCES.map((p) => [p.id, p.colour])) as Record<(typeof POWER_SOURCES)[number]['id'], string>;

export const economy: StatSection[] = [
  {
    title: 'Treasury',
    stats: [
      { ...shared['GDP'] },
      { ...shared['GDP per capita'] },
      { ...shared['GDP growth'] },
      { ...shared['Unemployment'] },
      { ...shared['Inflation'] },
      { ...shared['Exports'] },
      {
        label: 'Public debt', indicator: 'debt',
        value: '53.8% of GDP',
        year: '2025',
        confidence: 'official',
        note: 'General government gross debt (IMF series). Moody\'s puts it at 52.6% for 2025. Down from 75.1% in 2020 as the economy grew and the euro share of debt was managed.',
        source: IMF_DEBT,
      },
      {
        label: 'Budget balance',
        value: '−1.8% deficit',
        year: '2025',
        confidence: 'estimate',
        note: 'Estimate for 2025 as reported by Moody\'s (March 2026): up from 0.7% in 2024 and below the government\'s 2.4% target. Final outturn not checked.',
        source: MOODYS,
      },
      {
        label: 'Credit rating',
        value: 'Ba3 (Moody\'s)',
        year: '2026',
        confidence: 'official',
        note: 'Moody\'s affirmed Ba3 with a stable outlook in March 2026. That is three notches below investment grade. S&P rates Albania BB (upgraded, stable outlook; date not checked).',
        source: MOODYS,
      },
      {
        label: 'Currency',
        value: 'Albanian lek (ALL)',
        confidence: 'official',
        note: `Not in the euro; Albania is an EU candidate since 2014. ${FX_NOTE}`,
        source: BOA,
      },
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
        source: INSTAT_GDP,
        note: 'Gross value added at basic prices, ALL 2,286,253 million (€23.3 bn). Farming is unusually large: about a sixth of output. Finance, property & other: information 2.8%, finance 1.9%, property 6.2%, professional and support services 7.8%, arts and other services 2.1%. Industry includes mining, manufacturing and power.',
        segments: [
          { label: 'Farming & fishing', value: 16.9, color: SECTOR_COLORS.farming },
          { label: 'Industry & energy', value: 11.7, color: SECTOR_COLORS.industry },
          { label: 'Construction', value: 14.5, color: SECTOR_COLORS.construction },
          { label: 'Trade, transport & tourism', value: 22.5, color: SECTOR_COLORS.trade },
          { label: 'State, schools & health', value: 13.6, color: SECTOR_COLORS.state },
          { label: 'Finance, property & other', value: 20.8, color: SECTOR_COLORS.other },
        ],
      },
      {
        title: 'What it exports',
        pie: true,
        year: '2025',
        confidence: 'computed',
        source: INSTAT_TRADE,
        note: `Goods exports of ALL 346.1 bn (€3.5 bn), by INSTAT's product sections. "Clothing, footwear & other made goods" is largely garments and shoes sewn for Italian and other EU firms. Rounded to sum to 100. ${FX_NOTE}`,
        segments: [
          { label: 'Clothing, footwear & other made goods', value: 32.9, color: '#8c3b2e' },
          { label: 'Raw materials, ores & fuels', value: 19.1, color: '#6f7a5a' },
          { label: 'Metals & other manufactures', value: 19.7, color: '#a8a27a' },
          { label: 'Food & drink', value: 14.4, color: '#c98b3a' },
          { label: 'Vehicles & machinery', value: 11.3, color: '#4f6b7a' },
          { label: 'Chemicals & other', value: 2.6, color: '#9a7f6a' },
        ],
      },
    ],
  },
  {
    title: 'Energy',
    stats: [
      {
        label: 'Power produced', indicator: 'power',
        value: '8.3 TWh',
        year: '2024',
        confidence: 'official',
        note: 'Electricity generated in Albania. Output swings with rainfall: 9.0 TWh in 2023, 4.5 TWh in 2017.',
        source: OWID_ENERGY,
      },
      {
        label: 'Power per capita', indicator: 'powerPerPerson',
        value: '2,987 kWh',
        year: '2024',
        confidence: 'computed',
        note: 'Electricity generated divided by residents.',
        source: OWID_ENERGY,
      },
      {
        label: 'Renewable electricity', indicator: 'renewableShare',
        value: '100%',
        year: '2024',
        confidence: 'official',
        note: 'All power is hydro and solar; there are no fossil or nuclear plants running (the Vlorë gas plant is idle).',
        source: OWID_ENERGY,
      },
      {
        label: 'Energy use per capita', indicator: 'energyPerPerson',
        value: '9,168 kWh',
        year: '2024',
        confidence: 'computed',
        note: 'All primary energy (power, heating, transport fuel), divided by residents.',
        source: { name: 'Our World in Data: primary energy use per person (Energy Institute, EIA)', url: 'https://ourworldindata.org/grapher/energy-mix?metric=per_capita&source=total' },
      },
      {
        label: 'Top power source',
        value: 'Hydro, 95.9%',
        year: '2024',
        confidence: 'official',
        note: 'Run mostly by the Drin river cascade (Fierza, Koman, Vau i Dejës); solar made 4.1%.',
        source: OWID_ENERGY,
      },
      {
        label: 'Nuclear reactors',
        value: 'None',
        year: '2025',
        confidence: 'official',
        note: 'No power reactors. A small research reactor in Tirana was shut down in 2002.',
        source: FACTBOOK_ENERGY,
      },
      {
        label: 'Power imports',
        value: 'Imports 25.7% of use',
        year: '2023',
        confidence: 'computed',
        note: 'Imports of 1.92 TWh against 7.49 TWh consumed; exports were 2.20 TWh, so trade is roughly balanced over the year. Dry years force heavy imports, wet years allow exports.',
        source: FACTBOOK_ENERGY,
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
          { label: 'Hydro', value: 95.9, color: POWER.hydro },
          { label: 'Solar', value: 4.1, color: POWER.solar },
        ],
      },
    ],
  },
  {
    title: 'Great companies',
    companies: [
      {
        name: 'OSHEE', initials: 'OS', color: '#1f3b57', sector: 'Electricity distribution',
        figure: '€469 m', figureLabel: 'revenue 2020', detail: 'Tirana; state-owned distribution operator',
        note: 'Over €469 million in revenue in 2020, the latest figure that could be found; far older than other ledgers. About 1.7% of today\'s GDP. Statista says "over", so this is a floor.',
        confidence: 'estimate', source: STATISTA_TOP, sourceName: 'Statista, via INSTAT/press, 2020',
      },
      {
        name: 'Kastrati Group', initials: 'KG', color: '#6b5a3f', sector: 'Fuel supply & retail',
        figure: '€377 m', figureLabel: 'revenue 2020', detail: 'Tirana; petroleum supplier',
        note: 'Over €377 million in 2020, the latest figure found. A floor, not an exact count.',
        confidence: 'estimate', source: STATISTA_TOP, sourceName: 'Statista, 2020',
      },
      {
        name: 'Taci Group', initials: 'TG', color: '#a01824', sector: 'Fuel & trading',
        figure: '€300 m', figureLabel: 'revenue, year not stated', detail: 'Tirana; petroleum and trade',
        note: 'A press report gives "over €300 million annually" with no year (published around 2009). Treat as a rough size only.',
        confidence: 'estimate', source: TIRANA_TIMES, sourceName: 'Tirana Times, c. 2009',
      },
      {
        name: 'Vodafone Albania', initials: 'VA', color: '#d12b2b', sector: 'Mobile telecoms',
        figure: '€219 m', figureLabel: 'revenue 2008', detail: 'Tirana; largest mobile operator',
        note: 'Turnover of €219 million in 2008. Very old: no later audited figure was found. The firm is the second-largest private firm in that list.',
        confidence: 'estimate', source: TIRANA_TIMES, sourceName: 'Tirana Times, 2008 turnover',
      },
      {
        name: 'ARMO', initials: 'AR', color: '#4f6b7a', sector: 'Oil refining & fuel',
        figure: '€187 m', figureLabel: 'revenue 2008', detail: 'Vlorë; refinery and fuel retail',
        note: 'Turnover of €187 million in 2008, the latest figure found. The company has since changed hands and the Vlorë refinery has been idle for years.',
        confidence: 'estimate', source: TIRANA_TIMES, sourceName: 'Tirana Times, 2008 turnover',
      },
    ],
    shareTitle: 'Their share of the economy',
    intro:
      'Albania publishes no ranked list of firms by sales. The five here are the largest named in the press with a figure, but the years run from 2008 to 2020, so treat them as rough sizes.',
    bars: [
      {
        title: 'Who makes the business economy',
        year: '2024',
        confidence: 'computed',
        source: INSTAT_REGISTER,
        note: 'Share of people employed in active enterprises (farmers excluded), by firm size. Firms with 50 or more staff employ 49.6% and those with 1–4 staff 22.6%; the 5–49 band is the remainder (27.8%). Employment, not value added: no size split of value added was found.',
        segments: [
          { label: 'Large (50+)', value: 49.6, color: '#8c3b2e' },
          { label: 'Small & medium (5–49)', value: 27.8, color: '#c98b3a' },
          { label: 'Micro (1–4)', value: 22.6, color: '#6f7a5a' },
        ],
      },
    ],
    stats: [
      {
        label: 'Top 5 firms',
        value: '5.7% of GDP',
        year: '2008–2020',
        confidence: 'estimate',
        note: '(€469 + 377 + 300 + 219 + 187 m) = €1,552 m ÷ GDP of €27 bn. Mixes figures from 2008 to 2020 and counts sales, not value added, so it is only a rough guide.',
        source: STATISTA_TOP,
      },
      {
        label: 'Large firms',
        value: '49.6% of jobs',
        year: '2024',
        confidence: 'official',
        note: 'Share of employed persons working in enterprises with 50 or more staff (2,020 of 132,172 enterprises). Albania\'s source uses 50+, not the EU\'s 250+, and counts jobs, not value added.',
        source: INSTAT_REGISTER,
      },
    ],
  },
];
