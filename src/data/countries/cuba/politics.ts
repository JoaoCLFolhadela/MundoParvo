import type { Politics } from '../../types';
// Portraits from Wikimedia Commons
import diazcanel from './portraits/diazcanel.jpg';
import marrero from './portraits/marrero.jpg';

export const politics: Politics = { system: "One-party socialist republic", systemDefinition: "Only the Communist Party is allowed, and the constitution names it the leading force of society and the state. Voters confirm one candidate per seat for the National Assembly, which chooses the President and the Prime Minister.", headOfState: { title: "President", name: "Miguel Díaz-Canel", since: "19 April 2018", portrait: diazcanel, portraitCredit: "El divo de placetas, CC BY-SA 4.0", bio: "Born in Placetas in 1960, he trained as an engineer and led the Party in Villa Clara and Holguín before serving as a minister and vice president. He has headed the Communist Party since 2021.", wiki: "https://en.wikipedia.org/wiki/Miguel_D%C3%ADaz-Canel" }, headOfGovernment: { title: "Prime Minister", party: "Communist Party", name: "Manuel Marrero Cruz", since: "21 December 2019", portrait: marrero, portraitCredit: "内閣官房内閣広報室, CC BY 4.0", bio: "Born in Holguín in 1963, he trained as an architect and rose in the state tourism business. He was Minister of Tourism for fifteen years before the post of Prime Minister was revived.", wiki: "https://en.wikipedia.org/wiki/Manuel_Marrero_Cruz" }, power: { holders: [
{ name: "First Secretary", role: "Leads the Party", detail: "The most powerful post, held by Díaz-Canel along with the presidency." },
{ name: "Political Bureau", role: "Sets the line", detail: "A small group of senior Party leaders chosen by the Central Committee." },
{ name: "Armed forces", role: "Army and business", detail: "They also control GAESA, the largest business group." },
{ name: "Prime Minister", role: "Runs the government", detail: "Heads the Council of Ministers, cut from 27 to 20 posts in December 2026." },
{ name: "National Assembly", role: "Makes the laws", detail: "It meets briefly; the Council of State acts between sessions." },
], source: { name: "Constitution of Cuba (2019)", url: "https://www.constituteproject.org/constitution/Cuba_2019" } }, compassRuler: { short: "PCC", name: "Communist Party of Cuba", ideology: "The only legal party: Marxism-Leninism and a mostly state-run economy", color: "#c4413a" }, parliament: { name: "National Assembly of People's Power", seats: 470, lastElection: "March 2023", nextElection: "Due 2028", source: { name: "CIA World Factbook: Cuba", url: "https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/cu.json" }, parties: [
{ short: "President", spectrum: -2, name: "President of the Assembly", seats: 1, color: "#7a1f1a", ideology: "Communist Party leader. There is only one legal party: these groups are roles, not rival blocs.", inGovernment: true },
{ short: "Deputy", spectrum: -2, name: "Vice President and Secretary", seats: 2, color: "#e3a82a", ideology: "The other officers of the Assembly.", inGovernment: true },
{ short: "Council", spectrum: -2, name: "Other Council of State members", seats: 18, color: "#4f6b7a", ideology: "They act for the Assembly between its sessions.", inGovernment: true },
{ short: "Deputies", spectrum: -2, name: "Other deputies", seats: 449, color: "#c4413a", ideology: "Mostly Party members or its youth league; all approved by a nominating commission.", inGovernment: true },
] }, ideas: [
{ title: "Socialism for good", text: "The constitution declares the socialist system permanent." },
{ title: "Resisting the embargo", text: "The United States trade embargo dates from the early 1960s and was tightened sharply in 2026." },
{ title: "Fuel and power", text: "The loss of Venezuelan oil in 2026 brought long blackouts and shortages." },
{ title: "Opening to business", text: "Private small and medium firms have been allowed since 2021, within limits." },
{ title: "Emigration", text: "Hundreds of thousands have left since 2021, many of them young." },
{ title: "Limits on dissent", text: "Protests and independent media are restricted, and many critics have been jailed." },
], laws: [
{ topic: "Same-sex marriage", status: "legal", since: "2022", summary: "A new Families Code, approved by referendum, allows same-sex marriage and adoption.", confidence: "official" },
{ topic: "Abortion", status: "legal", since: "1965", summary: "Free in public health care, on request in early pregnancy.", confidence: "official" },
{ topic: "Women's rights", status: "legal", since: "2019", summary: "The constitution guarantees equal rights, and women hold over half the Assembly seats.", confidence: "official" },
{ topic: "Gender self-identification", status: "legal", since: "2025", summary: "A civil registry law lets adults change the sex on their papers without surgery.", confidence: "official" },
{ topic: "Assisted dying", status: "restricted", since: "2023", summary: "A 2023 public health law recognises a right to a dignified death, including ending life, but its detailed rules have been awaited.", confidence: "estimate" },
{ topic: "Drug possession", status: "banned", summary: "Even small amounts are a crime, with prison terms.", confidence: "official" },
{ topic: "Face coverings", status: "legal", summary: "No ban on face veils was found.", confidence: "estimate" },
{ topic: "Citizenship", status: "legal", summary: "Given by birth on the island or a Cuban parent. A 2024 law lets Cubans keep it when they take another nationality.", confidence: "estimate" },
{ topic: "Family reunification", status: "restricted", summary: "Foreign partners and close relatives need approved residence permits.", confidence: "estimate" },
{ topic: "Death penalty", status: "legal", summary: "Kept for grave crimes, but no execution has been carried out since 2003.", confidence: "official" },
], lawSources: [
{ name: "Constitution of Cuba (2019)", url: "https://www.constituteproject.org/constitution/Cuba_2019" },
{ name: "Wikipedia: LGBTQ rights in Cuba", url: "https://en.wikipedia.org/wiki/LGBTQ_rights_in_Cuba" },
{ name: "Wikipedia: Abortion in Cuba", url: "https://en.wikipedia.org/wiki/Abortion_in_Cuba" },
{ name: "Wikipedia: Capital punishment in Cuba", url: "https://en.wikipedia.org/wiki/Capital_punishment_in_Cuba" },
{ name: "PinkNews: legal gender change without surgery", url: "https://www.thepinknews.com/2025/07/28/cubas-huge-leap-forward-in-trans-rights/" },
{ name: "CIA World Factbook: Cuba", url: "https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/cu.json" },
] };
