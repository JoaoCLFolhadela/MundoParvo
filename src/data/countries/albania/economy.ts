import type { StatSection, Source } from '../../types';
import { shared } from './shared';
import { POWER_SOURCES } from '../../energy';

const EUROSTAT_SIZE: Source = {
  name: 'Eurostat (sbs_sc_ovw), business economy by size class, 2024',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/sbs_sc_ovw/default/table',
};
const EUROSTAT_POWER: Source = {
  name: 'Eurostat (nrg_cb_e), electricity imports, exports and production',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/nrg_cb_e/default/table',
};
const MOODYS_SEP: Source = {
  name: 'Moody\'s Ratings, Albania outlook changed to positive (18 September 2026)',
  url: 'https://shqiptarja.com/uploads/ckeditor/6aae8aa8a60c3Rating_Action-Moodys-Ratings-changes-18Sep2026-PR_527736_watermark%20(1).pdf',
};
const IMF_BALANCE: Source = {
  name: 'IMF World Economic Outlook (GGXCNL_NGDP), general government net lending',
  url: 'https://www.imf.org/external/datamapper/GGXCNL_NGDP',
};
const FX_NOTE = 'Converted at the 2025 average of 98.086 lek per euro (ECB reference rates, via the project FX table), so 1 lek = €0.0102.';

const INSTAT_GDP: Source = {
  name: 'INSTAT, Gross Domestic Product 2025 (semi-final)',
  url: 'https://www.instat.gov.al/en/themes/economy-and-finance/national-accounts/publication/2026/gross-domestic-product-2025star/',
};
const INSTAT_TRADE: Source = {
  name: 'INSTAT, Foreign trade in goods 2025',
  url: 'https://www.instat.gov.al/media/ojph5m2i/tregtia-e-jashtme-2025-anglisht.pdf',
};
const IMF_DEBT: Source = {
  name: 'IMF World Economic Outlook (GGXWDG_NGDP)',
  url: 'https://www.imf.org/external/datamapper/GGXWDG_NGDP',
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
        confidence: 'official',
        note: 'General government net borrowing (IMF series), up from 0.7% in 2024.',
        source: IMF_BALANCE,
      },
      {
        label: 'Credit rating',
        value: 'Ba3 (Moody\'s)',
        year: '2026',
        confidence: 'official',
        note: 'Moody\'s changed the outlook to positive and affirmed Ba3 on 18 September 2026. That is three notches below investment grade. S&P rates Albania BB (date not checked).',
        source: MOODYS_SEP,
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
      shared['CO2 per capita'],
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
        value: '4% of use',
        year: '2024',
        confidence: 'computed',
        note: 'Net imports of 0.33 TWh: 2.67 TWh imported and 2.33 TWh exported against 8.6 TWh used. Dry years force heavy imports (about 10% of use in 2025), wet years allow exports.',
        source: EUROSTAT_POWER,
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
        confidence: 'official',
        source: EUROSTAT_SIZE,
        note: 'Share of value added in the business economy by firm size (people employed): €10.0 bn in all. Micro firms have under 10 people; small 10–49.',
        segments: [
          { label: 'Large (250+)', value: 21.9, color: '#8c3b2e' },
          { label: 'Medium (50–249)', value: 24.0, color: '#c98b3a' },
          { label: 'Small (10–49)', value: 25.7, color: '#a8a27a' },
          { label: 'Micro', value: 28.4, color: '#6f7a5a' },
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
        value: '21.9%',
        year: '2024',
        confidence: 'official',
        note: 'Share of business value added made by firms with 250 or more people (Eurostat). INSTAT counts jobs instead: firms with 50 or more staff employed 49.6% in 2024.',
        source: EUROSTAT_SIZE,
      },
    ],
  },
];
