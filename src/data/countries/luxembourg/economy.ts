import type { StatSection, Source } from '../../types';
import { POWER_SOURCES } from '../../energy';

const EUROSTAT_GDP: Source = {
  name: 'Eurostat, GDP and main components (nama_10_gdp)',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/nama_10_gdp/default/table',
};

const EUROSTAT_UNEMP: Source = {
  name: 'Eurostat, unemployment rate by sex and age (une_rt_a)',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/une_rt_a/default/table',
};

const EUROSTAT_HICP: Source = {
  name: 'Eurostat, HICP annual data (prc_hicp_aind)',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/prc_hicp_aind/default/table',
};

const EUROSTAT_GOV: Source = {
  name: 'Eurostat, government deficit and debt (gov_10dd_edpt1)',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/gov_10dd_edpt1/default/table',
};

const FITCH_2026: Source = {
  name: 'Luxembourg Government: DBRS and Fitch confirm AAA (24 Oct 2026)',
  url: 'https://gouvernement.lu/fr/actualites/toutes_actualites/communiques/2026/10-octobre/24-dbrs-fitch.html',
};

const EUROSTAT_POP: Source = {
  name: 'Eurostat, population change (demo_gind), 1 Jan 2026',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/demo_gind/default/table',
};

const EUROSTAT_GVA_2025: Source = {
  name: 'Eurostat, value added by industry (nama_10_a10), 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/nama_10_a10/default/table',
};

const EUROSTAT_SIZE_2024: Source = {
  name: 'Eurostat, business economy by firm size (sbs_sc_ovw), 2024',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/sbs_sc_ovw/default/table',
};

const TE_EXPORTS: Source = {
  name: 'Trading Economics, Luxembourg exports by category (UN Comtrade)',
  url: 'https://tradingeconomics.com/luxembourg/exports-by-category',
};

const SECTOR_COLORS = {
  farming: '#6f7a5a', industry: '#8c3b2e', construction: '#a8a27a',
  trade: '#c98b3a', state: '#4f6b7a', other: '#9a7f6a',
};

const OWID_ENERGY: Source = {
  name: 'Our World in Data energy dataset (Ember, Energy Institute)',
  url: 'https://github.com/owid/energy-data',
};

const WIKI_ENERGY: Source = {
  name: 'Wikipedia, Energy in Luxembourg',
  url: 'https://en.wikipedia.org/wiki/Energy_in_Luxembourg',
};

const WIKI_AM: Source = { name: 'Wikipedia, ArcelorMittal (company filings)', url: 'https://en.wikipedia.org/wiki/ArcelorMittal' };
const WIKI_RTL: Source = { name: 'Wikipedia, RTL Group (company filings)', url: 'https://en.wikipedia.org/wiki/RTL_Group' };
const WIKI_APERAM: Source = { name: 'Wikipedia, Aperam (company filings)', url: 'https://en.wikipedia.org/wiki/Aperam' };
const WIKI_SES: Source = { name: 'Wikipedia, SES (company) (2024 annual report)', url: 'https://en.wikipedia.org/wiki/SES_(company)' };
const CHRONICLE_CARGOLUX: Source = {
  name: 'Chronicle.lu: Cargolux reports profit of EUR428m in 2025',
  url: 'https://chronicle.lu/category/transport-logistics/60930-cargolux-reports-profit-of-eur428m-in-2025',
};

/** Power source inks, the same as the map's Energy layers */
const POWER = Object.fromEntries(POWER_SOURCES.map((p) => [p.id, p.colour])) as Record<(typeof POWER_SOURCES)[number]['id'], string>;

