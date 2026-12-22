import type { StatSection, Source } from '../../types';
import { POWER_SOURCES } from '../../energy';
import { shared } from './shared';
// Company logos from Wikimedia Commons (public domain), where a free file exists
import zijinLogo from './logos/zijin.png';

const MOF_DEFICIT_2025: Source = {
  name: 'Serbian Ministry of Finance, 2025 budget result (via BTA/Tanjug, Feb 2026)',
  url: 'https://www.bta.bg/en/news/1057576-serbia-recorded-2-6-budget-deficit-in-2025',
};

const IMF_DEBT: Source = {
  name: 'IMF World Economic Outlook (GGXWDG_NGDP), general government gross debt',
  url: 'https://www.imf.org/external/datamapper/GGXWDG_NGDP',
};

const RATINGS: Source = {
  name: 'Public Debt Administration of Serbia: credit ratings (S&P, Fitch, Moody\u2019s)',
  url: 'https://javnidug.gov.rs/en/rating',
};

const EUROSTAT_GVA_2025: Source = {
  name: 'Eurostat, value added by industry (nama_10_a10), 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/nama_10_a10/default/table',
};

const SORS_TRADE_2025: Source = {
  name: 'Statistical Office of Serbia, external trade January\u2013December 2025 (SITC sections)',
  url: 'https://publikacije.stat.gov.rs/G2026/pdfE/G20261190.pdf',
};

const EUROSTAT_SIZE_2024: Source = {
  name: 'Eurostat, enterprise statistics by size class (sbs_sc_ovw), 2024',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/sbs_sc_ovw/default/table',
};

