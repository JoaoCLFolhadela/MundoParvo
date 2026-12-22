import type { StatSection, Source } from '../../types';
import { POWER_SOURCES } from '../../energy';
import { shared } from './shared';
// Company logos from Wikimedia Commons, where a free file exists
import orlenLogo from './logos/orlen.png';
import pkoLogo from './logos/pko.png';
import kghmLogo from './logos/kghm.png';

const EUROSTAT_DEFICIT_2025: Source = {
  name: 'Eurostat, government deficit/surplus (gov_10dd_edpt1), 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/gov_10dd_edpt1/default/table',
};


const EUROSTAT_SIZE_2024: Source = {
  name: 'Eurostat, enterprise statistics by size class (sbs_sc_ovw), 2024',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/sbs_sc_ovw/default/table',
};

const EUROSTAT_GVA_2025: Source = {
  name: 'Eurostat, value added by industry (nama_10_a10), 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/nama_10_a10/default/table',
};

const EUROSTAT_TRADE_2025: Source = {
  name: 'Eurostat, EU trade since 2002 by SITC (ext_lt_intratrd), 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/ext_lt_intratrd/default/table',
};

const FORBES_2025: Source = {
  name: 'Forbes Global 2000 (2025 revenue, as quoted on each company’s Wikipedia page), converted at $1.13 per euro',
  url: 'https://www.forbes.com/lists/global2000/',
};

