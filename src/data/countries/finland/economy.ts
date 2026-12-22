import type { StatSection, Source } from '../../types';
import { shared } from './shared';
import { POWER_SOURCES } from '../../energy';
// Company logos from Wikimedia Commons, shown to identify each firm (only where one was found)
import koneLogo from './logos/kone.png';

const EUROSTAT_GVA_2025: Source = {
  name: 'Eurostat, value added by industry (nama_10_a10), 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/nama_10_a10/default/table',
};

const EUROSTAT_GOV: Source = {
  name: 'Eurostat, general government deficit/surplus (gov_10dd_edpt1), 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/gov_10dd_edpt1/default/table',
};

const EUROSTAT_TRADE_2024: Source = {
  name: 'Eurostat, EU trade since 1988 by SITC (ext_lt_intratrd), 2024',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/ext_lt_intratrd/default/table',
};

const EUROSTAT_SIZE_2024: Source = {
  name: 'Eurostat, enterprise statistics by size class (sbs_sc_ovw), 2024',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/sbs_sc_ovw/default/table',
};

const TREASURY: Source = {
  name: 'State Treasury of Finland, credit ratings (page updated 11 December 2026)',
  url: 'https://www.treasuryfinland.fi/investor-relations/credit-ratings',
};

const OWID_ENERGY: Source = {
  name: 'Our World in Data energy dataset (Ember, Energy Institute)',
  url: 'https://github.com/owid/energy-data',
};

const FACTBOOK_NUCLEAR: Source = {
  name: 'CIA World Factbook (final edition, Jan 2026), Energy: nuclear',
  url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/fi.json',
};

const WIKI_ELEC: Source = {
  name: 'Wikipedia: Electricity sector in Finland (2024 figures)',
  url: 'https://en.wikipedia.org/wiki/Electricity_sector_in_Finland',
};

const SECTOR_COLORS = {
  farming: '#6f7a5a', industry: '#8c3b2e', construction: '#a8a27a',
  trade: '#c98b3a', state: '#4f6b7a', other: '#9a7f6a',
};

/** Power source inks, the same as the map's Energy layers */
const POWER = Object.fromEntries(POWER_SOURCES.map((p) => [p.id, p.colour])) as Record<(typeof POWER_SOURCES)[number]['id'], string>;

