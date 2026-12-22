import type { StatSection, Source } from '../../types';
import { POWER_SOURCES } from '../../energy';
import { shared } from './shared';

const ISTAT_DEFICIT: Source = {
  name: 'Istat, general government deficit and debt notification (EDP), 2025',
  url: 'https://www.istat.it/en/press-release/notification-of-general-government-deficit-and-debt-according-to-the-excessive-deficit-procedure-years-2022-2025/',
};
const FITCH: Source = {
  name: 'Sky TG24: Fitch confirms Italy at BBB+, stable outlook (11 Sep 2026)',
  url: 'https://tg24.sky.it/economia/2026/09/11/rating-italia-fitch',
};
const EUROSTAT_GVA: Source = {
  name: 'Eurostat, value added by industry (nama_10_a10)',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/nama_10_a10/default/table',
};
const EUROSTAT_TRADE: Source = {
  name: 'Eurostat, EU trade since 2002 by SITC (ext_lt_intratrd)',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/ext_lt_intratrd/default/table',
};
const EUROSTAT_SIZE: Source = {
  name: 'Eurostat, enterprise statistics by size class (sbs_sc_ovw), 2024',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/sbs_sc_ovw/default/table',
};
const OWID_ENERGY: Source = {
  name: 'Our World in Data energy dataset (Ember, Energy Institute)',
  url: 'https://github.com/owid/energy-data',
};
const WNA_ITALY: Source = {
  name: 'World Nuclear Association: Nuclear power in Italy',
  url: 'https://world-nuclear.org/information-library/country-profiles/countries-g-n/italy',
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
      { ...shared['GDP'], note: 'World Bank figure converted to euros. Third-largest economy in the euro area after Germany and France; the north produces most of it.' },
      { ...shared['GDP per capita'], note: 'About 30% lower in the southern Mezzogiorno than in the north.' },
      { ...shared['GDP growth'], note: 'Slow growth is the long-term Italian problem: output per hour has barely risen since the late 1990s.' },
      { ...shared['Unemployment'], note: 'International (ILO) measure. Far higher in the south, and youth unemployment is roughly double the headline rate.' },
      shared['Inflation'],
      { ...shared['Exports'], note: 'Goods and services. Italy has the EU\u2019s second-largest manufacturing base after Germany.' },
      { ...shared['Public debt'], note: 'Second-highest ratio in the euro area after Greece, and the third-largest debt in euros in the world among the EU members. Interest costs are around 4% of GDP.' },
      {
        label: 'Budget balance',
        value: '−3.1% deficit',
        year: '2025',
        confidence: 'official',
        note: 'General government deficit of 3.1% of GDP (Istat, ESA 2010), after 3.4% in 2024. It remains above the 3% EU limit, so Italy stays under the excessive deficit procedure.',
        source: ISTAT_DEFICIT,
      },
      {
        label: 'Credit rating',
        value: 'BBB+',
        year: '2026',
        confidence: 'official',
        note: 'Upgraded from BBB in September 2025 and confirmed with a stable outlook in March and September 2026. Fitch cites political stability and a falling deficit, but flags high debt and low growth.',
        source: FITCH,
      },
      { label: 'Currency', value: 'Euro (€)', note: 'Since 1999 (cash since 2002); the lira before, at 1,936.27 lire per euro.', confidence: 'official' },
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
        note: '€2,023 bn of value added. Manufacturing alone makes 16.7%: machinery, fashion, food, metals, furniture and cars. Construction was inflated by the 2020\u201324 home-renovation tax bonuses.',
        segments: [
          { label: 'Farming & fishing', value: 2.3, color: SECTOR_COLORS.farming },
          { label: 'Industry & energy', value: 19.7, color: SECTOR_COLORS.industry },
          { label: 'Construction', value: 5.9, color: SECTOR_COLORS.construction },
          { label: 'Trade, transport & tourism', value: 20.4, color: SECTOR_COLORS.trade },
          { label: 'State, schools & health', value: 15.6, color: SECTOR_COLORS.state },
          { label: 'Finance, property & other', value: 36.1, color: SECTOR_COLORS.other },
        ],
      },
      {
        title: 'What it exports',
        pie: true,
        year: '2025',
        confidence: 'computed',
        source: EUROSTAT_TRADE,
        note: '€644 bn of goods. Other manufactures are fashion, furniture, metals and ceramics. Chemicals include medicines, which have grown fast since 2020.',
        segments: [
          { label: 'Machinery & vehicles', value: 32.3, color: '#8c3b2e' },
          { label: 'Other manufactures', value: 31.6, color: '#c98b3a' },
          { label: 'Chemicals & medicines', value: 18.0, color: '#6f7a5a' },
          { label: 'Food & drink', value: 10.3, color: '#a8a27a' },
          { label: 'Raw materials & other', value: 4.7, color: '#d8cdb0' },
          { label: 'Fuels', value: 3.0, color: '#4f6b7a' },
        ],
      },
    ],
  },
  {
    title: 'Energy',
    stats: [
      {
        label: 'Power produced', indicator: 'power',
        value: '267.6 TWh',
        year: '2024',
        confidence: 'official',
        note: 'Electricity generated in Italy; down from 311.6 TWh in 2008. Italy also buys power from abroad.',
        source: OWID_ENERGY,
      },
      {
        label: 'Power per capita', indicator: 'powerPerPerson',
        value: '4,509 kWh',
        year: '2024',
        confidence: 'computed',
        note: 'Electricity generated divided by residents.',
        source: OWID_ENERGY,
      },
      {
        label: 'Renewable electricity', indicator: 'renewableShare',
        value: '50.2%',
        year: '2024',
        confidence: 'official',
        note: 'Share of electricity generated: hydro, solar, wind, biomass and geothermal. A record, up from 35.9% in 2022.',
        source: OWID_ENERGY,
      },
      {
        label: 'Energy use per capita', indicator: 'energyPerPerson',
        value: '26,090 kWh',
        year: '2024',
        confidence: 'computed',
        note: 'All primary energy (power, heating, transport fuel), divided by residents.',
        source: { name: 'Our World in Data: primary energy use per person (Energy Institute, EIA)', url: 'https://ourworldindata.org/grapher/energy-mix?metric=per_capita&source=total' },
      },
      shared['CO2 per capita'],
      {
        label: 'Top power source',
        value: 'Gas, 44.3%',
        year: '2024',
        confidence: 'official',
        note: 'Hydro followed with 19.9%, then solar 13.5% and wind 8.3%.',
        source: OWID_ENERGY,
      },
      {
        label: 'Nuclear reactors',
        value: 'None',
        year: '2026',
        confidence: 'official',
        note: 'Italy voted to close its plants in a 1987 referendum after Chernobyl, and the last reactor had shut by 1990. A 2011 referendum rejected a return. In 2025 the government moved to repeal the ban and plan new reactors, with an enabling law in preparation.',
        source: WNA_ITALY,
      },
      {
        label: 'Power imports',
        value: '16% of use',
        year: '2024',
        confidence: 'computed',
        note: 'Net imports: 51.0 TWh of 318.6 TWh used, mostly over the Alpine lines from France, Switzerland and Slovenia.',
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
        note: 'Share of electricity generated, by source. Other (2.1%) includes geothermal, Italy\u2019s oldest source (Larderello, 1904).',
        segments: [
          { label: 'Gas', value: 44.3, color: POWER.gas },
          { label: 'Hydro', value: 19.9, color: POWER.hydro },
          { label: 'Solar', value: 13.5, color: POWER.solar },
          { label: 'Wind', value: 8.3, color: POWER.wind },
          { label: 'Bioenergy', value: 6.4, color: POWER.bio },
          { label: 'Oil', value: 4.0, color: POWER.oil },
          { label: 'Coal', value: 1.5, color: POWER.coal },
          { label: 'Other', value: 2.1, color: '#d8cdb0' },
        ],
      },
    ],
  },
  {
    title: 'Great companies',
    companies: [
      {
        name: 'Generali', initials: 'G', color: '#c8102e', sector: 'Insurance',
        figure: '€98.1 bn', figureLabel: 'premiums 2025', detail: 'Trieste-founded insurer (1831); operating result €8.0 bn',
        note: 'Gross written premiums, up 3.6%. Insurers report premiums rather than sales, so the figure is not like-for-like with industrial firms. Net result €4.17 bn.',
        confidence: 'official', sourceName: 'Generali Group, results as of 31 December 2025',
      },
      {
        name: 'Eni', initials: 'ENI', color: '#f2c200', sector: 'Oil, gas & energy',
        figure: '€82.2 bn', figureLabel: 'sales 2025', detail: 'State-influenced energy major; net profit €2.6 bn',
        note: 'Sales from operations; net profit attributable to shareholders €2.61 bn. The Italian state holds about 30% through the Treasury and Cassa Depositi e Prestiti.',
        confidence: 'official', sourceName: 'Eni Annual Report 2025, key figures',
      },
      {
        name: 'Enel', initials: 'ENEL', color: '#e2001a', sector: 'Electricity & networks',
        figure: '€80.4 bn', figureLabel: 'revenues 2025', detail: 'One of the world\u2019s largest private power utilities',
        note: 'Revenues up 1.8% from €78.95 bn in 2024, helped by wholesale volumes. Enel operates in Europe and the Americas; the Treasury owns about 24%.',
        confidence: 'official', sourceName: 'Enel, 2025 results press release (Mar 2026)',
      },
      {
        name: 'Intesa Sanpaolo', initials: 'ISP', color: '#00a651', sector: 'Banking',
        figure: '€9.3 bn', figureLabel: 'net income 2025', detail: 'Italy\u2019s largest bank; a record profit, cost/income ratio 42.2%',
        note: 'A bank reports income, not sales, so this is net profit and is not comparable with the revenue of the other cards. Customer financial assets are about €1.5 trillion.',
        confidence: 'official', sourceName: 'Intesa Sanpaolo, full-year 2025 results',
      },
      {
        name: 'Ferrari', initials: 'F', color: '#d40000', sector: 'Luxury sports cars',
        figure: '€7.1 bn', figureLabel: 'net revenues 2025', detail: 'Maranello; net profit €1.6 bn',
        note: 'Net revenues €7,146 m, up 7%, with net profit of €1,600 m. Ferrari N.V. is registered in the Netherlands, but its factories, workers and brand are Italian. Stellantis, the former Fiat group, is the larger carmaker but is headquartered in Amsterdam.',
        confidence: 'official', sourceName: 'Ferrari, FY 2025 results press release (10 Feb 2026)',
      },
    ],
    shareTitle: 'Their share of the economy',
    intro:
      'How much of the economy the biggest firms account for. Sales are not value added, so they can rival GDP. Italy\u2019s economy rests on many small family firms: the biggest names matter less than at home in France or Germany.',
    bars: [
      {
        title: 'Who makes the business economy',
        year: '2024',
        confidence: 'computed',
        source: EUROSTAT_SIZE,
        note: 'Share of value added in the business economy by firm size (people employed): €1,213 bn in total. Micro firms have under 10 people; small 10\u201349.',
        segments: [
          { label: 'Large (250+)', value: 38.7, color: '#8c3b2e' },
          { label: 'Medium (50\u2013249)', value: 17.6, color: '#c98b3a' },
          { label: 'Small (10\u201349)', value: 18.6, color: '#a8a27a' },
          { label: 'Micro', value: 25.2, color: '#6f7a5a' },
        ],
      },
    ],
    stats: [
      {
        label: 'Top 5 firms',
        value: '12% of GDP',
        year: '2025',
        confidence: 'computed',
        note: '(€98.1 + 82.2 + 80.4 + 7.1 bn) = €267.8 bn in premiums, sales and revenues for four of the five firms \u00f7 GDP of €2.26 trillion. The bank is left out because it reports profit. Much of it is earned abroad.',
        source: { name: 'Company results for 2025 (see each card); GDP from World Bank', url: 'https://data.worldbank.org/indicator/NY.GDP.MKTP.CD' },
      },
      {
        label: 'Large firms',
        value: '38.7%',
        year: '2024',
        confidence: 'computed',
        note: 'Share of business value added made by firms with 250 or more people: \u20ac469 bn of \u20ac1,213 bn. Italy relies on small firms more than most large EU economies.',
        source: EUROSTAT_SIZE,
      },
    ],
  },
];
