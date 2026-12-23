import type { Politics } from '../../types';
// Portraits from Wikimedia Commons
import lee from './portraits/lee.jpg';
import han from './portraits/han.jpg';

export const politics: Politics = {
system: 'Presidential republic',
systemDefinition: 'The President is elected by the people for a single five-year term and is head of state and leader of the government. A Prime Minister, approved by the National Assembly, serves as the President’s deputy in running the cabinet. The Assembly has one house.',
headOfState: { title: 'President', name: 'Lee Jae Myung', since: '4 June 2025', portrait: lee, portraitCredit: 'Republic of Korea/플리커 / 대한민국 청와대, CC BY-SA 4.0', bio: 'Born in Andong to a poor family around 1963, he worked in factories as a child and was injured there, then became a lawyer. He was mayor of Seongnam, governor of Gyeonggi and leader of the Democratic Party, and won the snap election of June 2025.', wiki: 'https://en.wikipedia.org/wiki/Lee_Jae_Myung' },
headOfGovernment: { title: 'Prime Minister', name: 'Han Seong-sook', party: 'Democratic Party', since: '1 July 2026', portrait: han, portraitCredit: '대한민국 국회, KOGL Type 1', bio: 'Born in 1967, she was a journalist and then chief executive of the internet company Naver from 2017. She served as minister for small businesses before becoming prime minister. The President remains the leader of the government.', wiki: 'https://en.wikipedia.org/wiki/Han_Seong-sook' },
power: { holders: [
{ name: 'President', role: 'Heads state and government', detail: 'Commands the armed forces, appoints ministers and can veto bills.' },
{ name: 'National Assembly', role: 'Makes the laws', detail: 'Passes the budget, can impeach officials and can override a veto with two thirds.' },
{ name: 'Constitutional Court', role: 'Guards the constitution', detail: 'Decides impeachments; it removed presidents in 2017 and 2025.' },
{ name: 'Prime Minister', role: 'Coordinates the cabinet', detail: 'Appointed by the President with the Assembly’s consent.' },
{ name: 'Large business groups', role: 'Shape the economy', detail: 'Family-led conglomerates such as Samsung, Hyundai, SK and LG carry great weight.' },
], source: { name: 'Constitution of the Republic of Korea', url: 'https://elaw.klri.re.kr/eng_service/lawView.do?hseq=1&lang=ENG' } },
parliament: { name: 'National Assembly', seats: 300, lastElection: 'April 2024', nextElection: 'April 2028',
source: { name: 'Wikipedia: National Assembly (South Korea), current seats', url: 'https://en.wikipedia.org/wiki/National_Assembly_(South_Korea)' },
parties: [
{ short: 'Progressive', spectrum: -3, name: 'Progressive Party', seats: 4, color: '#d6001c', ideology: 'Left: labour and peace with the North' },
{ short: 'Basic Income', spectrum: -2, name: 'Basic Income Party', seats: 1, color: '#00d2c3', ideology: 'Left: a basic income for all' },
{ short: 'Soc Dem', spectrum: -2, name: 'Social Democratic Party', seats: 1, color: '#f58400', ideology: 'Centre-left to left' },
{ short: 'DPK', spectrum: -1, name: 'Democratic Party of Korea', seats: 161, color: '#004ea2', ideology: 'Centre to centre-left: the President’s party', inGovernment: true },
{ short: 'Rebuilding', spectrum: -1, name: 'Rebuilding Korea Party', seats: 12, color: '#0073cf', ideology: 'Centre-left: justice and prosecution reform' },
{ short: 'Ind', spectrum: 0, name: 'Independents', seats: 8, color: '#9e9e9e', ideology: 'No party, including the Speaker' },
{ short: 'Vacant', spectrum: 0, name: 'Vacant seat', seats: 1, color: '#dddddd', ideology: 'Not filled' },
{ short: 'Reform', spectrum: 1, name: 'Reform Party', seats: 3, color: '#ff7920', ideology: 'Centre-right: younger conservatives' },
{ short: 'PPP', spectrum: 2, name: 'People Power Party', seats: 109, color: '#e61e2b', ideology: 'Right: conservative, main opposition' },
] },
ideas: [
{ title: 'After martial law', text: 'President Yoon’s brief declaration of martial law in December 2024 led to his removal and still divides politics.' },
{ title: 'Fewest births', text: 'The birth rate is the lowest in the world, threatening schools, the army and pensions.' },
{ title: 'The chip boom', text: 'Demand for artificial intelligence has lifted growth, raising questions about who shares the gains.' },
{ title: 'North Korea', text: 'Deterring the North’s nuclear arsenal while seeking talks.' },
{ title: 'Between great powers', text: 'Balancing the alliance with the United States against trade with China.' },
{ title: 'Housing', text: 'Home prices in and around Seoul are a constant worry for voters.' },
],
laws: [
{ topic: 'Same-sex marriage', status: 'banned', summary: 'Same-sex marriage and civil unions are not recognised. In 2024 the Supreme Court allowed a same-sex partner to be covered by national health insurance.', confidence: 'official' },
{ topic: 'Abortion', status: 'legal', since: '2021', summary: 'The ban was ruled unconstitutional in 2019 and lapsed in 2021. No new law has set limits.', confidence: 'official' },
{ topic: "Women's rights", status: 'legal', since: '1948', summary: 'The constitution guarantees equality, though the gap between men’s and women’s pay is among the widest in the OECD.', confidence: 'official' },
{ topic: 'Gender self-identification', status: 'restricted', since: '2006', summary: 'Legal gender can be changed only with approval from a court, which weighs medical evidence.', confidence: 'official' },
{ topic: 'Assisted dying', status: 'banned', summary: 'Euthanasia and assisted suicide are crimes. Since 2018 terminally ill patients may refuse life-prolonging treatment.', confidence: 'official' },
{ topic: 'Drug possession', status: 'banned', summary: 'Possession and use are crimes, even for Koreans who use drugs abroad. Some cannabis-based medicines have been allowed since 2018.', confidence: 'official' },
{ topic: 'Face coverings', status: 'legal', summary: 'No national ban on religious face veils.', confidence: 'estimate' },
{ topic: 'Citizenship', status: 'restricted', summary: 'Citizenship passes by descent from a Korean parent, not by birth on Korean soil. Naturalisation usually takes five years of residence.', confidence: 'official' },
{ topic: 'Family reunification', status: 'restricted', summary: 'Spouses and children may join some visa holders, but many temporary workers cannot bring family.', confidence: 'estimate' },
{ topic: 'Death penalty', status: 'restricted', since: '1997', summary: 'Still in law, but no one has been executed since December 1997.', confidence: 'official' },
],
lawSources: [
{ name: 'Constitution of the Republic of Korea', url: 'https://elaw.klri.re.kr/eng_service/lawView.do?hseq=1&lang=ENG' },
{ name: 'Wikipedia: LGBTQ rights in South Korea', url: 'https://en.wikipedia.org/wiki/LGBTQ_rights_in_South_Korea' },
{ name: 'Wikipedia: Abortion in South Korea', url: 'https://en.wikipedia.org/wiki/Abortion_in_South_Korea' },
{ name: 'Wikipedia: Cannabis in South Korea', url: 'https://en.wikipedia.org/wiki/Cannabis_in_South_Korea' },
{ name: 'Wikipedia: Capital punishment in South Korea', url: 'https://en.wikipedia.org/wiki/Capital_punishment_in_South_Korea' },
{ name: 'Wikipedia: South Korean nationality law', url: 'https://en.wikipedia.org/wiki/South_Korean_nationality_law' },
],
};
