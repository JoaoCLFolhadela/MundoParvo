import type { Politics } from '../../types';
// Portraits from Wikimedia Commons
import tebboune from './portraits/tebboune.jpg';
import ghrieb from './portraits/ghrieb.jpg';

export const politics: Politics = {
system: 'Presidential republic',
systemDefinition: 'The President is elected by the people and holds most power. He appoints the Prime Minister, who runs the government day to day. Parliament has two houses, the National People’s Assembly and the Council of the Nation.',
headOfState: { title: 'President', name: 'Abdelmadjid Tebboune', since: '19 December 2019', portrait: tebboune, portraitCredit: 'State Duma of the Russian Federation, CC BY 4.0', bio: 'Born in 1945, he was a career civil servant, housing minister and briefly prime minister in 2017. He was elected president in 2019 and re-elected in 2024 with 84.3% of the vote.', wiki: 'https://en.wikipedia.org/wiki/Abdelmadjid_Tebboune' },
headOfGovernment: { title: 'Prime Minister', name: 'Sifi Ghrieb', since: '28 August 2025', party: 'Independent', portrait: ghrieb, portraitCredit: 'Algeria Press Service, CC BY 4.0', bio: 'Born in Tébessa in 1971, an engineer with a doctorate in materials chemistry. He ran state steel and industry firms and was industry minister before taking over, at first as acting prime minister.', wiki: 'https://en.wikipedia.org/wiki/Sifi_Ghrieb' },
power: { holders: [
{ name: 'President', role: 'Head of state and army chief', detail: 'Sets policy, appoints the government and can rule by decree between sessions.' },
{ name: 'Army', role: 'A pillar of the state', detail: 'The People’s National Army has carried great political weight since independence.' },
{ name: 'Prime Minister', role: 'Runs the government', detail: 'Carries out the President’s programme.' },
{ name: 'Parliament', role: 'Passes the laws', detail: 'The Council of the Nation, partly appointed by the President, can hold back bills.' },
{ name: 'Constitutional Court', role: 'Guards the constitution', detail: 'Reviews laws and confirms election results.' },
], source: { name: 'Constitution of Algeria (2020), via Constitute', url: 'https://www.constituteproject.org/constitution/Algeria_2020' } },
parliament: { name: 'National People’s Assembly', seats: 407, lastElection: 'July 2026', nextElection: 'Due 2031',
source: { name: 'AllAfrica (APS): final results, July 2026', url: 'https://fr.allafrica.com/stories/202607190146.html' },
parties: [
{ short: 'FFS', spectrum: -2, name: "Socialist Forces Front", seats: 12, color: '#2b59a8', ideology: "Social democratic opposition, strong in Kabylia" },
{ short: 'FLN', spectrum: 0, name: "National Liberation Front", seats: 91, color: '#2f7a4d', ideology: "Nationalist; the party that led the independence struggle", inGovernment: true },
{ short: 'RND', spectrum: 1, name: "National Rally for Democracy", seats: 74, color: '#c9a400', ideology: "Nationalist and conservative, close to the state", inGovernment: true },
{ short: 'Ind', spectrum: 0, name: "Independents", seats: 33, color: '#9a9a9a', ideology: "Lists without a party" },
{ short: 'Others', spectrum: 0, name: "Other parties", seats: 58, color: '#c9b99a', ideology: "Many small parties" },
{ short: 'Mostakbal', spectrum: 1, name: "Future Front", seats: 56, color: '#d9772f', ideology: "Nationalist centre-right" },
{ short: 'MSP', spectrum: 2, name: "Movement of Society for Peace", seats: 43, color: '#1f8a70', ideology: "Moderate Islamist, in opposition" },
{ short: 'Bina', spectrum: 2, name: "El Bina Movement", seats: 40, color: '#6b3fa0', ideology: "Islamist and nationalist" },
] },
ideas: [
{ title: 'Low turnout', text: 'Only about one voter in five took part in the July 2026 election, a record low.' },
{ title: 'The Hirak', text: 'Mass protests in 2019 ended Abdelaziz Bouteflika’s long rule; many of their demands for change remain open.' },
{ title: 'Beyond oil and gas', text: 'Governments seek new industries and exports to rely less on hydrocarbons.' },
{ title: 'Western Sahara', text: 'Algeria backs the Polisario Front, a main source of its quarrel with Morocco.' },
{ title: 'Civil liberties', text: 'Rights groups report arrests of journalists and activists.' },
{ title: 'Jobs for the young', text: 'With a young population, work and housing are pressing concerns.' },
],
laws: [
{ topic: "Same-sex marriage", status: 'banned', summary: "Not recognised, and sex between people of the same gender is a crime punishable by prison.", confidence: 'official' },
{ topic: "Abortion", status: 'restricted', since: '2018', summary: "Allowed only to protect the mother’s life or her physical or mental health. Otherwise a crime.", confidence: 'official' },
{ topic: "Women's rights", status: 'restricted', summary: "The constitution guarantees equality and a 2015 law punishes domestic violence, but family law keeps a male guardian for brides and unequal inheritance.", confidence: 'official' },
{ topic: "Gender self-identification", status: 'banned', summary: "There is no way to change legal sex on the basis of identity.", confidence: 'estimate' },
{ topic: "Assisted dying", status: 'banned', summary: "Euthanasia and assisted suicide are not allowed.", confidence: 'estimate' },
{ topic: "Drug possession", status: 'banned', since: '2004', summary: "Possession for personal use is a crime, with prison of two months to two years, though courts may order treatment.", confidence: 'estimate' },
{ topic: "Face coverings", status: 'restricted', since: '2018', summary: "Public servants may not cover their faces at work; elsewhere the veil is allowed.", confidence: 'estimate' },
{ topic: "Citizenship", status: 'restricted', summary: "Passed on by an Algerian mother or father, not by birth on the soil alone. Naturalisation takes at least seven years of residence.", confidence: 'official' },
{ topic: "Family reunification", status: 'restricted', summary: "Foreigners have no broad right to bring relatives; residence for them depends on the authorities.", confidence: 'estimate' },
{ topic: "Death penalty", status: 'restricted', summary: "Still in law and handed down, but no one has been executed since 1993.", confidence: 'official' },
],
lawSources: [
{ name: 'Wikipedia: LGBT rights in Algeria', url: 'https://en.wikipedia.org/wiki/LGBT_rights_in_Algeria' },
{ name: 'Wikipedia: Abortion in Algeria', url: 'https://en.wikipedia.org/wiki/Abortion_in_Algeria' },
{ name: 'Wikipedia: Cannabis in Algeria', url: 'https://en.wikipedia.org/wiki/Cannabis_in_Algeria' },
{ name: 'Wikipedia: Algerian nationality law', url: 'https://en.wikipedia.org/wiki/Algerian_nationality_law' },
{ name: 'Wikipedia: Capital punishment in Algeria', url: 'https://en.wikipedia.org/wiki/Capital_punishment_in_Algeria' },
],
};
