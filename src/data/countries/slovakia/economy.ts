import type { StatSection, Source } from '../../types';
import { POWER_SOURCES } from '../../energy';
// Company logos from Wikimedia Commons (public domain), where a free file exists
import vwLogo from './logos/vw.png';
import seLogo from './logos/se.png';
import { shared } from './shared';

const EUROSTAT_DEFICIT_2025: Source = {
  name: 'Eurostat, government deficit/surplus (gov_10dd_edpt1), 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/gov_10dd_edpt1/default/table',
};

const FITCH_2026: Source = {
  name: 'TASR: Fitch affirms Slovakia’s rating at A-, outlook stable (9 May 2026)',
  url: 'https://www.tasr.sk/tasr-clanok/TASR:2026050900000242',
};

const EUROSTAT_SIZE_2024: Source = {
  name: 'Eurostat, enterprise statistics by size class (sbs_sc_ovw), value added at factor cost, 2024',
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

const EUROSTAT_POWER_2024: Source = {
  name: 'Eurostat, simplified electricity balance (nrg_cb_e), 2024',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/nrg_cb_e/default/table',
};

const FINSTAT_TOP: Source = {
  name: 'Podnikajte.sk, Top 50 largest firms in Slovakia for 2025 (Finstat data)',
  url: 'https://www.podnikajte.sk/financny-manazment/rebricek-top-50-najvacsich-firiem-na-slovensku-za-rok-2025',
};

const SECTOR_COLORS = {
  farming: '#6f7a5a', industry: '#8c3b2e', construction: '#a8a27a',
  trade: '#c98b3a', state: '#4f6b7a', other: '#9a7f6a',
};

const OWID_ENERGY: Source = {
  name: 'Our World in Data energy dataset (Ember, Energy Institute)',
  url: 'https://github.com/owid/energy-data',
};

const WIKI_MOCHOVCE: Source = {
  name: 'Wikipedia: Mochovce Nuclear Power Plant (unit 4 reached criticality 6 Aug 2026, grid 15 Oct 2026)',
  url: 'https://en.wikipedia.org/wiki/Mochovce_Nuclear_Power_Plant',
};

/** Power source inks, the same as the map's Energy layers */
const POWER = Object.fromEntries(POWER_SOURCES.map((p) => [p.id, p.colour])) as Record<(typeof POWER_SOURCES)[number]['id'], string>;

export const economy: StatSection[] = [
  {
    title: 'Treasury',
    stats: [
      { ...shared['GDP'], note: 'World Bank figure converted to euros. Slovakia is a small, export-driven economy built around car factories and their suppliers.' },
      shared['GDP per capita'],
      shared['GDP growth'],
      { ...shared['Unemployment'], note: 'International (ILO) measure. Regional gaps are wide: the Bratislava region is near full employment, the south and east of the country are far higher.' },
      { ...shared['Inflation'], note: 'Among the highest in the euro area in 2025, pushed up by a VAT increase and energy prices.' },
      { ...shared['Exports'], note: 'Goods and services. Over 60% of goods exports are machinery and vehicles; Germany is the main customer.' },
      { ...shared['Public debt'], note: 'Rising with large deficits; consolidation packages worth about 4% of GDP over three years have only slowed the increase.' },
      {
        label: 'Budget balance',
        value: '−4.4% deficit',
        year: '2025',
        confidence: 'official',
        note: 'A deficit of €6.1 bn for general government (Eurostat, ESA 2010), down from 5.4% in 2024.',
        source: EUROSTAT_DEFICIT_2025,
      },
      {
        label: 'Credit rating',
        value: 'A−',
        year: '2026',
        confidence: 'official',
        note: 'Fitch affirmed A− with a stable outlook in May 2026. S&P cut Slovakia one notch to A (stable) on 24 April 2026 and Moody’s rates it A3, so the three big agencies sit within a notch of one another. Fitch credits three consolidation packages worth about 4% of GDP, and cites weak demand from big trading partners as a risk.',
        source: FITCH_2026,
      },
      { label: 'Currency', value: 'Euro (€)', note: 'Since 1 January 2009; the Slovak koruna before. Slovakia joined the euro area as its fourth eastern member.', confidence: 'official' },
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
        note: '€124 bn of value added. Manufacturing alone makes 17.5%, one of the highest shares in the EU. Other: professional and administrative services 9.9%, property 10.5%, information 5.2%, finance 3.2%, arts and other services 2.5%.',
        segments: [
          { label: 'Farming & fishing', value: 1.8, color: SECTOR_COLORS.farming },
          { label: 'Industry & energy', value: 22.2, color: SECTOR_COLORS.industry },
          { label: 'Construction', value: 8.6, color: SECTOR_COLORS.construction },
          { label: 'Trade, transport & tourism', value: 19.2, color: SECTOR_COLORS.trade },
          { label: 'State, schools & health', value: 16.8, color: SECTOR_COLORS.state },
          { label: 'Finance, property & other', value: 31.3, color: SECTOR_COLORS.other },
        ],
      },
      {
        title: 'What it exports',
        pie: true,
        year: '2025',
        confidence: 'computed',
        source: EUROSTAT_TRADE_2025,
        note: '€111 bn of goods. Machinery and vehicles are mostly cars (Slovakia makes more cars per head than any other country) plus electrical equipment. Other manufactures are metals, plastics and tyres.',
        segments: [
          { label: 'Machinery & vehicles', value: 61.4, color: '#8c3b2e' },
          { label: 'Other manufactures', value: 24.5, color: '#c98b3a' },
          { label: 'Food & drink', value: 4.2, color: '#a8a27a' },
          { label: 'Chemicals & medicines', value: 4.1, color: '#6f7a5a' },
          { label: 'Fuels', value: 3.6, color: '#4f6b7a' },
          { label: 'Raw materials & other', value: 2.1, color: '#d8cdb0' },
        ],
      },
    ],
  },
  {
    title: 'Energy',
    stats: [
      {
        label: 'Power produced', indicator: 'power',
        value: '29.5 TWh',
        year: '2024',
        confidence: 'official',
        note: 'Electricity generated in Slovakia; the nuclear fleet supplies most of it.',
        source: OWID_ENERGY,
      },
      {
        label: 'Power per capita', indicator: 'powerPerPerson',
        value: '5,361 kWh',
        year: '2024',
        confidence: 'computed',
        note: 'Electricity generated divided by residents.',
        source: OWID_ENERGY,
      },
      {
        label: 'Renewable electricity', indicator: 'renewableShare',
        value: '24.1%',
        year: '2024',
        confidence: 'official',
        note: 'Share of electricity generated: hydro 16.4%, bioenergy 5.4% and solar 2.3%. There is almost no wind power.',
        source: OWID_ENERGY,
      },
      {
        label: 'Energy use per capita', indicator: 'energyPerPerson',
        value: '32,360 kWh',
        year: '2024',
        confidence: 'computed',
        note: 'All primary energy (power, heating, transport fuel, and heavy industry such as steel), divided by residents.',
        source: { name: 'Our World in Data: primary energy use per person (Energy Institute, EIA)', url: 'https://ourworldindata.org/grapher/energy-mix?metric=per_capita&source=total' },
      },
      shared['CO2 per capita'],
      {
        label: 'Top power source',
        value: 'Nuclear, 61.8%',
        year: '2024',
        confidence: 'official',
        note: 'Hydro followed with 16.4%, then gas 9.8% and bioenergy 5.4%. Slovakia is among the countries with the largest nuclear share of power.',
        source: OWID_ENERGY,
      },
      {
        label: 'Nuclear reactors',
        value: '5 running, 1 starting',
        year: '2026',
        confidence: 'estimate',
        note: 'Bohunice V2 (units 3 and 4) and Mochovce units 1 to 3 have run for years. Mochovce 4 reached criticality on 6 August 2026 and fed power to the grid from 15 October 2026, so it may still be in testing before full commercial operation. The two old Bohunice V1 reactors closed in 2006 and 2008. A new reactor was agreed with Westinghouse in 2026 talks but is not under construction.',
        source: WIKI_MOCHOVCE,
      },
      {
        label: 'Power imports',
        value: 'Net exporter',
        year: '2024',
        confidence: 'computed',
        note: 'Gross imports of 14.5 TWh and exports of 17.4 TWh leave a net surplus of 3.0 TWh. Slovakia is a transit country between Czechia, Hungary, Poland and Ukraine; imports equal about half of domestic use (27.0 TWh) because of this trade.',
        source: EUROSTAT_POWER_2024,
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
          { label: 'Nuclear', value: 61.8, color: POWER.nuclear },
          { label: 'Hydro', value: 16.4, color: POWER.hydro },
          { label: 'Gas', value: 9.8, color: POWER.gas },
          { label: 'Bioenergy', value: 5.4, color: POWER.bio },
          { label: 'Oil', value: 2.7, color: POWER.oil },
          { label: 'Solar', value: 2.3, color: POWER.solar },
          { label: 'Coal', value: 1.8, color: POWER.coal },
        ],
      },
    ],
  },
  {
    title: 'Great companies',
    companies: [
      {
        name: 'Volkswagen Slovakia', logo: vwLogo, initials: 'VW', color: '#001e50', sector: 'Cars',
        figure: '€12.0 bn', figureLabel: 'revenue 2025', detail: 'Bratislava plant: VW Touareg, Audi Q7/Q8, Porsche Cayenne bodies; about 337,000 cars',
        note: 'The largest company in the country, worth almost a tenth of GDP in sales. Profit as ranked by Finstat is €226.5 m; the company itself reported €330 m before tax and 11,400 employees.',
        confidence: 'official', sourceName: 'Finstat via Podnikajte.sk; TASR (31 Mar 2026)',
      },
      {
        name: 'Kia Slovakia', initials: 'KIA', color: '#05141f', sector: 'Cars',
        figure: '€7.1 bn', figureLabel: 'revenue 2025', detail: 'Žilina plant: Sportage, Ceed, EV2 and EV4; profit €451 m',
        note: 'The plant built 296,550 vehicles in 2025, fewer than in 2024 as lines were retooled for new models.',
        confidence: 'official', sourceName: 'Finstat via Podnikajte.sk; TASR (17 Jan 2026)',
      },
      {
        name: 'Slovnaft', initials: 'SN', color: '#e30613', sector: 'Oil refining',
        figure: '€5.6 bn', figureLabel: 'revenue 2025', detail: 'Bratislava refinery and filling stations, part of Hungary’s MOL Group; profit €196 m',
        note: 'The only Slovak oil refinery, supplied by the Druzhba pipeline.',
        confidence: 'official', sourceName: 'Finstat via Podnikajte.sk',
      },
      {
        name: 'PCA Slovakia (Stellantis Trnava)', initials: 'PCA', color: '#1d4e89', sector: 'Cars',
        figure: '€4.4 bn', figureLabel: 'revenue 2025', detail: 'Trnava plant: Peugeot, Citroën and Opel compacts; profit €24 m',
        note: 'Formerly PSA Peugeot Citroën; part of Stellantis.',
        confidence: 'official', sourceName: 'Finstat via Podnikajte.sk',
      },
      {
        name: 'Slovenské elektrárne', logo: seLogo, initials: 'SE', color: '#00843d', sector: 'Electricity',
        figure: '€3.8 bn', figureLabel: 'revenue 2025', detail: 'Runs the nuclear plants Bohunice and Mochovce and big hydro dams; profit €979 m',
        note: 'Part of the Czech-led Slovak Power Holding group with the Slovak state. It earned the highest profit of any Slovak firm in 2025.',
        confidence: 'official', sourceName: 'Finstat via Podnikajte.sk',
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
        note: 'Share of value added in the business economy by firm size (people employed): €69.2 bn in total. Micro firms have under 10 people; small 10–49.',
        segments: [
          { label: 'Large (250+)', value: 45.4, color: '#8c3b2e' },
          { label: 'Medium (50–249)', value: 17.4, color: '#c98b3a' },
          { label: 'Small (10–49)', value: 14.5, color: '#a8a27a' },
          { label: 'Micro', value: 22.8, color: '#6f7a5a' },
        ],
      },
    ],
    stats: [
      {
        label: 'Top 5 firms',
        value: '24% of GDP',
        year: '2025',
        confidence: 'computed',
        note: '(€12.0 + 7.1 + 5.6 + 4.4 + 3.8 bn) = €32.9 bn in revenue ÷ GDP of €137 bn. Revenue is not value added, and much of it is exported cars.',
        source: FINSTAT_TOP,
      },
      {
        label: 'Large firms',
        value: '45.4%',
        year: '2024',
        confidence: 'computed',
        note: 'Share of business value added made by firms with 250 or more people: €31.4 bn of €69.2 bn (value added at factor cost, excluding finance).',
        source: EUROSTAT_SIZE_2024,
      },
    ],
  },
];
