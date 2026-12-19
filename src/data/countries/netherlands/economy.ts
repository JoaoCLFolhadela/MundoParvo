import type { StatSection, Source } from '../../types';
import { POWER_SOURCES } from '../../energy';
// Company logos from Wikimedia Commons, shown to identify each firm
import aholdLogo from './logos/ahold-delhaize.svg';
import asmlLogo from './logos/asml.svg';
import heinekenLogo from './logos/heineken.svg';
import ingLogo from './logos/ing.svg';
import philipsLogo from './logos/philips.svg';

const EUROSTAT_GDP: Source = {
  name: 'Eurostat, GDP and main components (nama_10_gdp), 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/nama_10_gdp/default/table',
};

const EUROSTAT_UNEMP: Source = {
  name: 'Eurostat, unemployment by sex and age (une_rt_a), 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/une_rt_a/default/table',
};

const EUROSTAT_HICP: Source = {
  name: 'Eurostat, harmonised consumer prices, annual average (prc_hicp_aind), 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/prc_hicp_aind/default/table',
};

const EUROSTAT_GOV: Source = {
  name: 'Eurostat, government deficit and debt (gov_10dd_edpt1), 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/gov_10dd_edpt1/default/table',
};

const CBS_POP_2026: Source = {
  name: 'Statistics Netherlands (CBS), population by nationality, 1 January 2026',
  url: 'https://www.cbs.nl/en-gb/figures/detail/85510eng',
};

const FITCH_2026: Source = {
  name: 'Fitch Ratings via Van Lanschot Kempen (rating report, May 2026)',
  url: 'https://media.vanlanschotkempen.com/vanlanschot4698-pocxmcloudb3eb9-prod6714-35ec/media/files/documents/corporate/investor-relations-nl/credit-ratings/fitch/fitch-rating-report-1-may-2026.pdf',
};

const EUROSTAT_SIZE_2023: Source = {
  name: 'Eurostat, business economy by firm size (sbs_sc_ovw), 2023',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/sbs_sc_ovw/default/table',
};

const EUROSTAT_GVA_2025: Source = {
  name: 'Eurostat, value added by industry (nama_10_a10), 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/nama_10_a10/default/table',
};

const EUROSTAT_TRADE: Source = {
  name: 'Eurostat, international trade in goods by SITC (ext_lt_intratrd), 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/ext_lt_intratrd/default/table',
};

