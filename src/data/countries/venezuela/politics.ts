import type { Politics, Leader } from '../../types';
// Portrait from Wikimedia Commons
import delcy from './portraits/delcy.jpg';

const DELCY: Omit<Leader, 'title'> = { name: 'Delcy Rodríguez', since: '5 January 2026', portrait: delcy, portraitCredit: 'Presidency of Venezuela, Public domain', bio: "Born in Caracas in 1969, a lawyer, she served as minister of communication, foreign minister, president of the 2017 Constituent Assembly and vice president from 2018. She became acting president in January 2026, after United States forces seized Nicolás Maduro; the courts still treat him as the president.", wiki: "https://en.wikipedia.org/wiki/Delcy_Rodr%C3%ADguez" };

export const politics: Politics = {
system: 'Federal presidential republic',
systemDefinition: 'The President is elected for six years, with no term limit, and is both head of state and head of government. The National Assembly has one house. The 23 states have their own governors. Since January 2026 an acting president has been in charge.',
headOfState: { title: 'Acting President', ...DELCY },
headOfGovernment: { title: 'Acting President', party: 'United Socialist Party (PSUV)', ...DELCY },
power: { holders: [
{ name: "Acting President", role: "Heads state and government", detail: "Names ministers and runs the armed forces." },
{ name: "National Assembly", role: "Makes the laws", detail: "Led by Jorge Rodríguez, the acting president’s brother. The governing alliance holds a large majority." },
{ name: "Supreme Tribunal of Justice", role: "Highest court", detail: "It ordered the vice president to take over in January 2026." },
{ name: "Armed forces", role: "A political pillar", detail: "Officers have held ministries and state firms." },
{ name: "United States", role: "Outside power", detail: "Has had great sway over oil and policy since January 2026." },
], source: { name: "Wikipedia: Politics of Venezuela", url: "https://en.wikipedia.org/wiki/Politics_of_Venezuela" } },
parliament: { name: 'National Assembly', seats: 285, lastElection: 'May 2025', nextElection: 'Due 2030',
source: { name: "Wikipedia: National Assembly of Venezuela", url: "https://en.wikipedia.org/wiki/National_Assembly_of_Venezuela" },
parties: [
{ short: "GPP", spectrum: -2, name: "Great Patriotic Pole (led by the PSUV)", seats: 253, color: "#cc0000", ideology: "Left: Chavismo, the governing alliance", inGovernment: true },
{ short: "Indig.", spectrum: 0, name: "Indigenous seats", seats: 3, color: "#9a7f6a", ideology: "Reserved for Indigenous peoples" },
{ short: "UNT", spectrum: -1, name: "A New Era and UNICA", seats: 11, color: "#2a6fb0", ideology: "Centre-left opposition" },
{ short: "AD", spectrum: -1, name: "Democratic Action", seats: 7, color: "#e8e4da", ideology: "Social democratic, in the Democratic Alliance" },
{ short: "FV", spectrum: 0, name: "Neighbourhood Force", seats: 4, color: "#e86e25", ideology: "Centrist, local politics" },
{ short: "PV", spectrum: 1, name: "Venezuela First", seats: 2, color: "#6a4c93", ideology: "Opposition, in the Democratic Alliance" },
{ short: "CMC", spectrum: 0, name: "Cambiemos Citizen Movement", seats: 1, color: "#3a8f3a", ideology: "Opposition, in the Democratic Alliance" },
{ short: "Cambio", spectrum: 1, name: "Hope for Change", seats: 1, color: "#d9b23d", ideology: "Evangelical, in the Democratic Alliance" },
{ short: "COPEI", spectrum: 1, name: "COPEI", seats: 1, color: "#2e8b57", ideology: "Christian democratic" },
{ short: "Lápiz", spectrum: 0, name: "Pencil Alliance", seats: 1, color: "#00897b", ideology: "Small civic movement" },
] },
ideas: [
{ title: "A new chapter", text: "United States forces captured Nicolás Maduro on 3 January 2026. Delcy Rodríguez has led an interim government since." },
{ title: "When to vote", text: "Elections have been promised but no date set. The opposition is pressing for a presidential vote." },
{ title: "A disputed count", text: "The electoral council declared Maduro the winner in 2024. The opposition’s tally sheets showed Edmundo González far ahead." },
{ title: "Reviving oil", text: "The country has huge reserves but produces much less than it once did." },
{ title: "Debt", text: "A restructuring of defaulted debt was opened in 2026." },
{ title: "Coming home", text: "Millions have left the country, and whether they return is a central question." },
],
laws: [
{ topic: "Same-sex marriage", status: 'banned', since: "1999", summary: "The constitution defines marriage as between a man and a woman. Same-sex relations themselves are legal.", confidence: 'official' },
{ topic: "Abortion", status: 'restricted', summary: "A crime except to save the woman’s life.", confidence: 'official' },
{ topic: "Women's rights", status: 'legal', since: "1999", summary: "The constitution guarantees equality, and a 2007 law targets violence against women.", confidence: 'official' },
{ topic: "Gender self-identification", status: 'restricted', since: "2009", summary: "The civil registry law allows a change of name, but changing legal sex is in practice not available.", confidence: 'estimate' },
{ topic: "Assisted dying", status: 'banned', summary: "Euthanasia and assisted suicide are crimes.", confidence: 'estimate' },
{ topic: "Drug possession", status: 'restricted', since: "2010", summary: "Illegal. Small amounts for personal use lead to treatment measures; larger ones can bring prison.", confidence: 'official' },
{ topic: "Face coverings", status: 'legal', summary: "No national ban on religious face veils.", confidence: 'estimate' },
{ topic: "Citizenship", status: 'legal', since: "1999", summary: "Anyone born in Venezuela is a citizen. Naturalisation takes ten years of residence, or five for people from Spain, Portugal, Italy, Latin America and the Caribbean.", confidence: 'official' },
{ topic: "Family reunification", status: 'legal', since: "2004", summary: "Migration law lets close relatives of legal residents join them.", confidence: 'estimate' },
{ topic: "Death penalty", status: 'banned', since: "1864", summary: "Abolished for all crimes in 1864, among the first countries to do so.", confidence: 'official' },
],
lawSources: [
{ name: "Constitution of Venezuela (1999), via Wikipedia", url: "https://en.wikipedia.org/wiki/Constitution_of_Venezuela" },
{ name: "Wikipedia: LGBTQ rights in Venezuela", url: "https://en.wikipedia.org/wiki/LGBTQ_rights_in_Venezuela" },
{ name: "Wikipedia: Abortion in Venezuela", url: "https://en.wikipedia.org/wiki/Abortion_in_Venezuela" },
{ name: "Wikipedia: Cannabis in Venezuela", url: "https://en.wikipedia.org/wiki/Cannabis_in_Venezuela" },
{ name: "Wikipedia: Venezuelan nationality law", url: "https://en.wikipedia.org/wiki/Venezuelan_nationality_law" },
{ name: "Wikipedia: Capital punishment in Venezuela", url: "https://en.wikipedia.org/wiki/Capital_punishment_in_Venezuela" },
],
};
