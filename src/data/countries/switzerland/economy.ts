import type { StatSection, Source } from '../../types';
import { POWER_SOURCES } from '../../energy';
// Company logos from Wikimedia Commons, shown to identify each firm
import glencoreLogo from './logos/glencore.svg';
import nestleLogo from './logos/nestle.svg';
import rocheLogo from './logos/roche.svg';
import novartisLogo from './logos/novartis.svg';

const EUROSTAT_NA: Source = {
  name: 'Eurostat, national accounts (nama_10_gdp), 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/nama_10_gdp/default/table',
};

const SECO_GDP_2025: Source = {
  name: 'SECO, GDP 2025 (Swiss State Secretariat for Economic Affairs)',
  url: 'https://www.seco.admin.ch/en/newnsb/mFIgs3127AHFrl1muFg2i',
};

const EUROSTAT_UNEMP: Source = {
  name: 'Eurostat, unemployment rate (une_rt_a), 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/une_rt_a/default/table',
};

const EUROSTAT_HICP: Source = {
  name: 'Eurostat, HICP annual average (prc_hicp_aind), 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/prc_hicp_aind/default/table',
};

const FDF_DEBT: Source = {
  name: 'Federal Department of Finance, federal debt',
  url: 'https://www.efd.admin.ch/en/federal-debt',
};

const EUROSTAT_GOV: Source = {
  name: 'Eurostat, general government main aggregates (gov_10a_main), 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/gov_10a_main/default/table',
};

const FITCH: Source = {
  name: 'TheGlobalEconomy.com, sovereign credit ratings',
  url: 'https://www.theglobaleconomy.com/Switzerland/credit_rating/',
};

const EUROSTAT_FX: Source = {
  name: 'Eurostat, euro exchange rates (ert_bil_eur_a), 2025 average',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/ert_bil_eur_a/default/table',
};

const EUROSTAT_GVA_2025: Source = {
  name: 'Eurostat, value added by industry (nama_10_a10), 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/nama_10_a10/default/table',
};

const EUROSTAT_SIZE_2024: Source = {
  name: 'Eurostat, business economy by firm size (sbs_sc_ovw), 2024',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/sbs_sc_ovw/default/table',
};

const FSO_TRADE_2025: Source = {
  name: 'Swiss SME Portal (FOCBS), record exports 2025',
  url: 'https://www.kmu.admin.ch/kmu/en/home/aktuell/news/2026/record-exportations-grace-chimie-pharma.html',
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
  name: 'CIA World Factbook (final edition, Jan 2026), Energy: nuclear',
  url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/sz.json',
};

/** Power source inks, the same as the map's Energy layers */
const POWER = Object.fromEntries(POWER_SOURCES.map((p) => [p.id, p.colour])) as Record<(typeof POWER_SOURCES)[number]['id'], string>;

const FX_NOTE = 'Converted at the 2025 average of CHF 0.937 per euro (Eurostat), so CHF 1 = €1.067.';

