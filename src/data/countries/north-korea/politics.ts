import type { Politics } from '../../types';
// Portraits from Wikimedia Commons
import kim from './portraits/kim.jpg';
import pak from './portraits/pak.jpg';

const KIM = { name: "Kim Jong Un", since: "17 December 2011", portrait: kim, portraitCredit: 'Владимир Смирнов / ТАСС, CC BY 4.0', bio: "Born in the 1980s and schooled partly in Switzerland, he succeeded his father Kim Jong Il in December 2011. He is general secretary of the Workers’ Party, and the Supreme People’s Assembly appointed him head of state again in March 2026. He has built up the nuclear and missile forces.", wiki: "https://en.wikipedia.org/wiki/Kim_Jong_Un" };
const PAK = { name: "Pak Thae Song", since: "December 2024", portrait: pak, portraitCredit: 'State Duma, CC BY 4.0', bio: "A Workers’ Party official who has chaired the Supreme People’s Assembly and led party work on science and education. He became premier, head of the cabinet, in December 2024 and was reappointed in March 2026.", wiki: "https://en.wikipedia.org/wiki/Pak_Thae-song" };

export const politics: Politics = {
system: 'One-party socialist state',
systemDefinition: "One party, the Workers’ Party, leads the state, and in practice power has passed within the Kim family since 1948. The assembly is elected with one approved candidate per seat. Outside observers widely describe the system as a dictatorship.",
headOfState: { title: 'President of State Affairs', ...KIM },
headOfGovernment: { title: 'Premier', party: 'Workers’ Party of Korea', ...PAK },
power: { holders: [
{ name: 'Kim Jong Un', role: 'Party leader, head of state and commander', detail: 'Holds the top post in the party, the state and the armed forces. He can veto laws and appoint senior officials.' },
{ name: 'Workers’ Party', role: 'Sets policy', detail: 'Its Central Committee and Politburo decide the main lines that the state carries out.' },
{ name: 'Korean People’s Army', role: 'Armed forces', detail: 'One of the largest armies in the world, under the party’s Central Military Commission.' },
{ name: 'Cabinet', role: 'Runs the economy', detail: 'Led by the premier, it manages ministries and state plans.' },
{ name: 'Supreme People’s Assembly', role: 'Passes laws', detail: 'Meets for only a few days a year and approves party proposals.' },
], source: { name: "38 North: constitutional revisions of 2026", url: "https://www.38north.org/2026/07/consolidating-kims-rule-constitutional-revisions-ideological-reinforcement-and-elite-management/" } },
parliament: { name: 'Supreme People’s Assembly', seats: 687, lastElection: 'March 2026', nextElection: 'Due 2031',
source: { name: "Wikipedia: 2026 North Korean parliamentary election", url: "https://en.wikipedia.org/wiki/2026_North_Korean_parliamentary_election" },
parties: [
{ short: 'WPK', spectrum: -3, name: 'Workers’ Party of Korea', seats: 671, color: '#c1121f', ideology: 'Ruling party: Korean socialism and self-reliance', inGovernment: true },
{ short: 'Social', spectrum: -2, name: 'Social organisations', seats: 10, color: '#8d8d8d', ideology: 'Bodies tied to the ruling party', inGovernment: true },
{ short: 'Allied', spectrum: -1, name: 'Friendly parties and religious bodies', seats: 6, color: '#5a7d9a', ideology: 'Includes the Social Democratic and Chondoist Chongu parties, both loyal to the Workers’ Party', inGovernment: true },
{ short: 'Opp', spectrum: 1, name: 'Opposition', seats: 0, color: '#d8cdb0', ideology: 'No opposition party is allowed' },
] },
ideas: [
{ title: 'Self-reliance', text: 'Juche, the official idea that the nation should stand on its own strength, shapes politics and economics.' },
{ title: 'Nuclear weapons', text: 'The government calls its arsenal permanent. United Nations sanctions aim to stop the programme.' },
{ title: 'Two Korean states', text: 'Since the end of 2023 the leadership has dropped reunification and treats South Korea as a hostile separate state.' },
{ title: 'Ties with Russia', text: 'A 2024 treaty promises mutual help, and North Korean troops have fought for Russia.' },
{ title: 'Living standards', text: 'A five-year plan adopted in 2026 promises new homes, rural factories and better supplies.' },
{ title: 'Human rights', text: 'A 2014 United Nations inquiry found grave abuses, including political prison camps. The government rejects the findings.' },
],
laws: [
{ topic: "Same-sex marriage", status: "banned", summary: "Family law defines marriage as between a man and a woman.", confidence: "estimate" },
{ topic: "Abortion", status: "restricted", summary: "The published law is unclear. Reports describe a ban on doctors performing abortions since about 2015, with many done in secret.", confidence: "estimate" },
{ topic: "Women's rights", status: "restricted", summary: "Equality has been written in law since 1946, with a women’s rights law in 2010, but discrimination and abuse are widely reported.", confidence: "estimate" },
{ topic: "Gender self-identification", status: "banned", summary: "No legal route to change the sex on records is known.", confidence: "estimate" },
{ topic: "Assisted dying", status: "banned", summary: "No law permits it.", confidence: "estimate" },
{ topic: "Drug possession", status: "banned", summary: "Drugs are a crime with severe penalties, though use of home-made methamphetamine is widely reported.", confidence: "estimate" },
{ topic: "Face coverings", status: "legal", summary: "No ban on face veils is known. Dress and appearance are closely controlled in general.", confidence: "estimate" },
{ topic: "Citizenship", status: "restricted", summary: "Passed on by descent from a North Korean parent. Dual citizenship is not recognised.", confidence: "official" },
{ topic: "Family reunification", status: "restricted", summary: "Entry and exit need state permission. Meetings of families split by the war have not been held since 2018.", confidence: "estimate" },
{ topic: "Death penalty", status: "legal", summary: "Used for a range of crimes, including political ones. Public executions have been reported.", confidence: "estimate" },
],
lawSources: [
{ name: "CIA World Factbook: North Korea", url: "https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/kn.json" },
{ name: "Wikipedia: Human rights in North Korea", url: "https://en.wikipedia.org/wiki/Human_rights_in_North_Korea" },
{ name: "Wikipedia: LGBTQ rights in North Korea", url: "https://en.wikipedia.org/wiki/LGBTQ_rights_in_North_Korea" },
{ name: "Wikipedia: North Korean nationality law", url: "https://en.wikipedia.org/wiki/North_Korean_nationality_law" },
{ name: "Amnesty International, February 2026", url: "https://www.amnesty.org/ar/latest/news/2026/02/north-korea-people-executed-for-watching-south-korean-tv/" },
],
};
