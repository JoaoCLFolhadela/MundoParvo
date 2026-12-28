import type { Politics, Leader } from '../../types';
// Portrait from Wikimedia Commons
import alliana from './portraits/alliana.jpg';

const ALLIANA: Omit<Leader, 'title'> = { name: 'Pedro Alliana', since: '6 November 2026', portrait: alliana, portraitCredit: '9364837@N06, Public domain', bio: 'Born in Pilar in 1974, he was governor of Ñeembucú, president of the Chamber of Deputies and of the Colorado Party, then vice president from 2023. He took office when the Senate removed Santiago Peña after the collapse of Ueno Bank.', wiki: 'https://en.wikipedia.org/wiki/Pedro_Alliana' };

export const politics: Politics = {
system: 'Presidential republic',
systemDefinition: 'The President is elected by the people for a single five-year term and is both head of state and head of government. Congress has two houses, the Chamber of Deputies and the Senate.',
headOfState: { title: 'President', ...ALLIANA },
headOfGovernment: { title: 'President', party: 'Colorado Party', ...ALLIANA },
power: { holders: [
{ name: 'President', role: 'Heads state and government', detail: 'Appoints ministers and can veto bills. May never be re-elected.' },
{ name: 'Congress', role: 'Makes the laws', detail: 'Two houses. It can remove a president by impeachment, as it did in 2012 and 2026.' },
{ name: 'Colorado Party', role: 'The dominant party', detail: 'It has governed for most of the time since 1947 and holds majorities in Congress.' },
{ name: 'Supreme Court', role: 'Highest court', detail: 'Nine justices, chosen by the Senate with the President’s agreement.' },
], source: { name: 'Constitution of Paraguay (1992)', url: 'https://www.constituteproject.org/constitution/Paraguay_2011' } },
parliament: { name: 'Chamber of Deputies', seats: 80, lastElection: 'April 2023', nextElection: 'April 2028',
source: { name: 'Wikipedia: Chamber of Deputies of Paraguay', url: 'https://en.wikipedia.org/wiki/Chamber_of_Deputies_of_Paraguay' },
parties: [
{ short: 'PPS', spectrum: -2, name: 'Party for a Country of Solidarity', seats: 1, color: '#6d35ac', ideology: 'Centre-left' },
{ short: 'PEN', spectrum: 0, name: 'National Encounter Party', seats: 1, color: '#e3c800', ideology: 'Centre' },
{ short: 'PPH', spectrum: 0, name: 'Hagamos Party', seats: 1, color: '#00afc0', ideology: 'Centre' },
{ short: 'PLRA', spectrum: 0, name: 'Authentic Radical Liberal Party', seats: 22, color: '#1f4e8c', ideology: 'Centre: liberal, the main opposition' },
{ short: 'CDN', spectrum: 1, name: 'I Believe', seats: 2, color: '#ff7b15', ideology: 'Centre-right' },
{ short: 'PPQ', spectrum: 1, name: 'Beloved Fatherland Party', seats: 1, color: '#6bb8d6', ideology: 'Centre-right' },
{ short: 'ANR', spectrum: 2, name: 'Colorado Party', seats: 48, color: '#cc0000', ideology: 'Right: conservative, the ruling party', inGovernment: true },
{ short: 'PCN', spectrum: 2, name: 'National Crusade Party', seats: 4, color: '#222222', ideology: 'Right-wing populist' },
] },
ideas: [
{ title: 'The Ueno Bank collapse', text: 'The failure of a large digital bank tied to Peña left many customers cut off from their money and brought him down.' },
{ title: 'One-party weight', text: 'The Colorado Party’s long rule shapes jobs, courts and local government.' },
{ title: 'Corruption', text: 'Graft, smuggling and organised crime are lasting complaints.' },
{ title: 'The dams', text: 'What Brazil and Argentina pay for shared power is a constant negotiation.' },
{ title: 'Taiwan', text: 'Paraguay is the only South American state that keeps full ties with Taipei.' },
{ title: 'Land', text: 'Farmland is very unevenly held, and disputes with rural and Indigenous families recur.' },
],
laws: [
{ topic: 'Same-sex marriage', status: 'banned', since: '1992', summary: 'The constitution limits marriage and de facto unions to a man and a woman.', confidence: 'official' },
{ topic: 'Abortion', status: 'restricted', summary: 'A crime except to protect the woman’s life.', confidence: 'official' },
{ topic: "Women's rights", status: 'legal', since: '1992', summary: 'The constitution guarantees equal rights. A 2016 law targets violence against women.', confidence: 'official' },
{ topic: 'Gender self-identification', status: 'banned', summary: 'There is no legal procedure to change the sex on official records.', confidence: 'estimate' },
{ topic: 'Assisted dying', status: 'banned', summary: 'Euthanasia and assisted suicide are crimes.', confidence: 'estimate' },
{ topic: 'Drug possession', status: 'restricted', since: '1988', summary: 'Holding up to 10 g of cannabis for own use is not punished. Trafficking carries heavy penalties.', confidence: 'official' },
{ topic: 'Face coverings', status: 'legal', summary: 'No national ban on religious face veils.', confidence: 'estimate' },
{ topic: 'Citizenship', status: 'legal', since: '1992', summary: 'Almost anyone born in Paraguay is a citizen. Foreigners can naturalise after three years of permanent residence.', confidence: 'official' },
{ topic: 'Family reunification', status: 'legal', summary: 'Spouses, children and parents of residents may apply for residence.', confidence: 'estimate' },
{ topic: 'Death penalty', status: 'banned', since: '1992', summary: 'Abolished by the constitution. The last execution was in 1928.', confidence: 'official' },
],
lawSources: [
{ name: 'Constitution of Paraguay (1992)', url: 'https://www.constituteproject.org/constitution/Paraguay_2011' },
{ name: 'Wikipedia: LGBTQ rights in Paraguay', url: 'https://en.wikipedia.org/wiki/LGBTQ_rights_in_Paraguay' },
{ name: 'Wikipedia: Abortion in Paraguay', url: 'https://en.wikipedia.org/wiki/Abortion_in_Paraguay' },
{ name: 'Wikipedia: Cannabis in Paraguay', url: 'https://en.wikipedia.org/wiki/Cannabis_in_Paraguay' },
{ name: 'Wikipedia: Paraguayan nationality law', url: 'https://en.wikipedia.org/wiki/Paraguayan_nationality_law' },
{ name: 'Wikipedia: Capital punishment in Paraguay', url: 'https://en.wikipedia.org/wiki/Capital_punishment_in_Paraguay' },
],
};
