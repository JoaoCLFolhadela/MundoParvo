import type { Politics, Leader } from '../../types';
// Portrait from Wikimedia Commons
import marcos from './portraits/marcos.jpg';

const MARCOS: Omit<Leader, 'title'> = { name: 'Ferdinand Marcos Jr.', since: '30 June 2022', portrait: marcos, portraitCredit: 'Office of the President of the Philippines, Public domain', bio: 'Born in 1957, the son of the former ruler Ferdinand Marcos and known as Bongbong. He was governor of Ilocos Norte, a congressman and a senator before winning the 2022 presidential election. A president serves a single six-year term.', wiki: 'https://en.wikipedia.org/wiki/Bongbong_Marcos' };

export const politics: Politics = {
system: 'Presidential republic',
systemDefinition: 'The President is elected by the people for one six-year term and is both head of state and head of government. Congress has two houses, the Senate and the House of Representatives.',
headOfState: { title: 'President', ...MARCOS },
headOfGovernment: { title: 'President', party: 'Partido Federal', ...MARCOS },
power: { holders: [
{ name: 'President', role: 'Heads state and government', detail: 'Appoints the cabinet, commands the armed forces and can veto bills.' },
{ name: 'Vice President', role: 'First in line', detail: 'Elected separately. Tito Sotto took the post in December 2026 after Congress removed Sara Duterte.' },
{ name: 'Senate', role: 'Upper house', detail: '24 senators elected by the whole country. Its president since June 2026 is Sherwin Gatchalian.' },
{ name: 'House of Representatives', role: 'Makes the laws', detail: 'District and party-list members. Speaker Bojie Dy has led it since 2025.' },
{ name: 'Supreme Court', role: 'Guards the constitution', detail: 'A chief justice and 14 associate justices.' },
{ name: 'Political families', role: 'Run many provinces', detail: 'A small number of clans hold many local and national offices.' },
], source: { name: 'Constitution of the Philippines (1987)', url: 'https://www.officialgazette.gov.ph/constitutions/1987-constitution/' } },
parliament: { name: 'House of Representatives', seats: 318, lastElection: 'May 2025', nextElection: 'May 2028',
source: { name: 'Wikipedia: House of Representatives of the Philippines', url: 'https://en.wikipedia.org/wiki/House_of_Representatives_of_the_Philippines' },
parties: [
{ short: 'Liberal', spectrum: -1, name: 'Liberal Party', seats: 6, color: '#e9b400', ideology: 'Centre-left liberal; split between majority and opposition' },
{ short: 'PL', spectrum: 0, name: 'Party-list groups', seats: 64, color: '#9a7f6a', ideology: 'Many small groups of all leanings, some of them in opposition' },
{ short: 'PFP', spectrum: 1, name: 'Partido Federal ng Pilipinas', seats: 52, color: '#c0392b', ideology: 'The President’s party, favouring federalism', inGovernment: true },
{ short: 'Lakas', spectrum: 1, name: 'Lakas–CMD', seats: 75, color: '#2e8b57', ideology: 'Centre-right, the largest party', inGovernment: true },
{ short: 'NUP', spectrum: 1, name: 'National Unity Party', seats: 56, color: '#254aa5', ideology: 'Centre-right', inGovernment: true },
{ short: 'NPC', spectrum: 1, name: 'Nationalist People’s Coalition', seats: 36, color: '#2a9d8f', ideology: 'Centre-right, conservative', inGovernment: true },
{ short: 'NP', spectrum: 1, name: 'Nacionalista Party', seats: 18, color: '#e86e25', ideology: 'Old conservative party', inGovernment: true },
{ short: 'HTL', spectrum: 0, name: 'Hugpong sa Tawong Lungsod', seats: 3, color: '#4b6b4b', ideology: 'Davao party of the Duterte camp' },
{ short: 'PDP', spectrum: 1, name: 'Partido Demokratiko Pilipino', seats: 1, color: '#6b3fa0', ideology: 'The party of former president Rodrigo Duterte' },
{ short: 'Others', spectrum: 0, name: 'Small local parties and independents', seats: 7, color: '#c9b99a', ideology: 'Local parties and members with no party' },
] },
ideas: [
{ title: 'Marcos against Duterte', text: 'The alliance that won in 2022 broke apart, and the feud now shapes national politics.' },
{ title: 'Vice president removed', text: 'Sara Duterte was impeached and removed in December 2026, and Tito Sotto took her place.' },
{ title: 'Flood works scandal', text: 'Claims of money stolen from flood control projects caused public anger and reached Congress.' },
{ title: 'South China Sea', text: 'Clashes with Chinese ships push the country closer to the United States and other partners.' },
{ title: 'Prices and jobs', text: 'Food costs and low pay drive many to work abroad.' },
{ title: 'Drug war', text: 'Former president Duterte was arrested in 2025 and taken to the International Criminal Court over the killings.' },
],
laws: [
{ topic: 'Same-sex marriage', status: 'banned', summary: 'The Family Code defines marriage as between a man and a woman, and there are no civil unions.', confidence: 'official' },
{ topic: 'Abortion', status: 'banned', summary: 'A crime, with no written exceptions.', confidence: 'official' },
{ topic: "Women's rights", status: 'restricted', since: '2009', summary: 'The Magna Carta of Women guarantees equality. Divorce is still not available, except to Muslims; annulment is slow and costly.', confidence: 'official' },
{ topic: 'Gender self-identification', status: 'banned', summary: 'Legal sex cannot be changed to match gender identity.', confidence: 'estimate' },
{ topic: 'Assisted dying', status: 'banned', summary: 'Helping someone to die is a crime.', confidence: 'estimate' },
{ topic: 'Drug possession', status: 'banned', since: '2002', summary: 'Heavily punished: even small amounts can mean many years in prison.', confidence: 'official' },
{ topic: 'Face coverings', status: 'legal', summary: 'No national ban on religious face veils.', confidence: 'estimate' },
{ topic: 'Citizenship', status: 'restricted', summary: 'Passed on by a Filipino parent, not by birth on the soil. Naturalisation usually takes ten years of residence.', confidence: 'official' },
{ topic: 'Family reunification', status: 'legal', summary: 'Foreign spouses and children of citizens can get residence, and work visa holders may bring dependants.', confidence: 'estimate' },
{ topic: 'Death penalty', status: 'banned', since: '2006', summary: 'Abolished by law in 2006.', confidence: 'official' },
],
lawSources: [
{ name: 'Human Rights Watch: World Report 2026, Philippines', url: 'https://www.hrw.org/world-report/2026/country-chapters/philippines' },
{ name: 'Wikipedia: Divorce in the Philippines', url: 'https://en.wikipedia.org/wiki/Divorce_in_the_Philippines' },
{ name: 'Wikipedia: LGBTQ rights in the Philippines', url: 'https://en.wikipedia.org/wiki/LGBTQ_rights_in_the_Philippines' },
{ name: 'Wikipedia: Comprehensive Dangerous Drugs Act of 2002', url: 'https://en.wikipedia.org/wiki/Comprehensive_Dangerous_Drugs_Act_of_2002' },
{ name: 'Wikipedia: Philippine nationality law', url: 'https://en.wikipedia.org/wiki/Philippine_nationality_law' },
{ name: 'Wikipedia: Capital punishment in the Philippines', url: 'https://en.wikipedia.org/wiki/Capital_punishment_in_the_Philippines' },
],
};
