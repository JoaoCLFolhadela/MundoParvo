import type { StatSection, Source } from '../../types';
import { POWER_SOURCES } from '../../energy';
import { shared } from './shared';

const IMF_DEBT: Source = {
  name: 'IMF World Economic Outlook (GGXWDG_NGDP), general government gross debt',
  url: 'https://www.imf.org/external/datamapper/GGXWDG_NGDP',
};

const MINFIN_2025: Source = {
  name: 'Russian Finance Ministry via TASS: federal budget deficit 2.6% of GDP in 2025 (Jan 2026)',
  url: 'https://tass.com/economy/2109191/amp',
};

const BANK_OF_RUSSIA_RATE: Source = {
  name: 'Bank of Russia key rate decision, 18 Dec 2026 (via Xinhua/The Star)',
  url: 'https://www.thestar.com.my/news/world/2026/12/19/russia039s-central-bank-holds-key-rate-at-14-pct',
};

const WIKI_RATING: Source = {
  name: 'Wikipedia: Credit rating of Russia (S&P, Moody’s and Fitch withdrew ratings after 2022)',
  url: 'https://en.wikipedia.org/wiki/Sovereign_credit_rating',
};

const ROSSTAT_GDP: Source = {
  name: 'Rosstat, GDP by production (approximate shares, rounded; not re-checked against the latest release)',
  url: 'https://rosstat.gov.ru/accounts',
};

const CUSTOMS_EXPORTS: Source = {
  name: 'Federal Customs Service / Bank of Russia balance of payments (rounded shares of goods exports; detail has been published only sparingly since 2022)',
  url: 'https://www.cbr.ru/eng/statistics/macro_itm/svs/',
};

const SME_SHARE: Source = {
  name: 'Russian Ministry of Economic Development / SME Corporation: small and medium business share of GDP (about a fifth)',
  url: 'https://www.economy.gov.ru/',
};

const SECTOR_COLORS = {
  farming: '#6f7a5a', industry: '#8c3b2e', construction: '#a8a27a',
  trade: '#c98b3a', state: '#4f6b7a', other: '#9a7f6a',
};

const OWID_ENERGY: Source = {
  name: 'Our World in Data energy dataset (Ember, Energy Institute)',
  url: 'https://github.com/owid/energy-data',
};

const REACTORS: Source = {
  name: 'Wikipedia: List of commercial nuclear reactors (Russia)',
  url: 'https://en.wikipedia.org/wiki/List_of_commercial_nuclear_reactors',
};

/** Power source inks, the same as the map's Energy layers */
const POWER = Object.fromEntries(POWER_SOURCES.map((p) => [p.id, p.colour])) as Record<(typeof POWER_SOURCES)[number]['id'], string>;

const FX_NOTE = 'Converted at 94.5 roubles per euro, the 2025 average used across this atlas.';

