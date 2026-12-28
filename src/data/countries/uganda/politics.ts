import type { Politics } from '../../types';
// Portraits from Wikimedia Commons
import museveni from './portraits/museveni.jpg';
import nabbanja from './portraits/nabbanja.jpg';

export const politics: Politics = {
system: 'Presidential republic',
systemDefinition: 'The President is elected by the people and heads both the state and the government. A Prime Minister leads government business in a one-house Parliament. Traditional kingdoms have cultural roles only.',
headOfState: { title: 'President', name: 'Yoweri Museveni', since: '29 January 1986', portrait: museveni, portraitCredit: 'DFID - UK Department for International Development, CC BY-SA 2.0', bio: 'Born in 1944, he led a rebel war from 1981 and took power in 1986. Term and age limits were later removed. He won a seventh elected term in January 2026 with 71.65%, in a vote the opposition rejected.', wiki: 'https://en.wikipedia.org/wiki/Yoweri_Museveni' },
headOfGovernment: { title: 'Prime Minister', name: 'Robinah Nabbanja', party: 'National Resistance Movement', since: '14 June 2021', portrait: nabbanja, portraitCredit: 'Ssemmanda will, CC0', bio: 'Born in 1969, a former teacher and MP from Kakumiro in the west. She is the first woman to be Prime Minister of Uganda, and was kept in the post in May 2026.', wiki: 'https://en.wikipedia.org/wiki/Robinah_Nabbanja' },
power: { holders: [
{ name: 'President', role: 'Heads state and government', detail: 'Commands the army and appoints ministers and judges. Museveni has held the office for four decades.' },
{ name: 'Army', role: 'A political force', detail: 'Its chief, General Muhoozi Kainerugaba, is the President’s son and is widely seen as a possible successor.' },
{ name: 'National Resistance Movement', role: 'Ruling party', detail: 'Holds a large majority in Parliament and reaches down to village level.' },
{ name: 'Parliament', role: 'Makes the laws', detail: 'One house, with seats reserved for women, the army, youth, workers and people with disabilities. Jacob Oboth is Speaker.' },
{ name: 'Courts', role: 'Judge disputes', detail: 'The Court of Appeal also sits as the Constitutional Court.' },
], source: { name: 'Constitution of Uganda (1995)', url: 'https://en.wikipedia.org/wiki/Constitution_of_Uganda' } },
parliament: { name: 'Parliament', seats: 529, lastElection: 'January 2026', nextElection: 'Due 2031',
source: { name: 'Wikipedia: 2026 Ugandan general election', url: 'https://en.wikipedia.org/wiki/2026_Ugandan_general_election' },
parties: [
{ short: 'UPC', spectrum: -1, name: 'Uganda Peoples Congress', seats: 12, color: '#c8102e', ideology: 'The party of independence leader Obote' },
{ short: 'NUP', spectrum: 0, name: 'National Unity Platform', seats: 49, color: '#d7261e', ideology: 'Bobi Wine’s party, the main opposition' },
{ short: 'FDC', spectrum: 0, name: 'Forum for Democratic Change', seats: 9, color: '#1f75c4', ideology: 'Centrist opposition' },
{ short: 'PFF', spectrum: 0, name: 'People’s Front for Freedom', seats: 2, color: '#5b8c5a', ideology: 'New opposition party of Kizza Besigye’s allies' },
{ short: 'ANT', spectrum: 0, name: 'Alliance for National Transformation', seats: 1, color: '#7b3f99', ideology: 'Centrist opposition led by Mugisha Muntu' },
{ short: 'DP', spectrum: 0, name: 'Democratic Party', seats: 6, color: '#2e8b57', ideology: 'The oldest party, with Catholic roots' },
{ short: 'Ind', spectrum: 0, name: 'Independents', seats: 68, color: '#999999', ideology: 'No party; many lean to the government' },
{ short: 'Army', spectrum: 0, name: 'Army representatives', seats: 10, color: '#556b2f', ideology: 'Reserved seats for the armed forces' },
{ short: 'NRM', spectrum: 1, name: 'National Resistance Movement', seats: 372, color: '#e8b400', ideology: 'Broad ruling party built around Museveni', inGovernment: true },
] },
ideas: [
{ title: 'The succession', text: 'After forty years of one leader, much of politics turns on who comes next and on the rise of his son.' },
{ title: 'A shrinking space', text: 'Opposition figures face arrest and military courts. Kizza Besigye has been held since late 2024 on a treason charge.' },
{ title: 'Oil', text: 'Oil fields near Lake Albert and a pipeline to the Tanzanian coast are meant to change the economy.' },
{ title: 'Jobs for the young', text: 'Most people are young and paid work is scarce.' },
{ title: 'Refugees', text: 'An open-door policy lets refugees work and farm, while aid to support them has been cut.' },
{ title: 'Corruption', text: 'Scandals are frequent and punishment of powerful people is rare.' },
],
laws: [
{ topic: 'Same-sex marriage', status: 'banned', since: '2005', summary: 'Banned by an amendment to the constitution. The 2023 Anti-Homosexuality Act also punishes same-sex acts with up to life in prison, and death in some cases.', confidence: 'official' },
{ topic: 'Abortion', status: 'restricted', summary: 'A crime unless done to save the woman’s life or protect her health. Official guidelines also name cases such as rape and incest.', confidence: 'official' },
{ topic: "Women's rights", status: 'legal', since: '1995', summary: 'The constitution gives women equal rights, and laws ban domestic violence and female genital mutilation. Practice often falls short.', confidence: 'official' },
{ topic: 'Gender self-identification', status: 'banned', summary: 'No law lets people choose their legal gender, though at least one change has been recorded.', confidence: 'estimate' },
{ topic: 'Assisted dying', status: 'banned', summary: 'Euthanasia and helping a suicide are crimes.', confidence: 'estimate' },
{ topic: 'Drug possession', status: 'banned', since: '2024', summary: 'Possession of drugs, cannabis included, is a crime under the 2024 narcotics law.', confidence: 'official' },
{ topic: 'Face coverings', status: 'legal', summary: 'No general ban on religious face veils.', confidence: 'estimate' },
{ topic: 'Citizenship', status: 'restricted', since: '1995', summary: 'Birth alone does not give citizenship: a link through parents, grandparents or a listed native community is needed. Dual citizenship is allowed.', confidence: 'official' },
{ topic: 'Family reunification', status: 'restricted', summary: 'Partners and children of residents can get a dependant’s pass if the resident can support them.', confidence: 'estimate' },
{ topic: 'Death penalty', status: 'legal', summary: 'Still in law for grave crimes, but judges are not forced to impose it and there have been no civilian executions since 1999.', confidence: 'official' },
],
lawSources: [
{ name: 'Constitution of Uganda (1995)', url: 'https://en.wikipedia.org/wiki/Constitution_of_Uganda' },
{ name: 'Wikipedia: LGBT rights in Uganda', url: 'https://en.wikipedia.org/wiki/LGBT_rights_in_Uganda' },
{ name: 'Wikipedia: Abortion in Uganda', url: 'https://en.wikipedia.org/wiki/Abortion_in_Uganda' },
{ name: 'ULII: Narcotic Drugs and Psychotropic Substances (Control) Act 2024', url: 'https://ulii.org/en/akn/ug/act/2024/2/eng@2024-02-23' },
{ name: 'Wikipedia: Capital punishment in Uganda', url: 'https://en.wikipedia.org/wiki/Capital_punishment_in_Uganda' },
],
};
