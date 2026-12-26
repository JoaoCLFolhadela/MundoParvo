import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const MINFIN_RATINGS: Source = {
  name: 'Slovenian Ministry of Finance, Treasury newsletter October 2026 (credit ratings)',
  url: 'https://www.gov.si/assets/ministrstva/MF/Zakladnistvo/Dolg-RS/Newsletters-slo/Newsletter-RS-October-2026-1.pdf',
};

const GZS_GROUPS_2025: Source = {
  name: 'GZS Analytics: 100 largest groups by 2025 net sales (Ajpes reports), via pressnews.si',
  url: 'https://pressnews.si/novice/2026-12-08-najvecje-skupine-2025-rekordni-rezultati-v-farmaciji-pritisk-na-jeklarstvo-in-dobavitelje-avtomobilske-industrije',
};

const EUROSTAT_GVA_2025: Source = {
  name: 'Eurostat, value added by industry (nama_10_a10), 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/nama_10_a10/default/table',
};

const EUROSTAT_SIZE_2024: Source = {
  name: 'Eurostat, enterprise statistics by size class (sbs_sc_ovw), 2024',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/sbs_sc_ovw/default/table',
};

const EUROSTAT_TRADE_2025: Source = {
  name: 'Eurostat, EU trade since 1988 by SITC (ext_lt_intratrd), 2025',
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

const GND: Source = {
  name: 'CIA World Factbook (final edition, Jan 2026), Energy: nuclear',
  url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/si.json',
};

export const economy: StatSection[] = [
  {
    title: 'Treasury',
    stats: [
      { ...shared['GDP'] },
      { ...shared['GDP per capita'] },
      { ...shared['GDP growth'] },
      { ...shared['Unemployment'] },
      { ...shared['Inflation'] },
      shared['Exports'],
      { ...shared['Public debt'], note: 'General government gross debt. Down sharply since 2020.' },
      shared['Budget balance'],
      {
        label: 'Credit rating',
        value: 'AA',
        year: '2026',
        confidence: 'official',
        note: 'S&P, stable outlook, affirmed 11 December 2026. Fitch gives A+ (stable, reaffirmed 11 September 2026) and Moody’s A2.',
        source: MINFIN_RATINGS,
      },
      {
        label: 'Currency',
        value: 'Euro (EUR)',
        note: 'Slovenia was the first former communist country to adopt the euro, on 1 January 2007, replacing the tolar.',
        confidence: 'official',
        source: { name: 'European Central Bank, euro area members', url: 'https://www.ecb.europa.eu/euro/intro/html/index.en.html' },
      },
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
        note: '€63.1 bn of value added. Industry includes manufacturing (€13.3 bn: cars, home appliances, drugs, metals), energy and water. Other: property 7.1%, business services 10.0%, information 4.6%, finance 5.1%, arts and other services 2.3%.',
        segments: [
          { label: 'Farming & fishing', value: 1.7, color: SECTOR_COLORS.farming },
          { label: 'Industry & energy', value: 24.8, color: SECTOR_COLORS.industry },
          { label: 'Construction', value: 6.7, color: SECTOR_COLORS.construction },
          { label: 'Trade, transport & tourism', value: 19.8, color: SECTOR_COLORS.trade },
          { label: 'State, schools & health', value: 18.0, color: SECTOR_COLORS.state },
          { label: 'Finance, property & other', value: 29.0, color: SECTOR_COLORS.other },
        ],
      },
      {
        title: 'What it exports',
        pie: true,
        year: '2025',
        confidence: 'computed',
        source: EUROSTAT_TRADE_2025,
        note: 'Goods exports of €85.9 bn, more than GDP, because pharmaceutical trade passes through Slovenia in large amounts; read the chemicals share with care. Machinery and transport includes cars (Revoz in Novo Mesto builds Renault Twingo and Clio) and electrical equipment; other manufactures are metals, rubber and plastics, furniture and home appliances.',
        segments: [
          { label: 'Chemicals & pharmaceuticals', value: 45.5, color: '#8c3b2e' },
          { label: 'Machinery & vehicles', value: 27.0, color: '#4f6b7a' },
          { label: 'Other manufactures', value: 16.4, color: '#c98b3a' },
          { label: 'Food & drink', value: 4.1, color: '#6f7a5a' },
          { label: 'Fuels', value: 3.8, color: '#3b3b3b' },
          { label: 'Raw materials & other', value: 3.2, color: '#d8cdb0' },
        ],
      },
    ],
  },
  {
    title: 'Energy',
    stats: [
      { ...shared['Power produced'], note: 'Dry years and long nuclear outages can cut output sharply.' },
      { ...shared['Power per capita'], note: 'Electricity generated divided by residents.' },
      { ...shared['Renewable electricity'], note: 'Share of electricity generated: mostly hydro, with some solar and bioenergy. The rest is nuclear and coal.' },
      { ...shared['Energy use per capita'], note: 'All primary energy (power, heating, transport fuel), divided by residents.' },
      shared['CO2 per capita'],
      {
        label: 'Top power source',
        value: 'Nuclear, 34.9%',
        year: '2024',
        confidence: 'official',
        note: 'The Krško plant; hydropower on the Sava, Drava and Soča came second with 32.0%, and coal (Šoštanj lignite) third with 20.9%.',
        source: OWID_ENERGY,
      },
      {
        label: 'Nuclear reactors',
        value: '1 operating',
        year: '2025',
        confidence: 'official',
        note: 'Krško, 0.7 GW, owned half and half with Croatia, which takes half the output. It stands on the Sava in the south-east. A second reactor (JEK2) is planned.',
        source: GND,
      },
      { ...shared['Power imports'], note: 'The Krško nuclear plant sends half its output to Croatia.' },
    ],
    bars: [
      { ...sharedCharts['Where power comes from'], note: 'Share of electricity generated, by source.' },
    ],
  },
  {
    title: 'Great companies',
    companies: [
      {
        name: 'Petrol', initials: 'PE', color: '#d6232a', sector: 'Fuel & energy retail',
        figure: '€6.1 bn', figureLabel: 'revenue 2025', detail: 'Ljubljana; fuel stations in Slovenia and the Balkans',
        note: 'Group revenue of €6.14 bn, about 9% of GDP in size.',
        confidence: 'computed', sourceName: 'Petrol d.d. annual revenue, via StockAnalysis',
      },
      {
        name: 'HSE', initials: 'HSE', color: '#00629b', sector: 'Electricity trading & generation',
        figure: '€3.1 bn', figureLabel: 'revenue 2025', detail: 'Ljubljana; state-owned; hydro and lignite plants',
        note: 'Group net sales of €3.13 bn in 2025, about 4% of GDP in size. Wholly state-owned; it runs the Drava hydro plants and the Šoštanj lignite plant.',
        confidence: 'computed', sourceName: 'GZS Analytics, largest groups 2025',
      },
      {
        name: 'GEN-I', initials: 'GI', color: '#0a8a5a', sector: 'Energy trading',
        figure: '€2.5 bn', figureLabel: 'revenue 2025', detail: 'Krško; trades power and gas across Europe',
        note: 'Group net sales of €2.47 bn in 2025, about 3% of GDP in size. Owned by the state-owned energy group GEN Energija.',
        confidence: 'computed', sourceName: 'GZS Analytics, largest groups 2025',
      },
      {
        name: 'Krka', initials: 'KR', color: '#0072bc', sector: 'Pharmaceuticals',
        figure: '€2.0 bn', figureLabel: 'revenue 2025', detail: 'Novo Mesto; net profit €403.7 m',
        note: 'Group revenue of €2,041.0 m (unaudited), about 3% of GDP in size. Founded in 1954; generic drugs sold in over 70 countries, much of it to Russia and eastern Europe.',
        confidence: 'computed', sourceName: 'Krka, 2025 unaudited financial statements',
      },
      {
        name: 'Lek', initials: 'LEK', color: '#1a3d7c', sector: 'Pharmaceuticals',
        figure: '€1.9 bn', figureLabel: 'revenue 2025', detail: 'Ljubljana; Sandoz (Novartis spin-off) generics',
        note: 'Group net sales of €1.92 bn in 2025, about 3% of GDP in size. The Slovenian arm of Sandoz, which was split from Novartis in 2023.',
        confidence: 'computed', sourceName: 'GZS Analytics, largest groups 2025',
      },
    ],
    shareTitle: 'Their share of the economy',
    intro:
      'How much of the economy the biggest firms account for. Sales are not value added, so they can rival GDP. The figures are 2025 group sales. Gorenje (home appliances, owned by China’s Hisense) and Revoz (Renault) are also very large but are not in the ranking of groups used here.',
    bars: [
      {
        title: 'Who makes the business economy',
        year: '2024',
        confidence: 'computed',
        source: EUROSTAT_SIZE_2024,
        note: 'Share of value added in the business economy by firm size (people employed): €41.9 bn in all. Micro firms have under 10 people, small 10–49.',
        segments: [
          { label: 'Large (250+)', value: 36.2, color: '#8c3b2e' },
          { label: 'Medium (50–249)', value: 21.2, color: '#c98b3a' },
          { label: 'Small (10–49)', value: 18.4, color: '#a8a27a' },
          { label: 'Micro', value: 24.2, color: '#6f7a5a' },
        ],
      },
    ],
    stats: [
      {
        label: 'Top 5 firms',
        value: '22% of GDP',
        year: '2025',
        confidence: 'computed',
        note: '(€6.14 + 3.13 + 2.47 + 2.04 + 1.92 bn) = €15.70 bn in 2025 sales ÷ GDP of €71.17 bn. Part of the sales is made abroad.',
        source: GZS_GROUPS_2025,
      },
      {
        label: 'Large firms',
        value: '36.2%',
        year: '2024',
        confidence: 'computed',
        note: 'Share of business value added made by firms with 250 or more people: €15.1 bn of €41.9 bn. Value added, not sales.',
        source: EUROSTAT_SIZE_2024,
      },
    ],
  },
];
