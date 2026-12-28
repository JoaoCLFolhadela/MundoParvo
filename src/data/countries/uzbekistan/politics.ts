import type { Politics } from '../../types';
// Portraits from Wikimedia Commons
import mirziyoyev from './portraits/mirziyoyev.jpg';
import aripov from './portraits/aripov.jpg';

export const politics: Politics = {
system: "Presidential republic",
systemDefinition: "The President is elected by the people and is head of state with wide powers. A Prime Minister leads the government. Parliament, the Oliy Majlis, has two houses.",
headOfState: {"title": "President", "name": "Shavkat Mirziyoyev", "since": "14 December 2016", "portraitCredit": 'Official website of the President of Russia, CC BY 4.0', "bio": "Born in 1957 in the Jizzakh region and trained as an irrigation engineer, he governed Jizzakh and Samarkand and was prime minister from 2003. He became president after Islam Karimov died, and was re-elected in 2021 and 2023.", "wiki": "https://en.wikipedia.org/wiki/Shavkat_Mirziyoyev", "portrait": mirziyoyev},
headOfGovernment: {"title": "Prime Minister", "name": "Abdulla Aripov", "party": "Liberal Democratic Party", "since": "14 December 2016", "portraitCredit": 'tatarstan.ru, CC BY 4.0', "bio": "Born in 1961, an engineer who ran the state communications agency and served as deputy prime minister. Parliament confirmed him again in November 2024.", "wiki": "https://en.wikipedia.org/wiki/Abdulla_Aripov", "portrait": aripov},
power: { holders: [
 {"name": "President", "role": "Head of state", "detail": "Names the government and regional governors, and can dissolve parliament."},
 {"name": "Prime Minister", "role": "Runs the government", "detail": "Proposed by the president and confirmed by the Legislative Chamber."},
 {"name": "Oliy Majlis", "role": "Makes the laws", "detail": "A lower Legislative Chamber and an upper Senate. All parties in it broadly back the president."},
 {"name": "Regional governors", "role": "Run the regions", "detail": "Called hokims; they hold wide local power."},
 {"name": "State Security Service", "role": "Internal security", "detail": "A powerful agency, cut back somewhat since 2018."},
], source: {"name": "Constitution of Uzbekistan (2023)", "url": "https://lex.uz/en/docs/6451070"} },
parliament: { name: 'Legislative Chamber', seats: 150, lastElection: 'October 2024', nextElection: 'Due 2029', source: {"name": "Wikipedia: 2024 Uzbek parliamentary election", "url": "https://en.wikipedia.org/wiki/2024_Uzbek_parliamentary_election"}, parties: [
 {"short": "PDP", "spectrum": -1, "name": "People’s Democratic Party", "seats": 20, "color": "#b23a2e", "ideology": "Centre-left: welfare; heir to the Soviet-era party"},
 {"short": "Adolat", "spectrum": -1, "name": "Justice Social Democratic Party", "seats": 21, "color": "#d9822b", "ideology": "Social democratic"},
 {"short": "Eco", "spectrum": 0, "name": "Ecological Party", "seats": 16, "color": "#3d9b35", "ideology": "Environment"},
 {"short": "UzLiDeP", "spectrum": 1, "name": "Liberal Democratic Party", "seats": 64, "color": "#1f4e8c", "ideology": "Centre-right: business; the president’s party", "inGovernment": true},
 {"short": "MT", "spectrum": 2, "name": "Milliy Tiklanish (National Revival)", "seats": 29, "color": "#00736f", "ideology": "National conservative", "inGovernment": true},
] },
ideas: [
 {"title": "Opening up", "text": "Since 2016 the country has freed its currency, eased travel and courted foreign investors."},
 {"title": "Who holds the power", "text": "A 2023 constitution reset the presidential term count, allowing Mirziyoyev to stay longer."},
 {"title": "Selling state firms", "text": "The government plans to sell shares in large state companies, including the airline."},
 {"title": "Water", "text": "Cotton, farms and a growing population compete for river water."},
 {"title": "Work abroad", "text": "Millions depend on money sent home, much of it from Russia."},
 {"title": "Rights", "text": "Independent parties and critics still face tight limits."},
],
laws: [
 {"topic": "Same-sex marriage", "status": "banned", "summary": "Not recognised. Sex between men is still a crime, with up to three years in prison.", "confidence": "official"},
 {"topic": "Abortion", "status": "legal", "summary": "Available on request in the first 12 weeks, and later on medical grounds.", "confidence": "estimate"},
 {"topic": "Women's rights", "status": "restricted", "since": "2023", "summary": "The law guarantees equality and domestic violence became a specific offence in 2023, but gaps remain in practice.", "confidence": "estimate"},
 {"topic": "Gender self-identification", "status": "banned", "summary": "There is no procedure for legal gender change by self-declaration.", "confidence": "estimate"},
 {"topic": "Assisted dying", "status": "banned", "summary": "Euthanasia is forbidden by the health law.", "confidence": "estimate"},
 {"topic": "Drug possession", "status": "banned", "summary": "Possessing drugs is an offence, with prison for larger amounts.", "confidence": "estimate"},
 {"topic": "Face coverings", "status": "restricted", "since": "2023", "summary": "Coverings that prevent identification are banned in public places.", "confidence": "official"},
 {"topic": "Citizenship", "status": "restricted", "since": "2020", "summary": "Mainly by descent. Naturalisation usually needs years of residence, the language and giving up other citizenships.", "confidence": "estimate"},
 {"topic": "Family reunification", "status": "restricted", "summary": "Close relatives of citizens can get residence permits; rules for foreigners’ families are narrow.", "confidence": "estimate"},
 {"topic": "Death penalty", "status": "banned", "since": "2008", "summary": "Abolished in 2008.", "confidence": "official"},
],
lawSources: [
 {"name": "Wikipedia: LGBTQ rights in Uzbekistan", "url": "https://en.wikipedia.org/wiki/LGBTQ_rights_in_Uzbekistan"},
 {"name": "Wikipedia: Burqa by country", "url": "https://en.wikipedia.org/wiki/Burqa_by_country"},
 {"name": "Wikipedia: Abortion in Uzbekistan", "url": "https://en.wikipedia.org/wiki/Abortion_in_Uzbekistan"},
 {"name": "Wikipedia: Capital punishment in Uzbekistan", "url": "https://en.wikipedia.org/wiki/Capital_punishment_in_Uzbekistan"},
 {"name": "Wikipedia: Uzbek nationality law", "url": "https://en.wikipedia.org/wiki/Uzbek_nationality_law"},
],
};