export const economy: StatSection[] = [
  {
    title: 'Treasury',
    stats: [
      { ...shared['GDP'] },
      { ...shared['GDP per capita'] },
      { ...shared['GDP growth'] },
      { ...shared['Unemployment'], note: 'Among the highest in the EU in 2025; the labour-force-survey rate is used here.' },
      { ...shared['Inflation'] },
      { ...shared['Exports'] },
      { ...shared['Public debt'], note: 'General government gross debt, IMF figure. Rising since 2020 as the state runs deficits, and above the EU limit of 60%.' },
      {
        label: 'Budget balance',
        value: '−3.8% deficit',
        year: '2025',
        confidence: 'official',
        note: 'General government net lending as a share of GDP. Above the EU deficit limit of 3%, so Finland is under the excessive deficit procedure.',
        source: EUROSTAT_GOV,
      },
      {
        label: 'Credit rating',
        value: 'AA+ (S&P), Aa1 (Moody\'s), AA (Fitch)',
        year: '2026',
        confidence: 'official',
        note: 'Moody\'s moved the outlook to negative on 11 December 2026 and S&P has held a negative outlook since April 2026; Fitch is stable at AA after a downgrade from AA+.',
        source: TREASURY,
      },
      {
        label: 'Currency',
        value: 'Euro (EUR)',
        confidence: 'official',
        note: 'Finland adopted the euro in 1999 for accounts and 2002 for cash, replacing the markka (€1 = 5.94573 markka). Money figures here are in euros as published.',
        source: { name: 'European Central Bank, euro area members', url: 'https://www.ecb.europa.eu/euro/intro/html/index.en.html' },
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
        note: '€246.3 bn of value added. Industry and energy include electronics, machinery, forest products and metals. Farming includes forestry and fishing. Other: property 12.4%, business services 9.1%, information 7.1%, finance 3.5%, arts and other services 2.9%.',
        segments: [
          { label: 'Farming, forestry & fishing', value: 3.1, color: SECTOR_COLORS.farming },
          { label: 'Industry & energy', value: 19.9, color: SECTOR_COLORS.industry },
          { label: 'Construction', value: 5.6, color: SECTOR_COLORS.construction },
          { label: 'Trade, transport & tourism', value: 14.6, color: SECTOR_COLORS.trade },
          { label: 'State, schools & health', value: 21.8, color: SECTOR_COLORS.state },
          { label: 'Finance, property & other', value: 35.0, color: SECTOR_COLORS.other },
        ],
      },
      {
        title: 'What it exports',
        pie: true,
        year: '2024',
        confidence: 'computed',
        source: EUROSTAT_TRADE_2024,
        note: 'Goods exports of €72.1 bn by Eurostat product class (SITC). Machinery and transport include telecom equipment, lifts and ships; the "other manufactures" class holds paper, board, sawn wood, steel and metal goods, which Finland is famous for.',
        segments: [
          { label: 'Machinery & transport', value: 31.6, color: '#8c3b2e' },
          { label: 'Paper, metals & other manufactures', value: 32.3, color: '#a8a27a' },
          { label: 'Chemicals', value: 11.3, color: '#c98b3a' },
          { label: 'Raw materials', value: 10.9, color: '#6f7a5a' },
          { label: 'Fuels', value: 7.8, color: '#4f6b7a' },
          { label: 'Food & drink', value: 3.1, color: '#d9b23d' },
          { label: 'Other', value: 3.0, color: '#d8cdb0' },
        ],
      },
    ],
  },
  {
    title: 'Energy',
    stats: [
      {
        label: 'Power produced', indicator: 'power',
        value: '82.6 TWh',
        year: '2024',
        confidence: 'official',
        note: 'Electricity generated in Finland. The Olkiluoto 3 reactor, running in full since 2023, raised output sharply.',
        source: OWID_ENERGY,
      },
      {
        label: 'Power per capita', indicator: 'powerPerPerson',
        value: '14,700 kWh',
        year: '2024',
        confidence: 'computed',
        note: 'Electricity generated divided by residents. Among the highest in Europe because of heavy industry and cold winters.',
        source: OWID_ENERGY,
      },
      {
        label: 'Renewable electricity', indicator: 'renewableShare',
        value: '55.9%',
        year: '2024',
        confidence: 'official',
        note: 'Share of electricity generated: wind 24.8%, hydro 17.3%, bioenergy 12.6%, solar 1.1%. Nuclear, not counted as renewable, adds a further 39.5%.',
        source: OWID_ENERGY,
      },
      {
        label: 'Energy use per capita', indicator: 'energyPerPerson',
        value: '53,060 kWh',
        year: '2024',
        confidence: 'computed',
        note: 'All primary energy (power, heating, transport fuel, industry), divided by residents. High even by European standards.',
        source: { name: 'Our World in Data: primary energy use per person (Energy Institute, EIA)', url: 'https://ourworldindata.org/grapher/energy-mix?metric=per_capita&source=total' },
      },
      {
        label: 'Top power source',
        value: 'Nuclear, 39.5%',
        year: '2024',
        confidence: 'official',
        note: 'Wind came second with 24.8%.',
        source: OWID_ENERGY,
      },
      {
        label: 'Nuclear reactors',
        value: '5 operating',
        year: '2025',
        confidence: 'official',
        note: 'Olkiluoto 1, 2 and 3 and Loviisa 1 and 2, 4.37 GW net and about 42% of electricity. Olkiluoto 3 (1,600 MW) is the largest in Europe. The Onkalo repository for spent fuel is the first of its kind in the world.',
        source: FACTBOOK_NUCLEAR,
      },
      {
        label: 'Power imports',
        value: 'Net importer, 3.6% of use',
        year: '2024',
        confidence: 'estimate',
        note: 'Net imports of 3 TWh against 83 TWh consumed, rounded in the source, so the share is approximate. Finland imports from Sweden, Estonia and (until 2022) Russia, and exports in windy hours.',
        source: WIKI_ELEC,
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
          { label: 'Nuclear', value: 39.5, color: POWER.nuclear },
          { label: 'Wind', value: 24.8, color: POWER.wind },
          { label: 'Hydro', value: 17.3, color: POWER.hydro },
          { label: 'Bioenergy', value: 12.6, color: POWER.bio },
          { label: 'Oil', value: 2.7, color: POWER.oil },
          { label: 'Solar', value: 1.1, color: POWER.solar },
          { label: 'Coal', value: 1.0, color: POWER.coal },
          { label: 'Gas', value: 1.0, color: POWER.gas },
        ],
      },
    ],
  },
  {
    title: 'Great companies',
    companies: [
      {
        name: 'Nokia', initials: 'NK', color: '#124191', sector: 'Telecom networks',
        figure: '€19.9 bn', figureLabel: 'net sales 2025', detail: 'Espoo; net profit €0.65 bn',
        note: 'Once the world\'s biggest mobile phone maker (1998-2011), now sells network equipment and infrastructure. Net sales of €19.889 bn, about 7% of GDP in size, and almost all earned abroad.',
        confidence: 'official', sourceName: 'Nokia 2025 results, via Wikipedia',
      },
      {
        name: 'Neste', initials: 'NE', color: '#00a0d2', sector: 'Refining & renewable fuels',
        figure: '€19.0 bn', figureLabel: 'net sales 2025', detail: 'Espoo; net profit €0.14 bn',
        note: 'Net sales of €19.016 bn, down from €20.635 bn in 2024. The world\'s largest producer of renewable diesel and sustainable aviation fuel.',
        confidence: 'official', sourceName: 'Neste Financial Statements Release 2025',
      },
      {
        name: 'KONE', logo: koneLogo, initials: 'KO', color: '#1450a0', sector: 'Lifts & escalators',
        figure: '€11.2 bn', figureLabel: 'sales 2025', detail: 'Espoo; net income €0.99 bn',
        note: 'Sales of €11.245 bn. One of the world\'s two or three biggest makers of lifts and escalators, controlled by the Herlin family.',
        confidence: 'official', sourceName: 'KONE Financial Statement Bulletin 2025',
      },
      {
        name: 'UPM', initials: 'UP', color: '#2f7d4f', sector: 'Forest industry',
        figure: '€9.7 bn', figureLabel: 'sales 2025', detail: 'Helsinki; profit €0.49 bn',
        note: 'Sales of €9.656 bn, down from €10.339 bn in 2024. Pulp, biofuels, label materials and timber, with large forest holdings.',
        confidence: 'official', sourceName: 'UPM Financial Statements Release 2025',
      },
      {
        name: 'Wärtsilä', initials: 'WA', color: '#d9532b', sector: 'Engines & marine technology',
        figure: '€6.9 bn', figureLabel: 'net sales 2025', detail: 'Helsinki; engines for ships and power plants',
        note: 'Net sales of €6.914 bn (Wikipedia, 2025). Banks Nordea and Sampo are larger by revenue but are financial groups not comparable to sales, so they are left out.',
        confidence: 'official', sourceName: 'Wärtsilä 2025 figures, via Wikipedia',
      },
    ],
    shareTitle: 'Their share of the economy',
    intro:
      'How much of the economy the biggest firms account for. Sales are not value added, so they can rival GDP. All five are listed in Helsinki and sell mostly abroad.',
    bars: [
      {
        title: 'Who makes the business economy',
        year: '2024',
        confidence: 'computed',
        source: EUROSTAT_SIZE_2024,
        note: 'Share of value added at factor cost in the business economy by firm size (people employed): €136.4 bn in total. Micro firms have under 10, small 10–49, medium 50–249.',
        segments: [
          { label: 'Large (250+)', value: 43.5, color: '#8c3b2e' },
          { label: 'Medium (50–249)', value: 19.9, color: '#c98b3a' },
          { label: 'Small (10–49)', value: 17.9, color: '#a8a27a' },
          { label: 'Micro', value: 18.7, color: '#6f7a5a' },
        ],
      },
    ],
    stats: [
      {
        label: 'Top 5 firms',
        value: '23.7% of GDP',
        year: '2025',
        confidence: 'computed',
        note: '(€19.9 + 19.0 + 11.2 + 9.7 + 6.9 bn) = €66.7 bn in worldwide sales ÷ GDP of €281 bn. Most of it is earned abroad.',
        source: EUROSTAT_SIZE_2024,
      },
      {
        label: 'Large firms',
        value: '43.5%',
        year: '2024',
        confidence: 'computed',
        note: 'Share of business value added made by firms with 250 or more people: €59.3 bn of €136.4 bn. Value added, not sales.',
        source: EUROSTAT_SIZE_2024,
      },
    ],
  },
];
