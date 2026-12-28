import type { Politics } from '../../types';
// Portraits from Wikimedia Commons
import ibrahim from './portraits/ibrahim.jpg';
import anwar from './portraits/anwar.jpg';

export const politics: Politics = {
system: 'Federal constitutional monarchy',
systemDefinition: 'The King is chosen for five years by the rulers of nine states, in turn. The government is led by a Prime Minister who needs the support of the elected lower house. The states have their own assemblies.',
headOfState: { title: 'King (Yang di-Pertuan Agong)', name: 'Sultan Ibrahim', since: '31 January 2024', portrait: ibrahim, portraitCredit: 'Mikhail Tereshchenko, CC BY 4.0', bio: 'Born in 1958, he has been Sultan of Johor since 2010. He became the 17th Yang di-Pertuan Agong in January 2024 for a five-year term.', wiki: 'https://en.wikipedia.org/wiki/Ibrahim_Iskandar_of_Johor' },
headOfGovernment: { title: 'Prime Minister', party: 'People’s Justice Party', name: 'Anwar Ibrahim', since: '24 November 2022', portrait: anwar, portraitCredit: 'Cabinet Public Relations Office of the Cabinet Secretariat, CC BY 4.0', bio: 'Born in 1947, he was deputy prime minister in the 1990s before being sacked and jailed, and was jailed again in the 2010s. After a royal pardon and years in opposition he became prime minister in 2022.', wiki: 'https://en.wikipedia.org/wiki/Anwar_Ibrahim' },
power: { holders: [
{ name: 'Prime Minister', role: 'Runs the government', detail: 'Also holds the home affairs post since December 2026.' },
{ name: 'Yang di-Pertuan Agong', role: 'Head of state', detail: 'Appoints the Prime Minister, a real choice when no bloc has a clear majority.' },
{ name: 'Conference of Rulers', role: 'Elects the King', detail: 'The hereditary rulers also guard Islam and Malay privileges.' },
{ name: 'Parliament', role: 'Makes the laws', detail: 'An elected Dewan Rakyat and an appointed Senate.' },
{ name: 'State governments', role: 'Run the states', detail: 'Sabah and Sarawak have special rights and growing weight.' },
], source: { name: 'Federal Constitution of Malaysia', url: 'https://en.wikipedia.org/wiki/Constitution_of_Malaysia' } },
parliament: { name: 'Dewan Rakyat', seats: 222, lastElection: 'November 2022', nextElection: 'Due by February 2028',
source: { name: 'Wikipedia: Dewan Rakyat, December 2026', url: 'https://en.wikipedia.org/wiki/Dewan_Rakyat' },
parties: [
{ short: 'DAP', spectrum: -1, name: 'Democratic Action Party', seats: 40, color: '#e2231a', ideology: 'Centre-left, secular; Pakatan Harapan', inGovernment: true },
{ short: 'Amanah', spectrum: -1, name: 'National Trust Party', seats: 8, color: '#f28c28', ideology: 'Moderate Islamic; Pakatan Harapan', inGovernment: true },
{ short: 'PKR', spectrum: -1, name: 'People’s Justice Party', seats: 27, color: '#2bb3e8', ideology: 'Reformist, multi-ethnic; Pakatan Harapan', inGovernment: true },
{ short: 'Warisan', spectrum: 0, name: 'Sabah Heritage Party', seats: 3, color: '#46a0d0', ideology: 'Sabah regional party', inGovernment: true },
{ short: 'GRS', spectrum: 0, name: 'Gabungan Rakyat Sabah', seats: 7, color: '#3b7dd8', ideology: 'Sabah coalition, including UPKO and PBS', inGovernment: true },
{ short: 'GPS', spectrum: 1, name: 'Sarawak Parties Alliance', seats: 23, color: '#c0392b', ideology: 'Sarawak regional coalition', inGovernment: true },
{ short: 'Others', spectrum: 0, name: 'KDM, STAR, PBM and PBRS', seats: 5, color: '#7a8a6a', ideology: 'Small Sabah and Sarawak parties', inGovernment: true },
{ short: 'Ind', spectrum: 0, name: 'Independents', seats: 7, color: '#b8b8b8', ideology: 'Most lend the government support' },
{ short: 'Muda', spectrum: -1, name: 'Malaysian United Democratic Alliance', seats: 1, color: '#444444', ideology: 'Youth-led; backs the government from outside' },
{ short: 'UMNO', spectrum: 1, name: 'United Malays National Organisation', seats: 26, color: '#1c2e6e', ideology: 'Malay nationalist; leads Barisan Nasional' },
{ short: 'MCA', spectrum: 1, name: 'Malaysian Chinese Association', seats: 2, color: '#31579c', ideology: 'Barisan Nasional' },
{ short: 'MIC', spectrum: 1, name: 'Malaysian Indian Congress', seats: 1, color: '#5a78b4', ideology: 'Barisan Nasional' },
{ short: 'Bersatu', spectrum: 2, name: 'Malaysian United Indigenous Party', seats: 19, color: '#d81b60', ideology: 'Malay nationalist, split into two camps' },
{ short: 'Wawasan', spectrum: 2, name: 'National Vision Party', seats: 6, color: '#6b3fa0', ideology: 'Perikatan Nasional; led by the opposition leader' },
{ short: 'PAS', spectrum: 3, name: 'Malaysian Islamic Party', seats: 43, color: '#0a7d3b', ideology: 'Islamist; the largest opposition party' },
] },
ideas: [
{ title: 'A shaken coalition', text: 'In December 2026 Barisan Nasional withdrew its support. The King ordered its ministers to stay in office, while Anwar says he keeps a majority.' },
{ title: 'Race and religion', text: 'Special rights for Malays and natives, and the place of Islam, shape most political contests.' },
{ title: 'Borneo’s share', text: 'Sabah and Sarawak press for more money and self-rule, and their seats decide who governs.' },
{ title: 'Cost of living', text: 'Cutting broad fuel and food subsidies without angering voters is a constant test.' },
{ title: 'Corruption', text: 'The 1MDB scandal brought down a government and sent a former prime minister to prison.' },
{ title: 'Between powers', text: 'Malaysia trades heavily with both China and the United States and avoids taking sides.' },
],
laws: [
{ topic: 'Same-sex marriage', status: 'banned', summary: 'Not recognised, and sex between men is a crime under federal and Islamic law.', confidence: 'official' },
{ topic: 'Abortion', status: 'restricted', since: '1989', summary: 'Allowed only when a doctor judges that the pregnancy endangers the woman’s life or physical or mental health.', confidence: 'official' },
{ topic: "Women's rights", status: 'restricted', since: '2001', summary: 'The constitution bans gender discrimination, but Islamic family law treats Muslim men and women differently in marriage, divorce and inheritance.', confidence: 'official' },
{ topic: 'Gender self-identification', status: 'banned', summary: 'There is no legal change of gender by declaration, and it is effectively closed to Muslims.', confidence: 'official' },
{ topic: 'Assisted dying', status: 'banned', summary: 'Euthanasia and assisted suicide are crimes.', confidence: 'estimate' },
{ topic: 'Drug possession', status: 'banned', summary: 'A crime with prison terms under the Dangerous Drugs Act; users may be sent to treatment.', confidence: 'official' },
{ topic: 'Face coverings', status: 'legal', summary: 'No national ban on religious face veils.', confidence: 'estimate' },
{ topic: 'Citizenship', status: 'restricted', since: '2026', summary: 'Mainly by descent. Since June 2026 mothers as well as fathers pass it to children born abroad. Dual citizenship is not allowed.', confidence: 'official' },
{ topic: 'Family reunification', status: 'restricted', summary: 'Citizens’ spouses and higher-paid foreign professionals can get family passes; most migrant workers cannot bring relatives.', confidence: 'estimate' },
{ topic: 'Death penalty', status: 'legal', summary: 'Still used for murder, drug trafficking and other crimes, but since 2023 judges are no longer obliged to impose it.', confidence: 'official' },
],
lawSources: [
{ name: 'Wikipedia: LGBTQ rights in Malaysia', url: 'https://en.wikipedia.org/wiki/LGBTQ_rights_in_Malaysia' },
{ name: 'Wikipedia: Abortion in Malaysia', url: 'https://en.wikipedia.org/wiki/Abortion_in_Malaysia' },
{ name: 'Malay Mail: citizenship amendment takes effect 1 June', url: 'https://www.malaymail.com/amp/news/malaysia/2026/02/10/citizenship-law-amendment-set-to-take-effect-june-1/208659' },
{ name: 'The Vibes: death penalty review', url: 'https://www.thevibes.com/articles/news/128811/review-abolition-of-death-penalty-for-offences-other-than-murder' },
{ name: 'Wikipedia: Capital punishment in Malaysia', url: 'https://en.wikipedia.org/wiki/Capital_punishment_in_Malaysia' },
],
};
