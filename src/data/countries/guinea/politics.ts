import type { Politics, Leader } from '../../types';
// Portraits from Wikimedia Commons
import doumbouya from './portraits/doumbouya.jpg';
import bahoury from './portraits/bahoury.jpg';

const DOUMBOUYA: Omit<Leader, 'title'> = { name: 'Mamady Doumbouya', since: '5 September 2021', portrait: doumbouya, portraitCredit: 'Ambassade des Etats-Unis Conakry, Guinée, Public domain', bio: 'Born in the Kankan region in 1984, he served in the French Foreign Legion and then led Guinea’s special forces. He seized power in 2021, won the December 2025 election with 87% of the vote and was sworn in as civilian president in January 2026.', wiki: 'https://en.wikipedia.org/wiki/Mamady_Doumbouya' };

export const politics: Politics = {
system: 'Presidential republic',
systemDefinition: 'The President is elected by the people for seven years, renewable once, and appoints the Prime Minister. Parliament has two houses, the National Assembly and a new Senate.',
headOfState: { title: 'President', ...DOUMBOUYA },
headOfGovernment: { title: 'Prime Minister', party: 'No party confirmed', name: 'Amadou Oury Bah', since: '27 February 2024', portrait: bahoury, portraitCredit: 'GdMrjess, CC0', bio: 'Born in Pita in 1958, he grew up partly in exile in Senegal and was a founder of an opposition party. The junta made him Prime Minister in 2024, and he was reappointed in January 2026.', wiki: 'https://en.wikipedia.org/wiki/Bah_Oury' },
power: { holders: [
{ name: 'President', role: 'Head of state', detail: 'Holds the main powers, appoints the government and a third of the Senate.' },
{ name: 'Prime Minister', role: 'Runs the government', detail: 'Appointed by the President.' },
{ name: 'Parliament', role: 'Makes the laws', detail: 'A 147-seat National Assembly and an 87-seat Senate, set up under the 2025 constitution.' },
{ name: 'The army', role: 'Source of the 2021 change of power', detail: 'The military ruled from 2021 to 2026 and the President comes from its ranks.' },
{ name: 'Supreme Court', role: 'Validates elections', detail: 'Confirmed the results of the 2025 and 2026 votes.' },
], source: { name: 'Wikipedia: 2025 Guinean constitutional referendum', url: 'https://en.wikipedia.org/wiki/2025_Guinean_constitutional_referendum' } },
parliament: { name: 'National Assembly', seats: 147, lastElection: 'May 2026', nextElection: 'Due 2031',
source: { name: 'Wikipedia: 2026 Guinean parliamentary election', url: 'https://en.wikipedia.org/wiki/2026_Guinean_parliamentary_election' },
parties: [
{ short: 'GMD', spectrum: 0, name: 'Generation for Modernity and Development', seats: 93, color: '#2f6b5a', ideology: 'The President’s movement', inGovernment: true },
{ short: 'UMP', spectrum: 0, name: 'Union for a Popular Movement', seats: 9, color: '#4f6b7a', ideology: 'Smaller party' },
{ short: 'ND', spectrum: 0, name: 'New Start', seats: 7, color: '#c98b3a', ideology: 'Smaller party' },
{ short: 'RGT', spectrum: 0, name: 'Guinean Rally for Work', seats: 7, color: '#8c3b2e', ideology: 'Smaller party' },
{ short: 'FIDL', spectrum: 0, name: 'Force of the Upright for Democracy and Liberty', seats: 6, color: '#6f7a5a', ideology: 'Smaller party' },
{ short: 'UDD', spectrum: 0, name: 'Union for Democracy and Development', seats: 5, color: '#d9b23d', ideology: 'Smaller party' },
{ short: 'AGN', spectrum: 0, name: 'New Guinea Future', seats: 4, color: '#7a4a2a', ideology: 'Smaller party' },
{ short: 'FAN', spectrum: 0, name: 'Front for the National Alliance', seats: 2, color: '#e86e25', ideology: 'Smaller party' },
{ short: 'FRONDEG', spectrum: 0, name: 'Democratic Front of Guinea', seats: 1, color: '#1f6b3a', ideology: 'Its leader ran for president in 2025' },
{ short: 'Osons', spectrum: 0, name: 'Osons', seats: 1, color: '#6b3fa0', ideology: 'Smaller party' },
{ short: 'Others', spectrum: 0, name: 'Twelve parties with one seat each', seats: 12, color: '#9a7f6a', ideology: 'Various' },
] },
ideas: [
{ title: 'Back to elected rule', text: 'A new constitution in 2025 and votes in 2025 and 2026 ended the formal military transition; sanctions were lifted.' },
{ title: 'A narrowed field', text: 'In March 2026 the government dissolved 40 parties, including the three main opposition ones, and the opposition boycotted the May vote.' },
{ title: 'Simandou', text: 'The giant iron ore project, with its long railway and port, is the government’s great hope for growth.' },
{ title: 'Who gains from mining', text: 'Communities near the mines ask for jobs, roads and cleaner air and water.' },
{ title: 'Power and water', text: 'Blackouts and poor services bring people onto the streets.' },
{ title: 'Justice for 2009', text: 'In 2024 a court convicted former junta leader Moussa Dadis Camara over the 2009 stadium massacre.' },
],
laws: [
{ topic: 'Same-sex marriage', status: 'banned', summary: 'Not recognised, and sex between people of the same sex is a crime under the 2016 Penal Code.', confidence: 'official' },
{ topic: 'Abortion', status: 'restricted', since: '2000', summary: 'Allowed to protect the woman’s life or health, after rape, for serious foetal defects and for minors.', confidence: 'official' },
{ topic: "Women's rights", status: 'restricted', summary: 'The constitution promises equality, but polygamy is allowed by the civil code, child marriage is common and female genital cutting, though banned, affects most women.', confidence: 'official' },
{ topic: 'Gender self-identification', status: 'banned', summary: 'There is no way to change legal sex.', confidence: 'estimate' },
{ topic: 'Assisted dying', status: 'banned', summary: 'No law allows euthanasia or assisted suicide.', confidence: 'estimate' },
{ topic: 'Drug possession', status: 'banned', summary: 'Possessing drugs, cannabis included, is a crime.', confidence: 'estimate' },
{ topic: 'Face coverings', status: 'legal', summary: 'No national ban on religious face veils was found.', confidence: 'estimate' },
{ topic: 'Citizenship', status: 'restricted', summary: 'By descent, or by birth in Guinea to a parent also born there. Naturalisation usually takes five years of residence. Dual nationality is not allowed for Guineans by birth.', confidence: 'official' },
{ topic: 'Family reunification', status: 'legal', summary: 'Spouses and children of residents can generally join them. Rules in practice are little documented.', confidence: 'estimate' },
{ topic: 'Death penalty', status: 'banned', since: '2016', summary: 'Abolished in civil law in 2016 and in military law in 2017.', confidence: 'official' },
],
lawSources: [
{ name: 'Wikipedia: LGBTQ rights in Guinea', url: 'https://en.wikipedia.org/wiki/LGBTQ_rights_in_Guinea' },
{ name: 'Wikipedia: Abortion in Guinea', url: 'https://en.wikipedia.org/wiki/Abortion_in_Guinea' },
{ name: 'Wikipedia: Guinean nationality law', url: 'https://en.wikipedia.org/wiki/Guinean_nationality_law' },
{ name: 'Wikipedia: Capital punishment in Guinea', url: 'https://en.wikipedia.org/wiki/Capital_punishment_in_Guinea' },
],
};
