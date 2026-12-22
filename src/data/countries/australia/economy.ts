import type { StatSection, Source } from '../../types';
import { POWER_SOURCES } from '../../energy';
import { shared } from './shared';

const FBO: Source = { name: 'Final Budget Outcome 2025-26, as reported by Mirage News', url: 'https://www.miragenews.com/final-budget-outcome-2025-26-1751225/' };
const SP: Source = { name: 'Treasurer: S&P Global reaffirms AAA credit rating (6 Aug 2026)', url: 'https://ministers.treasury.gov.au/ministers/jim-chalmers-2022/media-releases/sp-global-reaffirms-aaa-credit-rating' };
const RBA_AUD: Source = { name: 'Reserve Bank of Australia', url: 'https://www.rba.gov.au/' };
const RBA_SNAPSHOT: Source = { name: 'World Bank sector shares, split with the Reserve Bank of Australia economy snapshot (8 Dec 2026)', url: 'https://rba.gov.au/snapshots/economy-composition-snapshot' };
const DFAT: Source = { name: 'DFAT, Australia’s goods and services exports and imports, calendar year 2025', url: 'https://www.dfat.gov.au/sites/default/files/australia-goods-services-exports-imports-2025.pdf' };
const OWID: Source = { name: 'Our World in Data energy dataset (Ember, Energy Institute)', url: 'https://github.com/owid/energy-data' };
const ASBFEO: Source = { name: 'ASBFEO, contribution to Australian GDP (from ABS Australian Industry 2023-24)', url: 'https://www.asbfeo.gov.au/small-business-data-portal/contribution-australian-gross-domestic-product' };

const FX = 'Converted at 1.7538 Australian dollars per euro, the 2025 average.';
const POWER = Object.fromEntries(POWER_SOURCES.map((p) => [p.id, p.colour])) as Record<(typeof POWER_SOURCES)[number]['id'], string>;

