import type { Politics, Leader } from '../../types';
// Portraits from Wikimedia Commons
import khachaturyan from './portraits/khachaturyan.jpg';
import pashinyan from './portraits/pashinyan.jpg';

const PRESIDENT: Leader = { title: 'President', name: 'Vahagn Khachaturyan', since: '13 March 2022', portrait: khachaturyan, portraitCredit: 'Press service of the President of Armenia, CC BY-SA 3.0', bio: 'Born in Sisian in 1959, he is an economist who was mayor of Yerevan from 1992 to 1996 and later an MP. He was minister of high-tech industry before parliament elected him president.', wiki: 'https://en.wikipedia.org/wiki/Vahagn_Khachaturyan' };

export const politics: Politics = {
system: 'Parliamentary republic',
systemDefinition: 'Voters elect the National Assembly, whose majority chooses the prime minister, who runs the government. The assembly also elects the president, whose role is largely ceremonial.',
headOfState: PRESIDENT,
headOfGovernment: { title: 'Prime Minister', party: 'Civil Contract', name: 'Nikol Pashinyan', since: '8 May 2018', portrait: pashinyan, portraitCredit: 'Stenbocki maja, CC BY 4.0', bio: 'Born in Ijevan in 1975, he was a journalist and newspaper editor and was jailed after the 2008 protests. He led the 2018 protest movement that brought him to power, and was returned in 2026.', wiki: 'https://en.wikipedia.org/wiki/Nikol_Pashinyan' },
power: { holders: [
{ name: 'Prime Minister', role: 'Runs the government', detail: 'Sets policy and commands the armed forces in war.' },
{ name: 'National Assembly', role: 'Makes the laws', detail: 'One chamber, which chooses the prime minister and the president.' },
{ name: 'President', role: 'Head of state', detail: 'Signs laws and can refer them to the Constitutional Court.' },
{ name: 'Constitutional Court', role: 'Guards the constitution', detail: 'Nine judges.' },
{ name: 'Armenian Apostolic Church', role: 'National church', detail: 'Led by the Catholicos at Etchmiadzin, with wide social influence. Its leadership has been in open conflict with the government.' },
], source: { name: 'Constitution of Armenia', url: 'https://www.president.am/en/constitution-2015/' } },
parliament: { name: 'National Assembly', seats: 105, lastElection: 'June 2026', nextElection: 'Due 2031',
source: { name: 'Wikipedia: 2026 Armenian parliamentary election', url: 'https://en.wikipedia.org/wiki/2026_Armenian_parliamentary_election' },
parties: [
{ short: 'CC', spectrum: 0, name: 'Civil Contract', seats: 64, color: '#1f7a8c', ideology: 'Centre: reform, peace with neighbours and closer ties with the EU', inGovernment: true },
{ short: 'SA', spectrum: 1, name: 'Strong Armenia', seats: 29, color: '#c0392b', ideology: 'Opposition alliance led by businessman Samvel Karapetyan, favouring close ties with Russia' },
{ short: 'AA', spectrum: 2, name: 'Armenia Alliance', seats: 12, color: '#2c3e70', ideology: 'Nationalist opposition led by former president Robert Kocharyan' },
{ short: 'PAP', spectrum: 1, name: 'Prosperous Armenia', seats: 0, color: '#d9a21b', ideology: 'Conservative; just short of the 4% needed for seats in 2026' },
] },
ideas: [
{ title: 'Peace with Azerbaijan', text: 'The two governments agreed a draft peace treaty in 2025. Signing it and settling the border are still pending, and Armenians are divided over the terms.' },
{ title: 'Nagorno-Karabakh', text: 'More than 100,000 Armenians left the region for Armenia in 2023. Their homes, rights and future remain disputed.' },
{ title: 'East or West', text: 'Armenia is moving closer to the EU while still depending on Russia for trade and gas, and it has frozen its part in the Russian-led military alliance.' },
{ title: 'Constitution', text: 'A new constitution is under debate. Azerbaijan objects to wording in the current one, and any change needs a referendum.' },
{ title: 'Open borders', text: 'Reopening the frontier with Turkey and new transport routes through the south are central questions.' },
{ title: 'State and church', text: 'The government and the leadership of the Apostolic Church have clashed openly.' },
],
laws: [
{ topic: 'Same-sex marriage', status: 'banned', since: '2015', summary: 'The constitution defines marriage as between a woman and a man. There are no civil unions.', confidence: 'official' },
{ topic: 'Abortion', status: 'legal', summary: 'On request up to 12 weeks, after counselling and a three-day wait; to 22 weeks on medical or social grounds. Choosing by the sex of the child is banned.', confidence: 'official' },
{ topic: "Women's rights", status: 'legal', since: '1995', summary: 'The constitution guarantees equality. A domestic violence law was passed in 2017, and party lists must include both sexes.', confidence: 'official' },
{ topic: 'Gender self-identification', status: 'banned', summary: 'There is no procedure for legally changing the sex on documents.', confidence: 'estimate' },
{ topic: 'Assisted dying', status: 'banned', summary: 'Euthanasia and assisted suicide are not allowed.', confidence: 'estimate' },
{ topic: 'Drug possession', status: 'restricted', summary: 'Cannabis and other drugs are illegal. Small amounts for own use are mainly met with fines; larger amounts are a crime.', confidence: 'estimate' },
{ topic: 'Face coverings', status: 'legal', summary: 'No ban on religious face veils.', confidence: 'estimate' },
{ topic: 'Citizenship', status: 'legal', summary: 'Passed on by Armenian parents. Naturalisation usually takes three years of residence, with easier rules for ethnic Armenians. Dual citizenship is allowed.', confidence: 'official' },
{ topic: 'Family reunification', status: 'legal', summary: 'Close relatives of citizens and of legal residents can apply for residence permits.', confidence: 'estimate' },
{ topic: 'Death penalty', status: 'banned', since: '2003', summary: 'Abolished for all crimes and banned by the constitution.', confidence: 'official' },
],
lawSources: [
{ name: 'Constitution of Armenia', url: 'https://www.president.am/en/constitution-2015/' },
{ name: 'Wikipedia: LGBT rights in Armenia', url: 'https://en.wikipedia.org/wiki/LGBT_rights_in_Armenia' },
{ name: 'Wikipedia: Abortion in Armenia', url: 'https://en.wikipedia.org/wiki/Abortion_in_Armenia' },
{ name: 'Wikipedia: Women in Armenia', url: 'https://en.wikipedia.org/wiki/Women_in_Armenia' },
{ name: 'Wikipedia: Cannabis in Armenia', url: 'https://en.wikipedia.org/wiki/Cannabis_in_Armenia' },
{ name: 'Wikipedia: Armenian nationality law', url: 'https://en.wikipedia.org/wiki/Armenian_nationality_law' },
],
};
