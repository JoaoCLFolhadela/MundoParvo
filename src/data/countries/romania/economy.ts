import type { StatSection, Source } from '../../types';
import { POWER_SOURCES } from '../../energy';
import { shared } from './shared';
// Company logos from Wikimedia Commons (public domain wordmarks), where a free file exists
import lidlLogo from './logos/lidl.png';
import kauflandLogo from './logos/kaufland.png';
import fordOtosanLogo from './logos/ford-otosan.png';

const EUROSTAT_DEFICIT_2025: Source = {
  name: 'Eurostat, government deficit/surplus (gov_10dd_edpt1), 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/gov_10dd_edpt1/default/table',
};

const SP_2026: Source = {
  name: 'AGERPRES: S&P affirms Romania at BBB-/A-3, outlook negative (2 Oct 2026)',
  url: 'https://agerpres.ro/english/2026/10/03/standard-poor-s-affirms-romania-bbb--a-3-ratings-outlook-negative--1599689',
};

const EUROSTAT_SIZE_2024: Source = {
  name: 'Eurostat, enterprise statistics by size class (sbs_sc_ovw), 2024',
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
  name: 'Economedia, SeeNews SEE TOP 100 (2025 revenue, converted to euros)',
  url: 'https://economedia.ro/?p=384882',
};

const SECTOR_COLORS = {
  farming: '#6f7a5a', industry: '#8c3b2e', construction: '#a8a27a',
  trade: '#c98b3a', state: '#4f6b7a', other: '#9a7f6a',
};

const OWID_ENERGY: Source = {
  name: 'Our World in Data energy dataset (Ember, Energy Institute)',
  url: 'https://github.com/owid/energy-data',
};

const NUCLEAR_SRC: Source = {
  name: 'IAEA PRIS via GeoNuclearData (Cernavodă)',
  url: 'https://github.com/cristianst85/GeoNuclearData',
};

/** Power source inks, the same as the map's Energy layers */
const POWER = Object.fromEntries(POWER_SOURCES.map((p) => [p.id, p.colour])) as Record<(typeof POWER_SOURCES)[number]['id'], string>;

