import type { Politics, Leader } from '../../types';
import dissanayake from './portraits/dissanayake.jpg';
import amarasuriya from './portraits/amarasuriya.jpg';

const DISSANAYAKE: Omit<Leader, 'title'> = { name: "Anura Kumara Dissanayake", since: "23 September 2024", portrait: dissanayake, portraitCredit: 'Cabinet Public Affairs Office, Cabinet Secretariat of Japan, CC BY 4.0', bio: "Born in 1968, he rose through the left-wing JVP, sat in Parliament and served briefly as agriculture minister. He won the presidency in 2024.", wiki: "https://en.wikipedia.org/wiki/Anura_Kumara_Dissanayake" };
const AMARASURIYA: Omit<Leader, 'title'> = { name: "Harini Amarasuriya", since: "24 September 2024", portrait: amarasuriya, portraitCredit: "", bio: "Born in Galle in 1970, she is a sociologist who taught at the Open University before entering Parliament in 2020.", wiki: "https://en.wikipedia.org/wiki/Harini_Amarasuriya" };

export const politics: Politics = { system: "Presidential republic", systemDefinition: "The President is elected by the people and is head of state, head of government and commander of the forces. A Prime Minister leads government business in a one-house Parliament of 225 members.", headOfState: { title: 'President', ...DISSANAYAKE }, headOfGovernment: { title: 'Prime Minister', party: 'National People’s Power', ...AMARASURIYA }, power: { holders: [
{ name: "President", role: "Heads state and government", detail: "Appoints the cabinet and can dissolve Parliament after a set time." },
{ name: "Prime Minister", role: "Leads government business", detail: "Appointed by the President." },
{ name: "Parliament", role: "Makes the laws", detail: "Members are elected by proportional representation, some from national lists." },
{ name: "Supreme Court", role: "Guards the constitution", detail: "Reviews bills before they become law." },
{ name: "Buddhist clergy", role: "Moral weight", detail: "The chief monks of the main orders are consulted by leaders." },
], source: { name: "Constitution of Sri Lanka (1978)", url: "https://www.parliament.lk/files/pdf/constitution.pdf" } }, parliament: { name: "Parliament", seats: 225, lastElection: "November 2024", nextElection: "Due by 2029", source: { name: "Wikipedia: 2024 Sri Lankan parliamentary election", url: "https://en.wikipedia.org/wiki/2024_Sri_Lankan_parliamentary_election" }, parties: [
{ short: "NPP", spectrum: -2, name: "National People’s Power", seats: 159, color: "#a4123f", ideology: "Left: a coalition led by the JVP, against corruption", inGovernment: true },
{ short: "SJB", spectrum: 0, name: "Samagi Jana Balawegaya", seats: 40, color: "#8bbf3c", ideology: "Centre to centre-right, main opposition" },
{ short: "ITAK", spectrum: 0, name: "Ilankai Tamil Arasu Kachchi", seats: 8, color: "#e9b400", ideology: "Tamil federalist" },
{ short: "NDF", spectrum: 1, name: "New Democratic Front", seats: 5, color: "#2e8b57", ideology: "Centre-right, backers of former President Wickremesinghe" },
{ short: "SLPP", spectrum: 2, name: "Sri Lanka Podujana Peramuna", seats: 3, color: "#7b1e2b", ideology: "Sinhala nationalist, the Rajapaksa party" },
{ short: "SLMC", spectrum: 0, name: "Sri Lanka Muslim Congress", seats: 3, color: "#1f7a4d", ideology: "Muslim community interests" },
{ short: "UNP", spectrum: 1, name: "United National Party", seats: 1, color: "#1f6b33", ideology: "Centre-right, liberal economics" },
{ short: "Others", spectrum: 0, name: "Small parties and groups", seats: 6, color: "#9a8f7d", ideology: "One seat each for six local or minor groups" },
] }, ideas: [
{ title: "Recovery from collapse", text: "The country is climbing out of the 2022 crisis under an IMF programme." },
{ title: "Clean government", text: "The ruling alliance won on promises to end corruption and pursue past abuses." },
{ title: "Executive presidency", text: "The government pledged a new constitution that would abolish the strong presidency." },
{ title: "Tamil question", text: "Devolution, land and the fate of the missing remain unsettled after the war." },
{ title: "Between giants", text: "India and China both invest heavily and watch each other on the island." },
], laws: [
{ topic: "Same-sex marriage", status: "banned", summary: "Not recognised.", confidence: "official" },
{ topic: "Abortion", status: "restricted", since: "1883", summary: "A crime except to save the woman’s life.", confidence: "official" },
{ topic: "Women's rights", status: "legal", since: "1978", summary: "Equality is in the constitution and women have voted since 1931. Some personal laws still treat women unequally.", confidence: "official" },
{ topic: "Gender self-identification", status: "restricted", since: "2016", summary: "A change of recorded sex needs a psychiatrist’s certificate.", confidence: "estimate" },
{ topic: "Assisted dying", status: "banned", summary: "Euthanasia and assisted suicide are not allowed.", confidence: "official" },
{ topic: "Drug possession", status: "banned", summary: "A criminal offence, with harsh penalties for hard drugs.", confidence: "official" },
{ topic: "Face coverings", status: "legal", summary: "A temporary ban on face veils after the 2019 bombings has lapsed.", confidence: "estimate" },
{ topic: "Citizenship", status: "restricted", summary: "Passed on by a Sri Lankan parent, not by birth on the soil. Dual citizenship needs approval.", confidence: "official" },
{ topic: "Family reunification", status: "restricted", summary: "Spouses and dependants of citizens can apply for residence visas, on conditions.", confidence: "estimate" },
{ topic: "Death penalty", status: "restricted", summary: "Still in law, but no execution since 1976.", confidence: "official" },
], lawSources: [
{ name: "Constitution of Sri Lanka (1978)", url: "https://www.parliament.lk/files/pdf/constitution.pdf" },
{ name: "Wikipedia: LGBTQ rights in Sri Lanka", url: "https://en.wikipedia.org/wiki/LGBTQ_rights_in_Sri_Lanka" },
{ name: "Wikipedia: Abortion in Sri Lanka", url: "https://en.wikipedia.org/wiki/Abortion_in_Sri_Lanka" },
{ name: "Wikipedia: Capital punishment in Sri Lanka", url: "https://en.wikipedia.org/wiki/Capital_punishment_in_Sri_Lanka" },
{ name: "Wikipedia: Sri Lankan nationality law", url: "https://en.wikipedia.org/wiki/Sri_Lankan_nationality_law" },
] };
