import type { Politics, Leader } from '../../types';
// Portrait from Wikimedia Commons
import mnangagwa from './portraits/mnangagwa.jpg';

const ED: Omit<Leader, 'title'> = { name: 'Emmerson Mnangagwa', since: '24 November 2017', portrait: mnangagwa, portraitCredit: 'Mqondisi Dube / VOA, Public domain', bio: 'A veteran of the independence war, he served for decades as a minister under Robert Mugabe. He took power in 2017 after the army moved against Mugabe, won elections in 2018 and 2023, and in 2026 had his term extended to 2030.', wiki: 'https://en.wikipedia.org/wiki/Emmerson_Mnangagwa' };

export const politics: Politics = {
system: 'Presidential republic',
systemDefinition: 'The President is both head of state and head of government. Since a change to the constitution in July 2026, Parliament, not the voters, chooses the President, for a term of seven years. Parliament has a National Assembly and a Senate.',
headOfState: { title: 'President', ...ED },
headOfGovernment: { title: 'President', party: 'ZANU-PF', ...ED },
power: { holders: [
{ name: 'President', role: 'Heads state and government', detail: 'Appoints the two vice presidents and the ministers, and commands the armed forces.' },
{ name: 'ZANU-PF', role: 'The ruling party', detail: 'In power since 1980. Its leadership bodies settle the main questions before they reach the state.' },
{ name: 'Army and security services', role: 'Kingmakers', detail: 'The army’s move in 2017 ended Robert Mugabe’s 37 years in power.' },
{ name: 'Parliament', role: 'Makes law, picks the President', detail: 'The ruling party has well over two thirds of the elected seats in the National Assembly.' },
{ name: 'Constitutional Court', role: 'Guards the constitution', detail: 'Has the final word on constitutional and presidential election disputes.' },
{ name: 'Traditional chiefs', role: 'Local authority', detail: 'Hold sway over rural land and custom, and have seats in the Senate.' },
], source: { name: 'Constitution of Zimbabwe, as amended', url: 'https://en.wikipedia.org/wiki/Constitution_of_Zimbabwe' } },
parliament: { name: 'Parliament (both houses)', seats: 370, lastElection: 'August 2023', nextElection: 'By August 2030',
source: { name: 'Wikipedia: Parliament of Zimbabwe, current seats', url: 'https://en.wikipedia.org/wiki/Parliament_of_Zimbabwe' },
parties: [
{ short: 'CCC', spectrum: 0, name: 'Citizens Coalition for Change', seats: 112, color: '#e9b400', ideology: 'Main opposition, now split into factions' },
{ short: 'ZANU-PF', spectrum: -1, name: 'Zimbabwe African National Union – Patriotic Front', seats: 227, color: '#1f7a4d', ideology: 'Nationalist party that led the independence struggle', inGovernment: true },
{ short: 'Chiefs', spectrum: 0, name: 'Traditional chiefs', seats: 15, color: '#6d52ca', ideology: 'Senators chosen by their fellow chiefs' },
{ short: 'Appointed', spectrum: 0, name: 'Senators named by the President', seats: 10, color: '#8a8a8a', ideology: 'Chosen for professional skills' },
{ short: 'Disability', spectrum: 0, name: 'Members for people with disabilities', seats: 2, color: '#3e66a4', ideology: 'Reserved Senate seats' },
{ short: 'Vacant', spectrum: 0, name: 'Vacant seats', seats: 4, color: '#c0c0c0', ideology: 'Not filled' },
] },
ideas: [
{ title: 'A longer term', text: 'The 2026 amendment stretched terms to seven years, moved the next election to 2030 and ended the direct vote for President. Critics went to court and called it a blow to democracy.' },
{ title: 'Who comes next', text: 'Rivalry inside the ruling party over the succession shapes much of politics.' },
{ title: 'Money and prices', text: 'After years of wild inflation, keeping the new ZiG currency stable is a central test.' },
{ title: 'Land', text: 'White-owned farms were seized from 2000; compensation for former owners is still being paid off.' },
{ title: 'Minerals', text: 'The government is pushing to process lithium and other ores at home.' },
{ title: 'Debt', text: 'Clearing old arrears is needed before large new loans can flow.' },
],
laws: [
{ topic: 'Same-sex marriage', status: 'banned', since: '2013', summary: 'The constitution forbids marriage between people of the same sex, and sex between men is a crime.', confidence: 'official' },
{ topic: 'Abortion', status: 'restricted', since: '1977', summary: 'Allowed only to save the woman’s life or health, for serious defects in the foetus, or after rape or incest.', confidence: 'official' },
{ topic: "Women's rights", status: 'legal', since: '2013', summary: 'The constitution guarantees equal rights and overrides custom that conflicts with them. Practice often falls short.', confidence: 'official' },
{ topic: 'Gender self-identification', status: 'banned', summary: 'There is no procedure for changing legal gender by self-declaration.', confidence: 'estimate' },
{ topic: 'Assisted dying', status: 'banned', summary: 'Euthanasia and assisted suicide are crimes.', confidence: 'estimate' },
{ topic: 'Drug possession', status: 'banned', summary: 'Possessing illegal drugs is a crime. Growing cannabis for medicine and research is allowed only under licence.', confidence: 'estimate' },
{ topic: 'Face coverings', status: 'legal', summary: 'No national ban on religious face veils.', confidence: 'estimate' },
{ topic: 'Citizenship', status: 'restricted', since: '2013', summary: 'Passed on by a Zimbabwean parent or grandparent; birth on the soil alone is not enough. Others may register after ten years of residence.', confidence: 'estimate' },
{ topic: 'Family reunification', status: 'restricted', summary: 'Partners and dependants of permit holders may apply for residence, subject to approval.', confidence: 'estimate' },
{ topic: 'Death penalty', status: 'banned', since: '2024', summary: 'Abolished at the end of 2024, though it can be brought back during a state of emergency.', confidence: 'official' },
],
lawSources: [
{ name: 'Wikipedia: Constitution of Zimbabwe', url: 'https://en.wikipedia.org/wiki/Constitution_of_Zimbabwe' },
{ name: 'Wikipedia: Abortion in Zimbabwe', url: 'https://en.wikipedia.org/wiki/Abortion_in_Zimbabwe' },
{ name: 'Wikipedia: LGBT rights in Zimbabwe', url: 'https://en.wikipedia.org/wiki/LGBT_rights_in_Zimbabwe' },
{ name: 'Wikipedia: Capital punishment in Zimbabwe', url: 'https://en.wikipedia.org/wiki/Capital_punishment_in_Zimbabwe' },
{ name: 'Wikipedia: Zimbabwean nationality law', url: 'https://en.wikipedia.org/wiki/Zimbabwean_nationality_law' },
],
};
