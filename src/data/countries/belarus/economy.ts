import type { StatSection, Source } from '../../types';
import { POWER_SOURCES } from '../../energy';
import { shared } from './shared';

const FACTBOOK: Source = {
  name: 'CIA World Factbook, Belarus (final edition, Jan 2026)',
  url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/bo.json',
};
const OWID_ENERGY: Source = {
  name: 'Our World in Data energy dataset (Ember, Energy Institute)',
  url: 'https://github.com/owid/energy-data',
};
const IMF_DEBT: Source = {
  name: 'IMF World Economic Outlook (GGXWDG_NGDP)',
  url: 'https://www.imf.org/external/datamapper/GGXWDG_NGDP',
};
const REFORM_BUDGET: Source = {
  name: 'Reform.news, Belarus republican budget 2025',
  url: 'https://reform.news/en/belarus-s-republican-budget-recorded-a-deficit-of-nearly-2-billion-rubles-in-2025/',
};
const WIKI_ECON: Source = {
  name: 'Wikipedia: Economy of Belarus',
  url: 'https://en.wikipedia.org/wiki/Economy_of_Belarus',
};

const SECTOR_COLORS = {
  farming: '#6f7a5a', industry: '#8c3b2e', services: '#c98b3a', taxes: '#9a7f6a',
};

/** Power source inks, the same as the map's Energy layers */
const POWER = Object.fromEntries(POWER_SOURCES.map((p) => [p.id, p.colour])) as Record<(typeof POWER_SOURCES)[number]['id'], string>;

