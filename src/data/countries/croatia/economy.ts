import type { StatSection, Source } from '../../types';
import { POWER_SOURCES } from '../../energy';
import { shared } from './shared';

const EUROSTAT_DEFICIT: Source = {
  name: 'Eurostat, government deficit/surplus (gov_10dd_edpt1), 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/gov_10dd_edpt1/default/table',
};

const SP_2026: Source = {
  name: 'FXStreet: Croatia’s rating upgraded by S&P (16 Mar 2026); Fitch A- stable confirmed (HRT, 1 Aug 2026)',
  url: 'https://www.fxstreet.com/analysis/croatias-rating-upgraded-by-sp-202603160754',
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

const EUROSTAT_ENERGY_2024: Source = {
  name: 'Eurostat, supply, transformation and consumption of electricity (nrg_cb_e), 2024',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/nrg_cb_e/default/table',
};

const SECTOR_COLORS = {
  farming: '#6f7a5a', industry: '#8c3b2e', construction: '#a8a27a',
  trade: '#c98b3a', state: '#4f6b7a', other: '#9a7f6a',
};

const OWID_ENERGY: Source = {
  name: 'Our World in Data energy dataset (Ember, Energy Institute)',
  url: 'https://github.com/owid/energy-data',
};

const KRSKO: Source = {
  name: 'Wikipedia: Krško Nuclear Power Plant (50% owned by Croatia’s HEP, in Slovenia)',
  url: 'https://en.wikipedia.org/wiki/Krško_Nuclear_Power_Plant',
};

/** Power source inks, the same as the map's Energy layers */
const POWER = Object.fromEntries(POWER_SOURCES.map((p) => [p.id, p.colour])) as Record<(typeof POWER_SOURCES)[number]['id'], string>;

export const economy: StatSection[] = [
  {
    title: 'Treasury',
    stats: [
      { ...shared['GDP'], note: 'World Bank figure converted to euros. Tourism on the Adriatic coast is a large part of services and exports.' },
      shared['GDP per capita'],
      { ...shared['GDP growth'], note: 'One of the faster rates in the euro area, helped by tourism, EU funds and public wages.' },
      { ...shared['Unemployment'], note: 'International (ILO) measure; the lowest on record for Croatia, with labour shortages filled by foreign workers.' },
      { ...shared['Inflation'], note: 'Well above the euro-area average since the euro changeover in January 2023; services and food led the rise.' },
      { ...shared['Exports'], note: 'Goods and services. Tourism spending by foreign visitors counts as a service export.' },
      { ...shared['Public debt'], note: 'Down from over 85% of GDP in 2020, helped by growth and inflation.' },
      {
        label: 'Budget balance',
        value: '−3.0% deficit',
        year: '2025',
        confidence: 'official',
        note: 'General government deficit (Eurostat, ESA 2010), at the EU’s 3% limit. The 2024 deficit was 2.5%.',
        source: EUROSTAT_DEFICIT,
      },
      {
        label: 'Credit rating',
        value: 'A',
        year: '2026',
        confidence: 'official',
        note: 'S&P upgraded Croatia to A (stable) on 13 March 2026. Fitch confirmed A- with a stable outlook in July 2026; Moody’s is one notch below S&P (A3). Euro entry in 2023 brought lower borrowing costs.',
        source: SP_2026,
      },
      { label: 'Currency', value: 'Euro (€)', note: 'Since 1 January 2023, at a fixed rate of 7.5345 kuna per euro; the kuna had been used since 1994.', confidence: 'official' },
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
        note: '€78 bn of value added. Manufacturing alone makes 13.2%. Other: professional and administrative services 8.0%, property 7.6%, information 5.4%, finance 4.4%, arts and other services 4.0%. Tourism sits mostly in trade, transport and tourism.',
        segments: [
          { label: 'Farming & fishing', value: 3.0, color: SECTOR_COLORS.farming },
          { label: 'Industry & energy', value: 16.5, color: SECTOR_COLORS.industry },
          { label: 'Construction', value: 7.6, color: SECTOR_COLORS.construction },
          { label: 'Trade, transport & tourism', value: 24.7, color: SECTOR_COLORS.trade },
          { label: 'State, schools & health', value: 18.8, color: SECTOR_COLORS.state },
          { label: 'Finance, property & other', value: 29.5, color: SECTOR_COLORS.other },
        ],
      },
      {
        title: 'What it exports',
        pie: true,
        year: '2025',
        confidence: 'computed',
        source: EUROSTAT_TRADE_2025,
        note: '€25.2 bn of goods, two thirds to the EU. Chemicals include medicines (Pliva). Machinery and vehicles include electrical equipment and ships; fuels are refined products from INA and Rijeka. Services such as tourism are not counted here.',
        segments: [
          { label: 'Chemicals & medicines', value: 12.7, color: '#6f7a5a' },
          { label: 'Machinery & vehicles', value: 25.3, color: '#8c3b2e' },
          { label: 'Other manufactures', value: 28.1, color: '#c98b3a' },
          { label: 'Food & drink', value: 14.2, color: '#a8a27a' },
          { label: 'Fuels', value: 12.4, color: '#4f6b7a' },
          { label: 'Raw materials & other', value: 7.3, color: '#d8cdb0' },
        ],
      },
    ],
  },
  {
    title: 'Energy',
    stats: [
      {
        label: 'Power produced', indicator: 'power',
        value: '15.3 TWh',
        year: '2024',
        confidence: 'official',
        note: 'Electricity generated in Croatia, much of it from Dinaric hydropower; output swings with rainfall (17.4 TWh in 2023).',
        source: OWID_ENERGY,
      },
      {
        label: 'Power per capita', indicator: 'powerPerPerson',
        value: '3,945 kWh',
        year: '2024',
        confidence: 'computed',
        note: 'Electricity generated divided by residents.',
        source: OWID_ENERGY,
      },
      {
        label: 'Renewable electricity', indicator: 'renewableShare',
        value: '73.5%',
        year: '2024',
        confidence: 'official',
        note: 'Share of electricity generated: hydro, wind, solar and biomass; among the highest in the EU.',
        source: OWID_ENERGY,
      },
      {
        label: 'Energy use per capita', indicator: 'energyPerPerson',
        value: '22,250 kWh',
        year: '2024',
        confidence: 'computed',
        note: 'All primary energy (power, heating, transport fuel), divided by residents.',
        source: { name: 'Our World in Data: primary energy use per person (Energy Institute, EIA)', url: 'https://ourworldindata.org/grapher/energy-mix?metric=per_capita&source=total' },
      },
      shared['CO2 per capita'],
      {
        label: 'Top power source',
        value: 'Hydro, 44.0%',
        year: '2024',
        confidence: 'official',
        note: 'Gas followed with 21.3%, then wind 17.5%.',
        source: OWID_ENERGY,
      },
      {
        label: 'Nuclear reactors',
        value: '0 in Croatia',
        year: '2026',
        confidence: 'official',
        note: 'Croatia has no reactor on its soil, but the state utility HEP owns half of the Krško plant in Slovenia (696 MW) and takes half its power. Krško’s licence runs to 2043.',
        source: KRSKO,
      },
      {
        label: 'Power imports',
        value: '25% of use',
        year: '2024',
        confidence: 'computed',
        note: 'Net imports: 13.0 TWh imported minus 8.7 TWh exported = 4.4 TWh of 17.1 TWh used. The imports include Croatia’s half of Krško’s output.',
        source: EUROSTAT_ENERGY_2024,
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
          { label: 'Hydro', value: 44.0, color: POWER.hydro },
          { label: 'Gas', value: 21.3, color: POWER.gas },
          { label: 'Wind', value: 17.5, color: POWER.wind },
          { label: 'Bioenergy', value: 6.5, color: POWER.bio },
          { label: 'Solar', value: 5.4, color: POWER.solar },
          { label: 'Coal', value: 5.2, color: POWER.coal },
          { label: 'Oil', value: 0.1, color: POWER.oil },
        ],
      },
    ],
  },
  {
    title: 'Great companies',
    companies: [
      {
        name: 'Fortenova Group', initials: 'F', color: '#c8102e', sector: 'Retail & food',
        figure: '€5.6 bn', figureLabel: 'revenue 2025', detail: 'Konzum supermarkets, wholesale, logistics; successor to Agrokor',
        note: 'Rose from the 2017 collapse of Agrokor and has sold its farming businesses. More than 38,000 staff across Croatia, Slovenia, Bosnia and Montenegro; much of the revenue is earned outside Croatia.',
        confidence: 'official', sourceName: 'tportal.hr: Fortenova 2025 results (30 Apr 2026)',
      },
      {
        name: 'INA', initials: 'INA', color: '#003d7a', sector: 'Oil & gas',
        figure: '€3.84 bn', figureLabel: 'net sales 2025', detail: 'Zagreb refiner and fuel retailer; owned by MOL and the state',
        note: 'CCS EBITDA €521 m. Net profit €179 m. MOL of Hungary is the largest shareholder; the Croatian state holds about 45%.',
        confidence: 'official', sourceName: 'INA, 2025 results announcement',
      },
      {
        name: 'Prvo plinarsko društvo (PPD)', initials: 'PPD', color: '#e2001a', sector: 'Gas & power supply',
        figure: '€2.4 bn', figureLabel: 'revenue 2025', detail: 'Gas and electricity supplier, owned by Slovakia’s EPH',
        note: 'Largest private gas supplier in Croatia. Revenue from tportal.hr reporting of the 2025 accounts; not checked against the filing.',
        confidence: 'estimate', sourceName: 'tportal.hr: PPD 2025 revenue (4 May 2026)',
      },
      {
        name: 'Atlantic Grupa', initials: 'AG', color: '#e30613', sector: 'Food & drink',
        figure: '€1.21 bn', figureLabel: 'revenue 2025', detail: 'Cedevita, Argeta, Smoki, Donat Mg; Zagreb',
        note: 'Revenue taken from the StockAnalysis summary of company filings (up 10%); not checked against the annual report.',
        confidence: 'estimate', sourceName: 'StockAnalysis, Atlantic Grupa revenue (FY 2025)',
      },
      {
        name: 'Adris Group', initials: 'AD', color: '#0a3d62', sector: 'Insurance & tourism',
        figure: '€1.2 bn', figureLabel: 'revenue 2025', detail: 'Croatia osiguranje, Maistra hotels, tobacco; net profit €105 m',
        note: 'Unaudited fourth-quarter figures: revenue €1.2 bn, EBITDA €217 m. Insurance alone sold €607 m of cover. Not compared with firms that report sales.',
        confidence: 'official', sourceName: 'XPRIMM: Adris Group 2025 (3 Mar 2026)',
      },
    ],
    shareTitle: 'Their share of the economy',
    intro:
      'How much of the economy the biggest firms account for. Sales are not value added, so they can rival GDP. The state power utility HEP, a likely top-five firm, is not shown because its 2025 accounts could not be read.',
    bars: [
      {
        title: 'Who makes the business economy',
        year: '2023',
        confidence: 'computed',
        source: EUROSTAT_SIZE_2023,
        note: 'Share of value added by firm size (people employed): €46.2 bn in total, for industry, trade and market services. Micro firms have under 10 people; small 10–49.',
        segments: [
          { label: 'Large (250+)', value: 36.1, color: '#8c3b2e' },
          { label: 'Medium (50–249)', value: 16.9, color: '#c98b3a' },
          { label: 'Small (10–49)', value: 18.9, color: '#a8a27a' },
          { label: 'Micro', value: 28.1, color: '#6f7a5a' },
        ],
      },
    ],
    stats: [
      {
        label: 'Top 5 firms',
        value: '15% of GDP',
        year: '2025',
        confidence: 'computed',
        note: '(€5.6 + 3.84 + 2.4 + 1.21 + 1.2 bn) = €14.25 bn in sales ÷ GDP of €93 bn. Part is earned abroad, and insurance revenue is not comparable with sales. HEP is missing (see intro).',
        source: { name: 'Company results for 2025 (see each card); GDP from World Bank', url: 'https://data.worldbank.org/indicator/NY.GDP.MKTP.CD' },
      },
      {
        label: 'Large firms',
        value: '36.1%',
        year: '2023',
        confidence: 'computed',
        note: 'Share of value added made by firms with 250 or more people: €16.7 bn of €46.2 bn. Fina counts 419 large firms (0.3% of the total) in its 2025 annual accounts.',
        source: EUROSTAT_SIZE_2023,
      },
    ],
  },
];
