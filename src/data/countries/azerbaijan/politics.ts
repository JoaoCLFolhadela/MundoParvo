import type { Politics } from '../../types';
// Portraits from Wikimedia Commons
import aliyev from './portraits/aliyev.jpg';
import asadov from './portraits/asadov.jpg';

const ILHAM = { name: 'Ilham Aliyev', since: '31 October 2003', portrait: aliyev, portraitCredit: 'Press Service of the President of the Republic of Azerbaijan, CC BY 4.0', bio: 'Born in Baku in 1961, he studied international relations in Moscow and was a senior manager of the state oil company. He succeeded his father, Heydar Aliyev, in 2003, and won a fifth term in February 2024. International observers have criticised the fairness of elections.', wiki: 'https://en.wikipedia.org/wiki/Ilham_Aliyev' };
const ASADOV = { name: 'Ali Asadov', since: '8 October 2019', portrait: asadov, portraitCredit: 'Қазақстан премьер-министрі, CC BY 4.0', bio: 'Born in Baku in 1956, he is an economist who sat in parliament in the 1990s. He was an economic aide to the president and deputy head of the presidential office before becoming prime minister.', wiki: 'https://en.wikipedia.org/wiki/Ali_Asadov' };

export const politics: Politics = {
system: 'Presidential republic',
systemDefinition: 'The President is elected by the people for seven years, with no limit on terms, and holds most power. The Prime Minister heads the cabinet under him. Parliament has one chamber.',
headOfState: { title: 'President', ...ILHAM },
headOfGovernment: { title: 'Prime Minister', party: 'New Azerbaijan Party', ...ASADOV },
power: { holders: [
{"name": "President", "role": "Holds most power", "detail": "Directs the government, appoints ministers and can dissolve parliament. There is no limit on terms."},
{"name": "First Vice-President", "role": "Stands next in line", "detail": "An appointed post, held since 2017 by Mehriban Aliyeva, the president’s wife."},
{"name": "Prime Minister", "role": "Runs the cabinet", "detail": "Manages the economy and daily government under the president."},
{"name": "National Assembly", "role": "Passes the laws", "detail": "A single chamber of 125 members, dominated by the ruling party and allies."},
{"name": "Constitutional Court", "role": "Reviews the laws", "detail": "Nine judges who interpret the constitution."},
], source: { name: 'CIA World Factbook: Azerbaijan', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/aj.json' } },
parliament: { name: 'National Assembly (Milli Majlis)', seats: 125, lastElection: 'September 2024', nextElection: 'Due 2029',
source: { name: 'Wikipedia: 2024 Azerbaijani parliamentary election', url: 'https://en.wikipedia.org/wiki/2024_Azerbaijani_parliamentary_election' },
parties: [
{"short": "YAP", "spectrum": 1, "name": "New Azerbaijan Party", "seats": 68, "color": "#1f5aa6", "ideology": "The ruling party, led by the president", "inGovernment": true},
{"short": "VHP", "spectrum": 1, "name": "Civic Solidarity Party", "seats": 3, "color": "#c98b3a", "ideology": "Centre-right, usually backs the government"},
{"short": "ƏHD", "spectrum": 0, "name": "Justice, Law, Democracy Party", "seats": 2, "color": "#8c3b2e", "ideology": "Centre, usually backs the government"},
{"short": "REAL", "spectrum": 0, "name": "Republican Alternative Party", "seats": 1, "color": "#3a8f3a", "ideology": "Liberal reform party"},
{"short": "BQP", "spectrum": 1, "name": "Great Azerbaijan Party", "seats": 1, "color": "#6b3fa0", "ideology": "National, loyal to the state line"},
{"short": "AVP", "spectrum": 1, "name": "Motherland Party", "seats": 1, "color": "#d9b23d", "ideology": "National conservative"},
{"short": "AMİP", "spectrum": 2, "name": "National Independence Party", "seats": 1, "color": "#2eacb2", "ideology": "National conservative"},
{"short": "MCP", "spectrum": 1, "name": "National Front Party", "seats": 1, "color": "#4b6b4b", "ideology": "National, centre-right"},
{"short": "DİP", "spectrum": 0, "name": "Democratic Reforms Party", "seats": 1, "color": "#f26522", "ideology": "Centre reform party"},
{"short": "ADMP", "spectrum": 0, "name": "Democratic Enlightenment Party", "seats": 1, "color": "#d14d8c", "ideology": "Centre"},
{"short": "BAP", "spectrum": 1, "name": "Great Order Party", "seats": 1, "color": "#5aa0d8", "ideology": "Centre-right"},
{"short": "Ind", "spectrum": 0, "name": "Independents", "seats": 44, "color": "#a8a8a8", "ideology": "No party; most are seen as close to the government"},
] },
ideas: [
{"title": "Peace with Armenia", "text": "After decades of conflict over Karabakh, the two governments signed a joint peace declaration in Washington in August 2025."},
{"title": "Karabakh", "text": "Azerbaijan took full control in 2023. Rebuilding and the return of people displaced in the 1990s are priorities; most Armenians left."},
{"title": "Concentrated power", "text": "Rule by one family and one party since the 1990s leaves little room for opponents."},
{"title": "Press and rights", "text": "Arrests of journalists and activists draw international criticism, which the government rejects."},
{"title": "Life after oil", "text": "With oil output falling, the government seeks more gas, green power and other industries."},
{"title": "Between neighbours", "text": "The country balances close ties with Turkey against relations with Russia, Iran and the West."},
],
laws: [
{"topic": "Same-sex marriage", "status": "banned", "summary": "Marriage is between a man and a woman, and same-sex couples have no legal recognition. Same-sex relations have been legal since 2000.", "confidence": "official"},
{"topic": "Abortion", "status": "legal", "summary": "On request up to 12 weeks, and up to 28 weeks on certain grounds.", "confidence": "official"},
{"topic": "Women's rights", "status": "legal", "since": "1995", "summary": "The constitution guarantees equality, and laws address gender equality and domestic violence. Gaps remain in practice.", "confidence": "official"},
{"topic": "Gender self-identification", "status": "banned", "summary": "Legal gender cannot be changed on official documents.", "confidence": "estimate"},
{"topic": "Assisted dying", "status": "banned", "summary": "Euthanasia is a crime.", "confidence": "estimate"},
{"topic": "Drug possession", "status": "restricted", "summary": "Small amounts for own use bring a fine; larger amounts are a crime.", "confidence": "estimate"},
{"topic": "Face coverings", "status": "legal", "summary": "No national ban on religious face veils.", "confidence": "estimate"},
{"topic": "Citizenship", "status": "legal", "summary": "Citizenship by birth on the territory or to citizen parents. Naturalisation needs five years of residence, and dual citizenship is not recognised.", "confidence": "official"},
{"topic": "Family reunification", "status": "legal", "summary": "Close relatives of foreigners with residence may apply for permits.", "confidence": "estimate"},
{"topic": "Death penalty", "status": "banned", "since": "1998", "summary": "Abolished in 1998.", "confidence": "official"},
],
lawSources: [
{"name": "Wikipedia: LGBT rights in Azerbaijan", "url": "https://en.wikipedia.org/wiki/LGBT_rights_in_Azerbaijan"},
{"name": "Wikipedia: Abortion in Azerbaijan", "url": "https://en.wikipedia.org/wiki/Abortion_in_Azerbaijan"},
{"name": "Wikipedia: Capital punishment in Azerbaijan", "url": "https://en.wikipedia.org/wiki/Capital_punishment_in_Azerbaijan"},
{"name": "Wikipedia: Azerbaijani nationality law", "url": "https://en.wikipedia.org/wiki/Azerbaijani_nationality_law"},
{"name": "CIA World Factbook: Azerbaijan", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/aj.json"},
],
};
