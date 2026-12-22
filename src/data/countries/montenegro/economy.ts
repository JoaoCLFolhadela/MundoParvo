import type { StatSection, Source } from '../../types';
import { POWER_SOURCES } from '../../energy';
import { shared } from './shared';

const IMF_DEBT: Source = {
  name: 'IMF World Economic Outlook (GGXWDG_NGDP), general government gross debt',
  url: 'https://www.imf.org/external/datamapper/GGXWDG_NGDP',
};
const IMF_DEFICIT: Source = {
  name: 'IMF World Economic Outlook (GGXCNL_NGDP), general government balance, 2025',
  url: 'https://www.imf.org/external/datamapper/GGXCNL_NGDP',
};
const RATINGS: Source = {
  name: 'Trading Economics: Montenegro credit rating (S&P action of 27 Feb 2026)',
  url: 'https://tradingeconomics.com/montenegro/rating',
};
const MONSTAT_SBS_2024: Source = {
  name: 'MONSTAT, Structural business statistics 2024 (business economy, size classes and sectors)',
  url: 'https://monstat.org/uploads/files/SBS/2025/Structural_survey_on_enterprise_businesses_activities_2024.pdf',
};
const EUROSTAT_GVA_2025: Source = {
  name: 'Eurostat, value added by industry (nama_10_a10), 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/nama_10_a10/default/table',
};
const WB_EXPORTS: Source = {
  name: 'World Bank, merchandise export shares (TX.VAL series, from UN Comtrade), 2025',
  url: 'https://data.worldbank.org/indicator/TX.VAL.FUEL.ZS.UN?locations=ME',
};
const OWID_ENERGY: Source = {
  name: 'Our World in Data energy dataset (Ember, Energy Institute)',
  url: 'https://github.com/owid/energy-data',
};
const SECTOR_COLORS = {
  farming: '#6f7a5a', industry: '#8c3b2e', construction: '#a8a27a',
  trade: '#c98b3a', state: '#4f6b7a', other: '#9a7f6a',
};

/** Power source inks, the same as the map's Energy layers */
const POWER = Object.fromEntries(POWER_SOURCES.map((p) => [p.id, p.colour])) as Record<(typeof POWER_SOURCES)[number]['id'], string>;

