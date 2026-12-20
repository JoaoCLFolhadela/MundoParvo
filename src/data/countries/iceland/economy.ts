import type { StatSection, Source } from '../../types';
import { POWER_SOURCES } from '../../energy';
import { shared } from './shared';

const STATICE_FINANCE_2025: Source = {
  name: 'Statistics Iceland, general government finances 2025, preliminary figures (12 March 2026)',
  url: 'https://statice.is/publications/news-archive/public-finance/general-government-finances-2025-preliminary-figures/',
};

const MOODYS_2026: Source = {
  name: 'Government of Iceland: Moody’s affirms Iceland’s A1 ratings, stable outlook (25 September 2026)',
  url: 'https://www.stjornarradid.is/raduneyti/utanrikisraduneytid/utanrikisradherra/stok-raeda-utanrikirradherra/2026-09-25-moodys-ratings-affirms-icelands-a1-ratings-maintains-stable-outlook/',
};

const EUROSTAT_GVA_2024: Source = {
  name: 'Eurostat, value added by industry (nama_10_a10), 2024',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/nama_10_a10/default/table',
};

const EUROSTAT_SIZE_2023: Source = {
  name: 'Eurostat, enterprise statistics by size class (sbs_sc_ovw), 2023',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/sbs_sc_ovw/default/table',
};

