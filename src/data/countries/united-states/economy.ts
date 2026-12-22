import type { StatSection } from '../../types';
import { POWER_SOURCES } from '../../energy';
import { shared } from './shared';

/** Power source inks, the same as the map's Energy layers */
const POWER = Object.fromEntries(POWER_SOURCES.map((p) => [p.id, p.colour])) as Record<(typeof POWER_SOURCES)[number]['id'], string>;

export const economy: StatSection[] = [
{ title: 'Treasury', stats: [
{ ...shared['GDP'], note: 'World Bank figure in euros. The largest economy in the world.' },
{ ...shared['GDP per capita'], note: 'GDP divided by population, in euros. Among the highest of any large country.' },
{ ...shared['GDP growth'], note: 'Change in output after inflation.' },
{ ...shared['Unemployment'], note: 'International measure, 2025 average.' },
{ ...shared['Inflation'], note: 'Consumer prices, annual average. The Federal Reserve raised rates again in late 2026 to bring price rises down.' },
{ ...shared['Exports'], note: 'Goods and services. A huge home market means trade is small next to the size of the economy.' },
{ ...shared['Public debt'], note: 'Gross debt of federal, state and local government (IMF).' },
{ label: 'Budget balance', value: '−6.2% deficit', year: '2026', note: 'Federal government only, year to September 2026: a shortfall of $1.99 trillion, €1.76 trillion. States and cities have their own budgets. Converted at 1.13 dollars per euro, the 2025 average used across this atlas.', confidence: 'official', source: { name: 'Congressional Budget Office, Monthly Budget Review: Summary for Fiscal Year 2026', url: 'https://www.cbo.gov/publication/61986' } },
{ label: 'Credit rating', value: 'AA+ (S&P)', year: '2026', note: 'S&P kept the rating with a stable outlook in June 2026. Fitch also rates the country AA+ and Moody’s Aa1, one step below the top, since May 2025.', confidence: 'official', source: { name: 'S&P Global Ratings, June 2026, via Fortune', url: 'https://fortune.com/2026/06/27/sp-global-us-sovereign-credit-rating-aa-stable-outlook-debt-deficits/' } },
{ label: 'Currency', value: 'US dollar ($)', note: 'The main reserve currency of the world. The Federal Reserve’s key rate was raised to 4–4.25% on 9 December 2026. Converted at 1.13 dollars per euro, the 2025 average used across this atlas.', confidence: 'official', source: { name: 'Federal Reserve, statement of 9 December 2026', url: 'https://www.federalreserve.gov/newsevents/pressreleases/monetary20261209a.htm' } },
] },
{ title: 'Spending', stats: [
{ ...shared['Military spending'], note: 'The largest military budget in the world.' },
{ ...shared['Education spending'], note: 'Public spending on schools and universities.' },
{ ...shared['Health spending'], note: 'Public and private together, the highest share of any large economy.' },
] },
{ title: 'Industry & trade', stats: [], bars: [
{ title: 'What it makes', pie: true, year: '2025', confidence: 'computed', source: { name: 'Bureau of Economic Analysis, GDP by industry (June 2026), via Economy Insights', url: 'https://www.economyinsights.com/p/the-industries-that-add-the-most-value-to-the-us-economy' }, note: 'Shares of GDP. Farming, mining and other goods is what remains of the goods industries after factories and building. The last group holds health, professional, financial and other services.', segments: [
{ label: 'Farming & mining', value: 2.1, color: '#6f7a5a' },
{ label: 'Manufacturing', value: 9.4, color: '#8c3b2e' },
{ label: 'Construction', value: 4.4, color: '#a8a27a' },
{ label: 'Trade', value: 12.4, color: '#c98b3a' },
{ label: 'Government', value: 11.2, color: '#4f6b7a' },
{ label: 'Property & renting', value: 13.8, color: '#9a7f6a' },
{ label: 'Other services', value: 46.7, color: '#d8cdb0' },
] },
{ title: 'What it exports', pie: true, year: '2025', confidence: 'computed', source: { name: 'US Census Bureau and BEA, international trade in goods and services, annual 2025', url: 'https://www.census.gov/foreign-trade/Press-Release/ft900/final_2025.pdf' }, note: 'Goods only ($2.18 trillion), by broad use. Services such as finance, software licences and travel are also a large export. Industrial supplies include oil, gas, chemicals and metals.', segments: [
{ label: 'Industrial supplies & fuels', value: 36.0, color: '#8c3b2e' },
{ label: 'Machines & equipment', value: 32.7, color: '#4f6b7a' },
{ label: 'Consumer goods', value: 12.3, color: '#c98b3a' },
{ label: 'Vehicles & parts', value: 7.4, color: '#a8a27a' },
{ label: 'Food & drink', value: 7.4, color: '#6f7a5a' },
{ label: 'Other goods', value: 4.2, color: '#d8cdb0' },
] },
] },
{ title: 'Energy', stats: [
{ label: 'Power produced', indicator: 'power', value: '4,391 TWh', year: '2024', note: 'Electricity generated. Second only to China.', confidence: 'official', source: { name: 'Our World in Data energy dataset (Ember, Energy Institute)', url: 'https://github.com/owid/energy-data' } },
{ label: 'Power per capita', indicator: 'powerPerPerson', value: '12,710 kWh', year: '2024', note: 'Electricity generated divided by residents.', confidence: 'computed', source: { name: 'Our World in Data energy dataset (Ember, Energy Institute)', url: 'https://github.com/owid/energy-data' } },
{ label: 'Renewable electricity', indicator: 'renewableShare', value: '24.1%', year: '2024', note: 'Mostly wind, solar and hydro.', confidence: 'official', source: { name: 'Our World in Data energy dataset (Ember, Energy Institute)', url: 'https://github.com/owid/energy-data' } },
{ label: 'Energy use per capita', indicator: 'energyPerPerson', value: '74,020 kWh', year: '2024', note: 'All primary energy (power, heating, transport and industry), divided by residents.', confidence: 'computed', source: { name: 'Our World in Data: primary energy use per person (Energy Institute, EIA)', url: 'https://ourworldindata.org/grapher/energy-mix?metric=per_capita&source=total' } },
shared['CO2 per capita'],
{ label: 'Top power source', value: 'Gas, 42.6%', year: '2024', note: 'Nuclear is next with 17.8% and coal with 14.9%.', confidence: 'official', source: { name: 'Our World in Data energy dataset (Ember, Energy Institute)', url: 'https://github.com/owid/energy-data' } },
{ label: 'Nuclear reactors', value: '94 operating', year: '2026', note: 'At 54 plants in 28 states, as of March 2026: the largest fleet in the world.', confidence: 'official', source: { name: 'US Energy Information Administration: nuclear power plants in the United States', url: 'https://www.eia.gov/tools/faqs/faq.php?id=207&t=3' } },
{ label: 'Power imports', value: '0.3% of demand', year: '2024', note: 'Net imports of 13.8 TWh, mainly from Canada.', confidence: 'computed', source: { name: 'Our World in Data energy dataset (Ember, Energy Institute)', url: 'https://github.com/owid/energy-data' } },
], bars: [
{ title: 'Where power comes from', pie: true, year: '2024', confidence: 'official', source: { name: 'Our World in Data energy dataset (Ember, Energy Institute)', url: 'https://github.com/owid/energy-data' }, note: 'Share of electricity generated, by source.', segments: [
{ label: 'Gas', value: 42.6, color: POWER.gas },
{ label: 'Nuclear', value: 17.8, color: POWER.nuclear },
{ label: 'Coal', value: 14.9, color: POWER.coal },
{ label: 'Wind', value: 10.3, color: POWER.wind },
{ label: 'Solar', value: 6.9, color: POWER.solar },
{ label: 'Hydro', value: 5.4, color: POWER.hydro },
{ label: 'Bioenergy', value: 1.1, color: POWER.bio },
{ label: 'Oil', value: 0.7, color: POWER.oil },
{ label: 'Other', value: 0.3, color: POWER.other },
] },
] },
{ title: 'Great companies', companies: [
{ name: 'Amazon', initials: 'AM', color: '#c77c1f', sector: 'Online retail and cloud computing', figure: '€634.4 bn', figureLabel: 'revenue 2025', detail: 'Online shop, delivery network and the largest cloud provider', note: 'Revenue $716.9 billion; net profit $77.7 billion. Converted at 1.13 dollars per euro, the 2025 average used across this atlas.', confidence: 'computed', source: { name: 'Wikipedia: Amazon, from its 2025 annual report', url: 'https://en.wikipedia.org/wiki/Amazon_(company)' }, sourceName: 'Wikipedia: Amazon, from its 2025 annual report' },
{ name: 'Walmart', initials: 'WM', color: '#0064b0', sector: 'Supermarkets', figure: '€631.2 bn', figureLabel: 'revenue, year to January 2026', detail: 'The largest private employer in the country', note: 'Revenue $713.2 billion. Converted at 1.13 dollars per euro, the 2025 average used across this atlas.', confidence: 'computed', source: { name: 'Wikipedia: Walmart, from its annual report', url: 'https://en.wikipedia.org/wiki/Walmart' }, sourceName: 'Wikipedia: Walmart, from its annual report' },
{ name: 'Apple', initials: 'AP', color: '#4a4a4a', sector: 'Phones, computers and services', figure: '€423.9 bn', figureLabel: 'revenue, year to September 2026', detail: 'Maker of the iPhone and Mac', note: 'Revenue $479 billion. Converted at 1.13 dollars per euro, the 2025 average used across this atlas.', confidence: 'computed', source: { name: 'Apple fiscal 2026 results, via Shacknews', url: 'https://www.shacknews.com/article/151243/apple-aapl-reports-record-annual-revenue-of-479-billion-during-its-2026-fiscal-year' }, sourceName: 'Apple fiscal 2026 results, via Shacknews' },
{ name: 'UnitedHealth Group', initials: 'UH', color: '#1f4e8c', sector: 'Health insurance and care', figure: '€396.1 bn', figureLabel: 'revenue 2025', detail: 'The largest health insurer', note: 'Revenue $447.6 billion; net profit $12.8 billion. Converted at 1.13 dollars per euro, the 2025 average used across this atlas.', confidence: 'computed', source: { name: 'Wikipedia: UnitedHealth Group, from its 2025 annual report', url: 'https://en.wikipedia.org/wiki/UnitedHealth_Group' }, sourceName: 'Wikipedia: UnitedHealth Group, from its 2025 annual report' },
{ name: 'McKesson', initials: 'MK', color: '#8c3b2e', sector: 'Drug distribution', figure: '€357.0 bn', figureLabel: 'revenue, year to March 2026', detail: 'Delivers medicines to pharmacies and hospitals', note: 'Revenue $403.4 billion, just ahead of Alphabet and CVS Health. Converted at 1.13 dollars per euro, the 2025 average used across this atlas.', confidence: 'computed', source: { name: 'Wikipedia: McKesson Corporation, from its annual report', url: 'https://en.wikipedia.org/wiki/McKesson_Corporation' }, sourceName: 'Wikipedia: McKesson Corporation, from its annual report' },
], shareTitle: 'Their share of the economy', intro: 'How much of the economy the biggest firms account for. Sales are not value added, and much of it is earned abroad.', bars: [
{ title: 'Who makes the business economy', year: '2014', confidence: 'computed', source: { name: 'SBA Office of Advocacy, FAQ about small business 2026', url: 'https://advocacy.sba.gov/wp-content/uploads/2026/02/FINAL_FAQsAboutSmallBusiness_2026_012826.pdf' }, note: 'Share of private non-farm output. The official figure is 43.5% for small firms (fewer than 500 employees), from a study of 2014; the rest is taken as large firms. This limit differs from the EU one.', segments: [
{ label: 'Large firms', value: 56.5, color: '#8c3b2e' },
{ label: 'Small firms', value: 43.5, color: '#6f7a5a' },
] },
], stats: [
{ label: 'Top 5 firms', value: '9% of GDP', year: '2025', note: 'Revenue of Amazon, Walmart, Apple, UnitedHealth and McKesson, €2.44 trillion, divided by 2025 GDP of €27.23 trillion. Company years end between September 2025 and September 2026. Sales are not value added.', confidence: 'computed', source: { name: 'Company results (see each card); GDP from World Bank', url: 'https://data.worldbank.org/indicator/NY.GDP.MKTP.CD' } },
{ label: 'Large firms', value: '57%', year: '2014', note: 'Share of private non-farm output made by firms with 500 or more employees: 100% minus the official 43.5% for small firms. The limit is not the EU one.', confidence: 'computed', source: { name: 'SBA Office of Advocacy, FAQ about small business 2026', url: 'https://advocacy.sba.gov/wp-content/uploads/2026/02/FINAL_FAQsAboutSmallBusiness_2026_012826.pdf' } },
] },
];
