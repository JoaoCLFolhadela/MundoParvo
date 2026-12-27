import type { Politics } from '../../types';
// Portraits from Wikimedia Commons
import vajiralongkorn from './portraits/vajiralongkorn.jpg';
import anutin from './portraits/anutin.jpg';

export const politics: Politics = {
system: 'Constitutional monarchy',
systemDefinition: 'The King is head of state. The Prime Minister, chosen by the elected House of Representatives, leads the government. The National Assembly has the House and an indirectly chosen Senate.',
headOfState: { title: 'King', name: 'Maha Vajiralongkorn (Rama X)', since: '13 October 2016', portrait: vajiralongkorn, portraitCredit: 'The Public Relations Department (กรมประชาสัมพันธ์), CC BY 3.0 th', bio: 'Born in Bangkok in 1952, he is the tenth king of the Chakri dynasty. He studied in Britain and trained at a military college in Australia, and succeeded his father, King Bhumibol Adulyadej, in 2016.', wiki: 'https://en.wikipedia.org/wiki/Vajiralongkorn' },
headOfGovernment: { title: 'Prime Minister', party: 'Bhumjaithai Party', name: 'Anutin Charnvirakul', since: '7 September 2025', portrait: anutin, portraitCredit: 'Daniel Torok / The White House, Public domain', bio: 'Born in Bangkok in 1966, he headed his family’s building firm before going into politics. He has led Bhumjaithai since 2012, served as health and interior minister, and was chosen again as Prime Minister in March 2026.', wiki: 'https://en.wikipedia.org/wiki/Anutin_Charnvirakul' },
power: { holders: [
{ name: 'King', role: 'Head of state', detail: 'Appoints the Prime Minister and cabinet and signs laws; highly revered and protected by law.' },
{ name: 'Prime Minister and cabinet', role: 'Run the government', detail: 'The cabinet sworn in on 6 April 2026 is a coalition led by Bhumjaithai.' },
{ name: 'National Assembly', role: 'Makes the laws', detail: 'A 500-seat House and a 200-seat Senate, chosen by professional groups in 2024.' },
{ name: 'Constitutional Court', role: 'Guards the constitution', detail: 'Has dissolved parties and removed prime ministers.' },
{ name: 'Armed forces', role: 'Influential institution', detail: 'Took power in coups several times, most recently in 2014.' },
], source: { name: 'Wikipedia: Politics of Thailand', url: 'https://en.wikipedia.org/wiki/Politics_of_Thailand' } },
parliament: { name: 'House of Representatives', seats: 500, lastElection: 'February 2026', nextElection: 'Due by 2030',
source: { name: 'Wikipedia: 2026 Thai general election', url: 'https://en.wikipedia.org/wiki/2026_Thai_general_election' },
parties: [
{ short: 'PP', spectrum: -2, name: 'People’s Party', seats: 120, color: '#f47933', ideology: 'Centre-left: reform, main opposition' },
{ short: 'PT', spectrum: -1, name: 'Pheu Thai Party', seats: 74, color: '#da3731', ideology: 'Populist, linked to the Shinawatra family', inGovernment: true },
{ short: 'PCC', spectrum: 0, name: 'Prachachat Party', seats: 5, color: '#8b5a2b', ideology: 'Based in the Muslim-majority south', inGovernment: true },
{ short: 'BJT', spectrum: 1, name: 'Bhumjaithai Party', seats: 192, color: '#1c2f6b', ideology: 'Conservative and pragmatic; leads the government', inGovernment: true },
{ short: 'KT', spectrum: 1, name: 'Kla Tham Party', seats: 58, color: '#3f8f4f', ideology: 'Conservative, rural' },
{ short: 'DP', spectrum: 1, name: 'Democrat Party', seats: 21, color: '#4aa3df', ideology: 'Thailand’s oldest party, centre-right' },
{ short: 'TRP', spectrum: 1, name: 'Thai Ruam Palang Party', seats: 6, color: '#7a4a9a', ideology: 'Regional, northeast', inGovernment: true },
{ short: 'PPRP', spectrum: 2, name: 'Palang Pracharath Party', seats: 5, color: '#2e5da8', ideology: 'Conservative, formerly army-linked', inGovernment: true },
{ short: 'ECON', spectrum: 1, name: 'Economic Party', seats: 3, color: '#c9a400', ideology: 'Business and economy', inGovernment: true },
{ short: 'PCT', spectrum: 0, name: 'Pheu Chart Thai Party', seats: 2, color: '#b0506a', ideology: 'Small party', inGovernment: true },
{ short: 'UTN', spectrum: 2, name: 'United Thai Nation Party', seats: 2, color: '#20407a', ideology: 'Royalist conservative', inGovernment: true },
{ short: 'TST', spectrum: 0, name: 'Thai Sang Thai Party', seats: 2, color: '#7b68b5', ideology: 'Small centrist party' },
{ short: 'Others', spectrum: 0, name: 'Ten parties with one seat each', seats: 10, color: '#b9b2a0', ideology: 'Small parties' },
] },
ideas: [
{ title: 'A new government', text: 'Bhumjaithai won the February 2026 election by a wide margin and formed a coalition with Pheu Thai.' },
{ title: 'A new constitution', text: 'Voters backed drafting a replacement for the 2017 charter in a February 2026 referendum.' },
{ title: 'Cambodian border', text: 'Armed clashes in 2025 made security and the border a central issue.' },
{ title: 'Slow growth', text: 'High household debt and weak investment hold the economy back.' },
{ title: 'Ageing society', text: 'Deaths outnumber births and the workforce is shrinking.' },
{ title: 'Reform and tradition', text: 'The role of the courts, the army and laws protecting the monarchy divides opinion.' },
],
laws: [
{ topic: 'Same-sex marriage', status: 'legal', since: '2025', summary: 'The Marriage Equality Act gives same-sex couples the same marriage and adoption rights as others.', confidence: 'official' },
{ topic: 'Abortion', status: 'legal', since: '2022', summary: 'On request up to 20 weeks of pregnancy. Later only on set medical or legal grounds.', confidence: 'official' },
{ topic: "Women's rights", status: 'legal', since: '2015', summary: 'The constitution guarantees equality, and a 2015 law bans unfair treatment by sex.', confidence: 'official' },
{ topic: 'Gender self-identification', status: 'banned', summary: 'There is no way to change the legal sex on identity papers.', confidence: 'official' },
{ topic: 'Assisted dying', status: 'banned', summary: 'Euthanasia is not allowed. Since 2007 patients may refuse treatment that only prolongs dying.', confidence: 'official' },
{ topic: 'Drug possession', status: 'restricted', since: '2025', summary: 'Possession of narcotics is a crime, with treatment offered to users. Cannabis was freed in 2022 and limited again to medical use in 2025.', confidence: 'official' },
{ topic: 'Face coverings', status: 'legal', summary: 'No ban on religious veils. Covering the face to hide identity at protests can be restricted.', confidence: 'estimate' },
{ topic: 'Citizenship', status: 'restricted', summary: 'Passed on by a Thai parent; birth in the country alone is not enough. Naturalisation needs five years of residence.', confidence: 'official' },
{ topic: 'Family reunification', status: 'restricted', summary: 'Partners and children of Thais and of some foreign residents can get family visas, with conditions such as income.', confidence: 'estimate' },
{ topic: 'Death penalty', status: 'legal', summary: 'Still in law; the last execution was in 2018.', confidence: 'official' },
],
lawSources: [
{ name: 'Wikipedia: Same-sex marriage in Thailand', url: 'https://en.wikipedia.org/wiki/Same-sex_marriage_in_Thailand' },
{ name: 'Wikipedia: Abortion in Thailand', url: 'https://en.wikipedia.org/wiki/Abortion_in_Thailand' },
{ name: 'Wikipedia: LGBTQ rights in Thailand', url: 'https://en.wikipedia.org/wiki/LGBTQ_rights_in_Thailand' },
{ name: 'Wikipedia: Cannabis in Thailand', url: 'https://en.wikipedia.org/wiki/Cannabis_in_Thailand' },
{ name: 'Wikipedia: Thai nationality law', url: 'https://en.wikipedia.org/wiki/Thai_nationality_law' },
{ name: 'Wikipedia: Capital punishment in Thailand', url: 'https://en.wikipedia.org/wiki/Capital_punishment_in_Thailand' },
],
};
