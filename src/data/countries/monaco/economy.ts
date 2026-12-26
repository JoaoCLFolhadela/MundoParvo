import type { StatSection, Source } from '../../types';
import { shared } from './shared';

const IMSEE_GDP: Source = {
  name: 'IMSEE (Monaco Statistics), Gross Domestic Product report, 2025',
  url: 'https://imsee.mc/en/content/download/df14192bb5542b453b2c0bb58098e4b9/file/Rapport%20PIB%202025%20EN.pdf',
};
const IMSEE_TRADE: Source = {
  name: 'IMSEE, Foreign Trade Observatory 2025',
  url: 'https://imsee.mc/en/content/download/4b2a6784f4410c7acefd6e19461600a8/file/Obs%20commex%202025%20EN%20V2.pdf',
};
const IMSEE_FIGURES: Source = {
  name: 'IMSEE, Monaco in Figures, 2026 edition',
  url: 'https://www.gouv.mc/content/download/d11f740cafa68bf557f55b4596295054/file/IMSEE_Magazine_Monaco%20en%20Chiffres%202026_160x240mm_0226-82690-DH_Interactif_Complet%20Light.pdf',
};
const SBM_2026: Source = {
  name: 'Monte-Carlo Société des Bains de Mer, annual results 2025/26',
  url: 'https://www.montecarlosbm-corporate.com/wp-content/uploads/2026/06/20260609-communique-re-sultats-annuels-uk-vdef.pdf',
};
const CFM_2025: Source = { name: 'CFM Indosuez Wealth, annual report 2025', url: 'https://www.ecobook.eu/CFM/2025-ra-en/164/' };
const CMB_2025: Source = { name: 'CMB Monaco, annual report 2025', url: 'https://cmb.mc/sites/default/files/2026-07/annual_report_2025.pdf' };
const WIKI_TELECOM: Source = { name: 'Wikipedia, Monaco Telecom', url: 'https://en.wikipedia.org/wiki/Monaco_Telecom' };
const WIKI_SMEG: Source = {
  name: 'Wikipedia, Société Monégasque de l’Electricité et du Gaz',
  url: 'https://en.wikipedia.org/wiki/Soci%C3%A9t%C3%A9_Mon%C3%A9gasque_de_l%27Electricit%C3%A9_et_du_Gaz',
};

