import type { StatSection } from '../../types';
import { shared, sharedCharts } from './shared';

export const economy: StatSection[] = [
{ title: 'Treasury', stats: [
{ ...shared['GDP'], note: "World Bank figure in euros. Money sent home by Somalis abroad is a large part of the economy." },
{ ...shared['GDP per capita'], note: "GDP divided by population. Among the lowest in the world." },
{ ...shared['GDP growth'], note: "Change in output after inflation. Droughts and floods move it sharply." },
{ ...shared['Unemployment'], note: "International measure. Much work is informal or in herding." },
{ ...shared['Inflation'], note: "Consumer prices, annual average." },
{ ...shared['Exports'], note: "Goods and services. Imports are far larger." },
{"label": "Public debt", "value": "No comparable figure", "note": "Most of the old debt was cancelled by late 2023 under an international relief programme. No current figure on a comparable basis was found.", "confidence": "unavailable"},
{ ...shared['Budget balance'], note: "The federal budget leans heavily on foreign grants." },
{"label": "Credit rating", "value": "Not rated", "note": "No grade from Fitch, Moody’s or S&P was found.", "confidence": "estimate", "source": {"name": "Wikipedia: List of countries by credit rating", "url": "https://en.wikipedia.org/wiki/List_of_countries_by_credit_rating"}},
{"label": "Currency", "value": "Somali shilling", "note": "US dollars and mobile money are used for most larger payments. About 610 shillings to the euro (December 2026).", "confidence": "official", "source": {"name": "ExchangeRate.guru: euro to Somali shilling", "url": "https://exchangerate.guru/eur/sos/"}},
] },
{ title: 'Spending', stats: [
{ ...shared['Military spending'], note: "Foreign partners also pay for much of the security effort." },
{"label": "Education spending", "value": "No comparable figure", "note": "No recent figure on a comparable basis.", "confidence": "unavailable"},
{ ...shared['Health spending'], note: "Public and private together, much of it from donors." },
] },
{ title: 'Industry & trade', stats: [], bars: [
{"title": "What it makes", "confidence": "official", "note": "No comparable split by sector was found. Herding is the backbone, with camels, goats, sheep and cattle.", "segments": []},
{"title": "What it exports", "confidence": "official", "note": "No comparable split was found. Live sheep, goats and cattle and gold lead, sold mostly to the Gulf states.", "segments": []},
] },
{ title: 'Energy', stats: [
{ ...shared['Power produced'], note: "Electricity generated, mostly by private local suppliers." },
{ ...shared['Power per capita'], note: "Electricity generated divided by residents. Many homes have no connection." },
{ ...shared['Renewable electricity'], note: "Mainly solar, which is growing." },
{ ...shared['Energy use per capita'], note: "All primary energy counted in these statistics. Wood and charcoal are largely missed." },
shared['CO2 per capita'],
{"label": "Top power source", "value": "Oil, 79.1%", "year": "2024", "note": "Diesel generators. Solar is next, then wind.", "confidence": "official", "source": {"name": "Our World in Data energy dataset (Ember, Energy Institute)", "url": "https://github.com/owid/energy-data"}},
{"label": "Nuclear reactors", "value": "None", "year": "2026", "confidence": "official", "source": {"name": "Wikipedia: Nuclear power by country", "url": "https://en.wikipedia.org/wiki/Nuclear_power_by_country"}},
shared['Power imports'],
], bars: [
{ ...sharedCharts['Where power comes from'], note: 'Share of electricity generated, by source.' },
] },
{ title: 'Great companies', companies: [], shareTitle: 'Their share of the economy', intro: 'Telecom, money transfer and mobile money firms such as Hormuud are among the largest businesses, but none publishes a yearly revenue.', bars: [
{"title": "Who makes the business economy", "confidence": "official", "note": "No official split by firm size was found.", "segments": []},
], stats: [
{"label": "Top 5 firms", "value": "No comparable figure", "note": "The large firms do not publish revenues.", "confidence": "unavailable"},
{"label": "Large firms", "value": "No comparable figure", "note": "No official share of output by firm size was found.", "confidence": "unavailable"},
] },
];