export const economy: StatSection[] = [
  {
    title: 'Treasury',
    stats: [
      {
        label: 'GDP (nominal)', indicator: 'gdp',
        value: '€940.8 bn',
        year: '2025',
        confidence: 'official',
        note: 'Current prices; Eurostat converts the Swiss statistics office (FSO) figure from francs at the 2025 average rate. Not in the EU, but counted in Eurostat tables.',
        source: EUROSTAT_NA,
      },
      {
        label: 'GDP per person', indicator: 'gdpPerCapita',
        value: '€103,900',
        year: '2025',
        confidence: 'computed',
        note: '€940,845 million ÷ 9,051,029 people (1 January 2025). One of the highest in the world, helped by many cross-border commuters who work here but live abroad.',
      },
      {
        label: 'Real GDP growth', indicator: 'gdpGrowth',
        value: '+1.6%',
        year: '2025',
        confidence: 'official',
        note: 'At previous-year prices; 2024 was revised to +1.5%. Strong domestic demand (+2.5%), led by investment.',
        source: SECO_GDP_2025,
      },
      {
        label: 'Unemployment', indicator: 'unemployment',
        value: '4.9%',
        year: '2025',
        confidence: 'official',
        note: 'International (ILO) definition, as counted in the labour-force survey. The lower "registered jobless" rate of the employment offices, around 3%, counts only people signed up with them.',
        source: EUROSTAT_UNEMP,
      },
      {
        label: 'Inflation (CPI)', indicator: 'inflation',
        value: '0.1%',
        year: '2025',
        confidence: 'official',
        note: 'Yearly average of the EU-harmonised index (HICP) as published by Eurostat; down from 1.1% in 2024. A strong franc keeps import prices low.',
        source: EUROSTAT_HICP,
      },
      {
        label: 'Exports', indicator: 'exports',
        value: '78.0% of GDP',
        year: '2025',
        confidence: 'computed',
        note: 'Goods and services exports of €733.8 bn ÷ GDP of €940.8 bn (Eurostat). Inflated by pharmaceutical and commodity-trading groups that book trade through Switzerland.',
        source: EUROSTAT_NA,
      },
      {
        label: 'Public debt', indicator: 'debt',
        value: '40.7% of GDP',
        year: '2025',
        confidence: 'official',
        note: 'General government gross debt (IMF definition, CHF 353.2 bn, expected figure). The Confederation alone has net debt of 16.1% of GDP, and a constitutional "debt brake" caps spending.',
        source: FDF_DEBT,
      },
      {
        label: 'Budget balance',
        value: '+0.2% surplus',
        year: '2025',
        confidence: 'official',
        note: 'General government net lending, as a share of GDP. Small surpluses are normal, the debt brake forces them.',
        source: EUROSTAT_GOV,
      },
      {
        label: 'Credit rating (Fitch)',
        value: 'AAA',
        year: '2026',
        confidence: 'official',
        note: 'The top grade, stable outlook, held for decades.',
        source: FITCH,
      },
      {
        label: 'Currency',
        value: 'Swiss franc (CHF)',
        note: `Not in the euro; the franc is a safe-haven currency. ${FX_NOTE}`,
        confidence: 'official',
        source: EUROSTAT_FX,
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
        source: EUROSTAT_GVA_2025,
        note: '€917.6 bn of value added. Industry includes the pharmaceutical, machinery and watch makers. Other: business services 10.9%, finance 9.0%, property 7.4%, information 4.8%, arts and other services 2.2%.',
        segments: [
          { label: 'Farming & fishing', value: 0.6, color: SECTOR_COLORS.farming },
          { label: 'Industry & energy', value: 21.4, color: SECTOR_COLORS.industry },
          { label: 'Construction', value: 4.6, color: SECTOR_COLORS.construction },
          { label: 'Trade, transport & tourism', value: 20.6, color: SECTOR_COLORS.trade },
          { label: 'State, schools & health', value: 18.5, color: SECTOR_COLORS.state },
          { label: 'Finance, property & other', value: 34.3, color: SECTOR_COLORS.other },
        ],
      },
      {
        title: 'What it exports',
        pie: true,
        year: '2025',
        confidence: 'computed',
        source: FSO_TRADE_2025,
        note: `Goods exports reached a record CHF 287.0 bn (€306 bn). Chemicals and pharmaceuticals: CHF 152 bn, 53%. The rest (machinery, watches, precision instruments, metals) is not split here because no 2025 breakdown could be checked. ${FX_NOTE}`,
        segments: [
          { label: 'Chemicals & pharmaceuticals', value: 53.0, color: '#8c3b2e' },
          { label: 'Everything else', value: 47.0, color: '#d8cdb0' },
        ],
      },
    ],
  },
  {
    title: 'Energy',
    stats: [
      {
        label: 'Power produced', indicator: 'power',
        value: '78.4 TWh',
        year: '2024',
        confidence: 'official',
        note: 'Electricity generated in Switzerland. 2023 was 70.1 TWh; 2024 was a strong hydro year.',
        source: OWID_ENERGY,
      },
      {
        label: 'Power per person', indicator: 'powerPerPerson',
        value: '8,784 kWh',
        year: '2024',
        confidence: 'computed',
        note: 'Electricity generated divided by residents.',
        source: OWID_ENERGY,
      },
      {
        label: 'Renewable electricity', indicator: 'renewableShare',
        value: '67.4%',
        year: '2024',
        confidence: 'official',
        note: 'Share of electricity generated; the rest is almost all nuclear (30.7%).',
        source: OWID_ENERGY,
      },
      {
        label: 'Energy use per person', indicator: 'energyPerPerson',
        value: '38,026 kWh',
        year: '2024',
        confidence: 'computed',
        note: 'All primary energy (power, heating, transport fuel), divided by residents.',
        source: OWID_ENERGY,
      },
      {
        label: 'Top power source',
        value: 'Hydro, 57.4%',
        year: '2024',
        confidence: 'official',
        note: 'Alpine dams and run-of-river plants; nuclear came second with 30.7%.',
        source: OWID_ENERGY,
      },
      {
        label: 'Nuclear reactors',
        value: '4 operating',
        year: '2025',
        confidence: 'official',
        note: 'Beznau 1 and 2, Gösgen and Leibstadt, 2.97 GW net. Two reactors have shut for good (Mühleberg in 2019). A 2017 vote banned new plants; the government has proposed lifting the ban.',
        source: GND,
      },
      {
        label: 'Power imports',
        value: 'Net exporter, 22.5% of use',
        year: '2024',
        confidence: 'computed',
        note: 'Net exports of 14.4 TWh against 64.0 TWh used. Switzerland imports power in winter and exports in summer, and is a transit hub for Europe.',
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
          { label: 'Hydro', value: 57.4, color: POWER.hydro },
          { label: 'Nuclear', value: 30.7, color: POWER.nuclear },
          { label: 'Solar', value: 7.2, color: POWER.solar },
          { label: 'Oil', value: 1.6, color: POWER.oil },
          { label: 'Bioenergy', value: 1.3, color: POWER.bio },
          { label: 'Geothermal & other', value: 1.3, color: POWER.other },
          { label: 'Gas', value: 0.3, color: POWER.gas },
          { label: 'Wind', value: 0.2, color: POWER.wind },
        ],
      },
    ],
  },
  {
    title: 'Great companies',
    companies: [
      {
        name: 'Glencore', logo: glencoreLogo, initials: 'GL', color: '#1f3b57', sector: 'Mining & commodity trading',
        figure: '€219 bn', figureLabel: 'revenue 2025', detail: 'Baar (Zug); net profit US$0.4 bn',
        note: 'Revenue of US$247.5 bn worldwide, about 23% of GDP in size. Almost all is earned abroad. Geneva traders Vitol, Trafigura and MSC are bigger in sales but not listed, so no audited figures are shown. US$1 = €0.885 (2025 average).',
        confidence: 'computed', sourceName: 'Glencore preliminary results 2025, via Wikipedia',
      },
      {
        name: 'Nestlé', logo: nestleLogo, initials: 'N', color: '#6b5a3f', sector: 'Food & drink',
        figure: '€95.5 bn', figureLabel: 'sales 2025', detail: 'Vevey; net profit CHF 9.0 bn',
        note: 'Sales of CHF 89.49 bn, about 10% of GDP in size. Under 3% of sales are made in Switzerland. CHF 1 = €1.067 (2025 average).',
        confidence: 'computed', sourceName: 'Nestlé annual results 2025, via Wikipedia',
      },
      {
        name: 'Roche', logo: rocheLogo, initials: 'RO', color: '#0b41cd', sector: 'Pharmaceuticals',
        figure: '€65.5 bn', figureLabel: 'revenue 2024', detail: 'Basel; world leader in cancer drugs and diagnostics',
        note: 'Revenue of CHF 62.39 bn in 2024 (latest figure that could be checked), about 7% of GDP in size. CHF 1 = €1.050 (2024 average).',
        confidence: 'computed', sourceName: 'Roche annual report 2024, via Wikipedia',
      },
      {
        name: 'Novartis', logo: novartisLogo, initials: 'NV', color: '#0460a9', sector: 'Pharmaceuticals',
        figure: '€46.5 bn', figureLabel: 'sales 2024', detail: 'Basel; net profit US$11.9 bn',
        note: 'Sales of US$50.32 bn in 2024 (latest figure that could be checked), about 5% of GDP in size. US$1 = €0.924 (2024 average).',
        confidence: 'computed', sourceName: 'Novartis annual report 2024, via Wikipedia',
      },
      {
        name: 'UBS', initials: 'UBS', color: '#a01824', sector: 'Banking',
        figure: '€43.9 bn', figureLabel: 'revenue 2025', detail: 'Zurich; absorbed Credit Suisse in 2023',
        note: 'Revenue of US$49.57 bn, about 5% of GDP in size; net profit US$7.76 bn. Banks have no "sales". US$1 = €0.885 (2025 average). Total assets are several times Swiss GDP.',
        confidence: 'computed', sourceName: 'UBS results 2025, via Wikipedia',
      },
    ],
    shareTitle: 'Their share of the economy',
    intro:
      'How much of the economy the biggest firms account for. Sales are not value added, so they can rival GDP. Years differ: the latest checked figure is used for each firm.',
    bars: [
      {
        title: 'Who makes the business economy',
        year: '2024',
        confidence: 'computed',
        source: EUROSTAT_SIZE_2024,
        note: 'Share of value added at factor cost in the business economy by firm size (people employed), among the four size classes (€582 bn of the €706 bn total; the rest is withheld for secrecy). Micro firms have under 10.',
        segments: [
          { label: 'Large (250+)', value: 44.3, color: '#8c3b2e' },
          { label: 'Medium (50–249)', value: 25.6, color: '#c98b3a' },
          { label: 'Small (10–49)', value: 19.4, color: '#a8a27a' },
          { label: 'Micro', value: 10.7, color: '#6f7a5a' },
        ],
      },
    ],
    stats: [
      {
        label: 'Top 5 firms',
        value: '50% of GDP',
        year: '2025',
        confidence: 'computed',
        note: '(€219.0 + 95.5 + 65.5 + 46.5 + 43.9 bn) = €470.4 bn in worldwide sales ÷ GDP of €940.8 bn. Almost all is earned abroad; Roche and Novartis use 2024 figures.',
        source: EUROSTAT_NA,
      },
      {
        label: 'Large firms',
        value: '44.3%',
        year: '2024',
        confidence: 'computed',
        note: 'Share of business value added made by firms with 250 or more people: €258.0 bn of €582.0 bn. Value added, not sales.',
        source: EUROSTAT_SIZE_2024,
      },
    ],
  },
];
