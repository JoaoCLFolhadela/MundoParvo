import type { StatSection, Source } from '../../types';
import { POWER_SOURCES } from '../../energy';
import { shared } from './shared';

const EUROSTAT_DEFICIT_2025: Source = {
  name: 'Eurostat, government deficit/surplus (gov_10dd_edpt1), 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/gov_10dd_edpt1/default/table',
};

const FITCH_2026: Source = {
  name: '444.hu: Fitch affirms Hungary at BBB and lifts the outlook to stable (4 Dec 2026)',
  url: 'https://444.hu/2026/12/04/egy-eve-a-bovli-szelere-lokte-az-orszagot-most-javitott-a-magyar-adossagkilatasokon-a-fitch',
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

const SECTOR_COLORS = {
  farming: '#6f7a5a', industry: '#8c3b2e', construction: '#a8a27a',
  trade: '#c98b3a', state: '#4f6b7a', other: '#9a7f6a',
};

const OWID_ENERGY: Source = {
  name: 'Our World in Data energy dataset (Ember, Energy Institute)',
  url: 'https://github.com/owid/energy-data',
};

const STOCKANALYSIS: Source = {
  name: 'StockAnalysis.com, largest companies in Hungary by revenue (trailing twelve months, aggregator)',
  url: 'https://stockanalysis.com/list/largest-companies-in-hungary-by-revenue/',
};

/** Power source inks, the same as the map's Energy layers */
const POWER = Object.fromEntries(POWER_SOURCES.map((p) => [p.id, p.colour])) as Record<(typeof POWER_SOURCES)[number]['id'], string>;

export const economy: StatSection[] = [
  {
    title: 'Treasury',
    stats: [
      { ...shared['GDP'], note: 'World Bank figure converted to euros. Hungary is a small, very open economy built around car, electronics and battery plants owned by foreign firms.' },
      shared['GDP per capita'],
      { ...shared['GDP growth'], note: 'Close to stagnation since 2023: weak exports to Germany and high borrowing costs held growth back.' },
      { ...shared['Unemployment'], note: 'International (ILO) measure; labour shortages are a bigger problem than joblessness.' },
      { ...shared['Inflation'], note: 'Among the highest in the EU in 2025, driven by food and services prices; price caps on some goods were in force.' },
      { ...shared['Exports'], note: 'Goods and services. Re-exports and foreign-owned plants make exports unusually large compared with the size of the economy.' },
      { ...shared['Public debt'], note: 'Above the EU’s 60% limit and rising; Fitch expects a peak near 77% of GDP in 2026.' },
      {
        label: 'Budget balance',
        value: '−4.7% deficit',
        year: '2025',
        confidence: 'official',
        note: 'General government deficit of €10.4 bn (Eurostat, ESA 2010). One of the largest in the EU; the new government has promised consolidation.',
        source: EUROSTAT_DEFICIT_2025,
      },
      {
        label: 'Credit rating',
        value: 'BBB',
        year: '2026',
        confidence: 'official',
        note: 'Fitch affirmed BBB on 4 December 2026 and lifted the outlook from negative to stable, citing the new government’s reform plans and euro-adoption goal. One notch above BBB-, the lowest investment grade. The article says Moody’s and S&P also left their ratings unchanged in recent weeks.',
        source: FITCH_2026,
      },
      { label: 'Currency', value: 'Hungarian forint (HUF)', note: 'Hungary is in the EU but not the euro area; the Tisza government has named euro adoption as a goal but set no date. Euro figures here are converted at each source’s stated rate.', confidence: 'official' },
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
        note: '€188 bn of value added. Manufacturing alone makes 17.1%. Other: professional and administrative services 10.6%, property 12.2%, information 5.4%, finance 4.4%, arts and other services 2.9%.',
        segments: [
          { label: 'Farming & fishing', value: 3.2, color: SECTOR_COLORS.farming },
          { label: 'Industry & energy', value: 20.3, color: SECTOR_COLORS.industry },
          { label: 'Construction', value: 6.0, color: SECTOR_COLORS.construction },
          { label: 'Trade, transport & tourism', value: 17.8, color: SECTOR_COLORS.trade },
          { label: 'State, schools & health', value: 17.2, color: SECTOR_COLORS.state },
          { label: 'Finance, property & other', value: 35.5, color: SECTOR_COLORS.other },
        ],
      },
      {
        title: 'What it exports',
        pie: true,
        year: '2025',
        confidence: 'computed',
        source: EUROSTAT_TRADE_2025,
        note: '€151.6 bn of goods. Machinery and vehicles include cars (Audi in Győr, Mercedes in Kecskemét, Suzuki in Esztergom), engines and the batteries and electronics of Korean and Chinese plants. Chemicals include medicines.',
        segments: [
          { label: 'Machinery & vehicles', value: 57.9, color: '#8c3b2e' },
          { label: 'Other manufactures', value: 15.6, color: '#c98b3a' },
          { label: 'Chemicals & medicines', value: 12.6, color: '#6f7a5a' },
          { label: 'Food & drink', value: 7.5, color: '#a8a27a' },
          { label: 'Fuels', value: 4.1, color: '#4f6b7a' },
          { label: 'Raw materials & other', value: 2.4, color: '#d8cdb0' },
        ],
      },
    ],
  },
  {
    title: 'Energy',
    stats: [
      {
        label: 'Power produced', indicator: 'power',
        value: '38.0 TWh',
        year: '2024',
        confidence: 'official',
        note: 'Electricity generated in Hungary, up from 29.4 TWh in 2014. Hungary uses far more than it makes.',
        source: OWID_ENERGY,
      },
      {
        label: 'Power per capita', indicator: 'powerPerPerson',
        value: '3,927 kWh',
        year: '2024',
        confidence: 'computed',
        note: 'Electricity generated divided by residents.',
        source: OWID_ENERGY,
      },
      {
        label: 'Renewable electricity', indicator: 'renewableShare',
        value: '31.5%',
        year: '2024',
        confidence: 'official',
        note: 'Share of electricity generated: solar, biomass, wind and hydro. Up from 10.6% in 2015 because of a rooftop and utility solar boom.',
        source: OWID_ENERGY,
      },
      {
        label: 'Energy use per capita', indicator: 'energyPerPerson',
        value: '26,050 kWh',
        year: '2024',
        confidence: 'computed',
        note: 'All primary energy (power, heating, transport fuel), divided by residents.',
        source: { name: 'Our World in Data: primary energy use per person (Energy Institute, EIA)', url: 'https://ourworldindata.org/grapher/energy-mix?metric=per_capita&source=total' },
      },
      shared['CO2 per capita'],
      {
        label: 'Top power source',
        value: 'Nuclear, 42.2%',
        year: '2024',
        confidence: 'official',
        note: 'Solar followed with 24.2%, then gas 18.8% and coal 6.4%.',
        source: OWID_ENERGY,
      },
      {
        label: 'Nuclear reactors',
        value: '4 running',
        year: '2026',
        confidence: 'official',
        note: 'All four VVER units of the Paks plant (1,638 MW net in total), built by the Soviet Union in the 1980s and licensed to run to the 2050s. Paks II, two new Rosatom reactors, is under construction after a 2014 Russian loan deal.',
        source: { name: 'GeoNuclearData (from IAEA PRIS), via the Mundo Parvo energy dataset', url: 'https://github.com/cristianst85/GeoNuclearData' },
      },
      {
        label: 'Power imports',
        value: '22% of use',
        year: '2024',
        confidence: 'computed',
        note: 'Net imports: 10.7 TWh of 48.7 TWh used, mostly from Slovakia, Austria and Ukraine. Hungary has been a net importer for years.',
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
        note: 'Share of electricity generated, by source. Hydro 0.6% and other 0.03% are not drawn separately.',
        segments: [
          { label: 'Nuclear', value: 42.2, color: POWER.nuclear },
          { label: 'Solar', value: 24.2, color: POWER.solar },
          { label: 'Gas', value: 18.8, color: POWER.gas },
          { label: 'Coal', value: 6.4, color: POWER.coal },
          { label: 'Bioenergy', value: 4.8, color: POWER.bio },
          { label: 'Wind', value: 1.8, color: POWER.wind },
          { label: 'Oil', value: 1.2, color: POWER.oil },
          { label: 'Hydro', value: 0.6, color: POWER.hydro },
        ],
      },
    ],
  },
  {
    title: 'Great companies',
    companies: [
      {
        name: 'MOL Group', initials: 'MOL', color: '#e30613', sector: 'Oil, gas & fuel retail',
        figure: '$28.3 bn', figureLabel: 'revenue, trailing 12 months', detail: 'Budapest-based refiner and fuel retailer across Central Europe; Százhalombatta refinery',
        note: 'Aggregator figure (currency inferred as US dollars, not confirmed); MOL’s own 2025 profit before tax was $1.3 bn, down 11%. Hungary’s largest company by revenue.',
        confidence: 'estimate', source: STOCKANALYSIS, sourceName: 'StockAnalysis.com (trailing revenue); MOL Group FY 2025 results for profit',
      },
      {
        name: 'Audi Hungaria', initials: 'AH', color: '#bb0a30', sector: 'Cars & engines',
        figure: '€9.2 bn', figureLabel: 'revenue 2025', detail: 'Győr plant: 200,756 cars and 1.59 million engines in 2025; 11,430 employees',
        note: 'Revenue of €9.222 bn, up 7%; the largest industrial plant in Hungary and a subsidiary of Volkswagen’s Audi.',
        confidence: 'official', sourceName: 'XpatLoop, citing Audi Hungaria 2025 results (Mar 2026)',
        source: { name: 'XpatLoop: 9 billion euro success for Audi in Hungary', url: 'https://xpatloop.com/channels/2026/03/biz-insight-9-billion-euro-success-for-audi-in-hungary.html' },
      },
      {
        name: 'OTP Bank', initials: 'OTP', color: '#3f9b2b', sector: 'Banking',
        figure: '€8.1 bn', figureLabel: 'revenue, trailing 12 months', detail: 'Largest Hungarian bank; branches in Bulgaria, Croatia, Serbia, Slovenia, Ukraine and others',
        note: 'Aggregator revenue of $9.19 bn converted at $1.13 per euro; a bank reports income, so it is not comparable with the industrial firms. Official profit after tax for 2025 was HUF 1,146 bn (€2.88 bn).',
        confidence: 'estimate', source: STOCKANALYSIS, sourceName: 'StockAnalysis.com; OTP Group FY 2025 results for profit',
      },
      {
        name: 'Magyar Telekom', initials: 'MT', color: '#e20074', sector: 'Telecoms',
        figure: '€2.5 bn', figureLabel: 'revenue 2025', detail: 'Hungary’s largest phone and broadband company, owned by Deutsche Telekom',
        note: 'Revenue of nearly HUF 984 bn, up 1.7%, converted at about HUF 395 per euro (2025 average, approximate). Adjusted net income exceeded HUF 207 bn.',
        confidence: 'computed', source: { name: 'Magyar Telekom, Q4 and full-year 2025 results (25 Feb 2026)', url: 'https://www.telekom.hu/about_us/press_room/press_releases/2026/february_25' },
        sourceName: 'Magyar Telekom, full-year 2025 results',
      },
      {
        name: 'Gedeon Richter', initials: 'GR', color: '#005baa', sector: 'Pharmaceuticals',
        figure: '€2.5 bn', figureLabel: 'revenue, trailing 12 months', detail: 'Budapest drugmaker: women’s health, central nervous system drugs, biosimilars',
        note: 'Aggregator revenue of $2.84 bn converted at $1.13 per euro; no company filing was checked.',
        confidence: 'estimate', source: STOCKANALYSIS, sourceName: 'StockAnalysis.com (trailing revenue)',
      },
    ],
    shareTitle: 'Their share of the economy',
    intro:
      'How much of the economy the biggest firms account for. Sales are not value added, so they can rival GDP. MOL is not in the Eurostat comparisons because it earns most abroad.',
    bars: [
      {
        title: 'Who makes the business economy',
        year: '2024',
        confidence: 'computed',
        source: EUROSTAT_SIZE_2024,
        note: 'Share of value added in the business economy by firm size (people employed): €117.5 bn in total. Micro firms have under 10 people; small 10–49.',
        segments: [
          { label: 'Large (250+)', value: 46.0, color: '#8c3b2e' },
          { label: 'Medium (50–249)', value: 17.1, color: '#c98b3a' },
          { label: 'Small (10–49)', value: 17.4, color: '#a8a27a' },
          { label: 'Micro', value: 19.5, color: '#6f7a5a' },
        ],
      },
    ],
    stats: [
      {
        label: 'Top 5 firms',
        value: '22% of GDP',
        year: '2025',
        confidence: 'estimate',
        note: '(€25.1 + 9.2 + 8.1 + 2.5 + 2.5 bn) = €47.4 bn in revenue ÷ GDP of €218 bn. Three of the five figures are aggregator numbers converted from dollars at $1.13 per euro, and the bank and the oil firm earn much of it abroad, so treat it as a rough size, not a share.',
        source: { name: 'Company results and StockAnalysis.com (see each card); GDP from World Bank', url: 'https://data.worldbank.org/indicator/NY.GDP.MKTP.CD' },
      },
      {
        label: 'Large firms',
        value: '46.0%',
        year: '2024',
        confidence: 'computed',
        note: 'Share of business value added made by firms with 250 or more people: €54.0 bn of €117.5 bn. Foreign-controlled firms dominate vehicles, electronics and electrical equipment.',
        source: EUROSTAT_SIZE_2024,
      },
    ],
  },
];
