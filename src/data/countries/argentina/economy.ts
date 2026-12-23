import type { StatSection } from '../../types';
import { POWER_SOURCES } from '../../energy';
import { shared } from './shared';

/** Power source inks, the same as the map's Energy layers */
const POWER = Object.fromEntries(POWER_SOURCES.map((p) => [p.id, p.colour])) as Record<(typeof POWER_SOURCES)[number]['id'], string>;

export const economy: StatSection[] = [
{ title: "Treasury", stats: [
{ ...shared['GDP'], note: "World Bank figure in euros. Very high inflation and exchange rate swings make euro figures move sharply from year to year." },
{ ...shared['GDP per capita'], note: "GDP divided by population, in euros." },
{ ...shared['GDP growth'], note: "Change in output after inflation, a rebound after two years of decline." },
{ ...shared['Unemployment'], note: "International measure. Much work is informal." },
{ ...shared['Inflation'], note: "Latest World Bank annual average, for 2024. Price rises slowed sharply during 2025 and 2026 but remain high." },
{ ...shared['Exports'], note: "Goods and services. Soya products, maize, vehicles and oil lead." },
{ ...shared['Public debt'], note: "Gross general government debt as measured by the IMF. Much of it is in foreign currency, and Argentina is the IMF’s largest borrower." },
{ label: "Budget balance", value: "+0.2% surplus", year: "2025", note: "National public sector on a cash basis, after interest. Before interest the surplus was 1.4% of GDP. Provinces are not included.", confidence: "official", source: { name: "LetraP: 2025 fiscal result announced by the Economy Ministry", url: "https://www.letrap.com.ar/economia/toto-caputo-celebro-el-superavit-fiscal-14-del-pib-2025-y-prometio-mas-ajuste-y-rebaja-impuestos-n5421373" } },
{ label: "Credit rating", value: "B- (S&P)", year: "2026", note: "Well below investment grade. Raised from CCC+ in June 2026; Fitch and Moody’s also raised their ratings in 2026.", confidence: "official", source: { name: "Buenos Aires Times: S&P upgrade", url: "https://batimes.com.ar/news/economy/caputo-cheers-as-s.phtml" } },
{ label: "Currency", value: "Peso", note: "The peso has lost most of its value many times. Many people save in US dollars. Converted at 1,402 pesos per euro, the 2025 average used across this atlas.", confidence: "official", source: { name: "Wikipedia: Argentine peso", url: "https://en.wikipedia.org/wiki/Argentine_peso" } },
] },
{ title: "Spending", stats: [
{ ...shared['Military spending'], note: "Low by world standards." },
{ ...shared['Education spending'], note: "Public spending, mostly run by the provinces. State universities charge no tuition for degrees." },
{ ...shared['Health spending'], note: "Public and private together. Public hospitals are free to use." },
] },
{ title: "Industry & trade", stats: [
], bars: [
{ title: "What it makes", pie: true, year: "2025", confidence: "computed", source: { name: "World Bank (NV.IND.TOTL.ZS): value added by sector", url: "https://data.worldbank.org/indicator/NV.IND.TOTL.ZS?locations=AR" }, note: "Shares of gross value added, rescaled from World Bank shares of GDP. Other industry is mining, oil and gas, energy and building.", segments: [
{ label: "Farming & fishing", value: 6.5, color: "#6f7a5a" },
{ label: "Manufacturing", value: 15.8, color: "#8c3b2e" },
{ label: "Mining, energy & building", value: 10.7, color: "#a8a27a" },
{ label: "Services", value: 67.0, color: "#d8cdb0" },
] },
{ title: "What it exports", pie: true, year: "2025", confidence: "computed", source: { name: "World Bank (TX.VAL.FOOD.ZS.UN): shares of merchandise exports", url: "https://data.worldbank.org/indicator/TX.VAL.FOOD.ZS.UN?locations=AR" }, note: "Goods only; services are left out. Other goods is what the World Bank groups do not cover, such as gold.", segments: [
{ label: "Food & drink", value: 50.1, color: "#6f7a5a" },
{ label: "Manufactured goods", value: 12.6, color: "#4f6b7a" },
{ label: "Oil, gas & fuels", value: 9.1, color: "#8c3b2e" },
{ label: "Ores & metals", value: 0.1, color: "#a8a27a" },
{ label: "Timber & raw farm goods", value: 0.5, color: "#c98b3a" },
{ label: "Other goods", value: 27.6, color: "#d8cdb0" },
] },
] },
{ title: "Energy", stats: [
{ label: "Power produced", indicator: "power", value: "153 TWh", year: "2025", note: "Electricity generated.", confidence: "official", source: { name: "Our World in Data energy dataset (Ember, Energy Institute)", url: "https://github.com/owid/energy-data" } },
{ label: "Power per capita", indicator: "powerPerPerson", value: "3,340 kWh", year: "2025", note: "Electricity generated divided by residents.", confidence: "computed", source: { name: "Our World in Data energy dataset (Ember, Energy Institute)", url: "https://github.com/owid/energy-data" } },
{ label: "Renewable electricity", indicator: "renewableShare", value: "34.6%", year: "2025", note: "Mostly hydro and wind.", confidence: "official", source: { name: "Our World in Data energy dataset (Ember, Energy Institute)", url: "https://github.com/owid/energy-data" } },
{ label: "Energy use per capita", indicator: "energyPerPerson", value: "19,400 kWh", year: "2024", note: "All primary energy (power, heating, transport and industry), divided by residents.", confidence: "computed", source: { name: "Our World in Data: primary energy use per person", url: "https://ourworldindata.org/grapher/energy-mix?metric=per_capita&source=total" } },
shared['CO2 per capita'],
{ label: "Top power source", value: "Gas, 52.7%", year: "2025", note: "Hydro is next with 17.1%, then wind with 12.2%.", confidence: "official", source: { name: "Our World in Data energy dataset (Ember, Energy Institute)", url: "https://github.com/owid/energy-data" } },
{ label: "Nuclear reactors", value: "3 units", year: "2026", note: "Atucha I and II near Buenos Aires and Embalse in Córdoba. Atucha I has been shut for life-extension work since 2024.", confidence: "official", source: { name: "Wikipedia: Atucha Nuclear Power Plant", url: "https://en.wikipedia.org/wiki/Atucha_Nuclear_Power_Plant" } },
{ label: "Power imports", value: "Net importer", year: "2025", note: "Net imports were 9.3 TWh, about 6% of output.", confidence: "computed", source: { name: "Our World in Data energy dataset (Ember, Energy Institute)", url: "https://github.com/owid/energy-data" } },
], bars: [
{ title: "Where power comes from", pie: true, year: "2025", confidence: "official", source: { name: "Our World in Data energy dataset (Ember, Energy Institute)", url: "https://github.com/owid/energy-data" }, note: "Share of electricity generated, by source.", segments: [
{ label: 'Gas', value: 52.7, color: POWER.gas },
{ label: 'Hydro', value: 17.1, color: POWER.hydro },
{ label: 'Wind', value: 12.2, color: POWER.wind },
{ label: 'Nuclear', value: 7.0, color: POWER.nuclear },
{ label: 'Oil', value: 3.9, color: POWER.oil },
{ label: 'Solar', value: 3.4, color: POWER.solar },
{ label: 'Bioenergy', value: 1.9, color: POWER.bio },
{ label: 'Coal', value: 1.8, color: POWER.coal },
] },
] },
{ title: "Great companies", companies: [
{ name: "YPF", initials: "YP", color: "#1f4e8c", sector: "Oil and gas", figure: "€16.3 bn", figureLabel: "revenue 2025", detail: "State-controlled oil company leading the Vaca Muerta shale boom", note: "Revenue 18.4 billion US dollars. Converted at 1.13 US dollars per euro.", confidence: "estimate", source: { name: "Forbes Argentina: Vaca Muerta oil company revenues", url: "https://www.forbesargentina.com/negocios/los-duenos-vaca-muerta-cuanto-facturan-petroleras-mas-grandes-pais-n98950" }, sourceName: "Forbes Argentina" },
{ name: "Banco Nación", initials: "BN", color: "#00736f", sector: "Banking", figure: "€12.1 bn", figureLabel: "sales 2025", detail: "The state-owned national bank, founded in 1891", note: "13.7 billion US dollars as ranked by Mercado. Bank revenue includes interest and is not like sales. Converted at 1.13 US dollars per euro.", confidence: "estimate", source: { name: "Mercado: companies that sell the most, 2025", url: "https://mercado.com.ar/historia-economica/las-empresas-que-mas-venden-2025" }, sourceName: "Mercado" },
{ name: "Mercado Libre", initials: "ML", color: "#c9a400", sector: "Online shopping and payments", figure: "€6.2 bn", figureLabel: "sales 2025", detail: "Online marketplace founded in Buenos Aires, now based in Uruguay", note: "Argentine sales of 7.0 billion US dollars as ranked by Mercado. Converted at 1.13 US dollars per euro.", confidence: "estimate", source: { name: "Mercado: companies that sell the most, 2025", url: "https://mercado.com.ar/historia-economica/las-empresas-que-mas-venden-2025" }, sourceName: "Mercado" },
{ name: "Arcor", initials: "AR", color: "#b23a2e", sector: "Food and sweets", figure: "€2.5 bn", figureLabel: "sales, first nine months of 2025", detail: "Family-owned maker of sweets and food from Córdoba province", note: "Sales of 3.51 trillion pesos in nine months, not a full year. Converted at 1,402 pesos per euro, the 2025 average used across this atlas.", confidence: "estimate", source: { name: "Mundo Empresarial: food companies’ 2025 accounts", url: "https://mundoempresarial.ar/las-alimenticias-cierran-sus-balances-del-2025-en-rojo/" }, sourceName: "Mundo Empresarial" },
{ name: "Vista", initials: "VI", color: "#6b3fa0", sector: "Oil and gas", figure: "€2.1 bn", figureLabel: "revenue 2025", detail: "Fast-growing producer in the Vaca Muerta shale", note: "Revenue 2.4 billion US dollars. Converted at 1.13 US dollars per euro.", confidence: "estimate", source: { name: "Forbes Argentina: Vaca Muerta oil company revenues", url: "https://www.forbesargentina.com/negocios/los-duenos-vaca-muerta-cuanto-facturan-petroleras-mas-grandes-pais-n98950" }, sourceName: "Forbes Argentina" },
], shareTitle: "Their share of the economy", intro: "How much of the economy some of the biggest firms account for. Sales are not value added.", bars: [
{ title: "Who makes the business economy", confidence: "official", note: "No comparable official split by firm size was found.", segments: [
] },
], stats: [
{ label: "Top 5 firms", value: "7% of GDP", year: "2025", note: "Rough figure: YPF, Banco Nación, Mercado Libre, Arcor (nine months scaled to a year) and Vista, about €40 billion, divided by 2025 GDP of €606 billion. Other large firms, such as Pan American Energy, publish no comparable total, so these may not be the true top five.", confidence: "estimate", source: { name: "Mercado: companies that sell the most, 2025", url: "https://mercado.com.ar/historia-economica/las-empresas-que-mas-venden-2025" } },
{ label: "Large firms", value: "No comparable figure", note: "No official share of output by firm size on a comparable basis was found.", confidence: "official", source: { name: "INDEC: national statistics institute", url: "https://www.indec.gob.ar/" } },
] },
];
