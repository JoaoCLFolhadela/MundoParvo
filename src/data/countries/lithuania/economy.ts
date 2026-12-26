import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const FITCH_2026: Source = {
  name: 'LRT: Fitch affirms Lithuania’s A+ rating with stable outlook (Oct 2026)',
  url: 'https://www.lrt.lt/en/news-in-english/19/3094211/fitch-affirms-lithuania-s-aplus-rating-with-stable-outlook',
};

const EUROSTAT_SIZE_2024: Source = {
  name: 'Eurostat, enterprise statistics by size class (sbs_sc_ovw), 2024',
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

const COFACE_2024: Source = {
  name: 'Coface Baltic top 50 for 2024, reported by Via Baltica',
  url: 'https://viabaltica.fi/baltic-lithuanian-firms-top-list-of-largest-companies-in-2024',
};

const SECTOR_COLORS = {
  farming: '#6f7a5a', industry: '#8c3b2e', construction: '#a8a27a',
  trade: '#c98b3a', state: '#4f6b7a', other: '#9a7f6a',
};

const OWID_ENERGY: Source = {
  name: 'Our World in Data energy dataset (Ember, Energy Institute)',
  url: 'https://github.com/owid/energy-data',
};

export const economy: StatSection[] = [
  {
    title: 'Treasury',
    stats: [
      { ...shared['GDP'], note: 'World Bank figure converted to euros. A small, open economy in the Baltic region with a strong services, transport and light-manufacturing base.' },
      shared['GDP per capita'],
      shared['GDP growth'],
      { ...shared['Unemployment'], note: 'International (ILO) measure. Rates are higher in the eastern and northern districts than in Vilnius and Kaunas.' },
      shared['Inflation'],
      { ...shared['Exports'], note: 'Goods and services. Includes re-exports: Lithuania is a transit and logistics hub, and its trucking firms earn large service exports.' },
      { ...shared['Public debt'], note: 'Moderate for the euro area, but rising fast as defence spending climbs.' },
      { ...shared['Budget balance'], note: 'The government plans deficits above the 3% Maastricht limit while it raises defence spending above 5% of GDP.' },
      {
        label: 'Credit rating',
        value: 'A+',
        year: '2026',
        confidence: 'official',
        note: 'Fitch affirmed A+ with a stable outlook in October 2026. LRT reports it is the highest rating any of the three big agencies gives Lithuania. Fitch cites a credible policy framework and EU and euro membership, and warns of geopolitical risk and a rising deficit.',
        source: FITCH_2026,
      },
      { label: 'Currency', value: 'Euro (€)', note: 'Since 1 January 2015; the litas before, at 3.4528 per euro.', confidence: 'official' },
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
        note: '€76.1 bn of value added. Manufacturing alone makes 14.3%. Other: professional and administrative services 8.6%, property 6.7%, information and communication 5.7%, finance 5.4%, arts and other services 2.3%.',
        segments: [
          { label: 'Farming & fishing', value: 2.4, color: SECTOR_COLORS.farming },
          { label: 'Industry & energy', value: 17.4, color: SECTOR_COLORS.industry },
          { label: 'Construction', value: 7.6, color: SECTOR_COLORS.construction },
          { label: 'Trade, transport & tourism', value: 25.9, color: SECTOR_COLORS.trade },
          { label: 'State, schools & health', value: 18.0, color: SECTOR_COLORS.state },
          { label: 'Finance, property & other', value: 28.7, color: SECTOR_COLORS.other },
        ],
      },
      {
        title: 'What it exports',
        pie: true,
        year: '2025',
        confidence: 'computed',
        source: EUROSTAT_TRADE_2025,
        note: '€36.9 bn of goods. Food includes dairy, meat and grain. Fuels are mostly refined oil products from the Mažeikiai refinery. Machinery and vehicles include electronics, lasers and telecom equipment; other manufactures include furniture, wood products and textiles.',
        segments: [
          { label: 'Chemicals & medicines', value: 15.3, color: '#6f7a5a' },
          { label: 'Machinery & vehicles', value: 20.0, color: '#8c3b2e' },
          { label: 'Other manufactures', value: 26.5, color: '#c98b3a' },
          { label: 'Food & drink', value: 18.7, color: '#a8a27a' },
          { label: 'Fuels', value: 14.0, color: '#4f6b7a' },
          { label: 'Raw materials & other', value: 5.5, color: '#d8cdb0' },
        ],
      },
    ],
  },
  {
    title: 'Energy',
    stats: [
      { ...shared['Power produced'], note: 'Wind and solar have grown. The Ignalina nuclear plant closed in 2009.' },
      { ...shared['Power per capita'], note: 'Electricity generated divided by residents.' },
      { ...shared['Renewable electricity'], note: 'Share of electricity generated: wind, solar, biomass and hydro.' },
      { ...shared['Energy use per capita'], note: 'All primary energy (power, heating, transport fuel), divided by residents.' },
      shared['CO2 per capita'],
      {
        label: 'Top power source',
        value: 'Wind, 46.1%',
        year: '2024',
        confidence: 'official',
        note: 'Solar followed with 18.9%, then bioenergy 13.3% and gas 11.4%.',
        source: OWID_ENERGY,
      },
      {
        label: 'Nuclear reactors',
        value: 'None',
        year: '2026',
        confidence: 'official',
        note: 'The two Soviet-built RBMK units at Ignalina closed in 2004 and 2009 as a condition of joining the EU. A new plant has been discussed but nothing is under construction.',
        source: { name: 'Wikipedia: Ignalina Nuclear Power Plant', url: 'https://en.wikipedia.org/wiki/Ignalina_Nuclear_Power_Plant' },
      },
      { ...shared['Power imports'], note: 'Lithuania left the Russian-run BRELL grid and joined the continental European grid in February 2025.' },
    ],
    bars: [
      { ...sharedCharts['Where power comes from'], note: 'Share of electricity generated, by source.' },
    ],
  },
  {
    title: 'Great companies',
    companies: [
      {
        name: 'Vilniaus prekyba', initials: 'VP', color: '#e30613', sector: 'Retail (Maxima)',
        figure: '€8.0 bn', figureLabel: 'turnover 2024', detail: 'Holding of the Maxima supermarkets in the Baltics, Poland and Bulgaria',
        note: 'Group turnover, mostly earned in several countries. It is the owner of Maxima Grupė, so the two are not added together.',
        confidence: 'estimate', sourceName: 'Coface Baltic top 50 (2024), via Via Baltica',
      },
      {
        name: 'Orlen Lietuva', initials: 'OL', color: '#d71920', sector: 'Oil refining',
        figure: '€5.4 bn', figureLabel: 'turnover 2025', detail: 'Mažeikiai refinery, the only one in the Baltic states; owned by Poland’s Orlen',
        note: 'Turnover of the Lithuanian company, down from €5.9 bn in 2024.',
        confidence: 'estimate', sourceName: 'Scoris, largest companies in Lithuania (2025 filings)',
      },
      {
        name: 'Ignitis Group', initials: 'IG', color: '#00a651', sector: 'Energy',
        figure: '€2.5 bn', figureLabel: 'revenue 2025', detail: 'State-owned power and gas utility; wind, solar and the Kruonis pumped-storage plant',
        note: 'Group revenue, up from €2.3 bn in 2024. Adjusted EBITDA was €546.1 m.',
        confidence: 'estimate', sourceName: 'StockAnalysis, Ignitis Group financials (FY 2025)',
      },
      {
        name: 'Euroapotheca', initials: 'EA', color: '#2f8f6b', sector: 'Pharmacy',
        figure: '€1.7 bn', figureLabel: 'turnover 2024', detail: 'Pharmacy chain and wholesale group (Eurovaistinė)',
        note: 'Group turnover as listed in the Baltic top 50.',
        confidence: 'estimate', sourceName: 'Coface Baltic top 50 (2024), via Via Baltica',
      },
      {
        name: 'Sanitex', initials: 'S', color: '#0a3d62', sector: 'Wholesale',
        figure: '€1.7 bn', figureLabel: 'turnover 2024', detail: 'Wholesale distribution of food, drink and household goods',
        note: 'Group turnover as listed in the Baltic top 50.',
        confidence: 'estimate', sourceName: 'Coface Baltic top 50 (2024), via Via Baltica',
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
        note: 'Share of value added in the business economy by firm size (people employed): €43.4 bn in total. Micro firms have under 10 people; small 10–49.',
        segments: [
          { label: 'Large (250+)', value: 38.1, color: '#8c3b2e' },
          { label: 'Medium (50–249)', value: 24.6, color: '#c98b3a' },
          { label: 'Small (10–49)', value: 19.4, color: '#a8a27a' },
          { label: 'Micro', value: 17.8, color: '#6f7a5a' },
        ],
      },
    ],
    stats: [
      {
        label: 'Top 5 firms',
        value: '23% of GDP',
        year: '2025',
        confidence: 'estimate',
        note: '(€8.0 + 5.4 + 2.5 + 1.7 + 1.7 bn) = €19.3 bn in turnover (2025 for Orlen and Ignitis, 2024 for the rest) ÷ 2025 GDP of €85 bn. Much of it is earned abroad, and a refinery and wholesalers have low margins, so the share overstates their weight.',
        source: COFACE_2024,
      },
      {
        label: 'Large firms',
        value: '38.1%',
        year: '2024',
        confidence: 'computed',
        note: 'Share of business value added made by firms with 250 or more people: €16.6 bn of €43.4 bn. Medium firms make a quarter of it.',
        source: EUROSTAT_SIZE_2024,
      },
    ],
  },
];
