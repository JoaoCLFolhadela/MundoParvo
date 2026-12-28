import type { Politics, Leader } from '../../types';
// Portraits from Wikimedia Commons
import kagame from './portraits/kagame.jpg';
import nsengiyumva from './portraits/nsengiyumva.jpg';

const KAGAME: Omit<Leader, 'title'> = { name: 'Paul Kagame', since: '22 April 2000', portrait: kagame, portraitCredit: 'Saeima, CC BY-SA 2.0', bio: 'Born in 1957 and raised as a refugee in Uganda, he led the Rwandan Patriotic Front, whose victory ended the 1994 genocide. He was vice-president before becoming president, and was re-elected in July 2024 with over 99% of the vote.', wiki: 'https://en.wikipedia.org/wiki/Paul_Kagame' };

export const politics: Politics = {
system: 'Presidential republic',
systemDefinition: 'The President is elected by the people, leads the state and appoints the Prime Minister and ministers. Parliament has two houses, the Chamber of Deputies and the Senate.',
headOfState: { title: 'President', ...KAGAME },
headOfGovernment: { title: 'Prime Minister', party: 'Not published', name: 'Justin Nsengiyumva', since: '23 July 2025', portrait: nsengiyumva, portraitCredit: 'BTN TV Rwanda, CC BY 4.0', bio: 'An economist, he was deputy governor of the National Bank of Rwanda before the President appointed him to head the government in July 2025.', wiki: 'https://en.wikipedia.org/wiki/Justin_Nsengiyumva' },
power: { holders: [
{ name: 'President', role: 'Leads the country', detail: 'Sets the direction of government, commands the armed forces and appoints the Prime Minister.' },
{ name: 'Rwandan Patriotic Front', role: 'Dominant party', detail: 'In power since 1994, with wide reach through the state and the economy.' },
{ name: 'Prime Minister and cabinet', role: 'Run the government', detail: 'Carry out national plans, with ministries held to public targets.' },
{ name: 'Parliament', role: 'Makes the laws', detail: 'Most parties in it support the government.' },
{ name: 'Rwanda Defence Force', role: 'Security', detail: 'A large political weight, with deployments in several African countries.' },
], source: { name: 'Constitution of Rwanda (2003, revised 2015)', url: 'https://www.constituteproject.org/constitution/Rwanda_2015' } },
parliament: { name: 'Chamber of Deputies', seats: 80, lastElection: 'July 2024', nextElection: 'Expected 2029',
source: { name: 'CIA World Factbook and Wikipedia: Chamber of Deputies (Rwanda)', url: 'https://en.wikipedia.org/wiki/Chamber_of_Deputies_(Rwanda)' },
parties: [
{ short: 'PSD', spectrum: -1, name: 'Social Democratic Party', seats: 5, color: '#c0504d', ideology: 'Centre-left', inGovernment: true },
{ short: 'DGPR', spectrum: -1, name: 'Democratic Green Party', seats: 2, color: '#3d9b35', ideology: 'Green; an opposition voice' },
{ short: 'PSI', spectrum: -1, name: 'PS-Imberakuri', seats: 2, color: '#d9822b', ideology: 'Social democratic' },
{ short: 'RPF', spectrum: 0, name: 'Rwandan Patriotic Front and allies', seats: 37, color: '#1f4e8c', ideology: 'Ruling coalition: national unity and development', inGovernment: true },
{ short: 'PDI', spectrum: 0, name: 'Ideal Democratic Party', seats: 2, color: '#6b3fa0', ideology: 'Centre' },
{ short: 'Res', spectrum: 0, name: 'Reserved seats', seats: 27, color: '#a8a27a', ideology: 'No party label: 24 women, 2 youth and 1 for people with disabilities' },
{ short: 'PL', spectrum: 1, name: 'Liberal Party', seats: 5, color: '#e9b400', ideology: 'Liberal', inGovernment: true },
] },
ideas: [
{ title: 'Unity after genocide', text: 'The state promotes one Rwandan identity and punishes what it calls divisionism.' },
{ title: 'A fast build-up', text: 'National plans aim to turn a farming economy into a middle-income one built on services.' },
{ title: 'Narrow room for dissent', text: 'Rights groups report limits on the press, on opposition figures and on critics abroad.' },
{ title: 'Eastern Congo', text: 'UN experts report that Rwanda backs the M23 rebels; Rwanda denies it and cites armed groups that threaten its border.' },
{ title: 'Land and jobs', text: 'A young and growing population presses on small farms.' },
{ title: 'A global profile', text: 'Peacekeeping, conferences and sport sponsorship give a small country a large voice.' },
],
laws: [
{ topic: 'Same-sex marriage', status: 'banned', since: '2003', summary: 'The constitution recognises marriage between a man and a woman. Same-sex relations themselves are not a crime.', confidence: 'official' },
{ topic: 'Abortion', status: 'restricted', since: '2012', summary: 'Allowed for danger to health, serious defects, rape, incest, forced marriage and for minors. Rules eased in 2019 and 2024.', confidence: 'official' },
{ topic: "Women's rights", status: 'legal', since: '2003', summary: 'The constitution guarantees equality and reserves at least 30% of decision-making posts for women.', confidence: 'official' },
{ topic: 'Gender self-identification', status: 'banned', summary: 'There is no legal process to change the sex on records.', confidence: 'estimate' },
{ topic: 'Assisted dying', status: 'banned', summary: 'Helping someone to die is a crime.', confidence: 'estimate' },
{ topic: 'Drug possession', status: 'banned', since: '2018', summary: 'Using or holding illegal drugs is a criminal offence.', confidence: 'estimate' },
{ topic: 'Face coverings', status: 'legal', summary: 'No national ban on religious face veils.', confidence: 'estimate' },
{ topic: 'Citizenship', status: 'legal', summary: 'Passes from either parent. Dual nationality is allowed, and foreigners may naturalise after living in the country.', confidence: 'official' },
{ topic: 'Family reunification', status: 'legal', summary: 'Foreign residents may bring a spouse and dependants on linked permits.', confidence: 'estimate' },
{ topic: 'Death penalty', status: 'banned', since: '2007', summary: 'Abolished for all crimes.', confidence: 'official' },
],
lawSources: [
{ name: 'Constitution of Rwanda (2003, revised 2015)', url: 'https://www.constituteproject.org/constitution/Rwanda_2015' },
{ name: 'Wikipedia: Abortion in Rwanda', url: 'https://en.wikipedia.org/wiki/Abortion_in_Rwanda' },
{ name: 'Wikipedia: LGBTQ rights in Rwanda', url: 'https://en.wikipedia.org/wiki/LGBTQ_rights_in_Rwanda' },
{ name: 'Wikipedia: Capital punishment in Rwanda', url: 'https://en.wikipedia.org/wiki/Capital_punishment_in_Rwanda' },
],
};
