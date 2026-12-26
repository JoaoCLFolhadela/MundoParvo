import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const EUROSTAT_SIZE: Source = {
  name: 'Eurostat (sbs_sc_ovw), business economy by size class, 2024',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/sbs_sc_ovw/default/table',
};
const EUROSTAT_GVA: Source = {
  name: 'Eurostat (nama_10_a10), gross value added by sector, 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/nama_10_a10/default/table',
};

const SP_RATING: Source = {
  name: 'S&P Global Ratings affirmation of 4 August 2026, via Xinhua / The Star',
  url: 'https://www.thestar.com.my/news/world/2026/08/05/sp-affirms-bih039s-b-rating-outlook-stable',
};


const CBBH: Source = {
  name: 'Central Bank of Bosnia and Herzegovina, currency board',
  url: 'https://www.cbbh.ba/',
};


const WB_EXPORTS: Source = {
  name: 'World Bank (TX.VAL.MANF.ZS.UN and related merchandise export shares), 2025',
  url: 'https://data.worldbank.org/indicator/TX.VAL.MANF.ZS.UN?locations=BA',
};

const OWID_ENERGY: Source = {
  name: 'Our World in Data energy dataset (Ember, Energy Institute)',
  url: 'https://github.com/owid/energy-data',
};

const FACTBOOK_ELEC: Source = {
  name: 'CIA World Factbook (final edition, Jan 2026), Energy: electricity',
  url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/bk.json',
};


const TOP_COMPANIES: Source = {
  name: 'biznis.rs, 99 most successful large companies in Bosnia and Herzegovina (2023 accounts)',
  url: 'https://biznis.rs/vesti/region/99-najuspesnijih-velikih-preduzeca-u-bosni-i-hercegovini-bingo-elektroprivreda-rs-i-holdina-na-vrhu/',
};


const SECTOR_COLORS = {
  farming: '#6f7a5a', manufacturing: '#8c3b2e', otherIndustry: '#a8a27a', services: '#c98b3a',
};