export const economy: StatSection[] = [
  {
    title: 'Treasury',
    stats: [
      { ...shared['GDP'], note: 'World Bank figure converted to euros. Tourism and services dominate; the economy is small and open.' },
      { ...shared['GDP per capita'] },
      { ...shared['GDP growth'], note: 'Growth averaged about 9% a year in 2021–2023 as tourism and incomes rebounded, then settled near 3%.' },
      { ...shared['Unemployment'], note: 'International (ILO) measure. Among the highest in Europe, though it has fallen as informal work moved onto the books.' },
      shared['Inflation'],
      { ...shared['Exports'], note: 'Goods and services. Tourism is the largest export, ahead of aluminium, electricity and ores.' },
      {
        label: 'Public debt',
        indicator: 'debt',
        value: '63.5% of GDP',
        year: '2025',
        confidence: 'estimate',
        note: 'IMF World Economic Outlook estimate of general government gross debt. The IMF’s November 2025 Article IV report gives 60.8% of GDP for 2025; debt fell sharply from its 2020 peak thanks to strong growth and inflation.',
        source: IMF_DEBT,
      },
      {
        label: 'Budget balance',
        value: '−4.3% deficit',
        year: '2025',
        confidence: 'estimate',
        note: 'IMF World Economic Outlook estimate of the general government deficit, up from 3.3% in 2024. No final outturn was checked.',
        source: IMF_DEFICIT,
      },
      {
        label: 'Credit rating',
        value: 'B+ (S&P)',
        year: '2026',
        confidence: 'official',
        note: 'S&P rates Montenegro B+ with a positive outlook (27 February 2026). Moody’s is reported at Ba2, positive, but no date was found for that rating.',
        source: RATINGS,
      },
      { label: 'Currency', value: 'Euro (€)', note: 'Adopted unilaterally in 2002 (the German mark before that), without joining the euro area. Montenegro has no central bank power to print euros.', confidence: 'official' },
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
        note: '€6.5 bn of value added. Manufacturing alone makes 4.5%. Other: property 8.3%, professional and administrative services 7.0%, arts and other services 5.4%, finance 5.3%, information and communication 5.1%.',
        segments: [
          { label: 'Farming & fishing', value: 4.3, color: SECTOR_COLORS.farming },
          { label: 'Industry & energy', value: 9.0, color: SECTOR_COLORS.industry },
          { label: 'Construction', value: 5.1, color: SECTOR_COLORS.construction },
          { label: 'Trade, transport & tourism', value: 33.6, color: SECTOR_COLORS.trade },
          { label: 'State, schools & health', value: 16.9, color: SECTOR_COLORS.state },
          { label: 'Finance, property & other', value: 31.1, color: SECTOR_COLORS.other },
        ],
      },
      {
        title: 'What it exports',
        pie: true,
        year: '2025',
        confidence: 'computed',
        source: WB_EXPORTS,
        note: 'Goods only: US$646 m in 2025, much less than tourism and other services. Fuels include electricity. Manufactures exclude metals, which are counted with ores.',
        segments: [
          { label: 'Manufactures', value: 36.9, color: '#c98b3a' },
          { label: 'Fuels & power', value: 23.8, color: '#4f6b7a' },
          { label: 'Food', value: 18.6, color: '#a8a27a' },
          { label: 'Ores & metals', value: 14.5, color: '#8c3b2e' },
          { label: 'Farm raw materials', value: 6.2, color: '#6f7a5a' },
        ],
      },
    ],
  },
  {
    title: 'Energy',
    stats: [
      {
        label: 'Power produced', indicator: 'power',
        value: '3.53 TWh', year: '2024', confidence: 'official',
        note: 'Electricity generated in Montenegro. Output swings with rainfall: 4.19 TWh in 2023.',
        source: OWID_ENERGY,
      },
      {
        label: 'Power per capita', indicator: 'powerPerPerson',
        value: '5,529 kWh', year: '2024', confidence: 'computed',
        note: 'Electricity generated divided by residents.',
        source: OWID_ENERGY,
      },
      {
        label: 'Renewable electricity', indicator: 'renewableShare',
        value: '59.5%', year: '2024', confidence: 'official',
        note: 'Share of electricity generated: hydro, wind and solar. The rest is coal.',
        source: OWID_ENERGY,
      },
      {
        label: 'Energy use per capita', indicator: 'energyPerPerson',
        value: '18,520 kWh', year: '2024', confidence: 'computed',
        note: 'All primary energy (power, heating, transport fuel) divided by residents.',
        source: { name: 'Our World in Data: primary energy use per person (Energy Institute, EIA)', url: 'https://ourworldindata.org/grapher/energy-mix?metric=per_capita&source=total' },
      },
      shared['CO2 per capita'],
      {
        label: 'Top power source',
        value: 'Hydro, 50.1%', year: '2024', confidence: 'official',
        note: 'Coal followed with 40.5%, then wind 7.6% and solar 1.7%. The Pljevlja coal plant is the country’s only thermal station; the Perućica and Piva hydro plants carry most of the rest.',
        source: OWID_ENERGY,
      },
      {
        label: 'Nuclear reactors', value: 'None', year: '2026', confidence: 'official',
        note: 'Montenegro has no nuclear plant and none is planned.',
        source: { name: 'GeoNuclearData / World Nuclear Association: nuclear power by country', url: 'https://world-nuclear.org/information-library/country-profiles' },
      },
      {
        label: 'Power imports',
        value: 'Net exporter, 4.7% of use', year: '2024', confidence: 'computed',
        note: 'Net exports of 0.16 TWh against use of 3.37 TWh. In 2023 net exports were 0.87 TWh, 26% of use; in dry years Montenegro imports instead.',
        source: OWID_ENERGY,
      },
    ],
    bars: [
      {
        title: 'Where power comes from',
        pie: true, year: '2024', confidence: 'official', source: OWID_ENERGY,
        note: 'Share of electricity generated, by source.',
        segments: [
          { label: 'Hydro', value: 50.1, color: POWER.hydro },
          { label: 'Coal', value: 40.5, color: POWER.coal },
          { label: 'Wind', value: 7.6, color: POWER.wind },
          { label: 'Solar', value: 1.7, color: POWER.solar },
        ],
      },
    ],
  },
  {
    title: 'Great companies',
    companies: [
      {
        name: 'Voli Trade', initials: 'V', color: '#d4202c', sector: 'Supermarkets',
        figure: '€369 m', figureLabel: 'revenue 2024', detail: 'Largest food-retail chain; Podgorica',
        note: 'Net profit €16.3 m. Revenue €368.9 m as reported by Bankar.me.',
        confidence: 'official', sourceName: 'Bankar.me via Montenegro Business (retail chains)',
      },
      {
        name: 'IDEA CG', initials: 'I', color: '#e30613', sector: 'Supermarkets',
        figure: '€287 m', figureLabel: 'revenue 2024', detail: 'Retail chain in the Delhaize/Fortenova group',
        note: 'Net profit €4.7 m. Revenue €286.9 m.',
        confidence: 'official', sourceName: 'Bankar.me via Montenegro Business (retail chains)',
      },
      {
        name: 'Hard Discount Laković', initials: 'L', color: '#1d5fa8', sector: 'Discount retail',
        figure: '€260 m', figureLabel: 'revenue 2024', detail: 'Discount grocery chain',
        note: 'Net profit €11.3 m.',
        confidence: 'official', sourceName: 'Bankar.me via Montenegro Business (retail chains)',
      },
      {
        name: 'Jugopetrol', initials: 'J', color: '#f2a900', sector: 'Fuel retail',
        figure: '€251 m', figureLabel: 'revenue 2025', detail: 'Largest fuel seller, owned by Hellenic Petroleum group (Greece)',
        note: 'Net profit €9.4 m, revenue down about 3%.',
        confidence: 'official', sourceName: 'Biznis.rs, oil companies in Montenegro 2025',
      },
      {
        name: 'Domaća trgovina', initials: 'D', color: '#2f6b5a', sector: 'Supermarkets',
        figure: '€139 m', figureLabel: 'revenue 2024', detail: 'Retail chain',
        note: 'Net profit €2.35 m. Elektroprivreda (EPCG), Crnogorski Telekom and the banks are probably larger but no revenue figure was found, so this is the largest five with published revenue, not a verified top five. Years differ (2024 and 2025).',
        confidence: 'official', sourceName: 'Bankar.me via Montenegro Business (retail chains)',
      },
    ],
    shareTitle: 'Their share of the economy',
    intro: 'How much of the economy the biggest firms account for. Sales are not value added, so they can rival GDP.',
    bars: [
      {
        title: 'Who makes the business economy',
        year: '2024',
        confidence: 'computed',
        source: MONSTAT_SBS_2024,
        note: 'Share of business value added by firm size: €3.70 bn in total. MONSTAT counts "small" as 0–49 employees, so micro firms are included in the small group.',
        segments: [
          { label: 'Large (250+)', value: 23.8, color: '#8c3b2e' },
          { label: 'Medium (50–249)', value: 30.1, color: '#c98b3a' },
          { label: 'Small & micro (under 50)', value: 46.1, color: '#a8a27a' },
        ],
      },
    ],
    stats: [
      {
        label: 'Top 5 firms',
        value: '16% of GDP',
        year: '2025',
        confidence: 'computed',
        note: '(€368.9 + 286.9 + 260 + 251 + 138.9 m) = €1,306 m in sales ÷ GDP of €8.17 bn. Mixed years (2024 and 2025); the five are only the largest with published figures.',
        source: { name: 'Bankar.me, Biznis.rs (see each card); GDP from World Bank', url: 'https://data.worldbank.org/indicator/NY.GDP.MKTP.CD' },
      },
      {
        label: 'Large firms',
        value: '23.8%',
        year: '2024',
        confidence: 'computed',
        note: 'Share of business value added made by firms with 250 or more employees: €881 m of €3,697 m. Far below Germany (54%): few Montenegrin firms are large.',
        source: MONSTAT_SBS_2024,
      },
    ],
  },
];