const STATICE_TRADE_2025: Source = {
  name: 'Statistics Iceland, trade in goods 2025 (19 May 2026)',
  url: 'https://statice.is/publications/news-archive/external-trade/trade-in-goods-2025/',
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
      { ...shared['GDP'], note: 'World Bank figure converted to euros. A small island economy built on fish, aluminium smelting fed by cheap hydropower and geothermal energy, and tourism.' },
      shared['GDP per capita'],
      { ...shared['GDP growth'], note: 'Slower than the boom after the pandemic as tourism and fishing cooled.' },
      { ...shared['Unemployment'], note: 'International (ILO) measure. Labour is tight and a large share of workers are foreign-born.' },
      { ...shared['Inflation'], note: 'Well above the euro-area rate. Iceland has its own currency and a hot housing market, so the central bank held policy rates high.' },
      { ...shared['Exports'], note: 'Goods and services. Tourism is the largest export earner, ahead of aluminium and fish.' },
      {
        label: 'Public debt',
        indicator: 'debt',
        value: '84.2% of GDP',
        year: '2025',
        confidence: 'official',
        note: 'Gross general government debt of ISK 4,174 bn at the end of 2025 (preliminary; Statistics Iceland revises it in September). Moody’s notes that consolidation is rebuilding buffers more slowly than before.',
        source: STATICE_FINANCE_2025,
      },
      {
        label: 'Budget balance',
        value: '−2.8% deficit',
        year: '2025',
        confidence: 'official',
        note: 'A general government deficit of ISK 137.0 bn (about €944 m at ISK 145.14 per euro, the 2025 average), preliminary.',
        source: STATICE_FINANCE_2025,
      },
      {
        label: 'Credit rating',
        value: 'A1',
        year: '2026',
        confidence: 'official',
        note: 'Moody’s affirmed A1 with a stable outlook in September 2026 (equal to A+). S&P rated Iceland A with a positive outlook in March 2026. Fitch upgraded Iceland to A in February 2026 and then withdrew its rating, as Iceland cut the number of rating agencies it pays.',
        source: MOODYS_2026,
      },
      { label: 'Currency', value: 'Icelandic króna (ISK)', note: 'Not in the euro or the EU. In 2025 the average rate was ISK 145.14 per euro (World Bank), the rate used for every conversion on this page.', confidence: 'official' },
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
        note: '€27.4 bn of value added. Manufacturing makes 9.8% (fish processing, aluminium, food); mining, energy and water supply fill the rest of industry. Other: finance 5.5%, property 12.1%, information 5.0%, professional and administrative services 8.7%, arts and other services 3.1%. Farming includes fishing.',
        segments: [
          { label: 'Farming & fishing', value: 4.0, color: SECTOR_COLORS.farming },
          { label: 'Industry & energy', value: 14.3, color: SECTOR_COLORS.industry },
          { label: 'Construction', value: 8.3, color: SECTOR_COLORS.construction },
          { label: 'Trade, transport & tourism', value: 18.2, color: SECTOR_COLORS.trade },
          { label: 'State, schools & health', value: 20.7, color: SECTOR_COLORS.state },
          { label: 'Finance, property & other', value: 34.5, color: SECTOR_COLORS.other },
        ],
      },
      {
        title: 'What it exports',
        pie: true,
        year: '2025',
        confidence: 'computed',
        source: STATICE_TRADE_2025,
        note: 'Goods only: ISK 923.2 bn (about €6.4 bn). Services, mainly tourism, are not in the pie. Other manufactures is manufacturing (51.7%) minus aluminium (34.5%), and includes ferrosilicon and medicines. Other covers farm products and unclassified goods.',
        segments: [
          { label: 'Fish & marine products', value: 38.9, color: '#4f6b7a' },
          { label: 'Aluminium', value: 34.5, color: '#8c3b2e' },
          { label: 'Other manufactures', value: 17.2, color: '#c98b3a' },
          { label: 'Other', value: 9.4, color: '#d8cdb0' },
        ],
      },
    ],
  },
  {
    title: 'Energy',
    stats: [
      {
        label: 'Power produced', indicator: 'power',
        value: '19.1 TWh',
        year: '2024',
        confidence: 'official',
        note: 'Electricity generated in Iceland, most of it sold to aluminium smelters.',
        source: OWID_ENERGY,
      },
      {
        label: 'Power per capita', indicator: 'powerPerPerson',
        value: '48,420 kWh',
        year: '2024',
        confidence: 'computed',
        note: 'Electricity generated divided by residents. The highest in the world, because heavy industry buys the power.',
        source: OWID_ENERGY,
      },
      {
        label: 'Renewable electricity', indicator: 'renewableShare',
        value: '100%',
        year: '2024',
        confidence: 'official',
        note: 'Share of electricity generated: hydropower and geothermal, with a little wind and solar.',
        source: OWID_ENERGY,
      },
      {
        label: 'Energy use per capita', indicator: 'energyPerPerson',
        value: '165,300 kWh',
        year: '2023',
        confidence: 'computed',
        note: 'All primary energy (power, geothermal heating, fuel, and the energy used by smelters), divided by residents. The highest in Europe.',
        source: OWID_ENERGY,
      },
      {
        label: 'Top power source',
        value: 'Hydro, 70.7%',
        year: '2024',
        confidence: 'official',
        note: 'Geothermal and other sources made 29.2%. Wind and solar together are about 0.1%.',
        source: OWID_ENERGY,
      },
      {
        label: 'Nuclear reactors',
        value: 'None',
        year: '2026',
        confidence: 'official',
        note: 'Iceland has never had a nuclear plant.',
        source: { name: 'GeoNuclearData (from IAEA PRIS)', url: 'https://github.com/cristianst85/GeoNuclearData' },
      },
      {
        label: 'Power imports',
        value: 'None',
        year: '2024',
        confidence: 'estimate',
        note: 'Iceland’s grid is an island with no cable to another country, so it neither imports nor exports electricity. The 2022 proposal for a cable to Britain (Icelink) is not built.',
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
        note: 'Share of electricity generated, by source. Geothermal is under "Geothermal & other".',
        segments: [
          { label: 'Hydro', value: 70.7, color: POWER.hydro },
          { label: 'Geothermal & other', value: 29.2, color: POWER.other },
          { label: 'Wind', value: 0.1, color: POWER.wind },
        ],
      },
    ],
  },
  {
    title: 'Great companies',
    companies: [
      {
        name: 'Icelandair', initials: 'IA', color: '#00467f', sector: 'Aviation',
        figure: '€1.5 bn', figureLabel: 'revenue 2025', detail: 'Flag carrier; hub at Keflavík linking Europe and North America; over 5 million passengers',
        note: 'Reported revenue was $1.7 bn (up 11%), converted at $1.13 per euro (2025 average). Operating result was a loss of $17.2 m and net loss $9.5 m, hit by the weaker dollar and wage costs.',
        confidence: 'computed', sourceName: 'Icelandair Group, 2025 results (via Travel Extra)',
      },
      {
        name: 'Alvotech', initials: 'AV', color: '#009a9a', sector: 'Biosimilar medicines',
        figure: '€525 m', figureLabel: 'revenue 2025', detail: 'Reykjavík-based maker of biosimilar drugs; listed in Reykjavík and on Nasdaq',
        note: 'Total revenue $593.2 m (up 20.6%), converted at $1.13 per euro. Adjusted EBITDA $137.1 m; a net profit of $27.9 m after a $231.9 m loss in 2024.',
        confidence: 'computed', sourceName: 'Alvotech, Q4 and full-year 2025 results (via RTTNews)',
      },
      {
        name: 'Landsbankinn', initials: 'LB', color: '#00855a', sector: 'Banking',
        figure: '€580 m', figureLabel: 'operating income 2025', detail: 'Largest bank, majority owned by the Icelandic state; assets of €16.0 bn',
        note: 'Total operating income of ISK 84.2 bn at ISK 145.14 per euro; profit after tax ISK 38.0 bn (€262 m). A bank reports income, not sales, so the figure is not comparable with firms that sell goods.',
        confidence: 'computed', sourceName: 'Landsbankinn, financial results for 2025',
      },
      {
        name: 'Landsvirkjun', initials: 'LV', color: '#1f4e79', sector: 'Hydro & wind power',
        figure: '€254 m', figureLabel: 'core profit 2025', detail: 'State-owned national power company; supplies most of the aluminium smelters',
        note: 'Profit from core operations of about USD 287 million, converted at $1.13 per euro. Revenue was not stated in the sources found; proposed dividend USD 165 m. A profit, not sales, so it is not comparable with the revenue of the others.',
        confidence: 'computed', sourceName: 'Landsvirkjun, financial statements 2025 (19 Feb 2026)',
      },
      {
        name: 'Embla Medical (Össur)', initials: 'EM', color: '#e4002b', sector: 'Prosthetics & bracing',
        figure: '€227 m', figureLabel: 'sales Q4 2025', detail: 'Maker of bionic prosthetics; listed in Copenhagen and Reykjavík; sells worldwide',
        note: 'Only quarterly sales were found: $257 m in Q4 2025 at $1.13 per euro. The full-year EBITDA margin was 20% and net profit rose 21%. One quarter, not a full year.',
        confidence: 'computed', sourceName: 'Embla Medical, interim report Q4 and full year 2025 (via Inderes)',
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
        note: 'Share of value added in the business economy by firm size (people employed): €15.7 bn in total. Micro firms have under 10 people; small 10–49.',
        segments: [
          { label: 'Large (250+)', value: 28.5, color: '#8c3b2e' },
          { label: 'Medium (50–249)', value: 20.5, color: '#c98b3a' },
          { label: 'Small (10–49)', value: 24.2, color: '#a8a27a' },
          { label: 'Micro', value: 26.8, color: '#6f7a5a' },
        ],
      },
    ],
    stats: [
      {
        label: 'Top 5 firms',
        value: '7.6% of GDP (3 firms)',
        year: '2025',
        confidence: 'computed',
        note: '(€1.50 + 0.53 + 0.58 bn) = €2.6 bn in sales or income of Icelandair, Alvotech and Landsbankinn ÷ GDP of €34.1 bn. Landsvirkjun (profit only) and Embla Medical (one quarter) are left out, so the true sum for five firms is higher.',
        source: { name: 'Company results for 2025 (see each card); GDP from World Bank', url: 'https://data.worldbank.org/indicator/NY.GDP.MKTP.CD' },
      },
      {
        label: 'Large firms',
        value: '28.5%',
        year: '2023',
        confidence: 'computed',
        note: 'Share of business value added made by firms with 250 or more people: €4.5 bn of €15.7 bn (73 firms). Much lower than in Belgium (44%) or Germany (54%): Iceland’s economy is made of small firms.',
        source: EUROSTAT_SIZE_2023,
      },
    ],
  },
];
