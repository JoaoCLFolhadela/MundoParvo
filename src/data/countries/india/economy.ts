import type { StatSection } from '../../types';
import { POWER_SOURCES } from '../../energy';
import { shared } from './shared';

/** Power source inks, the same as the map's Energy layers */
const POWER = Object.fromEntries(POWER_SOURCES.map((p) => [p.id, p.colour])) as Record<(typeof POWER_SOURCES)[number]['id'], string>;

export const economy: StatSection[] = [
{ title: 'Treasury', stats: [
{ ...shared["GDP"], note: "World Bank figure in euros. One of the largest economies in the world, but modest per person." },
{ ...shared["GDP per capita"], note: "GDP divided by population, in euros. The south and west are far richer than states such as Bihar." },
{ ...shared["GDP growth"], note: "Change in output after inflation. Among the fastest of the large economies." },
{ ...shared["Unemployment"], note: "International estimate. Much work is informal or on family farms." },
{ ...shared["Inflation"], note: "Consumer prices, 2025 average. Prices rose faster in 2026." },
{ ...shared["Exports"], note: "Goods and services, including a large trade in software and business services." },
{ ...shared["Public debt"], note: "General government debt as measured by the IMF, centre and states together." },
{ label: "Budget balance", value: "−4.4% deficit", year: "2025/26", note: "Central government only, financial year to March 2026. State deficits come on top.", confidence: "official", source: {"name": "Deccan Herald: fiscal deficit target of 4.4% met", "url": "https://www.deccanherald.com/business/economy/government-achieves-fiscal-deficit-target-of-44-for-fy26-4023562"} },
{ label: "Credit rating", value: "BBB (S&P)", year: "2025", note: "Investment grade. Raised from BBB− in August 2025, the first upgrade in 18 years.", confidence: "official", source: {"name": "The National: S&P raises India’s rating", "url": "https://www.thenationalnews.com/business/economy/2025/08/14/sp-raises-indias-credit-rating-to-bbb-in-first-upgrade-for-18-years"} },
{ label: "Currency", value: "Rupee", note: "The rupee sign ₹ was adopted in 2010. The central bank’s key rate was raised to 6% in December 2026. Converted at 98.49 rupees per euro, the 2025 average used across this atlas.", confidence: "official", source: {"name": "Moneylife: RBI raises repo rate to 6%", "url": "https://www.moneylife.in/article/rbi-raises-repo-rate-by-50bps-to-6-percentage-retains-calibrated-tightening-stance/82355.html"} },
] },
{ title: 'Spending', stats: [
{ ...shared["Military spending"], note: "One of the largest defence budgets in the world in total; much goes on pay and pensions." },
{ ...shared["Education spending"], note: "Public spending, shared between the centre and the states." },
{ ...shared["Health spending"], note: "Public and private together. Families pay a large part out of their own pockets." },
] },
{ title: 'Industry & trade', stats: [], bars: [
{ title: 'What it makes', pie: true, year: '2025', confidence: 'computed', source: {"name": "World Bank: value added by sector", "url": "https://data.worldbank.org/indicator/NV.IND.TOTL.ZS?locations=IN"}, note: 'Shares of gross value added, rescaled from World Bank shares of GDP. Other industry is mining, energy and building.', segments: [
{ label: "Farming & fishing", value: 18.2, color: '#6f7a5a' },
{ label: "Manufacturing", value: 14.9, color: '#8c3b2e' },
{ label: "Mining, energy & building", value: 12.9, color: '#a8a27a' },
{ label: "Services", value: 54.0, color: '#d8cdb0' },
] },
{ title: 'What it exports', pie: true, year: '2025', confidence: 'computed', source: {"name": "World Bank: shares of merchandise exports", "url": "https://data.worldbank.org/indicator/TX.VAL.FOOD.ZS.UN?locations=IN"}, note: 'Goods only; services such as software are left out. Manufactured goods include medicines, diamonds and clothing. Fuels are mostly refined oil products.', segments: [
{ label: "Manufactured goods", value: 70.1, color: '#4f6b7a' },
{ label: "Oil, gas & fuels", value: 13.1, color: '#8c3b2e' },
{ label: "Food & drink", value: 11.9, color: '#6f7a5a' },
{ label: "Ores & metals", value: 3.8, color: '#a8a27a' },
{ label: "Timber & raw farm goods", value: 0.9, color: '#c98b3a' },
{ label: "Other goods", value: 0.2, color: '#d8cdb0' },
] },
] },
{ title: 'Energy', stats: [
{ label: "Power produced", indicator: "power", value: "2,037 TWh", year: "2024", note: "Electricity generated.", confidence: "official", source: {"name": "Our World in Data energy dataset (Ember, Energy Institute)", "url": "https://github.com/owid/energy-data"} },
{ label: "Power per capita", indicator: "powerPerPerson", value: "1,404 kWh", year: "2024", note: "Electricity generated divided by residents.", confidence: "computed", source: {"name": "Our World in Data energy dataset (Ember, Energy Institute)", "url": "https://github.com/owid/energy-data"} },
{ label: "Renewable electricity", indicator: "renewableShare", value: "19.8%", year: "2024", note: "Hydro and solar lead. Solar is growing fast.", confidence: "official", source: {"name": "Our World in Data energy dataset (Ember, Energy Institute)", "url": "https://github.com/owid/energy-data"} },
{ label: "Energy use per capita", indicator: "energyPerPerson", value: "7,432 kWh", year: "2024", note: "All primary energy (power, heating, transport and industry), divided by residents.", confidence: "computed", source: {"name": "Our World in Data: primary energy use per person (Energy Institute, EIA)", "url": "https://ourworldindata.org/grapher/energy-mix?metric=per_capita&source=total"} },
shared['CO2 per capita'],
{ label: "Top power source", value: "Coal, 74.5%", year: "2024", note: "Hydro is next with 7.7%, then solar with 7.0%.", confidence: "official", source: {"name": "Our World in Data energy dataset (Ember, Energy Institute)", "url": "https://github.com/owid/energy-data"} },
{ label: "Nuclear reactors", value: "25 reactors", year: "2025", note: "In operation at seven plants in April 2025.", confidence: "estimate", source: {"name": "Wikipedia: Nuclear power in India", "url": "https://en.wikipedia.org/wiki/Nuclear_power_in_India"} },
{ label: "Power imports", value: "Net exporter", year: "2024", note: "Sells more power to neighbours such as Bangladesh and Nepal than it buys, mainly from Bhutan.", confidence: "computed", source: {"name": "Our World in Data energy dataset (Ember, Energy Institute)", "url": "https://github.com/owid/energy-data"} },
], bars: [
{ title: 'Where power comes from', pie: true, year: '2024', confidence: 'official', source: {"name": "Our World in Data energy dataset (Ember, Energy Institute)", "url": "https://github.com/owid/energy-data"}, note: 'Share of electricity generated, by source.', segments: [
{ label: "Coal", value: 74.5, color: POWER.coal },
{ label: "Hydro", value: 7.7, color: POWER.hydro },
{ label: "Solar", value: 7.0, color: POWER.solar },
{ label: "Wind", value: 4.0, color: POWER.wind },
{ label: "Gas", value: 2.8, color: POWER.gas },
{ label: "Nuclear", value: 2.7, color: POWER.nuclear },
{ label: "Bioenergy", value: 1.1, color: POWER.bio },
{ label: "Oil", value: 0.2, color: POWER.oil },
] },
] },
{ title: 'Great companies', companies: [
{ name: "Reliance Industries", initials: "RI", color: "#1f4e8c", sector: "Oil, retail and telecom", figure: "€107 bn", figureLabel: "revenue 2025/26", detail: "India’s largest private company, from refineries to mobile phones", note: "10.57 lakh crore rupees. Year to March 2026. Converted at 98.49 rupees per euro, the 2025 average used across this atlas.", confidence: "computed", source: {"name": "Upstox: companies with the highest revenue in FY26", "url": "https://upstox.com/news/market-news/stocks/reliance-to-sbi-top-10-companies-with-highest-fy-26-revenue/article-194874/"}, sourceName: "Upstox" },
{ name: "Indian Oil", initials: "IO", color: "#e86e25", sector: "Oil refining and fuel", figure: "€87 bn", figureLabel: "revenue 2025/26", detail: "State-controlled refiner and the biggest chain of fuel stations", note: "8.59 lakh crore rupees. Year to March 2026. Converted at 98.49 rupees per euro, the 2025 average used across this atlas.", confidence: "computed", source: {"name": "Upstox: companies with the highest revenue in FY26", "url": "https://upstox.com/news/market-news/stocks/reliance-to-sbi-top-10-companies-with-highest-fy-26-revenue/article-194874/"}, sourceName: "Upstox" },
{ name: "ONGC", initials: "ON", color: "#8c3b2e", sector: "Oil and gas", figure: "€67 bn", figureLabel: "revenue 2025/26", detail: "State-controlled oil and gas producer", note: "6.62 lakh crore rupees, including its refining subsidiaries. Year to March 2026. Converted at 98.49 rupees per euro, the 2025 average used across this atlas.", confidence: "computed", source: {"name": "Upstox: companies with the highest revenue in FY26", "url": "https://upstox.com/news/market-news/stocks/reliance-to-sbi-top-10-companies-with-highest-fy-26-revenue/article-194874/"}, sourceName: "Upstox" },
{ name: "Life Insurance Corporation", initials: "LI", color: "#b89000", sector: "Insurance", figure: "€54 bn", figureLabel: "premium income 2025/26", detail: "State-controlled life insurer", note: "Premiums of 5,35,984 crore rupees only; investment income would add much more. Premiums are not like sales. Year to March 2026. Converted at 98.49 rupees per euro, the 2025 average used across this atlas.", confidence: "computed", source: {"name": "Asianet Newsable: LIC results FY26", "url": "https://newsable.asianetnews.com/amp/business/lics-fy26-profit-jumps-1925-to-rs-57419-cr-declares-dividend-articleshow-eahs0lk"}, sourceName: "Asianet Newsable" },
{ name: "Bharat Petroleum", initials: "BP", color: "#2f7a4d", sector: "Oil refining and fuel", figure: "€53 bn", figureLabel: "revenue 2025/26", detail: "State-controlled refiner and fuel retailer", note: "5.22 lakh crore rupees. Year to March 2026. Converted at 98.49 rupees per euro, the 2025 average used across this atlas.", confidence: "computed", source: {"name": "Upstox: companies with the highest revenue in FY26", "url": "https://upstox.com/news/market-news/stocks/reliance-to-sbi-top-10-companies-with-highest-fy-26-revenue/article-194874/"}, sourceName: "Upstox" },
], shareTitle: 'Their share of the economy', intro: 'How much of the economy the biggest firms account for. Sales are not value added.', bars: [
{ title: 'Who makes the business economy', confidence: 'official', note: 'No comparable official split by firm size was found.', segments: [] },
], stats: [
{ label: "Top 5 firms", value: "11% of GDP", year: "2025/26", note: "Revenue of the five companies above, about €369 billion (premiums only for the insurer), divided by 2025 GDP of €3.46 trillion. Company years end in March 2026. A gold refiner under investigation is left out.", confidence: "computed", source: {"name": "Company revenues (see each card); GDP from World Bank", "url": "https://data.worldbank.org/indicator/NY.GDP.MKTP.CD?locations=IN"} },
{ label: "Large firms", value: "No comparable figure", note: "No official share of output by firm size on a comparable basis was found.", confidence: "official" },
] },
];
