import type { StatSection, Source } from '../../types';
import { POWER_SOURCES } from '../../energy';
import { shared } from './shared';

const EUROSTAT_DEFICIT_2025: Source = {
  name: 'Eurostat, government deficit/surplus (gov_10dd_edpt1), 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/gov_10dd_edpt1/default/table',
};

const FITCH_2026: Source = {
  name: 'Capital.bg: Fitch revises Bulgaria’s rating outlook to positive (Sep 2026)',
  url: 'https://www.capital.bg/en/economy/2026/09/28/4959510_fitch_revises_bulgarias_rating_outlook_to_positive/',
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

const SEE_TOP100: Source = {
  name: 'Economic.bg: SEE TOP 100 ranking, 2025 revenues',
  url: 'https://www.economic.bg/en/a/view/lukoil-neftohim-is-the-most-loss-making-company-among-the-giants-in-southeast-europe',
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
      { ...shared['GDP'], note: 'World Bank figure converted to euros. The EU’s poorest member by output per head, but growing faster than most.' },
      shared['GDP per capita'],
      shared['GDP growth'],
      { ...shared['Unemployment'], note: 'International (ILO) measure. Among the lowest in the EU even as the workforce shrinks.' },
      { ...shared['Inflation'], note: 'Bulgaria adopted the euro on 1 January 2026; price rises after the switch are a political issue.' },
      { ...shared['Exports'], note: 'Goods and services. Refined fuels, copper, machinery and clothing lead.' },
      { ...shared['Public debt'], note: 'One of the lowest in the EU, kept low by a long currency-board tradition.' },
      {
        label: 'Budget balance',
        value: '−4.0% deficit',
        year: '2025',
        confidence: 'official',
        note: 'A deficit of €4.66 bn for general government (Eurostat, ESA 2010). The state ran on an extended budget through much of the political turmoil of 2025–26.',
        source: EUROSTAT_DEFICIT_2025,
      },
      {
        label: 'Credit rating',
        value: 'BBB+ (positive)',
        year: '2026',
        confidence: 'official',
        note: 'Fitch kept BBB+ and moved the outlook to positive in September 2026, citing lower political risk after the election and the benefits of euro membership. S&P also has BBB+ (positive); Moody’s is one step below the A category (grade not checked).',
        source: FITCH_2026,
      },
      { label: 'Currency', value: 'Euro (€)', note: 'Since 1 January 2026, replacing the lev (fixed at 1.95583 per euro since 1999).', confidence: 'official' },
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
        note: '€101.4 bn of value added. Manufacturing alone makes 13.1%. Other: information 8.7%, property 8.2%, professional and administrative services 7.6%, finance 6.5%, arts and other services 1.8%.',
        segments: [
          { label: 'Farming & fishing', value: 2.8, color: SECTOR_COLORS.farming },
          { label: 'Industry & energy', value: 18.7, color: SECTOR_COLORS.industry },
          { label: 'Construction', value: 5.5, color: SECTOR_COLORS.construction },
          { label: 'Trade, transport & tourism', value: 22.7, color: SECTOR_COLORS.trade },
          { label: 'State, schools & health', value: 17.6, color: SECTOR_COLORS.state },
          { label: 'Finance, property & other', value: 32.7, color: SECTOR_COLORS.other },
        ],
      },
      {
        title: 'What it exports',
        pie: true,
        year: '2025',
        confidence: 'computed',
        source: EUROSTAT_TRADE_2025,
        note: '€42.9 bn of goods, to the EU and the rest of the world. Other manufactures include copper and metals, clothing and furniture; chemicals include medicines and fertiliser; raw materials include ores and oilseeds.',
        segments: [
          { label: 'Other manufactures', value: 36.7, color: '#c98b3a' },
          { label: 'Machinery & vehicles', value: 23.5, color: '#8c3b2e' },
          { label: 'Food & drink', value: 12.9, color: '#a8a27a' },
          { label: 'Chemicals & medicines', value: 10.9, color: '#6f7a5a' },
          { label: 'Raw materials & other', value: 8.8, color: '#d8cdb0' },
          { label: 'Fuels', value: 7.2, color: '#4f6b7a' },
        ],
      },
    ],
  },
  {
    title: 'Energy',
    stats: [
      {
        label: 'Power produced', indicator: 'power',
        value: '38.3 TWh',
        year: '2024',
        confidence: 'official',
        note: 'Electricity generated in Bulgaria; down from 50.3 TWh in 2022 as exports to a tight regional market fell back.',
        source: OWID_ENERGY,
      },
      {
        label: 'Power per capita', indicator: 'powerPerPerson',
        value: '5,668 kWh',
        year: '2024',
        confidence: 'computed',
        note: 'Electricity generated divided by residents.',
        source: OWID_ENERGY,
      },
      {
        label: 'Renewable electricity', indicator: 'renewableShare',
        value: '29.9%',
        year: '2024',
        confidence: 'official',
        note: 'Share of electricity generated: solar, hydro, wind and biomass.',
        source: OWID_ENERGY,
      },
      {
        label: 'Energy use per capita', indicator: 'energyPerPerson',
        value: '28,050 kWh',
        year: '2024',
        confidence: 'computed',
        note: 'All primary energy (power, heating, transport fuel), divided by residents.',
        source: { name: 'Our World in Data: primary energy use per person (Energy Institute, EIA)', url: 'https://ourworldindata.org/grapher/energy-mix?metric=per_capita&source=total' },
      },
      shared['CO2 per capita'],
      {
        label: 'Top power source',
        value: 'Nuclear, 41.2%',
        year: '2024',
        confidence: 'official',
        note: 'Coal followed with 22.9%, then solar 14.3%, hydro 7.3% and gas 5.3%.',
        source: OWID_ENERGY,
      },
      {
        label: 'Nuclear reactors',
        value: '2 running',
        year: '2024',
        confidence: 'official',
        note: 'Kozloduy units 5 and 6 (1,956 MW together), on the Danube. Units 1–4, Soviet VVER-440s, shut between 2002 and 2006 as a condition of EU entry. New units at Kozloduy are planned but not built.',
        source: { name: 'GeoNuclearData (from IAEA PRIS), ODbL', url: 'https://github.com/cristianst85/GeoNuclearData' },
      },
      {
        label: 'Power imports',
        value: 'Net exporter',
        year: '2024',
        confidence: 'computed',
        note: 'Net exports of 1.0 TWh, 2.7% of the 37.3 TWh used. Net exports were 12.2 TWh in 2022 and 3.3 TWh in 2023.',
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
          { label: 'Nuclear', value: 41.2, color: POWER.nuclear },
          { label: 'Coal', value: 22.9, color: POWER.coal },
          { label: 'Solar', value: 14.3, color: POWER.solar },
          { label: 'Hydro', value: 7.3, color: POWER.hydro },
          { label: 'Gas', value: 5.3, color: POWER.gas },
          { label: 'Bioenergy', value: 4.5, color: POWER.bio },
          { label: 'Wind', value: 3.8, color: POWER.wind },
          { label: 'Oil', value: 0.7, color: POWER.oil },
        ],
      },
    ],
  },
  {
    title: 'Great companies',
    companies: [
      {
        name: 'Aurubis Bulgaria', initials: 'AU', color: '#0a5aa0', sector: 'Copper smelting',
        figure: '€4.34 bn', figureLabel: 'revenue 2025', detail: 'Pirdop smelter, owned by Germany’s Aurubis; profit €217 m',
        note: 'Largest firm in Bulgaria by revenue. Revenue includes the value of the copper handled, down 3.0% on 2024.',
        confidence: 'official', source: SEE_TOP100, sourceName: 'SEE TOP 100 ranking (Economic.bg)',
      },
      {
        name: 'Lukoil Neftohim Burgas', initials: 'LN', color: '#d4202c', sector: 'Oil refining',
        figure: '€2.97 bn', figureLabel: 'revenue 2025', detail: 'Refinery on the Black Sea; loss of €204.5 m',
        note: 'Revenue fell 36.3%. The biggest money-loser among Southeast Europe’s top 100 firms, after sanctions on its Russian owner.',
        confidence: 'official', source: SEE_TOP100, sourceName: 'SEE TOP 100 ranking (Economic.bg)',
      },
      {
        name: 'Lukoil Bulgaria', initials: 'LB', color: '#d4202c', sector: 'Fuel retail',
        figure: '€2.79 bn', figureLabel: 'revenue 2025', detail: 'Petrol stations and fuel trading; profit €71.4 m',
        note: 'Down 8.2% on 2024. Same group as the refinery, but reported separately.',
        confidence: 'official', source: SEE_TOP100, sourceName: 'SEE TOP 100 ranking (Economic.bg)',
      },
      {
        name: 'National Electric Company (NEK)', initials: 'NEK', color: '#1f6f8b', sector: 'State power & hydro',
        figure: '€1.85 bn', figureLabel: 'revenue 2025', detail: 'State-owned; hydro plants and the buyer of power; profit €143.8 m',
        note: 'Up 10.4% on 2024. A public firm, so its figure reflects regulated prices as much as sales.',
        confidence: 'official', source: SEE_TOP100, sourceName: 'SEE TOP 100 ranking (Economic.bg)',
      },
      {
        name: 'Lidl Bulgaria', initials: 'LI', color: '#0050aa', sector: 'Food retail',
        figure: '€1.53 bn', figureLabel: 'revenue 2025', detail: 'German discounter; up 13.9%, profit €67.1 m',
        note: 'Kaufland Bulgaria (€1.40 bn) and Kozloduy NPP (€1.16 bn) rank just behind. Dafna Group is also in the top 10 but its figure was not found, so the order of the fifth place is not certain.',
        confidence: 'official', source: SEE_TOP100, sourceName: 'SEE TOP 100 ranking (Economic.bg)',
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
        note: 'Share of value added at factor cost in the business economy by firm size (people employed): €57.4 bn in total. Micro firms have under 10 people; small 10–49.',
        segments: [
          { label: 'Large (250+)', value: 37.5, color: '#8c3b2e' },
          { label: 'Medium (50–249)', value: 20.3, color: '#c98b3a' },
          { label: 'Small (10–49)', value: 19.5, color: '#a8a27a' },
          { label: 'Micro', value: 22.7, color: '#6f7a5a' },
        ],
      },
    ],
    stats: [
      {
        label: 'Top 5 firms',
        value: '11.6% of GDP',
        year: '2025',
        confidence: 'computed',
        note: '(€4.34 + 2.97 + 2.79 + 1.85 + 1.53 bn) = €13.48 bn in sales ÷ GDP of €116 bn. Sales are not value added, and fifth place is uncertain (see Lidl Bulgaria).',
        source: { name: 'SEE TOP 100 ranking, 2025 revenues; GDP from World Bank', url: 'https://www.economic.bg/en/a/view/lukoil-neftohim-is-the-most-loss-making-company-among-the-giants-in-southeast-europe' },
      },
      {
        label: 'Large firms',
        value: '37.5%',
        year: '2023',
        confidence: 'computed',
        note: 'Share of business value added made by firms with 250 or more people: €21.5 bn of €57.4 bn. Lower than in Germany (54%).',
        source: EUROSTAT_SIZE_2023,
      },
    ],
  },
];