export const economy: StatSection[] = [
  {
    title: 'Treasury',
    stats: [
      { ...shared['GDP'], note: 'World Bank figure converted to euros. Romania is the largest economy of south-eastern Europe.' },
      { ...shared['GDP per capita'], note: 'Roughly half the EU average in current euros, though the gap has narrowed over two decades.' },
      shared['GDP growth'],
      { ...shared['Unemployment'], note: 'International (ILO) measure; low by EU standards, but many Romanians work abroad.' },
      { ...shared['Inflation'], note: 'Jumped in 2025 after the end of the energy-price cap, VAT rises in August 2025 and a weak leu.' },
      { ...shared['Exports'], note: 'Goods and services. Cars, car parts and machinery lead; most trade is with the EU.' },
      { ...shared['Public debt'], note: 'Moderate by EU standards but rising fast because of the deficit. S&P expects net debt to reach 60% by 2027.' },
      {
        label: 'Budget balance',
        value: '−7.8% deficit',
        year: '2025',
        confidence: 'official',
        note: 'A deficit of €29.7 bn for general government (Eurostat, ESA 2010), the largest in the EU in 2025. S&P projects 6.25% for 2026, and closing the gap is the new government’s first task.',
        source: EUROSTAT_DEFICIT_2025,
      },
      {
        label: 'Credit rating',
        value: 'BBB−',
        year: '2026',
        confidence: 'official',
        note: 'Lowest investment-grade step, outlook negative. S&P affirmed it on 2 October 2026; Fitch affirmed BBB− negative at the start of August 2026. One more notch down would make Romanian bonds junk.',
        source: SP_2026,
      },
      { label: 'Currency', value: 'Romanian leu (RON)', note: 'About 5.35 lei to the euro in December 2026. Romania is bound to adopt the euro but has set no date.', confidence: 'official' },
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
        note: '€345 bn of value added. Manufacturing alone makes 14.6%. Other: information and communication 7.6%, professional and administrative services 8.6%, property 9.6%, finance 3.3%, arts and other services 2.5%.',
        segments: [
          { label: 'Farming & fishing', value: 3.0, color: SECTOR_COLORS.farming },
          { label: 'Industry & energy', value: 18.6, color: SECTOR_COLORS.industry },
          { label: 'Construction', value: 11.8, color: SECTOR_COLORS.construction },
          { label: 'Trade, transport & tourism', value: 21.2, color: SECTOR_COLORS.trade },
          { label: 'State, schools & health', value: 13.7, color: SECTOR_COLORS.state },
          { label: 'Finance, property & other', value: 31.7, color: SECTOR_COLORS.other },
        ],
      },
      {
        title: 'What it exports',
        pie: true,
        year: '2025',
        confidence: 'computed',
        source: EUROSTAT_TRADE_2025,
        note: '€96.5 bn of goods. Machinery and vehicles include cars from Dacia (Mioveni) and Ford (Craiova) and a large car-parts industry. Other manufactures include furniture, clothing and metals.',
        segments: [
          { label: 'Machinery & vehicles', value: 46.6, color: '#8c3b2e' },
          { label: 'Other manufactures', value: 26.6, color: '#c98b3a' },
          { label: 'Food & drink', value: 10.3, color: '#a8a27a' },
          { label: 'Fuels', value: 5.9, color: '#4f6b7a' },
          { label: 'Chemicals & medicines', value: 5.4, color: '#6f7a5a' },
          { label: 'Raw materials & other', value: 5.1, color: '#d8cdb0' },
        ],
      },
    ],
  },
  {
    title: 'Energy',
    stats: [
      {
        label: 'Power produced', indicator: 'power',
        value: '52.7 TWh',
        year: '2024',
        confidence: 'official',
        note: 'Electricity generated in Romania; down from 57.0 TWh in 2023 when hydro output fell in a dry year.',
        source: OWID_ENERGY,
      },
      {
        label: 'Power per capita', indicator: 'powerPerPerson',
        value: '2,773 kWh',
        year: '2024',
        confidence: 'computed',
        note: 'Electricity generated divided by residents.',
        source: OWID_ENERGY,
      },
      {
        label: 'Renewable electricity', indicator: 'renewableShare',
        value: '46.5%',
        year: '2024',
        confidence: 'official',
        note: 'Share of electricity generated: hydro, wind, solar and biomass.',
        source: OWID_ENERGY,
      },
      {
        label: 'Energy use per capita', indicator: 'energyPerPerson',
        value: '16,960 kWh',
        year: '2024',
        confidence: 'computed',
        note: 'All primary energy (power, heating, transport fuel), divided by residents. One of the lowest in the EU.',
        source: { name: 'Our World in Data: primary energy use per person (Energy Institute, EIA)', url: 'https://ourworldindata.org/grapher/energy-mix?metric=per_capita&source=total' },
      },
      shared['CO2 per capita'],
      {
        label: 'Top power source',
        value: 'Hydro, 26.9%',
        year: '2024',
        confidence: 'official',
        note: 'Nuclear followed with 20.7%, then gas 19.0%, coal 13.4% and wind 12.2%. Hydro swings with the weather: it was 31.9% in 2023.',
        source: OWID_ENERGY,
      },
      {
        label: 'Nuclear reactors',
        value: '2 running',
        year: '2026',
        confidence: 'official',
        note: 'Cernavodă 1 and 2 (CANDU, 1,300 MW together) on the Danube; units 3 and 4 are planned, and a small modular reactor project is being developed at Doicești.',
        source: NUCLEAR_SRC,
      },
      {
        label: 'Power imports',
        value: '5% of use',
        year: '2024',
        confidence: 'computed',
        note: 'Net imports: 3.0 TWh of 55.7 TWh used. In 2023 Romania was a net exporter (3.0 TWh).',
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
          { label: 'Hydro', value: 26.9, color: POWER.hydro },
          { label: 'Nuclear', value: 20.7, color: POWER.nuclear },
          { label: 'Gas', value: 19.0, color: POWER.gas },
          { label: 'Coal', value: 13.4, color: POWER.coal },
          { label: 'Wind', value: 12.2, color: POWER.wind },
          { label: 'Solar', value: 6.5, color: POWER.solar },
          { label: 'Bioenergy', value: 0.9, color: POWER.bio },
          { label: 'Oil', value: 0.3, color: POWER.oil },
        ],
      },
    ],
  },
  {
    title: 'Great companies',
    companies: [
      {
        name: 'OMV Petrom', initials: 'OP', color: '#00a0e0', sector: 'Oil & gas',
        figure: '€7.05 bn', figureLabel: 'revenue 2025', detail: 'Romania’s largest firm; fuel stations, refining and the Neptun Deep gas field',
        note: 'Austrian OMV owns 51%. Net profit €601.7 m. Its fuel-retail arm, OMV Petrom Marketing (€4.79 bn), is a separate company and is not counted here.',
        confidence: 'computed', source: SEE_TOP100, sourceName: 'SeeNews SEE TOP 100 (2025)',
      },
      {
        name: 'Automobile Dacia', initials: 'D', color: '#646b52', sector: 'Cars',
        figure: '€5.92 bn', figureLabel: 'revenue 2025', detail: 'Renault-group maker of the Duster and Sandero at Mioveni',
        note: 'Revenue of the Romanian company, which also counts sales to Renault affiliates. Net profit €123.4 m.',
        confidence: 'computed', source: SEE_TOP100, sourceName: 'SeeNews SEE TOP 100 (2025)',
      },
      {
        name: 'Lidl Romania', logo: lidlLogo, initials: 'L', color: '#0050aa', sector: 'Food retail',
        figure: '€5.39 bn', figureLabel: 'revenue 2025', detail: 'The country’s biggest retailer by sales; net profit €263.3 m',
        note: 'German-owned discount chain; revenue of Lidl Discount SRL only.',
        confidence: 'computed', source: SEE_TOP100, sourceName: 'SeeNews SEE TOP 100 (2025)',
      },
      {
        name: 'Ford Otosan Romania', logo: fordOtosanLogo, initials: 'FO', color: '#003478', sector: 'Cars',
        figure: '€4.20 bn', figureLabel: 'revenue 2025', detail: 'Ex-Ford plant at Craiova, now owned by Turkey’s Ford Otosan; makes the Puma and Courier',
        note: 'Net profit €78.4 m.',
        confidence: 'computed', source: SEE_TOP100, sourceName: 'SeeNews SEE TOP 100 (2025)',
      },
      {
        name: 'Kaufland Romania', logo: kauflandLogo, initials: 'K', color: '#e10915', sector: 'Food retail',
        figure: '€4.14 bn', figureLabel: 'revenue 2025', detail: 'Hypermarket chain of Germany’s Schwarz group',
        note: 'Net profit not stated in the source. State road agency CNAIR (€3.81 bn) is also in the regional top 10 but is not a business.',
        confidence: 'computed', source: SEE_TOP100, sourceName: 'SeeNews SEE TOP 100 (2025)',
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
        note: 'Share of value added in the business economy by firm size (people employed): €152 bn in total. Micro firms have under 10 people; small 10–49.',
        segments: [
          { label: 'Large (250+)', value: 46.3, color: '#8c3b2e' },
          { label: 'Medium (50–249)', value: 17.3, color: '#c98b3a' },
          { label: 'Small (10–49)', value: 17.0, color: '#a8a27a' },
          { label: 'Micro', value: 19.4, color: '#6f7a5a' },
        ],
      },
    ],
    stats: [
      {
        label: 'Top 5 firms',
        value: '7% of GDP',
        year: '2025',
        confidence: 'computed',
        note: '(€7.05 + 5.92 + 5.39 + 4.20 + 4.14 bn) = €26.7 bn in sales ÷ GDP of €382 bn. Most of it is earned at home; the owners are foreign.',
        source: { name: 'SeeNews SEE TOP 100 via Economedia; GDP from World Bank', url: 'https://economedia.ro/?p=384882' },
      },
      {
        label: 'Large firms',
        value: '46.3%',
        year: '2024',
        confidence: 'computed',
        note: 'Share of business value added made by firms with 250 or more people: €70.2 bn of €151.7 bn. Foreign-owned exporters dominate this group.',
        source: EUROSTAT_SIZE_2024,
      },
    ],
  },
];