export const economy: StatSection[] = [
  {
    title: 'Treasury',
    stats: [
      { ...shared['GDP'], note: 'Banking, professional services and property are the biggest earners.' },
      { ...shared['GDP per capita'], note: 'Divided among residents. Most jobs are held by people who live in France or Italy, which lifts this figure.' },
      { ...shared['GDP growth'], note: 'After inflation.' },
      {
        label: 'Unemployment',
        value: '2%',
        year: '2012',
        confidence: 'estimate',
        note: 'Monaco publishes no regular unemployment rate. This is an old reading.',
        source: { name: 'CIA World Factbook, via Wikipedia, Economy of Monaco', url: 'https://en.wikipedia.org/wiki/Economy_of_Monaco' },
      },
      {
        label: 'Inflation',
        value: '5.9%',
        year: '2022',
        confidence: 'estimate',
        note: 'Consumer prices. The latest figure published for Monaco.',
        source: { name: 'CIA World Factbook, Monaco', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/mn.json' },
      },
      {
        label: 'Exports',
        value: '€1.2 bn in goods',
        year: '2025',
        confidence: 'official',
        note: 'Goods sold abroad, leaving out France: the two share a customs area, so that trade is not counted. Services are not included.',
        source: IMSEE_TRADE,
      },
      {
        label: 'Public debt',
        value: 'None',
        year: '2026',
        confidence: 'official',
        note: 'The state does not borrow. Surpluses go into a Constitutional Reserve Fund.',
        source: { name: 'Prince’s Government, Managing public finances', url: 'https://www.gouv.mc/en/policy-practice/ensuring-economic-policy-is-fit-for-the-challenges-ahead/a-renewed-financial-and-economic-strategy-for-monaco/managing-public-finances' },
      },
      {
        label: 'Budget balance',
        value: '+1.7% of GDP',
        year: '2025',
        confidence: 'computed',
        note: 'A surplus of €179.7 m in the final state accounts, set against GDP of €10.6 bn.',
        source: { name: 'Monaco Life, budget vote of 17 December 2026', url: 'https://monacolife.net/monaco-budget-2027-carlo-cashback-civil-union/' },
      },
      { label: 'Credit rating', value: 'No comparable figure', confidence: 'official', note: 'With no debt to sell, the state has no published sovereign rating that could be found.' },
      { label: 'Currency', value: 'Euro (€)', note: 'Used by agreement with the EU, although Monaco is not a member. It mints its own euro coins.', confidence: 'official' },
    ],
  },
  {
    title: 'Spending',
    stats: [
      { ...shared['Military spending'], note: 'No army. France is responsible for defence by treaty; the Prince’s Carabiniers guard the palace.' },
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
        source: IMSEE_GDP,
        note: 'Shares of GDP. The last group holds finance 17.4%, professional services 15.4%, property 11.3%, business support 6.5% and others. Farming is nil.',
        segments: [
          { label: 'Industry', value: 3.2, color: '#8c3b2e' },
          { label: 'Construction', value: 5.5, color: '#a8a27a' },
          { label: 'Trade, transport & tourism', value: 25.3, color: '#c98b3a' },
          { label: 'State, schools & health', value: 8.2, color: '#4f6b7a' },
          { label: 'Finance, property & other', value: 57.8, color: '#9a7f6a' },
        ],
      },
      {
        title: 'What it exports',
        pie: true,
        year: '2025',
        confidence: 'computed',
        source: IMSEE_TRADE,
        note: 'Goods sold outside France. The largest group is a mix of manufactured goods.',
        segments: [
          { label: 'Manufactured goods', value: 49.4, color: '#8c3b2e' },
          { label: 'Machinery & electronics', value: 19.9, color: '#c98b3a' },
          { label: 'Food & drink', value: 12.5, color: '#a8a27a' },
          { label: 'Vehicles & boats', value: 8.8, color: '#6f7a5a' },
          { label: 'Art & antiques', value: 5.3, color: '#4f6b7a' },
          { label: 'Other', value: 4.1, color: '#d8cdb0' },
        ],
      },
    ],
  },
  {
    title: 'Energy',
    stats: [
      { label: 'Power produced', value: '9 GWh', year: '2025', confidence: 'official', note: 'From the waste incinerator alone; small solar roofs are not counted here.', source: IMSEE_FIGURES },
      { label: 'Power per capita', value: '244 kWh', year: '2025', confidence: 'computed', note: 'Incinerator output divided by 38,857 residents.', source: IMSEE_FIGURES },
      { label: 'Renewable electricity', value: 'No comparable figure', confidence: 'official', note: 'No share is published for the power generated in Monaco itself.' },
      { label: 'Energy use per capita', value: 'No comparable figure', confidence: 'official', note: 'Monaco’s energy is counted with France’s in the world series.' },
      { ...shared['CO2 per capita'], note: 'The world series counts Monaco together with France.' },
      { label: 'Top power source', value: 'Waste burning', year: '2025', confidence: 'official', note: 'The incinerator is the main generator inside the borders.', source: IMSEE_FIGURES },
      { label: 'Nuclear reactors', value: 'None', year: '2026', confidence: 'official', note: 'The principality is far too small to host one.', source: IMSEE_FIGURES },
      { label: 'Power imports', value: '98% of use', year: '2025', confidence: 'computed', note: '540 GWh of electricity was sold in Monaco, nearly all of it brought in from France.', source: IMSEE_FIGURES },
    ],
    bars: [
      { title: 'Where power comes from', segments: [], confidence: 'official', note: 'No full breakdown is published for Monaco.' },
    ],
  },
  {
    title: 'Great companies',
    companies: [
      {
        name: 'Monte-Carlo SBM', initials: 'SBM', color: '#8c3b2e', sector: 'Casinos & hotels',
        figure: '€862 m', figureLabel: 'revenue 2025/26', detail: 'Runs the Casino de Monte-Carlo and the grand hotels; the state holds most of the shares',
        note: 'Hotels €443 m, gaming €260 m, rentals €157 m. Year to 31 March 2026.',
        confidence: 'official', source: SBM_2026,
      },
      {
        name: 'CFM Indosuez Wealth', initials: 'CFM', color: '#1f4f8a', sector: 'Private banking',
        figure: '€183 m', figureLabel: 'banking income 2025', detail: 'Crédit Agricole’s Monaco private bank',
        note: 'Net banking income, a bank’s nearest thing to sales.',
        confidence: 'official', source: CFM_2025,
      },
      {
        name: 'CMB Monaco', initials: 'CMB', color: '#2f5d3a', sector: 'Private banking',
        figure: '€175 m', figureLabel: 'banking income 2025', detail: 'Founded in 1976, part of the Mediobanca group',
        note: 'Net banking income; net profit was €38 m.',
        confidence: 'official', source: CMB_2025,
      },
      {
        name: 'Monaco Telecom', initials: 'MT', color: '#c8602a', sector: 'Telecoms',
        figure: '€150 m', figureLabel: 'revenue 2015', detail: 'The national operator, which also owns networks abroad',
        note: 'The latest revenue figure found; the group has grown since.',
        confidence: 'estimate', source: WIKI_TELECOM,
      },
      {
        name: 'SMEG', initials: 'SG', color: '#4f6b7a', sector: 'Electricity & gas',
        figure: 'Since 1890', figureLabel: 'powering Monaco', detail: 'Holds the concession to supply electricity and gas',
        note: 'No recent revenue figure was found.',
        confidence: 'official', source: WIKI_SMEG,
      },
    ],
    shareTitle: 'Their share of the economy',
    intro: 'Casinos, hotels and private banks lead the home-grown firms. Monaco publishes no ranking of companies by size.',
    bars: [
      { title: 'Who makes the business economy', segments: [], confidence: 'official', note: 'No breakdown of value added by firm size is published.' },
    ],
    stats: [
      { label: 'Top 5 firms', value: 'No comparable figure', confidence: 'official', note: 'Bank income and company sales for different years cannot be added up fairly.' },
      { label: 'Large firms', value: 'No comparable figure', confidence: 'official', note: 'Value added by firm size is not published.' },
    ],
  },
];