const FX_NOTE = 'The convertible mark (KM, BAM) is fixed at KM 1.95583 per euro, so KM 1 = €0.511.';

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
      { ...shared['Public debt'], note: 'General government gross debt (IMF series). The debt is split between the state, the two entities, the Brčko District and municipalities; the state owes mostly external loans from the World Bank, the EU and the IMF.' },
      { ...shared['Budget balance'], note: 'Budgets are set separately by the state, the Federation, Republika Srpska and Brčko.' },
      {
        label: 'Credit rating',
        value: 'B+',
        year: '2026',
        confidence: 'official',
        note: 'S&P Global Ratings, outlook stable (affirmed 4 August 2026). A speculative grade, held back by political fragmentation and weak institutions.',
        source: SP_RATING,
      },
      {
        label: 'Currency',
        value: 'Convertible mark (BAM)',
        note: `Pegged to the euro under a currency board since 1997 (first to the Deutsche Mark), run by the Central Bank of Bosnia and Herzegovina. ${FX_NOTE}`,
        confidence: 'official',
        source: CBBH,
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
        source: EUROSTAT_GVA,
        note: '€25.0 bn of value added. Finance, property & other: information 5.5%, finance 4.3%, property 4.9%, business services 5.6%, arts and other services 3.3%. Industry includes mining, manufacturing (15.0%) and power.',
        segments: [
          { label: 'Farming & fishing', value: 5.1, color: SECTOR_COLORS.farming },
          { label: 'Industry & energy', value: 21.3, color: SECTOR_COLORS.manufacturing },
          { label: 'Construction', value: 5.7, color: SECTOR_COLORS.otherIndustry },
          { label: 'Trade, transport & tourism', value: 24.8, color: SECTOR_COLORS.services },
          { label: 'State, schools & health', value: 19.6, color: '#4f6b7a' },
          { label: 'Finance, property & other', value: 23.5, color: '#9a7f6a' },
        ],
      },
      {
        title: 'What it exports',
        pie: true,
        year: '2025',
        confidence: 'official',
        source: WB_EXPORTS,
        note: 'Share of goods exports (US$9.8 bn, World Bank). Manufactures include furniture, car parts, footwear, garments, metal and plastic goods. Fuels include electricity. Main buyers in 2023: Germany 15%, Croatia 14%, Serbia 12%, Austria 10%, Slovenia 9% (Factbook).',
        segments: [
          { label: 'Manufactured goods', value: 72.2, color: '#8c3b2e' },
          { label: 'Ores & metals', value: 9.7, color: '#a8a27a' },
          { label: 'Food', value: 7.4, color: '#6f7a5a' },
          { label: 'Fuels & electricity', value: 6.5, color: '#4f6b7a' },
          { label: 'Farm raw materials', value: 4.2, color: '#c98b3a' },
        ],
      },
    ],
  },
  {
    title: 'Energy',
    stats: [
      { ...shared['Power produced'], note: 'Electricity generated. Mostly coal plants (Tuzla, Kakanj, Gacko, Ugljevik) and hydropower on the Neretva, Vrbas and Drina.' },
      { ...shared['Power per capita'], note: 'Electricity generated divided by residents.' },
      { ...shared['Renewable electricity'], note: 'Share of electricity generated: hydro 35.2%, solar 2.5%, wind 2.4%, bioenergy 0.3%. It swings with rainfall.' },
      { ...shared['Energy use per capita'], note: 'All primary energy (power, heating, transport fuel), divided by residents.' },
      shared['CO2 per capita'],
      {
        label: 'Top power source',
        value: 'Coal, 58.7%',
        year: '2024',
        confidence: 'official',
        note: 'Lignite and brown coal supply well over half of the power; hydro comes second with 35.2%.',
        source: OWID_ENERGY,
      },
      {
        label: 'Nuclear reactors',
        value: 'None',
        year: '2025',
        confidence: 'official',
        note: 'No nuclear plant.',
        source: FACTBOOK_ELEC,
      },
      { ...shared['Power imports'], note: 'Electricity is among the country\'s main exports.' },
    ],
    bars: [
      { ...sharedCharts['Where power comes from'], note: 'Share of electricity generated, by source.' },
    ],
  },
  {
    title: 'Great companies',
    companies: [
      {
        name: 'Bingo', initials: 'BI', color: '#c0392b', sector: 'Retail (supermarkets)',
        figure: '€996 m', figureLabel: 'revenue 2023', detail: 'Tuzla; the largest retail chain',
        note: 'Revenue of KM 1,949 m, about 3% of GDP in size. Converted at KM 1 = €0.511.',
        confidence: 'computed', sourceName: 'biznis.rs ranking of large companies, 2023 accounts',
      },
      {
        name: 'Holdina', initials: 'HO', color: '#2e4a86', sector: 'Food & retail holding',
        figure: '€705 m', figureLabel: 'revenue 2023', detail: 'Sarajevo',
        note: 'Revenue of KM 1,379 m. Converted at KM 1 = €0.511.',
        confidence: 'computed', sourceName: 'biznis.rs ranking of large companies, 2023 accounts',
      },
      {
        name: 'Elektroprivreda Republike Srpske (MH ERS)', initials: 'ERS', color: '#1f6f8b', sector: 'Electricity',
        figure: '€589 m', figureLabel: 'revenue 2023', detail: 'Trebinje; the Republika Srpska state power group',
        note: 'Revenue of KM 1,152 m (the parent company of the power utilities of Republika Srpska). Converted at KM 1 = €0.511.',
        confidence: 'computed', sourceName: 'biznis.rs ranking of large companies, 2023 accounts',
      },
      {
        name: 'Alfa Global', initials: 'AG', color: '#6f7a5a', sector: 'Trade & distribution',
        figure: '€479 m', figureLabel: 'revenue 2023', detail: 'Brčko District',
        note: 'Revenue of KM 936 m. Converted at KM 1 = €0.511.',
        confidence: 'computed', sourceName: 'biznis.rs ranking of large companies, 2023 accounts',
      },
      {
        name: 'Hifa-Oil', initials: 'HI', color: '#8c3b2e', sector: 'Fuel & energy retail',
        figure: '€389 m', figureLabel: 'revenue 2023', detail: 'Tešanj; fuel wholesale and petrol stations',
        note: 'Revenue of KM 761 m, level with Telekom Srpske (KM 761 m). The list covers firms that filed accounts and may omit large state-owned groups such as Elektroprivreda BiH and ArcelorMittal Zenica. Converted at KM 1 = €0.511.',
        confidence: 'computed', sourceName: 'biznis.rs ranking of large companies, 2023 accounts',
      },
    ],
    shareTitle: 'Their share of the economy',
    intro:
      'How much of the economy the biggest firms account for. Sales are not value added, so they can rival GDP. The list is from private-sector rankings of 2023 accounts; no official top-five list exists.',
    bars: [
      {
        title: 'Who makes the business economy',
        year: '2024',
        confidence: 'official',
        source: EUROSTAT_SIZE,
        note: 'Share of value added in the business economy by firm size (people employed): €15.7 bn in all. Micro firms have under 10 people; small 10–49.',
        segments: [
          { label: 'Large (250+)', value: 31.1, color: '#8c3b2e' },
          { label: 'Medium (50–249)', value: 23.4, color: '#c98b3a' },
          { label: 'Small (10–49)', value: 21.4, color: '#a8a27a' },
          { label: 'Micro', value: 24.1, color: '#6f7a5a' },
        ],
      },
    ],
    stats: [
      {
        label: 'Top 5 firms',
        value: '11% of GDP',
        year: '2023',
        confidence: 'computed',
        note: '(KM 1,949 + 1,379 + 1,152 + 936 + 761 m) = KM 6,177 m = €3.16 bn in revenue, divided by 2025 GDP of €29 bn. Years differ (2023 revenue against 2025 GDP), so the share is rough.',
        source: TOP_COMPANIES,
      },
      {
        label: 'Large firms',
        value: '31.1%',
        year: '2024',
        confidence: 'official',
        note: 'Share of business value added made by firms with 250 or more people: €4.9 bn of €15.7 bn.',
        source: EUROSTAT_SIZE,
      },
    ],
  },
];