export const economy: StatSection[] = [
  {
    title: 'Treasury',
    stats: [
      {
        label: 'GDP (nominal)', indicator: 'gdp',
        value: '€91.3 bn',
        year: '2025',
        confidence: 'official',
        note: '€91,342 million at current prices, up 4.6% on 2024 (€87,320 million). GDP counts what is made in the country, including work done by commuters from France, Belgium and Germany, so it overstates what residents earn.',
        source: EUROSTAT_GDP,
      },
      {
        label: 'GDP per person', indicator: 'gdpPerCapita',
        value: '€132,200',
        year: '2025',
        confidence: 'computed',
        note: '€91,342 million ÷ 690,959 residents (1 January 2026). The highest in the EU, helped by the roughly 205,000 cross-border workers who add to GDP but are not residents.',
      },
      {
        label: 'Real GDP growth', indicator: 'gdpGrowth',
        value: '+1.4%',
        year: '2025',
        confidence: 'official',
        note: 'Chain-linked volumes, change on 2024 (+2.1%). 2023 was +0.1%.',
        source: EUROSTAT_GDP,
      },
      {
        label: 'Unemployment', indicator: 'unemployment',
        value: '6.5%',
        year: '2025',
        confidence: 'official',
        note: 'Share of the labour force aged 15 to 74 (Eurostat, harmonised definition); 6.4% in 2024.',
        source: EUROSTAT_UNEMP,
      },
      {
        label: 'Inflation (CPI)', indicator: 'inflation',
        value: '2.5%',
        year: '2025',
        confidence: 'official',
        note: 'Yearly average of the EU-harmonised index (HICP), up from 2.3% in 2024.',
        source: EUROSTAT_HICP,
      },
      {
        label: 'Exports', indicator: 'exports',
        value: '202.7% of GDP',
        year: '2025',
        confidence: 'computed',
        note: 'Goods and services exports of €185.1 bn ÷ GDP of €91.3 bn. Above 100% because most exports are financial and business services sold across borders and goods that pass through.',
        source: EUROSTAT_GDP,
      },
      {
        label: 'Public debt', indicator: 'debt',
        value: '26.0% of GDP',
        year: '2025',
        confidence: 'official',
        note: 'General government gross debt; one of the lowest in the EU (24.7% in 2023).',
        source: EUROSTAT_GOV,
      },
      {
        label: 'Budget balance',
        value: '−1.8% deficit',
        year: '2025',
        confidence: 'official',
        note: 'General government net borrowing as a share of GDP, after +0.6% in 2024 and −0.7% in 2023.',
        source: EUROSTAT_GOV,
      },
      {
        label: 'Credit rating (Fitch)',
        value: 'AAA',
        year: '2026',
        confidence: 'official',
        note: 'Top rating, confirmed with a stable outlook in October 2026. Moody’s, S&P and DBRS also rate it AAA.',
        source: FITCH_2026,
      },
      { label: 'Currency', value: 'Euro (€)', note: 'Since 1999 (notes and coins from 2002).', confidence: 'official' },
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
        note: '€82.9 bn of gross value added. Other: finance and insurance 26.5%, business and professional services 16.6%, property 7.2%, information and communication 4.7%, arts and other services 1.9%.',
        segments: [
          { label: 'Farming & fishing', value: 0.3, color: SECTOR_COLORS.farming },
          { label: 'Industry & energy', value: 5.8, color: SECTOR_COLORS.industry },
          { label: 'Construction', value: 4.7, color: SECTOR_COLORS.construction },
          { label: 'Trade, transport & tourism', value: 13.3, color: SECTOR_COLORS.trade },
          { label: 'State, schools & health', value: 19.0, color: SECTOR_COLORS.state },
          { label: 'Finance, property & other', value: 56.9, color: SECTOR_COLORS.other },
        ],
      },
      {
        title: 'What it exports',
        pie: true,
        year: '2025',
        confidence: 'estimate',
        source: TE_EXPORTS,
        note: 'Goods only, about US$16.7 bn (UN Comtrade via Trading Economics, shares worked out from its 24 largest product groups). Services, mainly finance, are far bigger than goods. Machinery includes electrical equipment; metals are iron, steel, aluminium, copper and metal goods; food includes dairy, drinks and tobacco.',
        segments: [
          { label: 'Metals', value: 17.3, color: '#8c3b2e' },
          { label: 'Machinery', value: 16.2, color: '#c98b3a' },
          { label: 'Plastics & rubber', value: 15.9, color: '#4f6b7a' },
          { label: 'Vehicles', value: 10.4, color: '#6f7a5a' },
          { label: 'Food & drink', value: 8.8, color: '#a8a27a' },
          { label: 'Other', value: 31.4, color: '#d8cdb0' },
        ],
      },
    ],
  },
  {
    title: 'Energy',
    stats: [
      {
        label: 'Power produced', indicator: 'power',
        value: '1.51 TWh',
        year: '2024',
        confidence: 'official',
        note: 'Electricity generated in Luxembourg. 2025: 1.54 TWh. The country uses far more than it makes (6.8 TWh in 2024).',
        source: OWID_ENERGY,
      },
      {
        label: 'Power per person', indicator: 'powerPerPerson',
        value: '2,244 kWh',
        year: '2024',
        confidence: 'computed',
        note: 'Electricity generated divided by residents.',
        source: OWID_ENERGY,
      },
      {
        label: 'Renewable electricity', indicator: 'renewableShare',
        value: '90.7%',
        year: '2024',
        confidence: 'official',
        note: 'Share of electricity generated at home (not of what is used, most of which is imported). 2025: 91.6%.',
        source: OWID_ENERGY,
      },
      {
        label: 'Energy use per person', indicator: 'energyPerPerson',
        value: '59,048 kWh',
        year: '2024',
        confidence: 'computed',
        note: 'All primary energy (power, heating, transport fuel), divided by residents. Among the highest in Europe: cheap fuel sold to drivers from neighbouring countries and a big steel industry count here.',
        source: OWID_ENERGY,
      },
      {
        label: 'Top power source',
        value: 'Wind, 30.5%',
        year: '2024',
        confidence: 'official',
        note: 'Bioenergy (29.1%) and solar (23.8%) follow. In 2025 wind and solar tied at 30.5%.',
        source: OWID_ENERGY,
      },
      {
        label: 'Nuclear reactors',
        value: 'None, ever',
        year: '2026',
        confidence: 'official',
        note: 'A 1,200 MW plant at Remerschen on the Moselle was negotiated with RWE in 1972 and cancelled in 1977 after protests. France’s Cattenom plant, built just across the border from 1979, still sparks tension.',
        source: WIKI_ENERGY,
      },
      {
        label: 'Power imports',
        value: '78% of use',
        year: '2024',
        confidence: 'computed',
        note: 'Net imports of 5.25 TWh out of 6.76 TWh used, mostly from Germany and Belgium.',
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
        note: 'Share of electricity generated in Luxembourg, by source (not of the imports).',
        segments: [
          { label: 'Wind', value: 30.5, color: POWER.wind },
          { label: 'Bioenergy', value: 29.1, color: POWER.bio },
          { label: 'Solar', value: 23.8, color: POWER.solar },
          { label: 'Hydro', value: 7.3, color: POWER.hydro },
          { label: 'Gas', value: 4.6, color: POWER.gas },
          { label: 'Oil', value: 4.6, color: POWER.oil },
        ],
      },
    ],
  },
  {
    title: 'Great companies',
    companies: [
      {
        name: 'ArcelorMittal', initials: 'AM', color: '#c8602a', sector: 'Steel',
        figure: '€54.3 bn', figureLabel: 'sales 2025', detail: 'World’s second-largest steelmaker, headquartered in Luxembourg City',
        note: 'Sales of US$61.352 bn converted at 1.13 US dollars per euro (World Bank 2025 average). 59% of GDP in size, but nearly all of it is earned abroad. Net income US$3.152 bn.',
        confidence: 'estimate', source: WIKI_AM,
      },
      {
        name: 'RTL Group', initials: 'RTL', color: '#1f4f8a', sector: 'Broadcasting & media',
        figure: '€6.0 bn', figureLabel: 'revenue 2025', detail: 'TV, streaming and Fremantle; Kirchberg-based',
        note: '6.6% of GDP in size; mostly earned in Germany, France and the Netherlands. Rounded figure from the filings.',
        confidence: 'estimate', source: WIKI_RTL,
      },
      {
        name: 'Aperam', initials: 'AP', color: '#4f6b7a', sector: 'Stainless steel',
        figure: '€6.1 bn', figureLabel: 'revenue 2025', detail: 'Stainless and electrical steel; spun off from ArcelorMittal in 2011',
        note: '6.7% of GDP in size. Net income was only €9 m in a weak year.',
        confidence: 'estimate', source: WIKI_APERAM,
      },
      {
        name: 'SES', initials: 'SES', color: '#7a2a4a', sector: 'Satellites',
        figure: '€2.0 bn', figureLabel: 'revenue 2024', detail: 'Operates one of the world’s biggest satellite fleets; Betzdorf',
        note: '2.2% of GDP in size. 2024 is the latest annual report read; the 2025 results (published March 2026) were not checked.',
        confidence: 'estimate', source: WIKI_SES,
      },
      {
        name: 'Cargolux', initials: 'CL', color: '#2f5d3a', sector: 'Air freight',
        figure: '€428 m', figureLabel: 'net profit 2025', detail: 'Europe’s largest all-cargo airline, based at Findel airport',
        note: 'Shown by profit because its 2025 revenue was not found. Other reports give US$465 m; the euro figure is Chronicle.lu’s. About 0.5% of GDP.',
        confidence: 'estimate', source: CHRONICLE_CARGOLUX,
      },
    ],
    shareTitle: 'Their share of the economy',
    intro:
      'How much of the economy the biggest firms account for. Sales are not value added, so they can rival GDP, and most of these firms earn their money outside Luxembourg.',
    bars: [
      {
        title: 'Who makes the business economy',
        year: '2024',
        confidence: 'computed',
        source: EUROSTAT_SIZE_2024,
        note: 'Share of value added at factor cost by firm size (people employed), business economy excluding public administration and membership organisations. Micro firms have under 10 people: €8.1 bn of €60.8 bn.',
        segments: [
          { label: 'Large (250+)', value: 41.1, color: '#8c3b2e' },
          { label: 'Medium (50–249)', value: 26.6, color: '#c98b3a' },
          { label: 'Small (10–49)', value: 18.9, color: '#a8a27a' },
          { label: 'Micro', value: 13.4, color: '#6f7a5a' },
        ],
      },
    ],
    stats: [
      {
        label: 'Top 5 firms',
        value: '75% of GDP',
        year: '2025',
        confidence: 'estimate',
        note: 'Four firms only: ArcelorMittal €54.3 bn + RTL €6.0 bn + Aperam €6.1 bn + SES €2.0 bn (2024) = €68.4 bn in worldwide sales ÷ GDP of €91.3 bn. Cargolux is left out because only its profit was found. Almost all of it is earned abroad.',
        source: EUROSTAT_GDP,
      },
      {
        label: 'Large firms',
        value: '41.1%',
        year: '2024',
        confidence: 'computed',
        note: 'Share of business value added made by firms with 250 or more people: €25.0 bn of €60.8 bn. Value added, not sales.',
        source: EUROSTAT_SIZE_2024,
      },
    ],
  },
];
