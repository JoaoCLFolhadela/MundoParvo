import type { StatSection, Source } from '../../types';
import { POWER_SOURCES } from '../../energy';
import { shared } from './shared';

const IMF_DEBT: Source = {
  name: 'IMF World Economic Outlook, general government gross debt (GGXWDG_NGDP)',
  url: 'https://www.imf.org/external/datamapper/GGXWDG_NGDP',
};

const FITCH_2026: Source = {
  name: 'MIA: Fitch affirms North Macedonia at BB+, stable outlook (Ministry of Finance, 9 Apr 2026)',
  url: 'https://mia.mk/story/fitch-affirms-bb-credit-rating-with-stable-outlook-confirms-sustainable-economic-stability-and-trust-in-economic-policies',
};

const EUROSTAT_SIZE_2024: Source = {
  name: 'Eurostat, enterprise statistics by size class (sbs_sc_ovw), 2024',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/sbs_sc_ovw/default/table',
};

const EUROSTAT_GVA_2024: Source = {
  name: 'Eurostat, value added by industry (nama_10_a10), 2024',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/nama_10_a10/default/table',
};

const OEC: Source = {
  name: 'Observatory of Economic Complexity: North Macedonia exports',
  url: 'https://oec.world/en/profile/country/mkd',
};

const FACTBOOK: Source = {
  name: 'CIA World Factbook (final edition, Jan 2026): North Macedonia',
  url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/mk.json',
};

const OWID_ENERGY: Source = {
  name: 'Our World in Data energy dataset (Ember, Energy Institute)',
  url: 'https://github.com/owid/energy-data',
};

const SECTOR_COLORS = {
  farming: '#6f7a5a', industry: '#8c3b2e', construction: '#a8a27a',
  trade: '#c98b3a', state: '#4f6b7a', other: '#9a7f6a',
};

const POWER = Object.fromEntries(POWER_SOURCES.map((p) => [p.id, p.colour])) as Record<(typeof POWER_SOURCES)[number]['id'], string>;

const BIZ = 'https://biznismreza.mk/en/top-500-prihodi/';

