import type { StatSection, Source } from '../../types';
import { POWER_SOURCES } from '../../energy';
import { shared } from './shared';

const EUROSTAT_DEFICIT: Source = {
  name: 'Eurostat government deficit/surplus notification (Oct 2026), via Cyprus Mail',
  url: 'https://cyprus-mail.com/2026/10/21/cyprus-records-eus-highest-government-surplus-at-3-6-per-cent-of-gdp',
};
const FITCH_2026: Source = {
  name: 'Cyprus Mail: Fitch upgrades Cyprus to A (Nov 2026)',
  url: 'https://cyprus-mail.com/2026/11/08/stronger-economy-squeezed-households-cyprus-faces-a-difficult-balancing-act',
};
const EUROSTAT_GVA: Source = {
  name: 'Eurostat, value added by industry (nama_10_a10)',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/nama_10_a10/default/table',
};
const EUROSTAT_TRADE: Source = {
  name: 'CYSTAT / Eurostat balance of payments (bop_c6_a)',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/bop_c6_a/default/table',
};
const EUROSTAT_SIZE: Source = {
  name: 'Eurostat, enterprise statistics by size class (sbs_sc_ovw)',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/sbs_sc_ovw/default/table',
};
const OWID_ENERGY: Source = {
  name: 'Our World in Data energy dataset (Ember, Energy Institute)',
  url: 'https://github.com/owid/energy-data',
};
const CM_BILLION: Source = {
  name: 'Cyprus Mail: the billion-euro businesses putting Cyprus at the heart of global trade (11 Nov 2026)',
  url: 'https://cyprus-mail.com/2026/11/11/the-billion-euro-businesses-putting-cyprus-at-the-heart-of-global-trade',
};

const SECTOR_COLORS = {
  farming: '#6f7a5a', industry: '#8c3b2e', construction: '#a8a27a',
  trade: '#c98b3a', state: '#4f6b7a', other: '#9a7f6a',
};
const POWER = Object.fromEntries(POWER_SOURCES.map((p) => [p.id, p.colour])) as Record<(typeof POWER_SOURCES)[number]['id'], string>;