const SECTOR_COLORS = {
  farming: '#6f7a5a', industry: '#8c3b2e', construction: '#a8a27a',
  trade: '#c98b3a', state: '#4f6b7a', other: '#9a7f6a',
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
      { ...shared['GDP'], note: 'World Bank figure converted to euros. The largest economy in Central and Eastern Europe and the sixth largest in the EU.' },
      shared['GDP per capita'],
      { ...shared['GDP growth'], note: 'Among the fastest-growing economies in the EU, driven by household spending and EU-funded investment.' },
      { ...shared['Unemployment'], note: 'International (ILO) measure: among the lowest rates in the EU.' },
      shared['Inflation'],
      { ...shared['Exports'], note: 'Goods and services. Germany is by far the largest buyer.' },
      { ...shared['Public debt'], note: 'Rising: the deficit has stayed above 6% of GDP for several years, mostly from defence and social spending.' },
      {
        label: 'Budget balance',
        value: '−7.2% deficit',
        year: '2025',
        confidence: 'official',
        note: 'A deficit of €66.9 bn for general government (Eurostat, ESA 2010), one of the largest in the EU. Poland is under the EU excessive deficit procedure.',
        source: EUROSTAT_DEFICIT_2025,
      },
      {
        label: 'Credit rating',
        value: 'A- / A3',
        year: '2026',
        confidence: 'estimate',
        note: 'A- from S&P and Fitch, both with a negative outlook; Moody’s cut its grade from A2 to A3 in September 2026 (stable).',
        source: { name: 'Notes from Poland: Moody’s cuts Poland’s rating (19 Sep 2026)', url: 'https://notesfrompoland.com/2026/09/19/moodys-cuts-polands-credit-rating-to-lowest-level-since-2002/' },
      },
      { label: 'Currency', value: 'Złoty (PLN)', note: 'Poland is in the EU but has kept its own currency and has not set a date for the euro. 1 euro is about 4.24 złoty (2025 average), the rate used for every euro figure in this ledger.', confidence: 'official' },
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
        note: '€814 bn of value added. Manufacturing alone makes about a fifth. Other: professional and administrative services 8.9%, property 6.2%, information 5.2%, finance 5.1%, arts and other services 1.9%.',
        segments: [
          { label: 'Farming & fishing', value: 3.0, color: SECTOR_COLORS.farming },
          { label: 'Industry & energy', value: 22.2, color: SECTOR_COLORS.industry },
          { label: 'Construction', value: 7.0, color: SECTOR_COLORS.construction },
          { label: 'Trade, transport & tourism', value: 23.0, color: SECTOR_COLORS.trade },
          { label: 'State, schools & health', value: 17.5, color: SECTOR_COLORS.state },
          { label: 'Finance, property & other', value: 27.3, color: SECTOR_COLORS.other },
        ],
      },
      {
        title: 'What it exports',
        pie: true,
        year: '2025',
        confidence: 'computed',
        source: EUROSTAT_TRADE_2025,
        note: '€366 bn of goods. Machinery and vehicles include cars, buses, electric-vehicle batteries and household appliances; other manufactures include furniture, metals and plastics. Food and drink is a strength: Poland is the EU’s top poultry exporter.',
        segments: [
          { label: 'Machinery & vehicles', value: 37.1, color: '#8c3b2e' },
          { label: 'Other manufactures', value: 33.9, color: '#c98b3a' },
          { label: 'Food & drink', value: 15.2, color: '#a8a27a' },
          { label: 'Chemicals & medicines', value: 9.3, color: '#6f7a5a' },
          { label: 'Fuels', value: 2.2, color: '#4f6b7a' },
          { label: 'Raw materials & other', value: 2.3, color: '#d8cdb0' },
        ],
      },
    ],
  },
  {
    title: 'Energy',
    stats: [
      {
        label: 'Power produced', indicator: 'power',
        value: '172.1 TWh',
        year: '2024',
        confidence: 'official',
        note: 'Electricity generated in Poland; the biggest producer in Central Europe.',
        source: OWID_ENERGY,
      },
      {
        label: 'Power per capita', indicator: 'powerPerPerson',
        value: '4,466 kWh',
        year: '2024',
        confidence: 'computed',
        note: 'Electricity generated divided by residents (population base used by Our World in Data).',
        source: OWID_ENERGY,
      },
      {
        label: 'Renewable electricity', indicator: 'renewableShare',
        value: '31.1%',
        year: '2024',
        confidence: 'official',
        note: 'Share of electricity generated: wind, solar, biomass and hydro. Up from 27.7% in 2023, driven by solar and onshore wind.',
        source: OWID_ENERGY,
      },
      {
        label: 'Energy use per capita', indicator: 'energyPerPerson',
        value: '27,480 kWh',
        year: '2024',
        confidence: 'computed',
        note: 'All primary energy (power, heating, transport fuel), divided by residents.',
        source: { name: 'Our World in Data: primary energy use per person (Energy Institute, EIA)', url: 'https://ourworldindata.org/grapher/energy-mix?metric=per_capita&source=total' },
      },
      shared['CO2 per capita'],
      {
        label: 'Top power source',
        value: 'Coal, 54.3%',
        year: '2024',
        confidence: 'official',
        note: 'Hard coal and lignite together, down from about 60% in 2023. Wind followed with 15.0%, then gas 11.9% and solar 10.3%.',
        source: OWID_ENERGY,
      },
      {
        label: 'Nuclear reactors',
        value: 'None running',
        year: '2026',
        confidence: 'official',
        note: 'Poland has no nuclear power yet. The government plans the first large reactors (Westinghouse AP1000) at Lubiatowo-Kopalino on the Baltic coast, with the first unit scheduled for the mid-2030s.',
        source: { name: 'World Nuclear Association: Nuclear power in Poland', url: 'https://world-nuclear.org/information-library/country-profiles/countries-o-s/poland' },
      },
      {
        label: 'Power imports',
        value: '1.1% of use',
        year: '2024',
        confidence: 'computed',
        note: 'Net imports: 2.0 TWh of 174.1 TWh used, down from 3.7 TWh in 2023.',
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
          { label: 'Coal', value: 54.3, color: POWER.coal },
          { label: 'Wind', value: 15.0, color: POWER.wind },
          { label: 'Gas', value: 11.9, color: POWER.gas },
          { label: 'Solar', value: 10.3, color: POWER.solar },
          { label: 'Bioenergy', value: 4.6, color: POWER.bio },
          { label: 'Oil', value: 2.6, color: POWER.oil },
          { label: 'Hydro', value: 1.2, color: POWER.hydro },
        ],
      },
    ],
  },
  {
    title: 'Great companies',
    companies: [
      {
        name: 'Orlen', logo: orlenLogo, initials: 'O', color: '#d71920', sector: 'Oil, fuel & power',
        figure: '€63.0 bn', figureLabel: 'revenue 2025', detail: 'Refineries, petrol stations, petrochemicals and gas; absorbed Lotos and PGNiG; state-controlled',
        note: 'Revenue PLN 267.3 bn, converted at 4.24 złoty per euro; net profit PLN 11.2 bn. The largest company in Central and Eastern Europe.',
        confidence: 'computed', sourceName: 'ORLEN Group 2025 results (Feb 2026)',
      },
      {
        name: 'PZU', initials: 'PZU', color: '#0a3a78', sector: 'Insurance',
        figure: '€17.6 bn', figureLabel: 'revenue 2025', detail: 'Poland’s largest insurer, also Pekao bank; state-influenced',
        note: 'Revenue $19.89 bn converted at $1.13 per euro; net income $3.72 bn. Total assets $142.8 bn.',
        confidence: 'computed', sourceName: 'PZU Annual Report 2025, via Wikipedia',
      },
      {
        name: 'PKO Bank Polski', logo: pkoLogo, initials: 'PKO', color: '#003574', sector: 'Banking',
        figure: '€2.5 bn', figureLabel: 'net profit 2025', detail: 'Poland’s biggest bank, 26,300 staff; total assets €137.5 bn',
        note: 'Net profit PLN 10.682 bn and assets PLN 583.1 bn, converted at 4.24 złoty per euro. A bank reports profit, not sales, so the figure is not comparable with the industrial firms.',
        confidence: 'computed', sourceName: 'PKO Bank Polski consolidated statements 2025, via Wikipedia',
      },
      {
        name: 'KGHM Polska Miedź', logo: kghmLogo, initials: 'KGHM', color: '#c8102e', sector: 'Copper & silver mining',
        figure: '€8.6 bn', figureLabel: 'revenue 2025', detail: 'One of the world’s largest copper and silver producers, in Lower Silesia; state-controlled',
        note: 'Revenue PLN 36.4 bn, converted at 4.24 złoty per euro; net profit PLN 3.7 bn. Poland is among the world’s top silver producers thanks to KGHM.',
        confidence: 'computed', sourceName: 'KGHM 2025 results',
      },
      {
        name: 'Dino Polska', initials: 'D', color: '#e4002b', sector: 'Food retail',
        figure: '€6.5 bn', figureLabel: 'revenue 2025', detail: 'Small supermarkets in towns and villages, with over 3,000 stores; private',
        note: 'Revenue $7.36 bn converted at $1.13 per euro; net income $378 m (Forbes figures). The company’s own results are higher in złoty, so treat the euro figure as a floor.',
        confidence: 'computed', sourceName: 'Forbes Global 2000 (2025), via Wikipedia',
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
        note: 'Share of value added in the business economy by firm size (people employed): €481 bn in total. Micro firms have under 10 people; small 10–49.',
        segments: [
          { label: 'Large (250+)', value: 49.8, color: '#8c3b2e' },
          { label: 'Medium (50–249)', value: 15.2, color: '#c98b3a' },
          { label: 'Small (10–49)', value: 13.9, color: '#a8a27a' },
          { label: 'Micro', value: 21.1, color: '#6f7a5a' },
        ],
      },
    ],
    stats: [
      {
        label: 'Top 5 firms',
        value: '10.4% of GDP',
        year: '2025',
        confidence: 'computed',
        note: '(€63.0 + 17.6 + 8.6 + 6.5 bn) = €95.7 bn in worldwide revenue of Orlen, PZU, KGHM and Dino ÷ GDP of €921 bn. The PZU and Dino figures are from the Forbes 2025 list. PKO Bank Polski reports profit, not sales, so it is left out of the sum.',
        source: FORBES_2025,
      },
      {
        label: 'Large firms',
        value: '49.8%',
        year: '2024',
        confidence: 'computed',
        note: 'Share of business value added made by firms with 250 or more people: €239.5 bn of €481.4 bn.',
        source: EUROSTAT_SIZE_2024,
      },
    ],
  },
];