export const economy: StatSection[] = [
  {
    title: 'Treasury',
    stats: [
      { ...shared['GDP'], note: 'World Bank figure converted to euros. A small, open, upper-middle-income economy that is an EU candidate.' },
      shared['GDP per capita'],
      shared['GDP growth'],
      { ...shared['Unemployment'], note: 'International (ILO) measure. Down from over 30% in the 2000s, still high for Europe; a large informal sector and emigration both shape it.' },
      shared['Inflation'],
      { ...shared['Exports'], note: 'Goods and services. Much of it is foreign-owned industry in free-trade zones near Skopje: catalytic converters, wiring and car parts.' },
      {
        label: 'Public debt', indicator: 'debt',
        value: '52.6% of GDP',
        year: '2025',
        confidence: 'official',
        note: 'IMF general government gross debt. Moderate by European standards; the national definition (central government only) was 39.3% in 2017 according to the Factbook.',
        source: IMF_DEBT,
      },
      {
        label: 'Budget balance',
        value: '−4.0% deficit',
        year: '2025',
        confidence: 'official',
        note: 'Government deficit held at 4% of GDP in 2025 according to the Ministry of Finance; Fitch expects it to fall to 3.4% by 2027.',
        source: FITCH_2026,
      },
      {
        label: 'Credit rating',
        value: 'BB+',
        year: '2026',
        confidence: 'official',
        note: 'Fitch affirmed BB+ with a stable outlook on 9 April 2026; S&P rates the country BB (stable). Both are below investment grade.',
        source: FITCH_2026,
      },
      { label: 'Currency', value: 'Macedonian denar (MKD)', note: 'Pegged tightly to the euro since the 1990s: 61.759 denars per euro on average in 2025 (World Bank), the rate used for every euro conversion on this page.', confidence: 'official', source: { name: 'World Bank (PA.NUS.FCRF), yearly average official exchange rate', url: 'https://data.worldbank.org/indicator/PA.NUS.FCRF' } },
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
        confidence: 'computed',
        source: EUROSTAT_GVA_2024,
        note: '€14.6 bn of value added. Manufacturing makes 16.6%. Other: information 5.8%, finance 3.4%, property 11.3%, professional and admin 5.1%, arts and other services 3.6%.',
        segments: [
          { label: 'Farming & fishing', value: 6.6, color: SECTOR_COLORS.farming },
          { label: 'Industry & energy', value: 20.4, color: SECTOR_COLORS.industry },
          { label: 'Construction', value: 7.8, color: SECTOR_COLORS.construction },
          { label: 'Trade, transport & tourism', value: 22.7, color: SECTOR_COLORS.trade },
          { label: 'State, schools & health', value: 13.4, color: SECTOR_COLORS.state },
          { label: 'Finance, property & other', value: 29.1, color: SECTOR_COLORS.other },
        ],
      },
      {
        title: 'What it exports',
        pie: true,
        year: '2024',
        confidence: 'estimate',
        source: OEC,
        note: 'Share of goods exports of $9.25 bn (OEC, 2024). Product values come from OEC\'s profile page, whose year is not stated clearly, so the shares are approximate. Reaction and catalytic products are mostly catalytic converters made in Skopje; Germany takes 39% of exports (Factbook).',
        segments: [
          { label: 'Catalysts & catalytic products', value: 28.5, color: '#6f7a5a' },
          { label: 'Insulated wire', value: 7.0, color: '#8c3b2e' },
          { label: 'Electricity', value: 6.0, color: '#4f6b7a' },
          { label: 'Vehicle parts', value: 3.0, color: '#c98b3a' },
          { label: 'Seats', value: 2.9, color: '#a8a27a' },
          { label: 'Everything else', value: 52.6, color: '#d8cdb0' },
        ],
      },
    ],
  },
  {
    title: 'Energy',
    stats: [
      {
        label: 'Power produced', indicator: 'power',
        value: '6.31 TWh',
        year: '2024',
        confidence: 'official',
        note: 'Electricity generated in North Macedonia: coal, hydro, gas and a fast-growing solar fleet. Output swings with the water year.',
        source: OWID_ENERGY,
      },
      {
        label: 'Power per capita', indicator: 'powerPerPerson',
        value: '3,461 kWh',
        year: '2024',
        confidence: 'computed',
        note: 'Electricity generated divided by residents.',
        source: OWID_ENERGY,
      },
      {
        label: 'Renewable electricity', indicator: 'renewableShare',
        value: '39.5%',
        year: '2024',
        confidence: 'official',
        note: 'Share of electricity generated: hydro 21.7%, solar 14.1%, wind 2.7% and bioenergy 1.0%.',
        source: OWID_ENERGY,
      },
      {
        label: 'Energy use per capita', indicator: 'energyPerPerson',
        value: '14,670 kWh',
        year: '2024',
        confidence: 'computed',
        note: 'All primary energy (power, heating, transport fuel) divided by residents.',
        source: { name: 'Our World in Data: primary energy use per person (Energy Institute, EIA)', url: 'https://ourworldindata.org/grapher/energy-mix?metric=per_capita&source=total' },
      },
      {
        label: 'Top power source',
        value: 'Coal, 37.4%',
        year: '2024',
        confidence: 'official',
        note: 'Brown coal (lignite) from the Bitola and Oslomej plants. Hydro followed with 21.7% and gas with 20.4%. Bitola is due to close its units by 2030, with solar and gas to replace them.',
        source: OWID_ENERGY,
      },
      {
        label: 'Nuclear reactors',
        value: 'None',
        year: '2026',
        confidence: 'official',
        note: 'The country has no nuclear plant and no reactor under construction.',
        source: OWID_ENERGY,
      },
      {
        label: 'Power imports',
        value: '3% of use',
        year: '2023',
        confidence: 'computed',
        note: 'Net imports: 0.15 TWh (7.23 TWh in, 7.08 TWh out) against 5.90 TWh consumed. Gross flows are large because the grid is a transit corridor in the Balkans.',
        source: FACTBOOK,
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
          { label: 'Coal', value: 37.4, color: POWER.coal },
          { label: 'Hydro', value: 21.7, color: POWER.hydro },
          { label: 'Gas', value: 20.4, color: POWER.gas },
          { label: 'Solar', value: 14.1, color: POWER.solar },
          { label: 'Oil', value: 2.7, color: POWER.oil },
          { label: 'Wind', value: 2.7, color: POWER.wind },
          { label: 'Bioenergy', value: 1.0, color: POWER.bio },
        ],
      },
    ],
  },
  {
    title: 'Great companies',
    companies: [
      {
        name: 'Johnson Matthey (Skopje)', initials: 'JM', color: '#0e5fa4', sector: 'Catalysts',
        figure: '€1.81 bn', figureLabel: 'revenue 2025', detail: 'Catalytic converters made in the Skopje free-trade zone',
        note: 'Revenue of 111.94 bn denars at 61.759 per euro. A foreign-owned plant whose revenue includes the value of precious metals that pass through it, so it is not comparable with a domestic firm\'s sales.',
        confidence: 'computed', source: { name: 'Biznis Mreza, Top 500 by revenue 2025', url: BIZ },
      },
      {
        name: 'OKTA', initials: 'O', color: '#c8102e', sector: 'Oil refining & fuel',
        figure: '€626 m', figureLabel: 'revenue 2025', detail: 'Skopje oil refinery and fuel trade',
        note: 'Revenue of 38.64 bn denars at 61.759 per euro.',
        confidence: 'computed', source: { name: 'Biznis Mreza, Top 500 by revenue 2025', url: BIZ },
      },
      {
        name: 'Makpetrol', initials: 'M', color: '#e30613', sector: 'Fuel retail',
        figure: '€507 m', figureLabel: 'revenue 2025', detail: 'Fuel-station network and oil trading',
        note: 'Revenue of 31.30 bn denars at 61.759 per euro. Listed on the Macedonian Stock Exchange.',
        confidence: 'computed', source: { name: 'Biznis Mreza, Top 500 by revenue 2025', url: BIZ },
      },
      {
        name: 'EVN Home', initials: 'EVN', color: '#e2001a', sector: 'Electricity supply',
        figure: '€426 m', figureLabel: 'revenue 2025', detail: 'Supplies power to households and small firms',
        note: 'Revenue of 26.28 bn denars at 61.759 per euro. Part of the Austrian EVN group; supplier of the regulated household tariff.',
        confidence: 'computed', source: { name: 'Biznis Mreza, Top 500 by revenue 2025', url: BIZ },
      },
      {
        name: 'KAM', initials: 'KAM', color: '#0a3d62', sector: 'Wholesale trade',
        figure: '€333 m', figureLabel: 'revenue 2025', detail: 'Wholesaler based in Ilinden',
        note: 'Revenue of 20.57 bn denars at 61.759 per euro. Sector taken from the company\'s trade classification; the ranking source gives no sector.',
        confidence: 'computed', source: { name: 'Biznis Mreza, Top 500 by revenue 2025', url: BIZ },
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
        note: 'Share of value added at factor cost in the business economy by firm size (people employed): €8.97 bn in total. Micro firms have under 10 people; small 10–49.',
        segments: [
          { label: 'Large (250+)', value: 37.2, color: '#8c3b2e' },
          { label: 'Medium (50–249)', value: 19.1, color: '#c98b3a' },
          { label: 'Small (10–49)', value: 21.3, color: '#a8a27a' },
          { label: 'Micro', value: 22.4, color: '#6f7a5a' },
        ],
      },
    ],
    stats: [
      {
        label: 'Top 5 firms',
        value: '21% of GDP',
        year: '2025',
        confidence: 'computed',
        note: '(€1.81 + 0.63 + 0.51 + 0.43 + 0.33 bn) = €3.70 bn in sales ÷ GDP of €18 bn. Johnson Matthey\'s figure includes pass-through metals, so the share overstates its real weight.',
        source: { name: 'Biznis Mreza, Top 500 by revenue 2025; GDP from World Bank', url: BIZ },
      },
      {
        label: 'Large firms',
        value: '37.2%',
        year: '2024',
        confidence: 'computed',
        note: 'Share of business value added made by the 175 firms with 250 or more people: €3.33 bn of €8.97 bn. Over 91% of firms have fewer than 10 people.',
        source: EUROSTAT_SIZE_2024,
      },
    ],
  },
];
