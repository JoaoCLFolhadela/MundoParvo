import type { Politics } from '../../types';
// Portraits from Wikimedia Commons
import abdullah from './portraits/abdullah.jpg';
import hassan from './portraits/hassan.jpg';

export const politics: Politics = {
system: 'Constitutional monarchy',
systemDefinition: 'The King is head of state with wide powers: he appoints and dismisses the Prime Minister, can dissolve parliament and commands the armed forces. The government needs the confidence of the elected House of Representatives, and laws also pass through a Senate appointed by the King.',
headOfState: { title: 'King', name: 'Abdullah II', since: '7 February 1999', portrait: abdullah, portraitCredit: 'Office of U.S. House Speaker, Public domain', bio: 'Born in Amman in 1962, he trained as a soldier and led the special forces before succeeding his father, King Hussein. The royal family traces its descent from the Prophet Muhammad.', wiki: 'https://en.wikipedia.org/wiki/Abdullah_II_of_Jordan' },
headOfGovernment: { title: 'Prime Minister', party: 'Independent', name: 'Jafar Hassan', since: '15 September 2024', portrait: hassan, portraitCredit: 'رئاسة الوزراء, CC BY 4.0', bio: 'Born in 1968, he joined the foreign service in 1991. He was planning minister, deputy prime minister and head of the King’s office before being asked to form a government.', wiki: 'https://en.wikipedia.org/wiki/Jafar_Hassan' },
power: { holders: [
{ name: 'King', role: 'Heads the state', detail: 'Appoints the government, the Senate and senior judges, and has the last word on defence and foreign policy.' },
{ name: 'Prime Minister', role: 'Runs the government', detail: 'Chosen by the King; does not have to come from the largest party.' },
{ name: 'House of Representatives', role: 'Debates and passes laws', detail: 'Elected every four years. It can bring down the government by a vote of no confidence.' },
{ name: 'Senate', role: 'Second chamber', detail: 'Appointed entirely by the King, with half as many members as the House at most.' },
{ name: 'Armed forces and intelligence', role: 'Guard the state', detail: 'Loyal to the crown, and influential in security matters.' },
], source: { name: 'Constitution of Jordan (1952), via Wikipedia', url: 'https://en.wikipedia.org/wiki/Politics_of_Jordan' } },
parliament: { name: 'House of Representatives', seats: 138, lastElection: 'September 2024', nextElection: 'Due 2028',
source: { name: 'Wikipedia: 2024 Jordanian general election', url: 'https://en.wikipedia.org/wiki/2024_Jordanian_general_election' },
parties: [
{ short: 'Umma', spectrum: 2, name: 'Umma Party (Islamic Action Front)', seats: 31, color: '#2e7d4f', ideology: 'Islamist; the main opposition. It took its new name in 2026' },
{ short: 'Charter', spectrum: 0, name: 'National Charter Party', seats: 21, color: '#dcba6d', ideology: 'Centre, loyal to the monarchy' },
{ short: 'Eradah', spectrum: 0, name: 'Eradah Party', seats: 19, color: '#3a7ca5', ideology: 'Centrist' },
{ short: 'Progress', spectrum: 1, name: 'Progress Party (Taqaddum)', seats: 8, color: '#7a5c99', ideology: 'Centre-right, pro-government' },
{ short: 'NIP', spectrum: 1, name: 'National Islamic Party', seats: 7, color: '#5b8c5a', ideology: 'Moderate Islamic' },
{ short: 'Union', spectrum: 0, name: 'National Union Movement', seats: 5, color: '#b5651d', ideology: 'Centrist' },
{ short: 'Azm', spectrum: 0, name: 'Azm Party', seats: 5, color: '#8c3b2e', ideology: 'Centrist' },
{ short: 'Land', spectrum: 1, name: 'Blessed Land Party', seats: 2, color: '#8a7d3b', ideology: 'Conservative' },
{ short: 'Namaa', spectrum: 0, name: 'Namaa–Labour Alliance', seats: 2, color: '#4f9a94', ideology: 'Centrist alliance' },
{ short: 'Labour', spectrum: -1, name: 'Labour Party', seats: 2, color: '#c0392b', ideology: 'Centre-left' },
{ short: 'Civil', spectrum: -1, name: 'Civil Democratic Party', seats: 1, color: '#e08a2e', ideology: 'Centre-left, secular' },
{ short: 'Youth', spectrum: 0, name: 'Youth Party', seats: 1, color: '#6a8caf', ideology: 'Youth representation' },
{ short: 'Local', spectrum: 0, name: 'Local lists', seats: 34, color: '#9a938a', ideology: 'District lists, often built on family and tribal ties' },
] },
ideas: [
{ title: 'Gaza and the West Bank', text: 'The war next door and fear of Palestinians being pushed into Jordan dominate public debate.' },
{ title: 'Work', text: 'Unemployment, above all among the young, is a constant worry.' },
{ title: 'Water', text: 'One of the driest countries on Earth is looking to desalinate sea water at Aqaba.' },
{ title: 'Political reform', text: 'New rules give parties a growing share of seats, though the King still chooses the government.' },
{ title: 'Islamists', text: 'The Muslim Brotherhood was banned in 2025; its former political wing still sits in parliament.' },
{ title: 'Refugees', text: 'Jordan has sheltered large numbers of Palestinians, Iraqis and Syrians.' },
],
laws: [
{ topic: 'Same-sex marriage', status: 'banned', summary: 'Not recognised.', confidence: 'official' },
{ topic: 'Abortion', status: 'restricted', summary: 'A crime except to protect the woman’s life or health.', confidence: 'official' },
{ topic: "Women's rights", status: 'restricted', summary: 'The constitution does not name sex among its grounds of equality, and family law favours men in marriage, divorce and inheritance. A lenient clause for honour crimes was narrowed in 2017.', confidence: 'estimate' },
{ topic: 'Gender self-identification', status: 'banned', summary: 'People may not change their legal sex by their own declaration.', confidence: 'estimate' },
{ topic: 'Assisted dying', status: 'banned', summary: 'Euthanasia and assisted suicide are not allowed.', confidence: 'estimate' },
{ topic: 'Drug possession', status: 'banned', summary: 'A criminal offence; first-time users may be sent to treatment instead.', confidence: 'estimate' },
{ topic: 'Face coverings', status: 'legal', summary: 'No national ban on face veils.', confidence: 'estimate' },
{ topic: 'Citizenship', status: 'restricted', summary: 'Passed on by a Jordanian father. Jordanian women married to foreigners generally cannot pass it to their children.', confidence: 'official' },
{ topic: 'Family reunification', status: 'restricted', summary: 'Residence for relatives depends on the sponsor’s permit and means.', confidence: 'estimate' },
{ topic: 'Death penalty', status: 'legal', summary: 'In use. Six men were hanged in June 2026, the first executions in nine years.', confidence: 'official' },
],
lawSources: [
{ name: 'Human Rights Watch: executions resumed (June 2026)', url: 'https://www.hrw.org/news/2026/06/23/6-executed-as-jordan-resumes-death-penalty' },
{ name: 'Wikipedia: Abortion in Jordan', url: 'https://en.wikipedia.org/wiki/Abortion_in_Jordan' },
{ name: 'Wikipedia: Women in Jordan', url: 'https://en.wikipedia.org/wiki/Women_in_Jordan' },
{ name: 'Wikipedia: LGBTQ rights in Jordan', url: 'https://en.wikipedia.org/wiki/LGBTQ_rights_in_Jordan' },
{ name: 'Wikipedia: Jordanian nationality law', url: 'https://en.wikipedia.org/wiki/Jordanian_nationality_law' },
],
};