export const economy: StatSection[] = [
  {
    title: 'Treasury',
    stats: [
      { ...shared['GDP'], note: 'World Bank figure in euros at the average exchange rate of the year. Mining, finance and services are the biggest parts of the economy.' },
      { ...shared['GDP per capita'], note: 'GDP divided by residents, in euros. High by world standards, though growth per person has been weak in recent years.' },
      { ...shared['GDP growth'], note: 'Growth over 2025 after prices. Much of recent growth has come from more people rather than more output per person.' },
      { ...shared['Unemployment'], note: 'International (ILO) measure for 2025. It rose during 2026 and reached 4.9% in October 2026 (SBS News).' },
      { ...shared['Inflation'], note: 'Consumer prices, annual average for 2025. Prices picked up again in 2026 and the Reserve Bank raised interest rates several times.' },
      { ...shared['Exports'], note: 'Goods and services. A small share for a country of this size, but dominated by raw materials sold mostly to Asia.' },
      { ...shared['Public debt'], note: 'Gross debt of all levels of government (IMF), low compared with most rich countries.' },
      { label: 'Budget balance', value: '−0.8% deficit', year: '2025-26', confidence: 'official', note: 'Federal government only, year to June 2026: a deficit of 22.3 billion Australian dollars (about €12.7 billion). The states run their own budgets and are not included.', source: FBO },
      { label: 'Credit rating', value: 'AAA', year: '2026', confidence: 'official', note: 'The top grade from all three big agencies: S&P, Moody’s and Fitch all reaffirmed it in 2026 or late 2025, one of only a small group of countries with three top grades.', source: SP },
      { label: 'Currency', value: 'Australian dollar', note: `Written A$. Issued by the Reserve Bank of Australia. ${FX}`, confidence: 'official', source: RBA_AUD },
    ],
  },
  {
    title: 'Spending',
    stats: [shared['Military spending'], shared['Education spending'], shared['Health spending']],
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
        source: RBA_SNAPSHOT,
        note: 'Share of value added. Farming, industry and services are World Bank totals for 2025 scaled to 100. Construction, health and education, and finance are Reserve Bank shares of output, taken out of those totals, so the split is approximate. Mining alone is about 9%.',
        segments: [
          { label: 'Farming & fishing', value: 2.3, color: '#6f7a5a' },
          { label: 'Mining, factories & energy', value: 17.6, color: '#8c3b2e' },
          { label: 'Construction', value: 7.7, color: '#a8a27a' },
          { label: 'Health & education', value: 14.7, color: '#4f6b7a' },
          { label: 'Finance', value: 7.8, color: '#c98b3a' },
          { label: 'Other services', value: 49.9, color: '#9a7f6a' },
        ],
      },
      {
        title: 'What it exports',
        pie: true,
        year: '2025',
        confidence: 'computed',
        source: DFAT,
        note: 'Shares of goods and services exports of 665 billion Australian dollars. “Travel & study” is mostly foreign students’ spending. “Farm goods” counts only beef, other meat, wheat and oilseeds; other farm products are in “Everything else”.',
        segments: [
          { label: 'Iron ore', value: 18.2, color: '#8c3b2e' },
          { label: 'Coal', value: 9.6, color: '#2f2b28' },
          { label: 'Natural gas', value: 9.0, color: '#d08a3e' },
          { label: 'Gold', value: 9.0, color: '#d9b23d' },
          { label: 'Other metals & ores', value: 6.4, color: '#4f6b7a' },
          { label: 'Travel & study', value: 12.9, color: '#2f6b5a' },
          { label: 'Farm goods', value: 6.2, color: '#a8a27a' },
          { label: 'Everything else', value: 28.7, color: '#d8cdb0' },
        ],
      },
    ],
  },
  {
    title: 'Energy',
    stats: [
      { label: 'Power produced', indicator: 'power', value: '282 TWh', year: '2024', confidence: 'official', note: 'Electricity generated in a year. Coal still leads, but rooftop and large-scale solar are growing fast.', source: OWID },
      { label: 'Power per capita', indicator: 'powerPerPerson', value: '10,540 kWh', year: '2024', confidence: 'computed', note: 'Electricity generated divided by residents.', source: OWID },
      { label: 'Renewable electricity', indicator: 'renewableShare', value: '35.1%', year: '2024', confidence: 'official', note: 'Solar 17.8%, wind 11.6%, hydro 4.6% and bioenergy 1.1%. The government’s target is 82% renewable power by 2030.', source: OWID },
      { label: 'Energy use per capita', indicator: 'energyPerPerson', value: '57,730 kWh', year: '2024', confidence: 'computed', note: 'All energy (power, heating, transport and industry) divided by residents. Long distances and energy-hungry industry keep it high.', source: { name: 'Our World in Data: energy use per person', url: 'https://ourworldindata.org/grapher/per-capita-energy-use' } },
      { ...shared['CO2 per capita'] },
      { label: 'Top power source', value: 'Coal, 45.2%', year: '2024', confidence: 'official', note: 'Solar followed with 17.8% and gas with 17.4%. Coal’s share has been falling for years as old plants close.', source: OWID },
      { label: 'Nuclear reactors', value: 'None', year: '2026', confidence: 'official', note: 'Federal law bans nuclear power plants. The only reactor, at Lucas Heights in Sydney, is for research and medical isotopes.', source: { name: 'Wikipedia: Nuclear power in Australia', url: 'https://en.wikipedia.org/wiki/Nuclear_power_in_Australia' } },
      { label: 'Power imports', value: 'None', year: '2024', confidence: 'computed', note: 'As an island continent it has no power lines to other countries. Western Australia’s grid is not even linked to the eastern states.', source: OWID },
    ],
    bars: [
      {
        title: 'Where power comes from',
        pie: true,
        year: '2024',
        confidence: 'official',
        source: OWID,
        note: 'Share of electricity generated, by source.',
        segments: [
          { label: 'Coal', value: 45.2, color: POWER.coal },
          { label: 'Solar', value: 17.8, color: POWER.solar },
          { label: 'Gas', value: 17.4, color: POWER.gas },
          { label: 'Wind', value: 11.6, color: POWER.wind },
          { label: 'Hydro', value: 4.6, color: POWER.hydro },
          { label: 'Oil', value: 2.3, color: POWER.oil },
          { label: 'Bioenergy', value: 1.1, color: POWER.bio },
        ],
      },
    ],
  },
  {
    title: 'Great companies',
    companies: [
      { name: 'BHP', initials: 'BHP', color: '#e65400', sector: 'Mining', figure: '€52.0 bn', figureLabel: 'revenue 2025-26', detail: 'World’s largest miner by market value: iron ore, copper and coal', note: 'Revenue of 58.8 billion US dollars in the year to June 2026, attributable profit 9.8 billion US dollars. Much of it is earned abroad, for example at copper mines in Chile. Converted at 1.552 Australian dollars per US dollar and 1.7538 per euro.', confidence: 'computed', sourceName: 'BHP results, year to June 2026', source: { name: 'BHP results, year to June 2026', url: 'https://announcements.asx.com.au/asxpdf/20260818/pdf/072vxz8zkb38v3.pdf' } },
      { name: 'Woolworths', initials: 'W', color: '#125430', sector: 'Supermarkets', figure: '€40.8 bn', figureLabel: 'sales 2025-26', detail: 'The biggest supermarket chain, also in New Zealand', note: `Group sales of 71.54 billion Australian dollars in the year to June 2026. ${FX}`, confidence: 'computed', sourceName: 'Woolworths Group results 2025-26', source: { name: 'Woolworths Group results 2025-26, via Motley Fool Australia', url: 'https://www.fool.com.au/2026/08/26/woolworths-group-fy26-earnings-sales-profit-and-dividend-all-grow/' } },
      { name: 'Wesfarmers', initials: 'WES', color: '#1d4f73', sector: 'Retail & chemicals', figure: '€27.0 bn', figureLabel: 'revenue 2025-26', detail: 'Owns Bunnings hardware, Kmart and Officeworks', note: `Revenue of 47.27 billion Australian dollars in the year to June 2026, net profit 2.87 billion. ${FX}`, confidence: 'computed', sourceName: 'Wesfarmers results 2025-26', source: { name: 'Wesfarmers results 2025-26, via Motley Fool Australia', url: 'https://www.fool.com.au/2026/08/27/wesfarmers-posts-higher-earnings-lifts-dividend-in-fy26-results/' } },
      { name: 'Coles', initials: 'C', color: '#e01a22', sector: 'Supermarkets', figure: '€26.0 bn', figureLabel: 'sales 2025-26', detail: 'The second supermarket chain', note: `Sales revenue of 45.58 billion Australian dollars in the year to June 2026. ${FX}`, confidence: 'computed', sourceName: 'Coles Group results 2025-26', source: { name: 'Coles Group results 2025-26, via Motley Fool Australia', url: 'https://www.fool.com.au/2026/08/25/coles-group-grows-profit-and-dividend-as-supermarkets-shine-in-fy26/' } },
      { name: 'Ampol', initials: 'A', color: '#1f3a93', sector: 'Fuel', figure: '€17.9 bn', figureLabel: 'revenue 2025', detail: 'Fuel refiner and petrol station chain', note: `Revenue of 31.37 billion Australian dollars in calendar 2025, including fuel duty. The big banks are of similar size: Commonwealth Bank’s operating income was about 30 billion Australian dollars in 2025-26, but a bank’s income is not the same as sales. Rio Tinto is not counted because it is run from London. ${FX}`, confidence: 'computed', sourceName: 'Ampol revenue 2025', source: { name: 'StockAnalysis: Ampol annual revenue', url: 'https://stockanalysis.com/quote/asx/ALD/revenue/' } },
    ],
    shareTitle: 'Their share of the economy',
    intro: 'How much of the economy the biggest firms account for. Sales are not value added, and some are made abroad.',
    bars: [
      {
        title: 'Who makes the business economy',
        year: '2023-24',
        confidence: 'computed',
        source: ASBFEO,
        note: 'Share of private-sector value added, leaving out banks and insurers, by staff numbers: small under 20, medium 20 to 199, large 200 or more. EU figures use different size limits.',
        segments: [
          { label: 'Large firms (200+ staff)', value: 45, color: '#8c3b2e' },
          { label: 'Medium (20–199)', value: 23, color: '#c98b3a' },
          { label: 'Small (under 20)', value: 32, color: '#6f7a5a' },
        ],
      },
    ],
    stats: [
      { label: 'Top 5 firms', value: '10% of GDP', year: '2025-26', confidence: 'computed', note: '(€52.0 + 40.8 + 27.0 + 26.0 + 17.9 bn) = €163.7 bn ÷ GDP of €1,597 bn. Years differ slightly: four firms report to June 2026, Ampol to December 2025. Banks are left out because they do not report sales.', source: { name: 'Company results (see each card); GDP from World Bank', url: 'https://data.worldbank.org/indicator/NY.GDP.MKTP.CD' } },
      { label: 'Large firms', value: '45%', year: '2023-24', confidence: 'computed', note: 'Share of private-sector value added made by firms with 200 or more staff, without banks and insurers. EU countries count large firms from 250 staff, so compare with care.', source: ASBFEO },
    ],
  },
];
