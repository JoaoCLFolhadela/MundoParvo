import type { Politics } from '../../types';
// Portraits from Wikimedia Commons
import ouattara from './portraits/ouattara.jpg';
import mambe from './portraits/mambe.jpg';

export const politics: Politics = { system: 'Presidential republic', systemDefinition: 'The President is elected by the people, leads the state and appoints a Prime Minister and ministers. Parliament has two houses, the National Assembly and the Senate.', headOfState: { title: 'President', name: 'Alassane Ouattara', since: '4 December 2010', portrait: ouattara, portraitCredit: 'Hugo Passarello Luna ( https://about.me/hpassarello ), CC BY-SA 2.0', bio: 'Born in 1942, an economist who worked at the IMF and was prime minister in the early 1990s. President since the crisis of 2010–11, he was re-elected in October 2025 for a fourth term.', wiki: 'https://en.wikipedia.org/wiki/Alassane_Ouattara' }, headOfGovernment: { title: 'Prime Minister', name: 'Robert Beugré Mambé', party: 'RHDP', since: '17 October 2023', portrait: mambe, portraitCredit: 'Prisca diom, CC BY 4.0', bio: 'A civil engineer from near Abidjan who headed the electoral commission and then governed the Abidjan district. He was reappointed in January 2026.', wiki: 'https://en.wikipedia.org/wiki/Robert_Beugr%C3%A9_Mamb%C3%A9' }, power: { holders: [
{ name: 'President', role: 'Head of state', detail: 'Sets policy, commands the army and appoints the government.' },
{ name: 'Vice President', role: 'Deputy to the President', detail: 'Tiémoko Meyliet Koné, a former central bank governor.' },
{ name: 'Prime Minister', role: 'Runs the government', detail: 'Coordinates the ministers; Téné Birahima Ouattara, the President’s brother, is his deputy.' },
{ name: 'Parliament', role: 'Makes the laws', detail: 'The ruling party holds a large majority in the National Assembly.' },
{ name: 'Constitutional Council', role: 'Guards the constitution', detail: 'Rules on laws and confirms election results.' },
], source: { name: 'Constitution of Côte d’Ivoire (2016)', url: 'https://www.constituteproject.org/constitution/Cote_DIvoire_2016' } }, parliament: { name: 'National Assembly', seats: 255, lastElection: 'December 2025', nextElection: '2030', source: { name: 'Wikipedia: National Assembly (Ivory Coast), current seats', url: 'https://en.wikipedia.org/wiki/National_Assembly_(Ivory_Coast)' }, parties: [
{ short: 'FPI', spectrum: -1, name: 'Ivorian Popular Front', seats: 1, color: '#0066cc', ideology: 'Centre-left' },
{ short: 'PDCI', spectrum: 1, name: 'Democratic Party of Côte d’Ivoire', seats: 32, color: '#0faf32', ideology: 'Centre-right: the old ruling party, now the main opposition' },
{ short: 'UPR', spectrum: 0, name: 'Union for the Republic', seats: 1, color: '#2b9ca4', ideology: 'Small party' },
{ short: 'Buffle', spectrum: 0, name: 'Le Buffle', seats: 1, color: '#ebbf24', ideology: 'Small party' },
{ short: 'Ind', spectrum: 0, name: 'Independents', seats: 24, color: '#b8b8b8', ideology: 'No party' },
{ short: 'RHDP', spectrum: 1, name: 'Rally of Houphouëtists for Democracy and Peace', seats: 196, color: '#f77f00', ideology: 'Centre-right: liberal economics and heir to Houphouët-Boigny', inGovernment: true },
] }, ideas: [
{ title: 'One dominant party', text: 'The ruling party won about three quarters of the seats in 2025, on a low turnout of about 35%.' },
{ title: 'Who may stand', text: 'Leading opponents, among them Laurent Gbagbo and Tidjane Thiam, were kept out of the 2025 presidential race.' },
{ title: 'Peace after war', text: 'Old wounds from the 2002 and 2011 conflicts still shape politics.' },
{ title: 'Cocoa prices', text: 'The state sets the price paid to growers, a matter that touches millions.' },
{ title: 'Northern security', text: 'Armed Islamist groups across the Malian and Burkinabè borders are a growing worry.' },
{ title: 'Succession', text: 'With the President in his eighties, who comes next is widely discussed.' },
], laws: [
{ topic: 'Same-sex marriage', status: 'banned', summary: 'Marriage is between a man and a woman. Same-sex relations themselves are not a crime.', confidence: 'official' },
{ topic: 'Abortion', status: 'restricted', since: '2019', summary: 'Allowed to save the woman’s life or health and after rape or incest; otherwise a crime.', confidence: 'official' },
{ topic: 'Women\'s rights', status: 'legal', since: '2019', summary: 'The constitution guarantees equality, and a 2019 law made spouses joint heads of the household. Wide gaps remain in practice.', confidence: 'official' },
{ topic: 'Gender self-identification', status: 'banned', summary: 'There is no procedure to change legal sex.', confidence: 'estimate' },
{ topic: 'Assisted dying', status: 'banned', summary: 'Euthanasia and assisted suicide are not permitted.', confidence: 'estimate' },
{ topic: 'Drug possession', status: 'banned', summary: 'Holding illegal drugs, cannabis included, is a criminal offence.', confidence: 'official' },
{ topic: 'Face coverings', status: 'legal', summary: 'No national ban on religious face veils.', confidence: 'estimate' },
{ topic: 'Citizenship', status: 'restricted', summary: 'Passes by descent from an Ivorian parent, not by birth on the soil. Naturalisation generally needs five years of residence.', confidence: 'official' },
{ topic: 'Family reunification', status: 'legal', summary: 'Residents’ close family may join them, and citizens of West African states may move freely.', confidence: 'estimate' },
{ topic: 'Death penalty', status: 'banned', since: '2000', summary: 'Ruled out by the 2000 constitution and removed from the criminal code in 2015.', confidence: 'official' },
], lawSources: [
{ name: 'CIA World Factbook: Côte d’Ivoire', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/iv.json' },
{ name: 'Wikipedia: Abortion in Ivory Coast', url: 'https://en.wikipedia.org/wiki/Abortion_in_Ivory_Coast' },
{ name: 'Wikipedia: LGBTQ rights in Ivory Coast', url: 'https://en.wikipedia.org/wiki/LGBTQ_rights_in_Ivory_Coast' },
{ name: 'Wikipedia: Capital punishment in Ivory Coast', url: 'https://en.wikipedia.org/wiki/Capital_punishment_in_Ivory_Coast' },
{ name: 'KOACI: government position on homosexuality', url: 'https://www.koaci.com/article/2026/12/17/cote-divoire/societe/cote-divoire-homosexualite-ni-interdite-ni-criminalisee-voici-la-position-du-gouvernement_203761.html' },
] };
