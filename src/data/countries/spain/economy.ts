import type { StatSection, Source } from '../../types';
import { POWER_SOURCES } from '../../energy';
import { shared } from './shared';
// No company logo files were found quickly on Wikimedia Commons: the cards use initials crests.

const EUROSTAT_DEFICIT_2025: Source = {
  name: 'Eurostat, government deficit/surplus (gov_10dd_edpt1), 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/gov_10dd_edpt1/default/table',
};

const RATINGS_2026: Source = {
  name: 'Bolsamanía: S&P, Fitch y Scope examinan el rating de España (13 Mar 2026)',
  url: 'https://www.bolsamania.com/noticias/economia/economia--sp-global-fitch-y-scope-examinan-el-rating-de-espana-entre-la-incertidumbre-por-oriente-proximo-y-trump--22036400.html',
};

const EUROSTAT_SIZE_2023: Source = {
  name: 'Eurostat, enterprise statistics by size class (sbs_sc_ovw), 2023',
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

const FACTBOOK_ELEC: Source = {
  name: 'CIA World Factbook (final edition, Jan 2026): Spain, electricity',
  url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/sp.json',
};

const NUCLEAR_SITES: Source = {
  name: 'GeoNuclearData (from IAEA PRIS), as of March 2024',
  url: 'https://github.com/cristianst85/GeoNuclearData',
};

/** Power source inks, the same as the map's Energy layers */
const POWER = Object.fromEntries(POWER_SOURCES.map((p) => [p.id, p.colour])) as Record<(typeof POWER_SOURCES)[number]['id'], string>;

export const economy: StatSection[] = [
  {
    title: 'Treasury',
    stats: [
      { ...shared['GDP'], note: 'World Bank figure converted to euros. Fourth-largest economy in the euro area, with tourism, services, farming exports and car plants.' },
      shared['GDP per capita'],
      { ...shared['GDP growth'], note: 'One of the fastest-growing large economies in Europe, helped by tourism, immigration-driven job growth and EU recovery funds.' },
      { ...shared['Unemployment'], note: 'International (ILO) measure. Still the highest rate in the EU, though far below its 26% peak of 2013. Youth unemployment is roughly double.' },
      shared['Inflation'],
      { ...shared['Exports'], note: 'Goods and services. Tourism is counted as a service export and brings in tens of billions of euros a year.' },
      { ...shared['Public debt'], note: 'General government gross debt, IMF figure.' },
      {
        label: 'Budget balance',
        value: '−2.4% deficit',
        year: '2025',
        confidence: 'official',
        note: 'General government deficit, down from 3.2% in 2024 (Eurostat, ESA 2010). Spain has been under the EU excessive-deficit procedure watch in earlier years; the 2027 budget is stuck in the transition to a new government.',
        source: EUROSTAT_DEFICIT_2025,
      },
      {
        label: 'Credit rating',
        value: 'A (Fitch)',
        year: '2026',
        confidence: 'estimate',
        note: 'S&P A+ (stable), Fitch A (stable), Moody’s A3 (stable), as reported on 13 March 2026. Moody’s had a review due on 27 March that was not checked, and the November 2026 election may prompt new statements; Fitch said on 1 December 2026 that the incoming government should be better placed to pass budgets. Moody’s and Fitch each raised Spain by one notch in September 2025.',
        source: RATINGS_2026,
      },
      { label: 'Currency', value: 'Euro (€)', note: 'Since 1999 (cash since 2002); the peseta before, fixed at 166.386 per euro.', confidence: 'official' },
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
        note: '€1,532 bn of value added. Manufacturing alone makes 11.7%. Other: professional and administrative services 9.9%, property 11.2%, finance 5.0%, information 4.2%, arts and other services 3.9%.',
        segments: [
          { label: 'Farming & fishing', value: 3.0, color: SECTOR_COLORS.farming },
          { label: 'Industry & energy', value: 15.4, color: SECTOR_COLORS.industry },
          { label: 'Construction', value: 5.9, color: SECTOR_COLORS.construction },
          { label: 'Trade, transport & tourism', value: 24.3, color: SECTOR_COLORS.trade },
          { label: 'State, schools & health', value: 17.2, color: SECTOR_COLORS.state },
          { label: 'Finance, property & other', value: 34.2, color: SECTOR_COLORS.other },
        ],
      },
      {
        title: 'What it exports',
        pie: true,
        year: '2025',
        confidence: 'computed',
        source: EUROSTAT_TRADE_2025,
        note: '€394 bn of goods. Machinery and vehicles are mostly cars from plants in Catalonia, Valencia, Galicia and Navarre. Food and drink includes olive oil, wine, pork, fruit and vegetables: Spain is the world’s largest olive oil producer.',
        segments: [
          { label: 'Machinery & vehicles', value: 29.2, color: '#8c3b2e' },
          { label: 'Other manufactures', value: 24.8, color: '#c98b3a' },
          { label: 'Food & drink', value: 17.5, color: '#a8a27a' },
          { label: 'Chemicals & medicines', value: 15.9, color: '#6f7a5a' },
          { label: 'Fuels', value: 6.3, color: '#4f6b7a' },
          { label: 'Raw materials & other', value: 6.2, color: '#d8cdb0' },
        ],
      },
    ],
  },
  {
    title: 'Energy',
    stats: [
      {
        label: 'Power produced', indicator: 'power',
        value: '280.9 TWh',
        year: '2024',
        confidence: 'official',
        note: 'Electricity generated in Spain, up from 279.1 TWh in 2023.',
        source: OWID_ENERGY,
      },
      {
        label: 'Power per capita', indicator: 'powerPerPerson',
        value: '5,864 kWh',
        year: '2024',
        confidence: 'computed',
        note: 'Electricity generated divided by residents.',
        source: OWID_ENERGY,
      },
      {
        label: 'Renewable electricity', indicator: 'renewableShare',
        value: '57.3%',
        year: '2024',
        confidence: 'official',
        note: 'Share of electricity generated: wind, solar, hydro and bioenergy. Up from 42.8% in 2022 as solar boomed.',
        source: OWID_ENERGY,
      },
      {
        label: 'Energy use per capita', indicator: 'energyPerPerson',
        value: '29,490 kWh',
        year: '2024',
        confidence: 'computed',
        note: 'All primary energy (power, heating, transport fuel), divided by residents.',
        source: { name: 'Our World in Data: primary energy use per person (Energy Institute, EIA)', url: 'https://ourworldindata.org/grapher/energy-mix?metric=per_capita&source=total' },
      },
      shared['CO2 per capita'],
      {
        label: 'Top power source',
        value: 'Wind, 22.1%',
        year: '2024',
        confidence: 'official',
        note: 'Solar followed with 20.7%, then nuclear 19.4%, gas 18.6% and hydro 12.2%.',
        source: OWID_ENERGY,
      },
      {
        label: 'Nuclear reactors',
        value: '7 running',
        year: '2024',
        confidence: 'estimate',
        note: 'Almaraz I and II, Ascó I and II, Cofrentes, Trillo and Vandellós II (about 7.4 GW). A 2019 plan closes them one by one from 2027 to 2035, but after the April 2025 blackout operators asked to keep them open longer, and the PP-Vox majority is expected to back that. Reactor list is from March 2024 data; later closures or licence decisions were not checked.',
        source: NUCLEAR_SITES,
      },
      {
        label: 'Power imports',
        value: '5% of use',
        year: '2023',
        confidence: 'computed',
        note: 'Imports of 11.3 TWh against use of 227.2 TWh. Spain also exported 25.3 TWh, so it is a net exporter, mostly to France and Portugal. The Pyrenean interconnection with France is among the weakest in Europe, leaving the peninsula something of an energy island.',
        source: FACTBOOK_ELEC,
      },
    ],
    bars: [
      {
        title: 'Where power comes from',
        pie: true,
        year: '2024',
        confidence: 'official',
        source: OWID_ENERGY,
        note: 'Share of electricity generated, by source. Coal 0.9% is not shown.',
        segments: [
          { label: 'Wind', value: 22.1, color: POWER.wind },
          { label: 'Solar', value: 20.7, color: POWER.solar },
          { label: 'Nuclear', value: 19.4, color: POWER.nuclear },
          { label: 'Gas', value: 18.6, color: POWER.gas },
          { label: 'Hydro', value: 12.2, color: POWER.hydro },
          { label: 'Oil', value: 3.7, color: POWER.oil },
          { label: 'Bioenergy', value: 2.2, color: POWER.bio },
        ],
      },
    ],
  },
  {
    title: 'Great companies',
    companies: [
      {
        name: 'Repsol', initials: 'R', color: '#ff8200', sector: 'Oil, gas & power',
        figure: '€58.9 bn', figureLabel: 'revenue 2025', detail: 'Refining, fuel retail and upstream oil and gas; net income €1.9 bn',
        note: 'Revenue is a rounded press ranking figure (Merca2); Repsol’s own revenue line was not reachable, so treat it as approximate. Net income €1.899 bn and adjusted net income €2.568 bn come from Repsol’s results release.',
        confidence: 'estimate', sourceName: 'Merca2 ranking (Apr 2026); Repsol results 19 Feb 2026',
      },
      {
        name: 'ACS Group', initials: 'ACS', color: '#e30613', sector: 'Construction & infrastructure',
        figure: '€49.8 bn', figureLabel: 'sales 2025', detail: 'Owner of Hochtief (Germany) and Turner (US); toll roads, data centres, energy',
        note: 'Sales €49,848 m, up 19.7%; attributable net profit €950 m, EBITDA €3,070 m. Most of it is earned abroad, above all in the United States.',
        confidence: 'official', sourceName: 'ACS Group, FY 2025 results (Feb 2026)',
      },
      {
        name: 'Iberdrola', initials: 'I', color: '#5cb85c', sector: 'Electricity & networks',
        figure: '€45.5 bn', figureLabel: 'revenue 2025', detail: 'Networks and renewables in Spain, UK (Scottish Power), US (Avangrid), Brazil',
        note: 'Revenue €45,546.8 m (+1.8%); record net profit €6,285 m and adjusted EBITDA €15,680 m. Investment €14.46 bn in the year.',
        confidence: 'official', sourceName: 'Iberdrola, FY 2025 results (via Ara, Feb 2026)',
      },
      {
        name: 'Mercadona', initials: 'M', color: '#00833e', sector: 'Supermarkets',
        figure: '€41.9 bn', figureLabel: 'sales 2025', detail: 'Spain’s leading supermarket chain, 28.5% market share, about 115,000 staff',
        note: 'Sales €41,858 m (+8%); net profit €1,729 m. Operates only in Spain and Portugal, with its own “Hacendado” brand.',
        confidence: 'official', sourceName: 'Mercadona annual report 2025 (via press, Mar 2026)',
      },
      {
        name: 'Inditex', initials: 'IN', color: '#111111', sector: 'Fashion retail',
        figure: '€39.9 bn', figureLabel: 'net sales FY2025', detail: 'Zara, Pull&Bear, Massimo Dutti, Bershka; headquartered in Arteixo, Galicia',
        note: 'Net sales €39.86 bn (+3.2%) and net profit €6.22 bn in the year to 31 January 2026. The most profitable firm on the list and sold worldwide.',
        confidence: 'official', sourceName: 'Inditex FY2025 results (Mar 2026, via FashionUnited)',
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
        note: 'Share of value added in the business economy by firm size (people employed): €864 bn in total. Micro firms have under 10 people; small 10–49. Spain has far more micro firms than Germany.',
        segments: [
          { label: 'Large (250+)', value: 44.7, color: '#8c3b2e' },
          { label: 'Medium (50–249)', value: 15.8, color: '#c98b3a' },
          { label: 'Small (10–49)', value: 16.5, color: '#a8a27a' },
          { label: 'Micro', value: 23.0, color: '#6f7a5a' },
        ],
      },
    ],
    stats: [
      {
        label: 'Top 5 firms',
        value: '14% of GDP',
        year: '2025',
        confidence: 'estimate',
        note: '(€58.9 + 49.8 + 45.5 + 41.9 + 39.9 bn) = €236.0 bn in worldwide sales ÷ GDP of €1.69 trillion. Estimate because Repsol’s revenue is a rounded press figure; much of ACS, Iberdrola and Inditex sales are earned abroad.',
        source: { name: 'Company results for 2025 (see each card); GDP from World Bank', url: 'https://data.worldbank.org/indicator/NY.GDP.MKTP.CD' },
      },
      {
        label: 'Large firms',
        value: '44.7%',
        year: '2023',
        confidence: 'computed',
        note: 'Share of business value added made by firms with 250 or more people: €387 bn of €864 bn.',
        source: EUROSTAT_SIZE_2023,
      },
    ],
  },
];
