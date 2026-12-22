import type { StatSection, Source } from '../../types';
import { POWER_SOURCES } from '../../energy';
import { shared } from './shared';

const IMF_DEBT: Source = {
  name: 'IMF World Economic Outlook (GGXWDG_NGDP), general government gross debt',
  url: 'https://www.imf.org/external/datamapper/GGXWDG_NGDP',
};

const FITCH_2026: Source = {
  name: 'GMK Center (28 Oct 2026): Fitch affirms Ukraine at CCC, expects the war to run into 2027',
  url: 'https://gmk.center/en/news/fitch-has-affirmed-ukraine-s-rating-at-ccc/',
};

const WB_GVA: Source = {
  name: 'World Bank, value added by sector (NV.AGR.TOTL.ZS, NV.IND.TOTL.ZS, NV.IND.MANF.ZS, NV.SRV.TOTL.ZS), 2025',
  url: 'https://data.worldbank.org/country/ukraine',
};

const EXPORTS_2025: Source = {
  name: 'Ukraine Export Promotion Office: how Ukraine’s goods exports changed in 2025',
  url: 'https://export.gov.ua/news/how-ukraines-goods-exports-changed-in-2025',
};

const DERZHSTAT_SIZE: Source = {
  name: 'State Statistics Service of Ukraine, development of business undertakings (2022; excludes occupied areas and active combat zones)',
  url: 'https://www.ukrstat.gov.ua/druk/publicat/kat_u/2023/zb/12/Dsvsmm_22.pdf',
};

const YOUCONTROL: Source = {
  name: 'Kyiv Post (17 Mar 2026): YouControl ranking of Ukraine’s companies by 2025 revenue',
  url: 'https://www.kyivpost.com/post/72064',
};

const OWID_ENERGY: Source = {
  name: 'Our World in Data energy dataset (Ember, Energy Institute)',
  url: 'https://github.com/owid/energy-data',
};

const GEONUCLEAR: Source = {
  name: 'GeoNuclearData (from IAEA PRIS), ODbL',
  url: 'https://github.com/cristianst85/GeoNuclearData',
};

const SECTOR_COLORS = {
  farming: '#6f7a5a', industry: '#8c3b2e', construction: '#a8a27a',
  services: '#c98b3a', taxes: '#4f6b7a', other: '#9a7f6a',
};

/** Power source inks, the same as the map's Energy layers */
const POWER = Object.fromEntries(POWER_SOURCES.map((p) => [p.id, p.colour])) as Record<(typeof POWER_SOURCES)[number]['id'], string>;

