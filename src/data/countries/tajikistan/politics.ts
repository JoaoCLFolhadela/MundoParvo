import type { Politics } from '../../types';
// Portraits from Wikimedia Commons
import rahmon from './portraits/rahmon.jpg';
import rasulzoda from './portraits/rasulzoda.jpg';

export const politics: Politics = {
system: 'Presidential republic',
systemDefinition: 'The President is elected by the people, heads the state and in practice directs the government, which a Prime Minister manages day to day. Parliament has two houses, the National Assembly and the Assembly of Representatives.',
headOfState: { title: "President", name: "Emomali Rahmon", since: "16 November 1994", wiki: "https://en.wikipedia.org/wiki/Emomali_Rahmon", bio: "Born in 1952 in Danghara, he ran a collective farm before entering politics. He became head of state in 1992, early in the civil war, and president in 1994. He leads the People’s Democratic Party.", portrait: rahmon, portraitCredit: 'Masato Kanda, CC BY 4.0' },
headOfGovernment: { title: "Prime Minister", party: "People’s Democratic Party", name: "Qohir Rasulzoda", since: "23 November 2013", wiki: "https://en.wikipedia.org/wiki/Qohir_Rasulzoda", bio: "Born in 1961, a hydraulic engineer. He was minister for water resources and then head of Sughd Province before becoming prime minister.", portrait: rasulzoda, portraitCredit: 'Михаил Фролов / Пресс-служба Раиса Республики Татарстан, CC BY 4.0' },
power: { holders: [
{"name": "President", "role": "Heads the state", "detail": "Appoints the government, judges’ candidates and regional chiefs, and holds the lifelong title Leader of the Nation."},
{"name": "Chair of the National Assembly", "role": "Heads the upper house", "detail": "Rustam Emomali, the president’s son and also mayor of Dushanbe, is next in line if the presidency falls vacant."},
{"name": "Government", "role": "Runs daily affairs", "detail": "The prime minister and ministers answer mainly to the president."},
{"name": "Assembly of Representatives", "role": "Passes the laws", "detail": "63 members, dominated by the president’s party."},
{"name": "Security services", "role": "Keep order", "detail": "Police and security committee with wide reach over public life."},
], source: {"name": "CIA World Factbook: Tajikistan", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/central-asia/ti.json"} },
parliament: { name: 'Assembly of Representatives', seats: 63, lastElection: 'March 2025', nextElection: 'Due 2030',
source: {"name": "Wikipedia: 2025 Tajik parliamentary election", "url": "https://en.wikipedia.org/wiki/2025_Tajik_parliamentary_election"},
parties: [
{"short": "CPT", "spectrum": -3, "name": "Communist Party of Tajikistan", "seats": 0, "color": "#8b0000", "ideology": "Communist; lost its seats in 2025"},
{"short": "SPT", "spectrum": -2, "name": "Socialist Party of Tajikistan", "seats": 1, "color": "#d1495b", "ideology": "Left; backs the government"},
{"short": "APT", "spectrum": -1, "name": "Agrarian Party of Tajikistan", "seats": 7, "color": "#4f8a3c", "ideology": "Farming interests; backs the government"},
{"short": "DPT", "spectrum": 0, "name": "Democratic Party of Tajikistan", "seats": 1, "color": "#4f6b9a", "ideology": "Centrist; backs the government"},
{"short": "PDPT", "spectrum": 0, "name": "People’s Democratic Party", "seats": 49, "color": "#b23a2e", "ideology": "The president’s party; state-led, secular and centrist", "inGovernment": true},
{"short": "PERT", "spectrum": 1, "name": "Party of Economic Reforms", "seats": 5, "color": "#d9a23d", "ideology": "Market reforms; backs the government"},
] },
ideas: [
{"title": "One man at the top", "text": "Rahmon has led the country since 1992, and referendums have removed any limit on his terms."},
{"title": "Succession", "text": "Many expect his son to follow him."},
{"title": "No real opposition", "text": "The Islamic Renaissance Party was banned as terrorist in 2015 and many critics are jailed or abroad."},
{"title": "Work abroad", "text": "Money from migrants in Russia keeps many families going, which ties the country to Moscow."},
{"title": "Power from water", "text": "The giant Rogun dam is meant to end winter shortages and sell electricity abroad."},
{"title": "Borders", "text": "The Afghan frontier worries the government; a border treaty with Kyrgyzstan in 2025 ended deadly disputes."},
],
laws: [
{"topic": "Same-sex marriage", "status": "banned", "summary": "Marriage is defined as between a man and a woman. Sex between men has been legal since 1998.", "confidence": "estimate"},
{"topic": "Abortion", "status": "legal", "summary": "Available on request in early pregnancy, and later on set medical or social grounds.", "confidence": "estimate"},
{"topic": "Women's rights", "status": "restricted", "summary": "Equal in law, with a 2013 law against domestic violence. In practice women face strong family pressure and weak protection.", "since": "2013", "confidence": "estimate"},
{"topic": "Gender self-identification", "status": "restricted", "summary": "Changing sex on documents needs a medical diagnosis and is very rare.", "confidence": "estimate"},
{"topic": "Assisted dying", "status": "banned", "summary": "Euthanasia is not allowed.", "confidence": "estimate"},
{"topic": "Drug possession", "status": "restricted", "summary": "Holding drugs without a doctor’s order is an offence, and larger amounts are a serious crime.", "confidence": "estimate"},
{"topic": "Face coverings", "status": "restricted", "summary": "A 2024 law bans clothing seen as foreign to national culture, widely applied to the Islamic headscarf and face veil.", "since": "2024", "confidence": "estimate"},
{"topic": "Citizenship", "status": "restricted", "summary": "Passed on mainly by a citizen parent; birth in the country alone is not enough.", "confidence": "official"},
{"topic": "Family reunification", "status": "restricted", "summary": "Foreign relatives of citizens and residents can apply for permits, which are granted at the authorities’ discretion.", "confidence": "estimate"},
{"topic": "Death penalty", "status": "restricted", "summary": "Still in the law for the gravest crimes, but executions have been suspended since 2004.", "since": "2004", "confidence": "official"},
],
lawSources: [
{"name": "Constitution of Tajikistan, via CIA World Factbook", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/central-asia/ti.json"},
{"name": "Wikipedia: LGBT rights in Tajikistan", "url": "https://en.wikipedia.org/wiki/LGBT_rights_in_Tajikistan"},
{"name": "Wikipedia: Capital punishment in Tajikistan", "url": "https://en.wikipedia.org/wiki/Capital_punishment_in_Tajikistan"},
],
};