const FACTBOOK: Source = {
  name: 'CIA World Factbook (final edition, Jan 2026), Netherlands',
  url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/nl.json',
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
      {
        label: 'GDP (nominal)', indicator: 'gdp',
        value: '€1,171 bn',
        year: '2025',
        confidence: 'official',
        note: '€1,170.6 billion at current prices, up 5.0% on 2024 (€1,115.3 billion).',
        source: EUROSTAT_GDP,
      },
      {
        label: 'GDP per person', indicator: 'gdpPerCapita',
        value: '€64,570',
        year: '2025',
        confidence: 'computed',
        note: '€1,170.6 billion ÷ 18.13 million residents (1 January 2026).',
        source: CBS_POP_2026,
      },
      {
        label: 'Real GDP growth', indicator: 'gdpGrowth',
        value: '+1.6%',
        year: '2025',
        confidence: 'official',
        note: 'Volume growth on the previous year; 2024 was +1.1%.',
        source: EUROSTAT_GDP,
      },
      {
        label: 'Unemployment', indicator: 'unemployment',
        value: '3.9%',
        year: '2025',
        confidence: 'official',
        note: 'International (ILO) measure for ages 15–74, up from 3.7% in 2024.',
        source: EUROSTAT_UNEMP,
      },
      {
        label: 'Inflation (CPI)', indicator: 'inflation',
        value: '3.0%',
        year: '2025',
        confidence: 'official',
        note: 'Yearly average of the harmonised consumer price index (HICP); 2024 was 3.2%.',
        source: EUROSTAT_HICP,
      },
      {
        label: 'Exports', indicator: 'exports',
        value: '81.6% of GDP',
        year: '2025',
        confidence: 'computed',
        note: 'Goods and services: €955.3 bn ÷ GDP of €1,170.6 bn. Inflated by re-exports: goods that enter through Rotterdam and Schiphol and leave again are counted.',
        source: EUROSTAT_GDP,
      },
      {
        label: 'Public debt', indicator: 'debt',
        value: '44.7% of GDP',
        year: '2025',
        confidence: 'official',
        note: '€523.7 billion of general-government gross debt, against 44.0% in 2024. Low for the euro area.',
        source: EUROSTAT_GOV,
      },
      {
        label: 'Budget balance',
        value: '−1.6% deficit',
        year: '2025',
        confidence: 'official',
        note: 'A deficit of €18.9 bn, wider than €8.1 bn (−0.7%) in 2024.',
        source: EUROSTAT_GOV,
      },
      {
        label: 'Credit rating (Fitch)',
        value: 'AAA',
        year: '2026',
        confidence: 'official',
        note: 'Top grade with a stable outlook, affirmed in January 2026 and repeated in Fitch’s May 2026 report.',
        source: FITCH_2026,
      },
      { label: 'Currency', value: 'Euro (€)', note: 'Since 1999 (cash from 2002); the guilder before.', confidence: 'official' },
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
        note: '€1,049.8 bn of value added. Manufacturing makes 11.7%. Other: business services 16.4%, property 7.8%, information 5.0%, finance 5.1%, arts and other services 2.5%.',
        segments: [
          { label: 'Farming & fishing', value: 1.9, color: SECTOR_COLORS.farming },
          { label: 'Industry & energy', value: 15.0, color: SECTOR_COLORS.industry },
          { label: 'Construction', value: 5.3, color: SECTOR_COLORS.construction },
          { label: 'Trade, transport & tourism', value: 19.5, color: SECTOR_COLORS.trade },
          { label: 'State, schools & health', value: 21.6, color: SECTOR_COLORS.state },
          { label: 'Finance, property & other', value: 36.7, color: SECTOR_COLORS.other },
        ],
      },
      {
        title: 'What it exports',
        pie: true,
        year: '2025',
        confidence: 'computed',
        source: EUROSTAT_TRADE,
        note: '€874.4 bn of goods, by SITC section. Machinery and transport equipment 32.8% (including chips, chip machines and electronics). Re-exports of goods that passed through Rotterdam and Schiphol are counted. Main buyers: Germany 16%, Belgium 15%, France 11% (CIA Factbook, 2023).',
        segments: [
          { label: 'Machinery & vehicles', value: 32.8, color: '#c98b3a' },
          { label: 'Other manufactures', value: 20.0, color: '#4f6b7a' },
          { label: 'Chemicals & medicines', value: 17.3, color: '#6f7a5a' },
          { label: 'Food & drink', value: 13.4, color: '#a8a27a' },
          { label: 'Fuels', value: 11.6, color: '#8c3b2e' },
          { label: 'Raw materials & other', value: 4.9, color: '#d8cdb0' },
        ],
      },
    ],
  },
  {
    title: 'Energy',
    stats: [
      {
        label: 'Power produced', indicator: 'power',
        value: '122 TWh',
        year: '2024',
        confidence: 'official',
        note: 'Electricity generated in the Netherlands. 2025: 135 TWh.',
        source: OWID_ENERGY,
      },
      {
        label: 'Power per person', indicator: 'powerPerPerson',
        value: '6,711 kWh',
        year: '2024',
        confidence: 'computed',
        note: 'Electricity generated divided by residents.',
        source: OWID_ENERGY,
      },
      {
        label: 'Renewable electricity', indicator: 'renewableShare',
        value: '50.7%',
        year: '2024',
        confidence: 'official',
        note: 'Share of electricity generated. 2025: 51.2%.',
        source: OWID_ENERGY,
      },
      {
        label: 'Energy use per person', indicator: 'energyPerPerson',
        value: '51,950 kWh',
        year: '2023',
        confidence: 'computed',
        note: 'All primary energy (power, heating, transport fuel, and the oil and gas that feed the Rotterdam chemical and refining cluster), divided by residents.',
        source: OWID_ENERGY,
      },
      {
        label: 'Top power source',
        value: 'Gas, 36.2%',
        year: '2024',
        confidence: 'official',
        note: 'Wind followed with 27.4%, then solar 17.8% and coal 6.1%. Solar rose to 21.1% in 2025 as gas fell to 34.9%.',
        source: OWID_ENERGY,
      },
      {
        label: 'Nuclear reactors',
        value: '1 (Borssele)',
        year: '2025',
        confidence: 'official',
        note: 'One reactor of 0.48 GW, giving 3.2% of electricity in 2023. The older Dodewaard reactor was shut in 1997.',
        source: FACTBOOK,
      },
      {
        label: 'Power imports',
        value: 'Net exporter, 4 TWh',
        year: '2024',
        confidence: 'computed',
        note: 'Net exports of 4.2 TWh against 118 TWh used (−3.6% of use). In 2025 net exports rose to 13.9 TWh.',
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
        note: 'Share of electricity generated, by source. Bioenergy includes the small remainder of other renewables.',
        segments: [
          { label: 'Gas', value: 36.2, color: POWER.gas },
          { label: 'Wind', value: 27.4, color: POWER.wind },
          { label: 'Solar', value: 17.8, color: POWER.solar },
          { label: 'Coal', value: 6.1, color: POWER.coal },
          { label: 'Bioenergy', value: 5.5, color: POWER.bio },
          { label: 'Oil', value: 4.0, color: POWER.oil },
          { label: 'Nuclear', value: 2.9, color: POWER.nuclear },
          { label: 'Hydro', value: 0.1, color: POWER.hydro },
        ],
      },
    ],
  },
  {
    title: 'Great companies',
    companies: [
      {
        name: 'Ahold Delhaize', logo: aholdLogo, initials: 'AD', color: '#0a3d91', sector: 'Food retail',
        figure: '€92.4 bn', figureLabel: 'net sales 2025', detail: 'Albert Heijn, Delhaize, Food Lion, Stop & Shop; net income €2.3 bn',
        note: 'Net sales worldwide are about 7.9% of GDP in size, mostly earned in the USA and Belgium. Headquartered in Zaandam.',
        confidence: 'official', sourceName: 'Ahold Delhaize 2025 results, via Hargreaves Lansdown',
      },
      {
        name: 'ASML', logo: asmlLogo, initials: 'ASML', color: '#003a8f', sector: 'Chip machines',
        figure: '€32.7 bn', figureLabel: 'net sales 2025', detail: 'Net income €9.6 bn; the only maker of EUV lithography machines',
        note: 'Net sales are about 2.8% of GDP in size. Based in Veldhoven; almost all sales are exports, with China and Taiwan among the biggest buyers.',
        confidence: 'official', sourceName: 'ASML Q4 2025 results, Jan 2026',
      },
      {
        name: 'Heineken', logo: heinekenLogo, initials: 'H', color: '#1a7a2e', sector: 'Beer',
        figure: '€28.9 bn', figureLabel: 'net revenue 2025', detail: 'Operating profit (beia) €4.4 bn; brewer in about 70 countries',
        note: 'Net revenue (beia) is about 2.5% of GDP in size. Founded in Amsterdam in 1864; the Heineken family controls it through Heineken Holding.',
        confidence: 'official', sourceName: 'Heineken N.V. 2025 full-year results, Feb 2026',
      },
      {
        name: 'ING', logo: ingLogo, initials: 'ING', color: '#ff6200', sector: 'Banking',
        figure: '€23.0 bn', figureLabel: 'total income 2025', detail: 'Net result €6.3 bn; profit before tax €9.1 bn',
        note: 'A bank has no "sales": this is total income. About 2.0% of GDP in size, earned across Europe.',
        confidence: 'official', sourceName: 'ING Group 4Q/FY2025 press release',
      },
      {
        name: 'Philips', logo: philipsLogo, initials: 'P', color: '#0b5ed7', sector: 'Medical devices',
        figure: '€17.8 bn', figureLabel: 'sales 2025', detail: 'Income from operations €1.4 bn; once a lamp and electronics giant',
        note: 'Sales are about 1.5% of GDP in size. Now focused on health technology; headquartered in Amsterdam. Shell moved its head office to London in 2022 and Unilever in 2020, so neither is listed.',
        confidence: 'official', sourceName: 'Philips Q4 and annual results 2025',
      },
    ],
    shareTitle: 'Their share of the economy',
    intro:
      'How much of the economy the biggest firms account for. Sales are not value added, so they can rival GDP.',
    bars: [
      {
        title: 'Who makes the business economy',
        year: '2023',
        confidence: 'computed',
        source: EUROSTAT_SIZE_2023,
        note: 'Share of value added in the business economy by firm size (people employed). Micro firms have under 10. Eurostat’s size classes sum to €697.1 bn, a little above its published total, so shares are of the sum.',
        segments: [
          { label: 'Large (250+)', value: 44.6, color: '#8c3b2e' },
          { label: 'Medium (50–249)', value: 18.4, color: '#c98b3a' },
          { label: 'Small (10–49)', value: 14.0, color: '#a8a27a' },
          { label: 'Micro', value: 23.0, color: '#6f7a5a' },
        ],
      },
    ],
    stats: [
      {
        label: 'Top 5 firms',
        value: '17% of GDP',
        year: '2025',
        confidence: 'computed',
        note: '(€92.4 + 32.7 + 28.9 + 23.0 + 17.8 bn) = €194.8 bn in worldwide sales and income ÷ GDP of €1,170.6 bn. Much is earned abroad.',
        source: EUROSTAT_GDP,
      },
      {
        label: 'Large firms',
        value: '44.6%',
        year: '2023',
        confidence: 'computed',
        note: 'Share of business value added made by firms with 250 or more people: €310.6 bn of €697.1 bn.',
        source: EUROSTAT_SIZE_2023,
      },
    ],
  },
];
