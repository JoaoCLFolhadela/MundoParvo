import type { Politics } from '../../types';
// Portraits from Wikimedia Commons
import lai from './portraits/lai.jpg';
import cho from './portraits/cho.jpg';

export const politics: Politics = { system: 'Semi-presidential republic', systemDefinition: 'The people elect a President, who appoints a Premier to lead the cabinet, called the Executive Yuan. The Legislative Yuan makes the laws. The state calls itself the Republic of China and governs itself; China claims the territory, and few states recognise it formally.', headOfState: { title: 'President', name: 'Lai Ching-te', since: '20 May 2024', portrait: lai, portraitCredit: '總統府 (Office of the President of Taiwan), CC BY 2.0', bio: 'Born in 1959 near Taipei, he was a kidney doctor before entering politics. He was a lawmaker, mayor of Tainan, Premier and Vice President, and won the presidency in January 2024.', wiki: 'https://en.wikipedia.org/wiki/Lai_Ching-te' }, headOfGovernment: { title: 'Premier', party: 'Democratic Progressive Party', name: 'Cho Jung-tai', since: '20 May 2024', portrait: cho, portraitCredit: '總統府, CC BY 2.0', bio: 'Born in Taipei in 1959, he served as a city councillor, lawmaker and aide in the presidential office. He chaired the Democratic Progressive Party before becoming Premier in 2024.', wiki: 'https://en.wikipedia.org/wiki/Cho_Jung-tai' }, parliament: { name: 'Legislative Yuan', seats: 113, lastElection: 'January 2024', nextElection: 'By January 2028', source: { name: 'Wikipedia: 11th Legislative Yuan', url: 'https://en.wikipedia.org/wiki/11th_Legislative_Yuan' }, parties: [
{ short: 'DPP', spectrum: -1, name: 'Democratic Progressive Party', seats: 51, color: '#1b9431', ideology: 'Centre-left; stresses a separate Taiwanese identity', inGovernment: true },
{ short: 'TPP', spectrum: 0, name: 'Taiwan People’s Party', seats: 8, color: '#28c8c8', ideology: 'Centrist, founded in 2019' },
{ short: 'Ind', spectrum: 1, name: 'Independents', seats: 2, color: '#8a8578', ideology: 'Not in a party; usually vote with the Kuomintang' },
{ short: 'KMT', spectrum: 2, name: 'Kuomintang (Nationalist Party)', seats: 52, color: '#000095', ideology: 'Centre-right; favours closer ties with China' },
] }, power: { holders: [
{ name: 'President', role: 'Head of state', detail: 'Commands the armed forces, directs defence, foreign and China policy, and appoints the Premier.' },
{ name: 'Premier and Executive Yuan', role: 'Run the government', detail: 'The cabinet drafts the budget and most bills, and can ask lawmakers to reconsider a law.' },
{ name: 'Legislative Yuan', role: 'Makes the laws', detail: 'Since 2024 the opposition has held the majority, with power over budgets and laws.' },
{ name: 'Constitutional Court', role: 'Guards the constitution', detail: 'Judges are named by the President and approved by lawmakers, a source of recent deadlock.' },
{ name: 'Mayors of the big cities', role: 'Run the cities', detail: 'Six special municipalities hold most people and are training grounds for national leaders.' },
], source: { name: 'Additional Articles of the Constitution of the Republic of China', url: 'https://law.moj.gov.tw/ENG/LawClass/LawAll.aspx?pcode=A0000002' } }, ideas: [
{ title: 'Relations with China', text: 'China claims Taiwan and has not ruled out force. How to handle it is the deepest divide in politics.' },
{ title: 'A divided government', text: 'The President’s party lacks a majority, so budgets and laws are fought over hard.' },
{ title: 'Recall votes', text: 'In 2025 campaigns to unseat opposition lawmakers all failed at the ballot.' },
{ title: 'Chips', text: 'Taiwan’s grip on advanced chipmaking is seen as both wealth and a shield.' },
{ title: 'Energy', text: 'With nuclear plants shut, the island depends heavily on imported gas and coal.' },
{ title: 'Few babies', text: 'One of the world’s lowest birth rates is ageing the population quickly.' },
], laws: [
{ topic: 'Same-sex marriage', status: 'legal', since: '2019', summary: 'Legal since 2019, after a 2017 Constitutional Court ruling; the first in Asia.', confidence: 'official' },
{ topic: 'Abortion', status: 'restricted', since: '1985', summary: 'Generally available up to 24 weeks under listed grounds. Married women usually need their husband’s consent, and minors a guardian’s.', confidence: 'official' },
{ topic: 'Women\'s rights', status: 'legal', since: '2002', summary: 'The constitution guarantees equality, and a 2002 law bans sex discrimination at work.', confidence: 'official' },
{ topic: 'Gender self-identification', status: 'restricted', summary: 'Changing legal gender generally requires psychiatric diagnoses and surgery, though courts have allowed some exceptions.', confidence: 'official' },
{ topic: 'Assisted dying', status: 'banned', summary: 'Not allowed. Patients may refuse life-sustaining treatment through decisions made in advance.', confidence: 'official' },
{ topic: 'Drug possession', status: 'banned', summary: 'Using or holding illegal drugs, cannabis included, is a crime; users may be sent to treatment.', confidence: 'official' },
{ topic: 'Face coverings', status: 'legal', summary: 'No national ban on religious face veils.', confidence: 'estimate' },
{ topic: 'Citizenship', status: 'restricted', summary: 'Passed on by a parent, not by birth on the soil. Naturalisation usually needs five years of residence.', confidence: 'official' },
{ topic: 'Family reunification', status: 'legal', summary: 'Residents may generally bring a spouse and young children; migrant workers usually may not.', confidence: 'estimate' },
{ topic: 'Death penalty', status: 'legal', summary: 'In use for grave crimes. A 2024 court ruling narrowed it, and an execution followed in January 2025.', confidence: 'official' },
], lawSources: [
{ name: 'Wikipedia: LGBT rights in Taiwan', url: 'https://en.wikipedia.org/wiki/LGBT_rights_in_Taiwan' },
{ name: 'Wikipedia: Abortion in Taiwan', url: 'https://en.wikipedia.org/wiki/Abortion_in_Taiwan' },
{ name: 'Wikipedia: Taiwanese nationality law', url: 'https://en.wikipedia.org/wiki/Taiwanese_nationality_law' },
{ name: 'Wikipedia: Cannabis in Taiwan', url: 'https://en.wikipedia.org/wiki/Cannabis_in_Taiwan' },
{ name: 'Human Rights Watch: Taiwan execution', url: 'https://www.hrw.org/news/2025/02/03/taiwan-executes-first-prisoner-five-years' },
] };
