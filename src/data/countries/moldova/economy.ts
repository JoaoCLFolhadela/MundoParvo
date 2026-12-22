import type { StatSection, Source } from '../../types';
import { POWER_SOURCES } from '../../energy';
import { shared } from './shared';

const IMF_DEFICIT: Source = {
  name: 'IMF World Economic Outlook (GGXCNL_NGDP), general government balance, 2025',
  url: 'https://www.imf.org/external/datamapper/GGXCNL_NGDP',
};

const SP_2025: Source = {
  name: 'Trading Economics, Moldova credit rating (S&P BB-/stable, 10 Oct 2025); Logos Press',
  url: 'https://tradingeconomics.com/moldova/rating',
};

const EUROSTAT_GVA_2025: Source = {
  name: 'Eurostat, value added by industry (nama_10_a10), 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/nama_10_a10/default/table',
};

const NBS_TRADE_2025: Source = {
  name: 'National Bureau of Statistics (Moldova): international trade of goods, 2025; MoldPres on exports to the EU',
  url: 'https://www.moldpres.md/eng/economy/over-68-per-cent-of-moldova-s-exports-go-eu-market-electrical-equipment-vegetable-products-lead-rankings',
};

const NBS_SME_2025: Source = {
  name: 'National Bureau of Statistics (Moldova): activity of small and medium-sized enterprises in 2025',
  url: 'https://statistica.gov.md/en/print/activity-of-small-and-medium-sized-enterprises-in-2025--9557_62556.html',
};

const OWID_ENERGY: Source = {
  name: 'Our World in Data energy dataset (Ember, Energy Institute)',
  url: 'https://github.com/owid/energy-data',
};

const LUBLIN_POWER: Source = {
  name: 'Institute of Central Europe (Lublin): The price of security, Moldova’s electricity market in 2025',
  url: 'https://ies.lublin.pl/en/comments/the-price-of-security-moldovas-electricity-market-in-2025/',
};

