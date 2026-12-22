import type { StatSection, Source } from '../../types';
import { POWER_SOURCES } from '../../energy';
import { shared } from './shared';

const EUROSTAT_DEFICIT_2025: Source = {
  name: 'Eurostat, government deficit/surplus (gov_10dd_edpt1), 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/gov_10dd_edpt1/default/table',
};

const MOODYS_2026: Source = {
  name: 'Danmarks Nationalbank: Moody’s credit opinion, Government of Denmark Aaa stable (20 Jan 2026)',
  url: 'https://www.nationalbanken.dk/media/tq4eitzs/2026-01-20-credit-opinion-government-of-denmark-aaa-stable.pdf',
};

const EUROSTAT_SIZE_2023: Source = {
  name: 'Eurostat, enterprise statistics by size class (sbs_sc_ovw), 2023',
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
      { ...shared['GDP'], note: 'World Bank figure converted to euros. Denmark is a small, rich, trade-driven economy: pharmaceuticals (Novo Nordisk), shipping (Maersk) and wind power (Vestas) dominate its exports.' },
      shared['GDP per capita'],
      shared['GDP growth'],
      { ...shared['Unemployment'], note: 'International (ILO) measure. Denmark’s “flexicurity” model makes hiring and firing easy while unemployment benefits are generous and retraining is paid for.' },
      shared['Inflation'],
      { ...shared['Exports'], note: 'Goods and services. Pharmaceuticals alone are a large share of goods exports.' },
      { ...shared['Public debt'], note: 'Among the lowest in the EU. The state runs surpluses in most years.' },
      {
        label: 'Budget balance',
        value: '+2.9% surplus',
        year: '2025',
        confidence: 'official',
        note: 'General government surplus (Eurostat, ESA 2010): one of the few surpluses in the EU in 2025.',
        source: EUROSTAT_DEFICIT_2025,
      },
      {
        label: 'Credit rating',
        value: 'AAA',
        year: '2026',
        confidence: 'official',
        note: 'The top grade. Moody’s confirmed Aaa with a stable outlook in January 2026; S&P and Fitch also rate Denmark AAA (per Danmarks Nationalbank, which lists all agencies).',
        source: MOODYS_2026,
      },
      { label: 'Currency', value: 'Danish krone (DKK)', note: 'Denmark is in the EU but kept the krone, pegged to the euro at about 7.46 DKK per euro (ERM II) after rejecting the euro in a 2000 referendum. Money in this ledger is converted at 7.46 DKK per €.', confidence: 'official' },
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
        note: '€371 bn of value added. Manufacturing alone makes 20.2%, led by medicines, machinery and food. Other: property 10.0%, professional and administrative services 9.9%, finance 5.3%, information 4.5%, arts and other services 2.9%.',
        segments: [
          { label: 'Farming & fishing', value: 1.6, color: SECTOR_COLORS.farming },
          { label: 'Industry & energy', value: 22.9, color: SECTOR_COLORS.industry },
          { label: 'Construction', value: 5.0, color: SECTOR_COLORS.construction },
          { label: 'Trade, transport & tourism', value: 18.4, color: SECTOR_COLORS.trade },
          { label: 'State, schools & health', value: 19.4, color: SECTOR_COLORS.state },
          { label: 'Finance, property & other', value: 32.7, color: SECTOR_COLORS.other },
        ],
      },
      {
        title: 'What it exports',
        pie: true,
        year: '2025',
        confidence: 'computed',
        source: EUROSTAT_TRADE_2025,
        note: '€131.7 bn of goods (Eurostat, EU definition). Chemicals include insulin and obesity drugs from Novo Nordisk. Machinery includes wind turbines and pumps. Food is led by pork, dairy and fish. Shipping and other services are not counted here.',
        segments: [
          { label: 'Chemicals & medicines', value: 26.6, color: '#6f7a5a' },
          { label: 'Machinery & vehicles', value: 25.1, color: '#8c3b2e' },
          { label: 'Other manufactures', value: 22.5, color: '#c98b3a' },
          { label: 'Food & drink', value: 16.7, color: '#a8a27a' },
          { label: 'Fuels', value: 5.3, color: '#4f6b7a' },
          { label: 'Raw materials & other', value: 3.7, color: '#d8cdb0' },
        ],
      },
    ],
  },
  {
    title: 'Energy',
    stats: [
      {
        label: 'Power produced', indicator: 'power',
        value: '35.1 TWh',
        year: '2024',
        confidence: 'official',
        note: 'Electricity generated in Denmark; down from 53.4 TWh in 1996 as coal plants closed and imports grew.',
        source: OWID_ENERGY,
      },
      {
        label: 'Power per capita', indicator: 'powerPerPerson',
        value: '5,865 kWh',
        year: '2024',
        confidence: 'computed',
        note: 'Electricity generated divided by residents.',
        source: OWID_ENERGY,
      },
      {
        label: 'Renewable electricity', indicator: 'renewableShare',
        value: '89.2%',
        year: '2024',
        confidence: 'official',
        note: 'Share of electricity generated: wind, solar, biomass and hydro. Up from 3% in 1990, among the highest shares in the world.',
        source: OWID_ENERGY,
      },
      {
        label: 'Energy use per capita', indicator: 'energyPerPerson',
        value: '25,570 kWh',
        year: '2024',
        confidence: 'computed',
        note: 'All primary energy (power, heating, transport fuel), divided by residents.',
        source: { name: 'Our World in Data: primary energy use per person (Energy Institute, EIA)', url: 'https://ourworldindata.org/grapher/energy-mix?metric=per_capita&source=total' },
      },
      shared['CO2 per capita'],
      {
        label: 'Top power source',
        value: 'Wind, 58.2%',
        year: '2024',
        confidence: 'official',
        note: 'Bioenergy (mostly wood pellets and straw in district heating plants) followed with 20.1%, then solar 10.8% and coal 5.0%.',
        source: OWID_ENERGY,
      },
      {
        label: 'Nuclear reactors',
        value: 'None',
        year: '2026',
        confidence: 'official',
        note: 'Denmark has no nuclear power and has banned it since a 1985 parliamentary resolution; only small research reactors have run (Risø, closed). Politicians reopened the debate in the 2020s, but no reactor is planned.',
        source: OWID_ENERGY,
      },
      {
        label: 'Power imports',
        value: '10% of use',
        year: '2024',
        confidence: 'computed',
        note: 'Net imports: 3.7 TWh of 38.8 TWh used. Denmark swaps power with Norway, Sweden and Germany: it exports when windy and imports hydro when still.',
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
          { label: 'Wind', value: 58.2, color: POWER.wind },
          { label: 'Bioenergy', value: 20.1, color: POWER.bio },
          { label: 'Solar', value: 10.8, color: POWER.solar },
          { label: 'Coal', value: 5.0, color: POWER.coal },
          { label: 'Oil', value: 3.2, color: POWER.oil },
          { label: 'Gas', value: 2.6, color: POWER.gas },
          { label: 'Hydro', value: 0.1, color: POWER.hydro },
        ],
      },
    ],
  },
  {
    title: 'Great companies',
    companies: [
      {
        name: 'A.P. Moller-Maersk', initials: 'M', color: '#42b0d5', sector: 'Shipping & logistics',
        figure: '€47.8 bn', figureLabel: 'revenue 2025', detail: 'Container shipping, ports and logistics; headquartered in Copenhagen',
        note: 'Reported revenue was $54.0 bn, converted at $1.13 per euro (2025 average). EBITDA $9.5 bn, EBIT $3.5 bn. Earned worldwide: over 10% of GDP in size.',
        confidence: 'computed', sourceName: 'Maersk, full-year 2025 results (Feb 2026)',
      },
      {
        name: 'Novo Nordisk', initials: 'N', color: '#001965', sector: 'Pharmaceuticals',
        figure: '€41.4 bn', figureLabel: 'sales 2025', detail: 'Insulin, Ozempic and Wegovy; operating profit DKK 127.7 bn',
        note: 'Sales DKK 309.1 bn (up 6% in kroner, 10% at constant rates) converted at 7.46 DKK per euro. Operating profit DKK 127.7 bn (€17.1 bn). Growth slowed in 2025 under US price pressure.',
        confidence: 'computed', sourceName: 'Novo Nordisk, full-year 2025 results (Feb 2026)',
      },
      {
        name: 'DSV', initials: 'DSV', color: '#002664', sector: 'Freight forwarding',
        figure: '€33.2 bn', figureLabel: 'revenue 2025', detail: 'Air, sea and road freight; absorbed DB Schenker in 2025',
        note: 'Revenue DKK 247.3 bn converted at 7.46 DKK per euro. EBIT before special items DKK 19.6 bn. Includes part-year DB Schenker, bought in 2025.',
        confidence: 'computed', sourceName: 'DSV, 2025 annual report (4 Feb 2026)',
      },
      {
        name: 'Vestas', initials: 'V', color: '#003e7e', sector: 'Wind turbines',
        figure: '€18.8 bn', figureLabel: 'revenue 2025', detail: 'World’s biggest wind-turbine maker by installed capacity; Aarhus',
        note: 'Revenue €18,822 m, a record; EBIT margin before special items 5.7%. Order backlog includes €10.1 bn of offshore turbines.',
        confidence: 'official', sourceName: 'Vestas, annual report 2025 (Feb 2026)',
      },
      {
        name: 'Carlsberg Group', initials: 'C', color: '#00502f', sector: 'Beer & soft drinks',
        figure: '€11.9 bn', figureLabel: 'revenue 2025', detail: 'Carlsberg, Tuborg, Kronenbourg, Britvic; Copenhagen',
        note: 'Revenue DKK 89.1 bn (up 18.8% with the Britvic purchase) converted at 7.46 DKK per euro. Operating profit before special items DKK 13.4 bn. The five are the largest Danish firms by revenue among those checked; banks and private firms (such as Lego) are not comparable.',
        confidence: 'computed', sourceName: 'Carlsberg Group, FY 2025 financial statement',
      },
    ],
    shareTitle: 'Their share of the economy',
    intro:
      'How much of the economy the biggest firms account for. Sales are not value added, so they can rival GDP.',
    bars: [
      {
        title: 'Who makes the business economy',
        year: '2023',
        confidence: 'computed',
        source: EUROSTAT_SIZE_2023,
        note: 'Share of value added in the business economy by firm size (people employed): €205 bn in total. Micro firms have under 10 people; small 10–49.',
        segments: [
          { label: 'Large (250+)', value: 49.6, color: '#8c3b2e' },
          { label: 'Medium (50–249)', value: 20.1, color: '#c98b3a' },
          { label: 'Small (10–49)', value: 16.5, color: '#a8a27a' },
          { label: 'Micro', value: 13.8, color: '#6f7a5a' },
        ],
      },
    ],
    stats: [
      {
        label: 'Top 5 firms',
        value: '37% of GDP',
        year: '2025',
        confidence: 'computed',
        note: '(€47.8 + 41.4 + 33.2 + 18.8 + 11.9 bn) = €153.1 bn in worldwide sales ÷ GDP of €409 bn. Nearly all is earned abroad, so the share says little about the home economy.',
        source: { name: 'Company results for 2025 (see each card); GDP from World Bank', url: 'https://data.worldbank.org/indicator/NY.GDP.MKTP.CD' },
      },
      {
        label: 'Large firms',
        value: '49.6%',
        year: '2023',
        confidence: 'computed',
        note: 'Share of business value added made by firms with 250 or more people: €101.8 bn of €205.2 bn. Close to Germany (54%) and above Belgium (44%).',
        source: EUROSTAT_SIZE_2023,
      },
    ],
  },
];