export const economy: StatSection[] = [
  {
    title: 'Treasury',
    stats: [
      { ...shared['GDP'], note: 'World Bank figure in euros. Covers the whole country as recognised internationally, so occupied Ukrainian territory is not included. Russia’s own statistics (Rosstat) include Crimea and the other occupied regions, and are the only domestic source; their reliability is discussed in the Politics notes. Western sanctions since 2022 have not collapsed the economy but have shifted trade toward China, India and Turkey.' },
      { ...shared['GDP per capita'], note: 'GDP divided by population, in euros. In purchasing-power terms the figure is much higher, because prices of services and housing are low compared with Western Europe.' },
      { ...shared['GDP growth'], note: 'Growth slowed from 4.9% in 2024 as the central bank held interest rates high to fight inflation. Military spending is a large part of demand. Independent economists question some official deflators.' },
      { ...shared['Unemployment'], note: 'International (ILO) measure, close to the lowest on record. Mobilisation, emigration and an ageing workforce have left firms short of labour.' },
      { ...shared['Inflation'], note: 'Consumer prices, annual average. The central bank said on 18 December 2026 that inflation had accelerated in recent months and held its key rate at 14%.' },
      { ...shared['Exports'], note: 'Goods and services. The share of GDP has fallen since 2022 as exports of oil and gas to Europe dropped and discounts widened on sales to Asia.' },
      { label: 'Public debt', indicator: 'debt', value: '16.6% of GDP', year: '2025', confidence: 'official', note: 'General government gross debt (IMF). Among the lowest of any large economy, a legacy of the 1998 default. The state’s main exposure is not debt but the deficit and the freeze of about 300 billion US dollars of central bank assets held in Western countries since 2022 (figure given by Western governments; Russia disputes the freeze).', source: IMF_DEBT },
      {
        label: 'Budget balance',
        value: '−2.6% deficit',
        year: '2025',
        confidence: 'official',
        note: 'Federal budget deficit per the Finance Ministry. Excluding oil and gas revenue the gap was 6.5% of GDP. Independent analysts put the consolidated deficit, with regions and extra-budgetary funds, near 4%. Prime Minister Mishustin said on 16 December 2026 that the 2026 deficit could be 2.7%.',
        source: MINFIN_2025,
      },
      {
        label: 'Credit rating',
        value: 'No Western rating',
        year: '2026',
        confidence: 'estimate',
        note: 'S&P, Moody’s and Fitch withdrew or suspended Russian ratings in 2022 and international markets are closed to Russian sovereign debt; the Russian agency ACRA rates the state domestically. No current Western rating could be quoted, hence the estimate flag. Key rate: 14% (December 2026).',
        source: WIKI_RATING,
      },
      { label: 'Currency', value: 'Russian rouble (₽, RUB)', note: `Issued by the Bank of Russia, key rate 14% (18 December 2026). ${FX_NOTE}`, confidence: 'official', source: BANK_OF_RUSSIA_RATE },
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
        year: '2024',
        confidence: 'estimate',
        source: ROSSTAT_GDP,
        note: 'Rounded shares of gross value added, whole economy. Mining (oil, gas, coal, metals) is roughly 11–12% and manufacturing roughly 14–15% of the Industry slice; wholesale and retail trade alone is about 16%. These shares come from Rosstat tables as recalled and not re-checked, so the whole bar is an estimate. Rosstat figures include Crimea and other occupied territory.',
        segments: [
          { label: 'Farming & fishing', value: 4.3, color: SECTOR_COLORS.farming },
          { label: 'Industry & energy', value: 28.5, color: SECTOR_COLORS.industry },
          { label: 'Construction', value: 6.0, color: SECTOR_COLORS.construction },
          { label: 'Trade, transport & tourism', value: 23.0, color: SECTOR_COLORS.trade },
          { label: 'State, schools & health', value: 13.5, color: SECTOR_COLORS.state },
          { label: 'Finance, property & other', value: 24.7, color: SECTOR_COLORS.other },
        ],
      },
      {
        title: 'What it exports',
        pie: true,
        year: '2024',
        confidence: 'estimate',
        source: CUSTOMS_EXPORTS,
        note: 'Rounded shares of goods exports. Oil, oil products, gas and coal are about three fifths. Detailed customs data have been published only sparingly since 2022, and sanctions, discounts and re-routed trade make the split hard to verify. Treat as an estimate.',
        segments: [
          { label: 'Oil, gas & coal', value: 58, color: '#8c3b2e' },
          { label: 'Metals & gems', value: 12, color: '#4f6b7a' },
          { label: 'Chemicals & fertiliser', value: 8, color: '#6f7a5a' },
          { label: 'Food & farm goods', value: 8, color: '#a8a27a' },
          { label: 'Machinery & vehicles', value: 5, color: '#c98b3a' },
          { label: 'Timber & other', value: 9, color: '#d8cdb0' },
        ],
      },
    ],
  },
  {
    title: 'Energy',
    stats: [
      {
        label: 'Power produced', indicator: 'power',
        value: '1,209 TWh',
        year: '2024',
        confidence: 'official',
        note: 'Electricity generated: fourth in the world after China, the USA and India. Most is burned gas, with large nuclear and hydro fleets. Does not count the Zaporizhzhia nuclear plant in Ukraine, which Russia occupies.',
        source: OWID_ENERGY,
      },
      {
        label: 'Power per capita', indicator: 'powerPerPerson',
        value: '8,350 kWh',
        year: '2024',
        confidence: 'computed',
        note: 'Electricity generated divided by residents.',
        source: OWID_ENERGY,
      },
      {
        label: 'Renewable electricity', indicator: 'renewableShare',
        value: '18.1%',
        year: '2024',
        confidence: 'official',
        note: 'Almost all of it is hydro (17.4%); wind and solar together are under 1%.',
        source: OWID_ENERGY,
      },
      {
        label: 'Energy use per capita', indicator: 'energyPerPerson',
        value: '60,190 kWh',
        year: '2024',
        confidence: 'computed',
        note: 'All primary energy (power, heating, transport fuel, and the huge oil and gas sector), divided by residents. Long, cold winters push the figure up.',
        source: { name: 'Our World in Data: primary energy use per person (Energy Institute, EIA)', url: 'https://ourworldindata.org/grapher/energy-mix?metric=per_capita&source=total' },
      },
      shared['CO2 per capita'],
      {
        label: 'Top power source',
        value: 'Gas, 45.1%',
        year: '2024',
        confidence: 'official',
        note: 'Coal and nuclear followed with 17.8% each, then hydro 17.4%.',
        source: OWID_ENERGY,
      },
      {
        label: 'Nuclear reactors',
        value: '34 running',
        year: '2026',
        confidence: 'computed',
        note: 'Run by Rosatom. Includes the two reactors of the floating plant Akademik Lomonosov and Kursk II-1, commercial since May 2026. More are under construction, including at Kursk II and the BREST-OD-300 fast reactor at Seversk. The Zaporizhzhia plant in Ukraine, occupied since March 2022, is not counted as Russian.',
        source: REACTORS,
      },
      {
        label: 'Power imports',
        value: 'Net exporter',
        year: '2024',
        confidence: 'computed',
        note: 'Net exports of 16.4 TWh in 2024, about 1% of output, to neighbours such as Kazakhstan, Georgia and China. Sales to Finland stopped in 2022.',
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
          { label: 'Gas', value: 45.1, color: POWER.gas },
          { label: 'Coal', value: 17.8, color: POWER.coal },
          { label: 'Nuclear', value: 17.8, color: POWER.nuclear },
          { label: 'Hydro', value: 17.4, color: POWER.hydro },
          { label: 'Oil', value: 1.1, color: POWER.oil },
          { label: 'Wind', value: 0.4, color: POWER.wind },
          { label: 'Solar', value: 0.2, color: POWER.solar },
          { label: 'Bioenergy', value: 0.1, color: POWER.bio },
        ],
      },
    ],
  },
  {
    title: 'Great companies',
    companies: [
      {
        name: 'Gazprom', initials: 'GP', color: '#0079c1', sector: 'Natural gas',
        figure: '€103.4 bn', figureLabel: 'revenue 2025', detail: 'State-controlled gas producer and pipeline monopoly; net profit ₽1.31 trn',
        note: 'IFRS revenue of ₽9.77 trn, down 9%; EBITDA ₽2.92 trn. Pipeline exports to Europe collapsed after 2022. ' + FX_NOTE,
        confidence: 'computed', sourceName: 'Gazprom IFRS results 2025, via TASS',
      },
      {
        name: 'Rosneft', initials: 'RN', color: '#f2b800', sector: 'Oil',
        figure: '€87.1 bn', figureLabel: 'revenue 2025', detail: 'Russia’s largest oil producer, state-controlled; net income ₽293 bn',
        note: 'IFRS revenue of ₽8.24 trn, down 18.8%; net income fell 73% on lower oil prices, sanctions and a strong rouble. ' + FX_NOTE,
        confidence: 'computed', sourceName: 'Rosneft IFRS results 2025 (company press release)',
      },
      {
        name: 'X5 Group', initials: 'X5', color: '#3c8d2f', sector: 'Food retail',
        figure: '€49.1 bn', figureLabel: 'revenue 2025', detail: 'Russia’s largest food retailer, owner of the Pyaterochka and Perekrestok chains',
        note: 'Revenue of ₽4.64 trn, up 18.8%, well ahead of its nearest rival Magnit (about ₽3.1 trn). ' + FX_NOTE,
        confidence: 'computed', sourceName: 'X5 2025 results, via Kommersant and TAdviser',
      },
      {
        name: 'Lukoil', initials: 'L', color: '#e30613', sector: 'Oil',
        figure: '€40.2 bn', figureLabel: 'revenue 2025', detail: 'Private oil major; net loss of ₽1.06 trn from writing off foreign assets',
        note: 'Revenue ₽3.8 trn, down 15%. US sanctions forced the sale of its overseas business, Lukoil International, valued at ₽1.7 trn. ' + FX_NOTE,
        confidence: 'computed', sourceName: 'Lukoil 2025 results, via The Moscow Times (Mar 2026)',
      },
      {
        name: 'Sberbank', initials: 'SB', color: '#21a038', sector: 'Banking',
        figure: '€18.0 bn', figureLabel: 'net profit 2025', detail: 'Largest bank, state-owned; record profit of about ₽1.7 trn',
        note: 'A bank reports profit, not sales, so the figure is not comparable with the other four cards. Net profit rose 7.9% from ₽1.58 trn in 2024. Sberbank is under Western sanctions. ' + FX_NOTE,
        confidence: 'computed', sourceName: 'Sberbank 2025 results, via The Moscow Times (Feb 2026)',
      },
    ],
    shareTitle: 'Their share of the economy',
    intro:
      'How much of the economy the biggest firms account for. Sales are not value added, so they can rival GDP. Russian company reports are less detailed than before 2022, and several firms stopped publishing.',
    bars: [
      {
        title: 'Who makes the business economy',
        year: '2024',
        confidence: 'estimate',
        source: SME_SHARE,
        note: 'Small and medium firms (including micro firms and sole traders) make about a fifth of GDP according to the Ministry of Economic Development, against 50–60% in the EU; the rest is large firms, many of them state-owned or state-controlled. The government aims to raise the SME share to 32% by 2030. No official size-class split within SMEs was checked.',
        segments: [
          { label: 'Large firms & state companies', value: 79, color: '#8c3b2e' },
          { label: 'Small & medium (incl. micro)', value: 21, color: '#6f7a5a' },
        ],
      },
    ],
    stats: [
      {
        label: 'Top 5 firms',
        value: '13% of GDP',
        year: '2025',
        confidence: 'computed',
        note: '(€103.4 + 87.1 + 49.1 + 40.2 + 18.0 bn) = €297.8 bn ÷ GDP of €2,266 bn. The fifth figure is Sberbank’s profit, not sales, and some earnings are made abroad.',
        source: { name: 'Company results for 2025 (see each card); GDP from World Bank', url: 'https://data.worldbank.org/indicator/NY.GDP.MKTP.CD' },
      },
      {
        label: 'Large firms',
        value: '79%',
        year: '2024',
        confidence: 'estimate',
        note: 'Share of the economy outside small and medium business (100% minus about 21%). It is not a share of value added by employees counted like Eurostat’s, so it cannot be compared directly with EU countries.',
        source: SME_SHARE,
      },
    ],
  },
];