export const economy: StatSection[] = [
  {
    title: 'Treasury',
    stats: [
      { ...shared['GDP'], note: 'World Bank figure in euros. Belarus’s statistics office reports a higher dollar GDP; official Belarusian statistics are state-produced and hard to check independently, so treat levels with caution.' },
      shared['GDP per capita'],
      { ...shared['GDP growth'], note: 'Slowed from 4.4% in 2024 as Russian demand and sanctions weighed on industry.' },
      shared['Unemployment'],
      { ...shared['Inflation'], note: 'Yearly average of consumer prices; independent economists often put real price rises above the official rate.' },
      shared['Exports'],
      {
        label: 'Public debt', indicator: 'debt',
        value: '31.3% of GDP',
        year: '2025',
        confidence: 'estimate',
        note: 'General government gross debt (IMF), down from 38.7% in 2024. Much of it is owed to Russia and to Russian-linked lenders; Belarus has been shut out of Western bond markets since 2020, and the IMF relies on figures the government supplies.',
        source: IMF_DEBT,
      },
      {
        label: 'Budget balance',
        value: '−0.7% of GDP',
        year: '2025',
        confidence: 'computed',
        note: 'The republican (central) budget ran a deficit of 1.976 billion rubles (revenue 50.4 bn, spending 52.4 bn), against a planned 4.46 bn. Divided by GDP of about 287 billion rubles (€82.66 bn × 3.4681 BYN/€). The consolidated budget, with local budgets, is not included.',
        source: REFORM_BUDGET,
      },
      {
        label: 'Credit rating',
        value: 'Not rated',
        year: '2026',
        confidence: 'official',
        note: 'Fitch and S&P cut Belarus to restricted default in 2022 after it paid Eurobonds in roubles, then withdrew their ratings citing missing data. No big-three agency currently rates the state.',
        source: { name: 'Euroradio: Fitch withdraws Belarus rating', url: 'https://euroradio.by/en/fitch-ratings-withdraws-credit-rating-belarus-due-lack-info' },
      },
      { label: 'Currency', value: 'Belarusian rouble (BYN)', note: 'Redenominated in 2016 (1 new rouble = 10,000 old). Average 2025 rate used here: 3.4681 BYN per euro (World Bank).', confidence: 'official' },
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
        source: FACTBOOK,
        note: 'Share of GDP by sector of origin (Factbook). Taxes and unallocated items are the remainder, 12.7 (computed). Industry covers machine tools, tractors, trucks, mining dumpers, fertiliser, refined oil products and household appliances.',
        segments: [
          { label: 'Farming', value: 6.9, color: SECTOR_COLORS.farming },
          { label: 'Industry', value: 30.7, color: SECTOR_COLORS.industry },
          { label: 'Services', value: 49.7, color: SECTOR_COLORS.services },
          { label: 'Taxes & other', value: 12.7, color: SECTOR_COLORS.taxes },
        ],
      },
      {
        title: 'What it exports',
        pie: true,
        year: '2021',
        confidence: 'estimate',
        source: WIKI_ECON,
        note: 'Share of exports by destination, as no up-to-date product split was found: Russia took 45.7% in 2021 (Wikipedia, citing national data). The Factbook lists the top goods for 2023 as fertilisers (potash), rapeseed oil, wood, poultry and beef, and the top buyers as China, Kazakhstan, Uzbekistan and Poland; its percentages omit Russia and are not used here.',
        segments: [
          { label: 'Russia', value: 45.7, color: '#8c3b2e' },
          { label: 'All other buyers', value: 54.3, color: '#d8cdb0' },
        ],
      },
    ],
  },
  {
    title: 'Energy',
    stats: [
      { label: 'Power produced', indicator: 'power', value: '45.8 TWh', year: '2024', confidence: 'official', note: 'Rose from 41.7 TWh in 2023 as the two Astravets reactors ran fully.', source: OWID_ENERGY },
      { label: 'Power per capita', indicator: 'powerPerPerson', value: '5,059 kWh', year: '2024', confidence: 'computed', note: 'Electricity generated divided by residents.', source: OWID_ENERGY },
      { label: 'Renewable electricity', indicator: 'renewableShare', value: '3.1%', year: '2024', confidence: 'official', note: 'Share of electricity generated: bioenergy 1.2%, hydro 0.9%, solar 0.6%, wind 0.4%. Among the lowest in Europe.', source: OWID_ENERGY },
      { label: 'Energy use per capita', indicator: 'energyPerPerson', value: '35,230 kWh', year: '2024', confidence: 'computed', note: 'All primary energy (power, heating, transport fuel), divided by residents.', source: { name: 'Our World in Data: primary energy use per person (Energy Institute, EIA)', url: 'https://ourworldindata.org/grapher/energy-mix?metric=per_capita&source=total' } },
      { label: 'Top power source', value: 'Gas, 58.9%', year: '2024', confidence: 'official', note: 'Nuclear followed with 34.2%, then oil 3.7%, bioenergy 1.2%, hydro 0.9%, solar 0.6% and wind 0.4%. Almost all the gas is imported from Russia.', source: OWID_ENERGY },
      { label: 'Nuclear reactors', value: '2', year: '2025', confidence: 'official', note: 'Both at the Astravets (Belarusian) plant near the Lithuanian border, built by Russia’s Rosatom: unit 1 started in 2020, unit 2 in 2023, 2.22 GW net. Lithuania and others objected to its siting.', source: FACTBOOK },
      { label: 'Power imports', value: '10% of use', year: '2023', confidence: 'computed', note: 'Gross imports 4.0 TWh of 39.9 TWh consumed. Belarus also exported 4.55 TWh, so it was a small net exporter.', source: FACTBOOK },
    ],
    bars: [
      {
        title: 'Where power comes from',
        pie: true,
        year: '2024',
        confidence: 'official',
        source: OWID_ENERGY,
        note: 'Share of electricity generated, by source. Coal is 0.04% and left out.',
        segments: [
          { label: 'Gas', value: 58.9, color: POWER.gas },
          { label: 'Nuclear', value: 34.2, color: POWER.nuclear },
          { label: 'Oil', value: 3.7, color: POWER.oil },
          { label: 'Bioenergy', value: 1.2, color: POWER.bio },
          { label: 'Hydro', value: 0.9, color: POWER.hydro },
          { label: 'Solar', value: 0.6, color: POWER.solar },
          { label: 'Wind', value: 0.4, color: POWER.wind },
        ],
      },
    ],
  },
  {
    title: 'Great companies',
    companies: [
      {
        name: 'Belaruskali', initials: 'BK', color: '#2f6b5a', sector: 'Potash fertiliser',
        figure: '20%', figureLabel: 'of world potash supply, 2019', detail: 'State-owned; about 16,000 staff; Soligorsk mines',
        note: 'Revenue was 4.8 billion Belarusian rubles in 2019, the latest published year. Sanctioned by the US (2021), UK, EU, Canada and Switzerland; the US lifted its potash sanctions in December 2025 in return for prisoner releases.',
        confidence: 'estimate', sourceName: 'Wikipedia', source: { name: 'Wikipedia: Belaruskali', url: 'https://en.wikipedia.org/wiki/Belaruskali' },
      },
      {
        name: 'Belneftekhim', initials: 'BNH', color: '#8c3b2e', sector: 'Oil refining & chemicals',
        figure: '30%', figureLabel: 'of industrial output', detail: 'State concern: Naftan, Mozyr refinery, Grodno Azot, Belshina',
        note: 'Wikipedia reports it makes about 30% of industrial output and half of exports. Its Russian crude is refined and re-exported. Sanctioned by the US. No revenue figure was found.',
        confidence: 'estimate', sourceName: 'Wikipedia', source: WIKI_ECON,
      },
      {
        name: 'BelAZ', initials: 'BZ', color: '#c98b3a', sector: 'Mining dump trucks',
        figure: '€800 m', figureLabel: 'revenue 2024', detail: 'Zhodino; among the world’s largest mining-truck makers',
        note: 'Revenue as listed on Wikipedia, which gives no filing; headcount was 9,927 in 2016.',
        confidence: 'estimate', sourceName: 'Wikipedia', source: { name: 'Wikipedia: BelAZ', url: 'https://en.wikipedia.org/wiki/BelAZ' },
      },
      {
        name: 'MAZ', initials: 'MAZ', color: '#0f4c81', sector: 'Trucks & buses',
        figure: 'n/a', figureLabel: 'revenue not published', detail: 'Minsk Automobile Plant, state-owned',
        note: 'Trucks, buses and trolleybuses; Russia is its main market. No reliable financial figure was found.',
        confidence: 'estimate', sourceName: 'Wikipedia', source: WIKI_ECON,
      },
      {
        name: 'Grodno Azot', initials: 'GA', color: '#6f7a5a', sector: 'Nitrogen fertiliser',
        figure: 'n/a', figureLabel: 'revenue not published', detail: 'Hrodna; fertilisers and chemical fibres',
        note: 'Part of Belneftekhim. Sanctioned by the US (2021). No reliable financial figure was found.',
        confidence: 'estimate', sourceName: 'Wikipedia', source: WIKI_ECON,
      },
    ],
    shareTitle: 'Their share of the economy',
    intro:
      'Belarus keeps a large state sector: the biggest industrial firms are state-owned, and financial results are rarely published, so no revenue ranking exists. The five named here are the best known.',
    bars: [
      {
        title: 'Who makes the business economy',
        year: '2024',
        confidence: 'estimate',
        source: WIKI_ECON,
        note: 'Share of employment by sector of ownership: public sector 38.6%, private 57% (Wikipedia, 2024); other forms are the remainder (computed).',
        segments: [
          { label: 'State sector', value: 38.6, color: '#8c3b2e' },
          { label: 'Private', value: 57.0, color: '#6f7a5a' },
          { label: 'Other', value: 4.4, color: '#a8a27a' },
        ],
      },
    ],
    stats: [
      { label: 'Top 5 firms', value: 'Not published', year: '2026', confidence: 'estimate', note: 'State firms publish few accounts, so a share of GDP cannot be computed. Belaruskali alone supplied about 20% of world potash in 2019.', source: WIKI_ECON },
      { label: 'Large firms', value: 'Over 70% of industry', year: '2024', confidence: 'estimate', note: 'Wikipedia reports state-owned firms hold over 70% of industrial output. They employ 38.6% of workers.', source: WIKI_ECON },
    ],
  },
];