export const economy: StatSection[] = [
  {
    title: 'Treasury',
    intro:
      'Wartime figures: national accounts are produced under martial law and cover the territory Kyiv controls, so every number here carries more uncertainty than in peacetime.',
    stats: [
      { ...shared['GDP'], note: 'World Bank figure converted to euros. Wartime national accounts; the state budget depends on foreign grants and loans.' },
      shared['GDP per capita'],
      { ...shared['GDP growth'], note: 'Real growth. Fitch (Oct 2026) expects a slight contraction in 2026 after zero growth in January–August, and 0.2% in 2027; the World Bank forecasts 1.2% for 2026.' },
      { ...shared['Unemployment'], confidence: 'official', note: 'Latest ILO-modelled figure in the World Bank series is the pre-war 2021 one. Wartime unemployment is not published on a comparable basis; labour shortages are widespread.' },
      { ...shared['Inflation'], note: 'Consumer prices, 2025 average. Prices are driven by the war, the hryvnia and energy.' },
      { ...shared['Exports'], note: 'Goods and services. Exports of goods were US$40.4 bn in 2025, down 2.9%, as Black Sea routes remain under attack.' },
      {
        ...{
          label: 'Public debt',
          indicator: 'debt' as const,
          value: '107.1% of GDP',
          year: '2025',
          confidence: 'official' as const,
          source: IMF_DEBT,
        },
        note: 'General government gross debt, up from 48.9% in 2021. Most new borrowing is on concessional terms from the EU, IMF and G7 lenders.',
      },
      {
        label: 'Budget balance',
        value: '−18% deficit',
        year: '2026',
        confidence: 'estimate',
        note: 'Fitch forecast for 2026: a deficit of 18% of GDP including grants and 28% without them, narrowing to 15.6% by 2028. The external financing gap is put at US$27 bn for 2026 and US$33 bn for 2027. No final outturn is published yet.',
        source: FITCH_2026,
      },
      {
        label: 'Credit rating',
        value: 'CCC',
        year: '2026',
        confidence: 'official',
        note: 'Fitch affirmed the long-term foreign-currency rating at CCC and the local-currency rating at CCC+ on 23 October 2026. Deep speculative grade: a substantial risk of default.',
        source: FITCH_2026,
      },
      { label: 'Currency', value: 'Hryvnia (₴, UAH)', note: 'Introduced in 1996, replacing the karbovanets. Euro conversions on this page use the 2025 average of 47.1 hryvnia per euro (World Bank).', confidence: 'official', source: { name: 'World Bank (PA.NUS.FCRF)', url: 'https://data.worldbank.org/indicator/PA.NUS.FCRF' } },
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
        source: WB_GVA,
        note: 'Share of GDP by sector. Farming 7.6%, manufacturing 8.3%, mining, energy and construction 9.6% (industry 17.9% in all), services 61.0%; the remainder is taxes on products less subsidies. Wartime estimates, covering Ukrainian-controlled territory.',
        segments: [
          { label: 'Farming', value: 7.6, color: SECTOR_COLORS.farming },
          { label: 'Manufacturing', value: 8.3, color: SECTOR_COLORS.industry },
          { label: 'Mining, energy & construction', value: 9.6, color: SECTOR_COLORS.construction },
          { label: 'Services', value: 61.0, color: SECTOR_COLORS.services },
          { label: 'Taxes less subsidies', value: 13.6, color: SECTOR_COLORS.taxes },
        ],
      },
      {
        title: 'What it exports',
        pie: true,
        year: '2025',
        confidence: 'computed',
        source: EXPORTS_2025,
        note: 'Share of US$40.4 bn of goods exports by customs chapter: cereals 18.0%, oils and fats 15.8% plus oilseeds 5.9% (sunflower oil leads), ferrous metals 8.3% plus ores 5.9%, electrical machinery 6.0%, wood 4.2%. Other covers prepared food, machinery, chemicals, furniture and the rest.',
        segments: [
          { label: 'Cereals', value: 18.0, color: '#c98b3a' },
          { label: 'Oils & oilseeds', value: 21.7, color: '#6f7a5a' },
          { label: 'Metals & ores', value: 14.2, color: '#8c3b2e' },
          { label: 'Electrical machinery', value: 6.0, color: '#4f6b7a' },
          { label: 'Wood', value: 4.2, color: '#a8a27a' },
          { label: 'Other', value: 35.9, color: '#d8cdb0' },
        ],
      },
    ],
  },
  {
    title: 'Energy',
    intro:
      'The latest full-year generation data is 2022; Russian strikes have since destroyed or damaged much of the generating and grid capacity, so today’s output is lower and the shares have shifted away from thermal plants.',
    stats: [
      {
        label: 'Power produced', indicator: 'power',
        value: '111.5 TWh',
        year: '2022',
        confidence: 'official',
        note: 'Electricity generated; 156.4 TWh in 2021. 2022 is the newest year in the series, and output has fallen further under attack.',
        source: OWID_ENERGY,
      },
      {
        label: 'Power per capita', indicator: 'powerPerPerson',
        value: '2,717 kWh',
        year: '2022',
        confidence: 'computed',
        note: 'Electricity generated divided by residents.',
        source: OWID_ENERGY,
      },
      {
        label: 'Renewable electricity', indicator: 'renewableShare',
        value: '16.4%',
        year: '2022',
        confidence: 'official',
        note: 'Share of electricity generated: hydro, solar, wind and bioenergy. Solar and wind have grown since, but are often hit by strikes or sit in occupied areas.',
        source: OWID_ENERGY,
      },
      {
        label: 'Energy use per capita', indicator: 'energyPerPerson',
        value: '16,690 kWh',
        year: '2024',
        confidence: 'computed',
        note: 'All primary energy (power, heating, transport fuel) divided by residents.',
        source: { name: 'Our World in Data: primary energy use per person (Energy Institute, EIA)', url: 'https://ourworldindata.org/grapher/energy-mix?metric=per_capita&source=total' },
      },
      shared['CO2 per capita'],
      {
        label: 'Top power source',
        value: 'Nuclear, 55.8%',
        year: '2022',
        confidence: 'official',
        note: 'Coal followed with 20.9%, then hydro 9.9% and gas 6.4%. Nuclear output includes Zaporizhzhia until its occupation and shutdown.',
        source: OWID_ENERGY,
      },
      {
        label: 'Nuclear reactors',
        value: '9 running',
        year: '2024',
        confidence: 'estimate',
        note: 'Rivne (4), Khmelnytskyi (2) and South Ukraine (3) under Ukrainian control. The six reactors of Zaporizhzhia, Europe’s largest nuclear plant (5,700 MW), have been held by Russian forces since March 2022 and are shut down. Two more units at Khmelnytskyi are listed as under construction. Counts follow IAEA data as of March 2024.',
        source: GEONUCLEAR,
      },
      {
        label: 'Power imports',
        value: 'Net importer in winter',
        year: '2026',
        confidence: 'estimate',
        note: 'Ukraine imports from the EU when strikes cut output and exports in calmer months. In November 2026 it imported 0.197 TWh and exported 0.146 TWh, ending a run as a net exporter. No full-year total was checked.',
        source: { name: 'Interfax-Ukraine: Ukraine electricity trade, November 2026', url: 'https://en.interfax.com.ua/news/economic/1248555.html' },
      },
    ],
    bars: [
      {
        title: 'Where power comes from',
        pie: true,
        year: '2022',
        confidence: 'official',
        source: OWID_ENERGY,
        note: 'Share of electricity generated, by source. Newest year available; the mix has since shifted as thermal and hydro plants were struck.',
        segments: [
          { label: 'Nuclear', value: 55.8, color: POWER.nuclear },
          { label: 'Coal', value: 20.9, color: POWER.coal },
          { label: 'Hydro', value: 9.9, color: POWER.hydro },
          { label: 'Gas', value: 6.4, color: POWER.gas },
          { label: 'Solar', value: 4.6, color: POWER.solar },
          { label: 'Wind', value: 1.3, color: POWER.wind },
          { label: 'Bioenergy', value: 0.7, color: POWER.bio },
          { label: 'Oil', value: 0.5, color: POWER.oil },
        ],
      },
    ],
  },
  {
    title: 'Great companies',
    companies: [
      {
        name: 'D.Trading (DTEK Group)', initials: 'DT', color: '#e31e24', sector: 'Power, gas & coal trading',
        figure: '€6.2 bn', figureLabel: 'revenue 2025', detail: 'Trading arm of Ukraine’s largest private energy group',
        note: 'Revenue of ₴292.4 bn (US$6.6 bn), converted at ₴47.1 per euro. Largest company in Ukraine by revenue in the YouControl ranking from statutory accounts.',
        confidence: 'computed', source: YOUCONTROL, sourceName: 'YouControl via Kyiv Post, 2025 statutory accounts',
      },
      {
        name: 'Energoatom', initials: 'EA', color: '#1f5fa8', sector: 'Nuclear power',
        figure: '€5.4 bn', figureLabel: 'revenue 2025', detail: 'State operator of Ukraine’s nuclear plants',
        note: 'Revenue of ₴254.7 bn (US$5.8 bn). Zaporizhzhia, its biggest plant, has been under Russian occupation since 2022. The company was at the centre of a 2025 corruption investigation.',
        confidence: 'computed', source: YOUCONTROL, sourceName: 'YouControl via Kyiv Post, 2025 statutory accounts',
      },
      {
        name: 'ATB-Market', initials: 'ATB', color: '#0a4b9e', sector: 'Grocery retail',
        figure: '€5.2 bn', figureLabel: 'revenue 2025', detail: 'Largest discount supermarket chain',
        note: 'Revenue of ₴247.3 bn (US$5.6 bn). Retail sales, not value added, so comparisons with industrial firms overstate its weight.',
        confidence: 'computed', source: YOUCONTROL, sourceName: 'YouControl via Kyiv Post, 2025 statutory accounts',
      },
      {
        name: 'Naftogaz', initials: 'N', color: '#f58220', sector: 'Oil & gas',
        figure: '€2.6 bn', figureLabel: 'revenue 2025', detail: 'State energy company; production, transit and storage of gas',
        note: 'Naftogaz parent revenue of ₴124.6 bn (US$2.8 bn). Its subsidiary Naftogaz Trading reports a further ₴130.3 bn; the two overlap, so only the parent is counted in the top five.',
        confidence: 'computed', source: YOUCONTROL, sourceName: 'YouControl via Kyiv Post, 2025 statutory accounts',
      },
      {
        name: 'Ukrenergo', initials: 'UE', color: '#2e8b57', sector: 'Power grid',
        figure: '€2.3 bn', figureLabel: 'revenue 2025', detail: 'State transmission system operator',
        note: 'Revenue of ₴107.7 bn (US$2.4 bn). The same ranking puts DL Solution (₴114.1 bn) above Ukrenergo; it is not shown here. Silpo-Food (₴106.1 bn) and Kernel-Trade (₴105.9 bn) rank just behind. Ukrenergo’s network is a constant target of Russian strikes.',
        confidence: 'computed', source: YOUCONTROL, sourceName: 'YouControl via Kyiv Post, 2025 statutory accounts',
      },
    ],
    shareTitle: 'Their share of the economy',
    intro:
      'How much of the economy the biggest firms account for. Revenue is not value added, so it can rival GDP. Energy traders and state utilities dominate the list.',
    bars: [
      {
        title: 'Who makes the business economy',
        year: '2022',
        confidence: 'computed',
        source: DERZHSTAT_SIZE,
        note: 'Share of turnover of businesses by size (State Statistics Service, 2022; excludes occupied areas and active combat zones). Large firms 36.2%, medium 44.4%, small 13.1%, micro 6.3% (small plus micro was published as 19.4%). No value-added split is published for 2022.',
        segments: [
          { label: 'Large', value: 36.2, color: '#8c3b2e' },
          { label: 'Medium', value: 44.4, color: '#c98b3a' },
          { label: 'Small', value: 13.1, color: '#a8a27a' },
          { label: 'Micro', value: 6.3, color: '#6f7a5a' },
        ],
      },
    ],
    stats: [
      {
        label: 'Top 5 firms',
        value: '11.5% of GDP',
        year: '2025',
        confidence: 'computed',
        note: '(₴292.4 + 254.7 + 247.3 + 124.6 + 107.7 bn) = ₴1,026.7 bn, or €21.8 bn at ₴47.1 per euro, ÷ GDP of €189.6 bn. Revenue, not value added, and several are state firms that trade energy at regulated prices.',
        source: YOUCONTROL,
      },
      {
        label: 'Large firms',
        value: '36.2%',
        year: '2022',
        confidence: 'computed',
        note: 'Share of business turnover made by large enterprises (250+ employees). Turnover, not value added, and the data leave out occupied territory; Eurostat does not cover Ukraine.',
        source: DERZHSTAT_SIZE,
      },
    ],
  },
];