const HITHORIZONS: Source = {
  name: 'MoldovaLive, citing HitHorizons: Top 10 companies in Moldova (data updated May 2025)',
  url: 'https://moldovalive.md/?p=36145',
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
      { ...shared['GDP'], note: 'World Bank figure converted to euros. Covers the whole country, including the Transnistrian region where the central government has no control. Remittances from Moldovans abroad are very large relative to the economy.' },
      shared['GDP per capita'],
      { ...shared['GDP growth'], note: 'Helped by a good harvest, strong domestic demand and EU financing. The IMF puts 2025 growth at 2.7%; the World Bank series says 2.4%.' },
      { ...shared['Unemployment'], note: 'International (ILO) measure. It is very low because many of the working-age population live abroad and are not counted as unemployed at home.' },
      { ...shared['Inflation'], note: 'Annual average. Prices rose 28.7% in 2022 after Russia’s invasion of Ukraine and the energy shock, then eased; the central bank targets 5%.' },
      { ...shared['Exports'], note: 'Goods and services. Goods exports were US$3.78 bn in 2025 (National Bureau of Statistics), about two thirds to the EU.' },
      { ...shared['Public debt'], note: 'Government debt, IMF series. Modest by European standards, but rising as the IMF backs higher spending on investment.' },
      {
        label: 'Budget balance',
        value: '−3.9% deficit',
        year: '2025',
        confidence: 'estimate',
        note: 'IMF estimate of the general government balance, after 4.0% in 2024; not checked against the Ministry of Finance. The IMF projects 5.0% for 2026.',
        source: IMF_DEFICIT,
      },
      {
        label: 'Credit rating',
        value: 'BB-',
        year: '2025',
        confidence: 'official',
        note: 'S&P Global assigned Moldova its first sovereign rating, BB- with a stable outlook, in October 2025: below investment grade. No later change was found.',
        source: SP_2025,
      },
      { label: 'Currency', value: 'Moldovan leu (MDL)', note: 'About 20 lei per euro in late 2026 (EUR/MDL 20.12 quoted by Logos Press). The leu replaced the Soviet rouble in 1993. The Transnistrian region also issues its own, unrecognised rouble.', confidence: 'official' },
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
        note: '€15.5 bn of value added. Manufacturing alone makes 8.6%. Other: property 9.1%, information and communication 8.8%, finance 3.7%, professional and administrative services 3.5%, arts and other services 2.8%.',
        segments: [
          { label: 'Farming & fishing', value: 8.6, color: SECTOR_COLORS.farming },
          { label: 'Industry & energy', value: 11.4, color: SECTOR_COLORS.industry },
          { label: 'Construction', value: 8.3, color: SECTOR_COLORS.construction },
          { label: 'Trade, transport & tourism', value: 24.7, color: SECTOR_COLORS.trade },
          { label: 'State, schools & health', value: 19.0, color: SECTOR_COLORS.state },
          { label: 'Finance, property & other', value: 28.0, color: SECTOR_COLORS.other },
        ],
      },
      {
        title: 'What it exports',
        pie: true,
        year: '2025',
        confidence: 'computed',
        source: NBS_TRADE_2025,
        note: 'Share of Moldova’s US$2.55 bn of goods sold to the EU, the destination of 68% of exports: electrical equipment (wiring harnesses and cables, US$497 m), vegetable products (cereals, seeds, fruit, US$489 m), furniture (US$128 m), fats and oils (sunflower oil, US$122 m) and wine and drinks (US$100 m). Computed by dividing each by the EU total; the 21% of exports that are re-exports are included. Sales to Ukraine, Turkey and others are not broken down.',
        segments: [
          { label: 'Electrical equipment', value: 19.5, color: '#8c3b2e' },
          { label: 'Vegetable products', value: 19.2, color: '#6f7a5a' },
          { label: 'Furniture', value: 5.0, color: '#a8a27a' },
          { label: 'Fats & oils', value: 4.8, color: '#c98b3a' },
          { label: 'Wine & drinks', value: 3.9, color: '#7a2e3a' },
          { label: 'Everything else', value: 47.6, color: '#d8cdb0' },
        ],
      },
    ],
  },
  {
    title: 'Energy',
    stats: [
      {
        label: 'Power produced', indicator: 'power',
        value: '6.1 TWh',
        year: '2024',
        confidence: 'official',
        note: 'Electricity generated on the whole territory. Most of it comes from the Cuciurgan gas plant in the Transnistrian region; the right-bank government controls only about a fifth of the power it uses.',
        source: OWID_ENERGY,
      },
      {
        label: 'Power per capita', indicator: 'powerPerPerson',
        value: '2,000 kWh',
        year: '2024',
        confidence: 'computed',
        note: 'Electricity generated divided by residents.',
        source: OWID_ENERGY,
      },
      {
        label: 'Renewable electricity', indicator: 'renewableShare',
        value: '10.7%',
        year: '2024',
        confidence: 'official',
        note: 'Share of electricity generated: hydro on the Dniester, wind, solar and biomass. Small, but it has doubled since 2021.',
        source: OWID_ENERGY,
      },
      {
        label: 'Energy use per capita', indicator: 'energyPerPerson',
        value: '11,850 kWh',
        year: '2024',
        confidence: 'computed',
        note: 'All primary energy (power, heating, transport fuel), divided by residents.',
        source: { name: 'Our World in Data: primary energy use per person (Energy Institute, EIA)', url: 'https://ourworldindata.org/grapher/energy-mix?metric=per_capita&source=total' },
      },
      shared['CO2 per capita'],
      {
        label: 'Top power source',
        value: 'Gas, 85.7%',
        year: '2024',
        confidence: 'official',
        note: 'Almost all of it burned at Cuciurgan and the heat plants. Moldova buys all its gas abroad and stopped taking Russian gas in 2023.',
        source: OWID_ENERGY,
      },
      {
        label: 'Nuclear reactors',
        value: '0',
        year: '2026',
        confidence: 'official',
        note: 'Moldova has no nuclear plant. The nearest reactors are at Cernavodă in Romania and in Ukraine.',
        source: OWID_ENERGY,
      },
      {
        label: 'Power imports',
        value: '80% of use',
        year: '2025',
        confidence: 'estimate',
        note: 'Imports covered about 80% of electricity demand on the right bank of the Dniester in 2025 and local generation about 20%, according to a Polish think-tank study; no official table was found. The imports come mainly from Romania; the state firm Energocom buys them at prices that averaged €122.65/MWh in 2025.',
        source: LUBLIN_POWER,
      },
    ],
    bars: [
      {
        title: 'Where power comes from',
        pie: true,
        year: '2024',
        confidence: 'official',
        source: OWID_ENERGY,
        note: 'Share of electricity generated on Moldova’s whole territory, including Transnistria, by source.',
        segments: [
          { label: 'Gas', value: 85.7, color: POWER.gas },
          { label: 'Hydro', value: 5.3, color: POWER.hydro },
          { label: 'Oil', value: 3.6, color: POWER.oil },
          { label: 'Wind', value: 3.5, color: POWER.wind },
          { label: 'Solar', value: 1.6, color: POWER.solar },
          { label: 'Bioenergy', value: 0.3, color: POWER.bio },
        ],
      },
    ],
  },
  {
    title: 'Great companies',
    companies: [
      {
        name: 'Moldovagaz', initials: 'MG', color: '#1f5fa8', sector: 'Gas supply',
        figure: '€861 m', figureLabel: 'turnover', detail: 'National gas importer and distributor, majority-owned by Gazprom',
        note: 'Turnover from HitHorizons, as listed by MoldovaLive in May 2025; the year of the accounts is not stated. The state energy trader Energocom was the largest company by sales in the National Bureau of Statistics 2024 ranking, but no figure for it was found.',
        confidence: 'estimate', sourceName: 'HitHorizons via MoldovaLive, May 2025',
      },
      {
        name: 'Moldretail Group (Linella)', initials: 'LI', color: '#d71920', sector: 'Supermarkets',
        figure: '€428 m', figureLabel: 'turnover', detail: 'Largest supermarket chain, under the Linella brand',
        note: 'Second in the HitHorizons list; accounts year not stated.',
        confidence: 'estimate', sourceName: 'HitHorizons via MoldovaLive, May 2025',
      },
      {
        name: 'Floarea Soarelui', initials: 'FS', color: '#e8a317', sector: 'Oilseeds & grain',
        figure: '€404 m', figureLabel: 'turnover', detail: 'Sunflower-oil crusher and grain trader',
        note: 'Third in the HitHorizons list; accounts year not stated.',
        confidence: 'estimate', sourceName: 'HitHorizons via MoldovaLive, May 2025',
      },
      {
        name: 'National Lottery of Moldova', initials: 'LN', color: '#6f7a5a', sector: 'Gambling',
        figure: '€370 m', figureLabel: 'turnover', detail: 'Holder of the state lottery licence',
        note: 'Fourth in the HitHorizons list. Turnover here is stakes taken, not revenue after prizes, so it overstates the firm’s size.',
        confidence: 'estimate', sourceName: 'HitHorizons via MoldovaLive, May 2025',
      },
      {
        name: 'Agrofloris-Nord', initials: 'AN', color: '#8c3b2e', sector: 'Agriculture',
        figure: '€281 m', figureLabel: 'turnover', detail: 'Northern grain and farm trading group',
        note: 'Fifth in the HitHorizons list; accounts year not stated. The listing does not state its sector; farm trading is inferred from the name.',
        confidence: 'estimate', sourceName: 'HitHorizons via MoldovaLive, May 2025',
      },
    ],
    shareTitle: 'Their share of the economy',
    intro:
      'How much of the economy the biggest firms account for. Turnover is not value added, so it can rival GDP. The ranking comes from a private data firm, not from tax filings, and the year of the accounts is not stated; the Transnistrian firm Tiraspol Electrical Appliances Plant (€217 m) sits just outside the five.',
    bars: [
      {
        title: 'Who makes the business economy',
        year: '2025',
        confidence: 'computed',
        source: NBS_SME_2025,
        note: 'Share of sales revenues by firm size: small and medium firms (up to 249 staff) had 73.4%, or 563.3 bn lei, in 2025. Large firms are the rest, 26.6% (computed), and make up only 0.3% of enterprises. Sales, not value added, and the figures cover the right bank only.',
        segments: [
          { label: 'Large (250+)', value: 26.6, color: '#8c3b2e' },
          { label: 'Small & medium', value: 73.4, color: '#c98b3a' },
        ],
      },
    ],
    stats: [
      {
        label: 'Top 5 firms',
        value: '13% of GDP',
        year: '2025',
        confidence: 'computed',
        note: '(€861 + 428 + 404 + 370 + 281 m) = €2.34 bn in turnover ÷ GDP of €18 bn. The turnover years differ from the GDP year, Energocom is missing, and the lottery counts stakes, so treat this as rough.',
        source: HITHORIZONS,
      },
      {
        label: 'Large firms',
        value: '26.6%',
        year: '2025',
        confidence: 'computed',
        note: 'Share of sales revenues made by firms with 250 or more people: 100% minus the 73.4% reported for small and medium firms. Employment share is similar: large firms employ 28.4% of the workforce.',
        source: NBS_SME_2025,
      },
    ],
  },
];