export const economy: StatSection[] = [
  {
    title: 'Treasury',
    stats: [
      { ...shared['GDP'], note: 'World Bank figure converted to euros, for the Republic of Cyprus. It leaves out the economy of the north, which Turkey props up and which is much smaller. Tourism, shipping, finance and business services drive it.' },
      shared['GDP per capita'],
      shared['GDP growth'],
      { ...shared['Unemployment'], note: 'International (ILO) measure for the government-controlled area.' },
      shared['Inflation'],
      { ...shared['Exports'], note: 'Mostly services: tourism, shipping and business services. Goods exports are small and led by pharmaceuticals and halloumi.' },
      { ...shared['Public debt'], note: 'Falling fast: debt was above 100% of GDP in 2020 and has been cut by surpluses and growth.' },
      {
        label: 'Budget balance',
        value: '+3.6% surplus',
        year: '2025',
        confidence: 'official',
        note: 'General government surplus of €1.36 bn, the highest in the EU for 2025 (Eurostat, as reported in October 2026). Earlier reports gave 3.2% to 4.0% before revisions.',
        source: EUROSTAT_DEFICIT,
      },
      {
        label: 'Credit rating',
        value: 'A (Fitch)',
        year: '2026',
        confidence: 'official',
        note: 'Fitch upgraded Cyprus from A- to A in November 2026, stable outlook. Morningstar DBRS confirmed A with a positive trend in September 2026 and Scope upgraded to A in February 2026. Cyprus lost investment grade in 2013 and regained it in 2014 to 2016.',
        source: FITCH_2026,
      },
      { label: 'Currency', value: 'Euro (€)', note: 'Euro since 1 January 2008; the Cypriot pound before. The north uses the Turkish lira.', confidence: 'official' },
    ],
  },
  {
    title: 'Industry & trade',
    stats: [],
    bars: [
      {
        title: 'What it makes',
        pie: true,
        year: '2024',
        confidence: 'estimate',
        source: EUROSTAT_GVA,
        note: 'Rounded shares of value added, put together from Eurostat national accounts without re-checking each cell, so treat as approximate. Services dominate; industry is small.',
        segments: [
          { label: 'Farming & fishing', value: 2.0, color: SECTOR_COLORS.farming },
          { label: 'Industry & energy', value: 6.0, color: SECTOR_COLORS.industry },
          { label: 'Construction', value: 6.0, color: SECTOR_COLORS.construction },
          { label: 'Trade, transport & tourism', value: 26.0, color: SECTOR_COLORS.trade },
          { label: 'State, schools & health', value: 15.0, color: SECTOR_COLORS.state },
          { label: 'Finance, property & other', value: 45.0, color: SECTOR_COLORS.other },
        ],
      },
      {
        title: 'What it exports',
        pie: true,
        year: '2024',
        confidence: 'estimate',
        source: EUROSTAT_TRADE,
        note: 'Rounded split of goods and services exports from the balance of payments, not re-checked line by line. Travel and transport (shipping) are the largest services; goods are under a fifth of the total.',
        segments: [
          { label: 'Tourism & travel', value: 28, color: '#c98b3a' },
          { label: 'Business & IT services', value: 27, color: '#4f6b7a' },
          { label: 'Shipping & transport', value: 20, color: '#8c3b2e' },
          { label: 'Medicines & chemicals', value: 5, color: '#6f7a5a' },
          { label: 'Other goods & services', value: 20, color: '#d8cdb0' },
        ],
      },
    ],
  },
  {
    title: 'Energy',
    stats: [
      {
        label: 'Power produced', indicator: 'power',
        value: '5.79 TWh',
        year: '2024',
        confidence: 'official',
        note: 'Electricity generated on the island grid, which has no cable to any other country.',
        source: OWID_ENERGY,
      },
      {
        label: 'Power per capita', indicator: 'powerPerPerson',
        value: '4,263 kWh',
        year: '2024',
        confidence: 'computed',
        note: 'Electricity generated divided by residents, as Our World in Data counts them. Air conditioning and tourists lift use.',
        source: OWID_ENERGY,
      },
      {
        label: 'Renewable electricity', indicator: 'renewableShare',
        value: '24.0%',
        year: '2024',
        confidence: 'official',
        note: 'Share of electricity from solar, wind and biomass. Rooftop solar and net metering have grown fast; cuts of output at midday are common.',
        source: OWID_ENERGY,
      },
      {
        label: 'Energy use per capita', indicator: 'energyPerPerson',
        value: '23,210 kWh',
        year: '2024',
        confidence: 'computed',
        note: 'All primary energy, mainly imported oil for power, ships, aircraft and cars, divided by residents.',
        source: { name: 'Our World in Data: primary energy use per person (Energy Institute, EIA)', url: 'https://ourworldindata.org/grapher/energy-mix?metric=per_capita&source=total' },
      },
      {
        label: 'Top power source',
        value: 'Oil, 67%',
        year: '2024',
        confidence: 'estimate',
        note: 'Heavy fuel oil and diesel at the Dhekelia, Vasilikos and Moni stations. Natural gas imports through a floating terminal are planned but were not yet running.',
        source: OWID_ENERGY,
      },
      {
        label: 'Nuclear reactors',
        value: 'None',
        year: '2026',
        confidence: 'official',
        note: 'No nuclear plant has ever been built in Cyprus.',
        source: { name: 'World Nuclear Association: nuclear power by country', url: 'https://world-nuclear.org/nuclear-essentials/where-is-nuclear-power-used' },
      },
      {
        label: 'Power imports',
        value: 'None',
        year: '2024',
        confidence: 'official',
        note: 'The grid is an electrical island. A planned cable to Greece and Israel (Great Sea Interconnector) is delayed.',
        source: OWID_ENERGY,
      },
    ],
    bars: [
      {
        title: 'Where power comes from',
        pie: true,
        year: '2024',
        confidence: 'estimate',
        source: OWID_ENERGY,
        note: 'Share of electricity generated, rounded.',
        segments: [
          { label: 'Oil', value: 67, color: POWER.oil },
          { label: 'Solar', value: 22, color: POWER.solar },
          { label: 'Wind', value: 8, color: POWER.wind },
          { label: 'Bioenergy', value: 3, color: POWER.bio },
        ],
      },
    ],
  },
  {
    title: 'Great companies',
    companies: [
      {
        name: 'ASBIS Group', initials: 'AS', color: '#0b5ea8', sector: 'IT distribution',
        figure: '€3.4 bn', figureLabel: 'revenue 2025', detail: 'Computer and phone distributor, Limassol; sells across Europe, the Middle East and Africa',
        note: 'The Cyprus Mail gives about $3.9 bn for 2025; the euro figure is as reported there. Almost all sales are earned abroad.',
        confidence: 'estimate', source: CM_BILLION, sourceName: 'Cyprus Mail, 11 Nov 2026',
      },
      {
        name: 'Island Energies', initials: 'IE', color: '#1f6f50', sector: 'Marine fuel trading',
        figure: '€1.5 bn', figureLabel: 'turnover, over', detail: 'Formerly Island Oil; ship fuel supply from Limassol',
        note: 'Reported as more than €1.5 bn with no year given.',
        confidence: 'estimate', source: CM_BILLION, sourceName: 'Cyprus Mail, 11 Nov 2026',
      },
      {
        name: 'Logicom Group', initials: 'L', color: '#d1202f', sector: 'IT distribution',
        figure: '€1.24 bn', figureLabel: 'gross sales 2025', detail: 'Technology distribution from Nicosia',
        note: 'Revenue under IFRS is lower, about €874 m.',
        confidence: 'official', source: CM_BILLION, sourceName: 'Cyprus Mail, 11 Nov 2026',
      },
      {
        name: 'Electricity Authority of Cyprus', initials: 'EAC', color: '#f0a500', sector: 'Electricity utility',
        figure: '€1.12 bn', figureLabel: 'revenue 2025', detail: 'State utility that runs the grid and most generation',
        note: 'A public body, not a listed company.',
        confidence: 'official', source: CM_BILLION, sourceName: 'Cyprus Mail, 11 Nov 2026',
      },
      {
        name: 'Bank of Cyprus', initials: 'BoC', color: '#e4002b', sector: 'Banking',
        figure: '€1.04 bn', figureLabel: 'total income 2025', detail: 'Largest Cypriot-owned bank, listed in Athens and Dublin',
        note: 'A bank reports income, not sales, so the figure is not comparable with the others.',
        confidence: 'official', source: CM_BILLION, sourceName: 'Cyprus Mail, 11 Nov 2026',
      },
    ],
    shareTitle: 'Their share of the economy',
    intro: 'How much of the economy the biggest firms account for. Sales are not value added, so they can rival GDP.',
    bars: [
      {
        title: 'Who makes the business economy',
        year: '2023',
        confidence: 'estimate',
        source: EUROSTAT_SIZE,
        note: 'Rounded share of business value added by firm size, not re-checked against the Eurostat table. Cyprus has many micro firms and few very large ones.',
        segments: [
          { label: 'Large (250+)', value: 25, color: '#8c3b2e' },
          { label: 'Medium (50–249)', value: 20, color: '#c98b3a' },
          { label: 'Small (10–49)', value: 22, color: '#a8a27a' },
          { label: 'Micro', value: 33, color: '#6f7a5a' },
        ],
      },
    ],
    stats: [
      {
        label: 'Top 5 firms',
        value: '22% of GDP',
        year: '2025',
        confidence: 'computed',
        note: '(€3.4 + 1.5 + 1.24 + 1.12 + 1.04 bn) = €8.3 bn in sales ÷ GDP of €38 bn. Distributors and traders earn almost all of it abroad, and the bank and utility figures are not comparable with sales.',
        source: CM_BILLION,
      },
      {
        label: 'Large firms',
        value: '25%',
        year: '2023',
        confidence: 'estimate',
        note: 'Share of business value added made by firms with 250 or more people, rounded and unchecked. Far lower than Germany, as most Cypriot firms are tiny.',
        source: EUROSTAT_SIZE,
      },
    ],
  },
];