const APR_2025: Source = {
  name: 'Tanjug: Serbian Business Registers Agency (APR), biggest companies of 2025',
  url: 'https://www.tanjug.rs/ekonomija/srbija/289946/apr-eps-privredno-drustvo-sa-najvecim-poslovnim-prihodima-u-srbiji-u-2025/vest',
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
      { ...shared['GDP'], note: 'World Bank figure converted to euros. Serbia\u2019s statistics do not include Kosovo, which Serbia claims and the World Bank counts as a separate economy.' },
      shared['GDP per capita'],
      shared['GDP growth'],
      { ...shared['Unemployment'], note: 'International (ILO) measure; it has fallen from 17.7% in 2015 and 24% in 2012.' },
      { ...shared['Inflation'], note: 'Consumer prices, yearly average. Down from 12.4% in 2023.' },
      { ...shared['Exports'], note: 'Goods and services. Cars, electrical equipment, copper and tyres are leading goods, and the EU is the main market.' },
      {
        label: 'Public debt', indicator: 'debt',
        value: '42.2% of GDP',
        year: '2025',
        confidence: 'official',
        note: 'General government gross debt (IMF series built on Serbian Ministry of Finance data). Low for the region and below the 60% fiscal rule; Fitch expects about 44% in 2026\u20132028. Not in the pre-filled World Bank set, so filled from the IMF.',
        source: IMF_DEBT,
      },
      {
        label: 'Budget balance',
        value: '\u22122.6% deficit',
        year: '2025',
        confidence: 'official',
        note: 'Budget deficit of RSD 271.4 bn (about \u20ac2.3 bn at 117.5 dinars per euro) against a plan of 3%. The wider general government deficit was RSD 252.8 bn.',
        source: MOF_DEFICIT_2025,
      },
      {
        label: 'Credit rating',
        value: 'BB+ (Fitch)',
        year: '2026',
        confidence: 'official',
        note: 'Fitch BB+ with a positive outlook (affirmed July 2026). S&P rates Serbia BBB\u2212 (investment grade, stable, since October 2024); Moody\u2019s Ba2, stable (confirmed March 2026). The agencies split on the investment-grade line.',
        source: RATINGS,
      },
      { label: 'Currency', value: 'Serbian dinar (RSD)', note: 'About 117.5 dinars to the euro in 2025 (World Bank yearly average), held stable by the National Bank of Serbia. Serbia is not in the euro area.', confidence: 'official' },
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
        note: '\u20ac76.7 bn of value added. Manufacturing alone makes 14.4%. Other: information and communication 10.4%, property 8.2%, professional and administrative services 9.4%, finance 5.5%, arts and other services 3.2%.',
        segments: [
          { label: 'Farming & fishing', value: 4.2, color: SECTOR_COLORS.farming },
          { label: 'Industry & energy', value: 20.5, color: SECTOR_COLORS.industry },
          { label: 'Construction', value: 5.5, color: SECTOR_COLORS.construction },
          { label: 'Trade, transport & tourism', value: 18.2, color: SECTOR_COLORS.trade },
          { label: 'State, schools & health', value: 14.9, color: SECTOR_COLORS.state },
          { label: 'Finance, property & other', value: 36.7, color: SECTOR_COLORS.other },
        ],
      },
      {
        title: 'What it exports',
        pie: true,
        year: '2025',
        confidence: 'computed',
        source: SORS_TRADE_2025,
        note: '\u20ac33.1 bn of goods. Machinery and vehicles include cars, electrical equipment and cables. Materials goods are metals, copper products, rubber tyres and plastics. Clothes, shoes, drinks and the rest make up the last slice.',
        segments: [
          { label: 'Machinery & vehicles', value: 31.2, color: '#8c3b2e' },
          { label: 'Metals, tyres & other materials', value: 22.3, color: '#c98b3a' },
          { label: 'Food & live animals', value: 10.5, color: '#a8a27a' },
          { label: 'Chemicals & medicines', value: 8.8, color: '#6f7a5a' },
          { label: 'Raw materials', value: 7.7, color: '#4f6b7a' },
          { label: 'Fuels & power', value: 3.8, color: '#d8cdb0' },
          { label: 'Clothes, drinks & other', value: 15.7, color: '#9a7f6a' },
        ],
      },
    ],
  },
  {
    title: 'Energy',
    stats: [
      {
        label: 'Power produced', indicator: 'power',
        value: '37.0 TWh',
        year: '2024',
        confidence: 'official',
        note: 'Electricity generated in Serbia; 39.3 TWh in 2023, when Serbia was a net exporter.',
        source: OWID_ENERGY,
      },
      {
        label: 'Power per capita', indicator: 'powerPerPerson',
        value: '5,487 kWh',
        year: '2024',
        confidence: 'computed',
        note: 'Electricity generated divided by residents.',
        source: OWID_ENERGY,
      },
      {
        label: 'Renewable electricity', indicator: 'renewableShare',
        value: '32.1%',
        year: '2024',
        confidence: 'official',
        note: 'Share of electricity generated: almost all hydro (27.3%), with wind 3.4%, bioenergy 0.9% and solar 0.4%.',
        source: OWID_ENERGY,
      },
      {
        label: 'Energy use per capita', indicator: 'energyPerPerson',
        value: '25,220 kWh',
        year: '2024',
        confidence: 'computed',
        note: 'All primary energy (power, heating, transport fuel), divided by residents.',
        source: { name: 'Our World in Data: primary energy use per person (Energy Institute, EIA)', url: 'https://ourworldindata.org/grapher/energy-mix?metric=per_capita&source=total' },
      },
      shared['CO2 per capita'],
      {
        label: 'Top power source',
        value: 'Coal, 62.9%',
        year: '2024',
        confidence: 'official',
        note: 'Lignite from the Kolubara and Kostolac basins burns in aging plants; hydro (Djerdap on the Danube, Drina dams) gave 27.3% and gas 4.7%.',
        source: OWID_ENERGY,
      },
      {
        label: 'Nuclear reactors',
        value: 'None',
        year: '2026',
        confidence: 'official',
        note: 'Serbia has no nuclear power plant. A small research reactor at Vin\u010da, near Belgrade, is shut down. The 1989 moratorium on building reactors is being reconsidered, but no project is under way.',
        source: OWID_ENERGY,
      },
      {
        label: 'Power imports',
        value: '1.4% of use',
        year: '2024',
        confidence: 'computed',
        note: 'Net imports: 0.52 TWh of 37.5 TWh used. In 2023 Serbia exported a net 2.2 TWh. Drought years cut hydro and raise imports.',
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
          { label: 'Coal', value: 62.9, color: POWER.coal },
          { label: 'Hydro', value: 27.3, color: POWER.hydro },
          { label: 'Gas', value: 4.7, color: POWER.gas },
          { label: 'Wind', value: 3.4, color: POWER.wind },
          { label: 'Bioenergy', value: 0.9, color: POWER.bio },
          { label: 'Solar', value: 0.4, color: POWER.solar },
          { label: 'Oil', value: 0.4, color: POWER.oil },
        ],
      },
    ],
  },
  {
    title: 'Great companies',
    companies: [
      {
        name: 'Elektroprivreda Srbije (EPS)', initials: 'EPS', color: '#e30613', sector: 'State electricity',
        figure: '\u20ac3.9 bn', figureLabel: 'operating revenue 2025', detail: 'State-owned power producer and distributor; lignite mines and hydro',
        note: 'RSD 460.5 bn converted at 117.5 dinars per euro (2025 average rate). Largest firm in Serbia by revenue in 2025; net profit RSD 38.7 bn.',
        confidence: 'computed', sourceName: 'APR, 100 biggest companies 2025',
      },
      {
        name: 'NIS (Naftna industrija Srbije)', initials: 'NIS', color: '#00a3e0', sector: 'Oil & gas',
        figure: '\u20ac2.3 bn', figureLabel: 'operating revenue 2025', detail: 'Pan\u010devo refinery and filling stations; majority Russian-owned',
        note: 'RSD 266.2 bn at 117.5 per euro; a net loss of RSD 12.2 bn. US sanctions hit it in 2025. Hungary\u2019s MOL has agreed to buy the Russian stake, pending US approval.',
        confidence: 'computed', sourceName: 'APR, 100 biggest companies 2025',
      },
      {
        name: 'Zijin Copper (Bor)', logo: zijinLogo, initials: 'ZC', color: '#c8102e', sector: 'Copper smelting',
        figure: '\u20ac1.9 bn', figureLabel: 'operating revenue 2025', detail: 'Former RTB Bor copper works, owned by China\u2019s Zijin Mining since 2018',
        note: 'RSD 227.3 bn at 117.5 per euro. Serbia\u2019s copper is one of its leading exports.',
        confidence: 'computed', sourceName: 'APR, 100 biggest companies 2025',
      },
      {
        name: 'Zijin Mining (Bor)', logo: zijinLogo, initials: 'ZM', color: '#c8102e', sector: 'Copper & gold mining',
        figure: '\u20ac1.8 bn', figureLabel: 'operating revenue 2025', detail: 'Bor and Majdanpek mines; net profit RSD 133.2 bn in 2025',
        note: 'RSD 213.8 bn at 117.5 per euro. Same Chinese parent as Zijin Copper, so the two cards are one group in practice.',
        confidence: 'computed', sourceName: 'APR, 100 biggest companies 2025',
      },
      {
        name: 'Telekom Srbija', initials: 'TS', color: '#d6232a', sector: 'Telecoms',
        figure: '\u20ac1.7 bn', figureLabel: 'operating revenue 2025', detail: 'State-owned phone, internet and TV operator',
        note: 'RSD 195.4 bn at 117.5 per euro. This is the parent company alone; group revenue was about \u20ac2.3 bn.',
        confidence: 'computed', sourceName: 'APR, 100 biggest companies 2025',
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
        note: 'Share of value added in the business economy by firm size (people employed): \u20ac45.6 bn in total. Micro firms have under 10 people; small 10\u201349.',
        segments: [
          { label: 'Large (250+)', value: 46.9, color: '#8c3b2e' },
          { label: 'Medium (50\u2013249)', value: 21.5, color: '#c98b3a' },
          { label: 'Small (10\u201349)', value: 17.6, color: '#a8a27a' },
          { label: 'Micro', value: 14.1, color: '#6f7a5a' },
        ],
      },
    ],
    stats: [
      {
        label: 'Top 5 firms',
        value: '13% of GDP',
        year: '2025',
        confidence: 'computed',
        note: '(\u20ac3.9 + 2.3 + 1.9 + 1.8 + 1.7 bn) = \u20ac11.6 bn in operating revenue \u00f7 GDP of \u20ac90.1 bn. Two cards are the same Chinese group, and revenues are not value added.',
        source: APR_2025,
      },
      {
        label: 'Large firms',
        value: '46.9%',
        year: '2024',
        confidence: 'computed',
        note: 'Share of business value added made by firms with 250 or more people: \u20ac21.4 bn of \u20ac45.6 bn, with 731 firms. Serbia has 214,000 firms in all, nine in ten of them micro.',
        source: EUROSTAT_SIZE_2024,
      },
    ],
  },
];
