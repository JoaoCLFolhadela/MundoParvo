import type { Politics, Leader } from '../../types';
// Portrait from Wikimedia Commons
import milei from './portraits/milei.jpg';

const MILEI: Omit<Leader, 'title'> = { name: 'Javier Milei', since: '10 December 2023', portrait: milei, portraitCredit: 'The White House, Public domain', bio: 'Born in Buenos Aires in 1970, he is an economist who became known as a television pundit. A self-described libertarian, he entered Congress in 2021 and won the presidency in 2023 promising drastic cuts to the state.', wiki: 'https://en.wikipedia.org/wiki/Javier_Milei' };

export const politics: Politics = { system: "Federal presidential republic", systemDefinition: "The President is elected by the people and is both head of state and head of government. Congress has two houses, the Chamber of Deputies and the Senate. The provinces and the city of Buenos Aires have their own governments.", headOfState: { title: 'President', ...MILEI }, headOfGovernment: { title: 'President', party: 'La Libertad Avanza', ...MILEI }, power: { holders: [
{ name: "President", role: "Heads state and government", detail: "Appoints ministers, can veto bills and issue emergency decrees." },
{ name: "National Congress", role: "Makes the laws", detail: "No party holds a majority, so the government needs allies." },
{ name: "Provincial governors", role: "Run the provinces", detail: "They control local budgets and resources and sway their members of Congress." },
{ name: "Supreme Court", role: "Guards the constitution", detail: "The highest court." },
{ name: "International Monetary Fund", role: "Main lender", detail: "Its loan programme sets limits on economic policy." },
], source: { name: "Constitution of Argentina", url: "https://www.argentina.gob.ar/normativa/nacional/ley-24430-804/texto" } }, parliament: { name: "Chamber of Deputies", seats: 257, lastElection: "October 2025 (127 of the seats)", nextElection: "October 2027", source: { name: "Wikipedia: Argentine Chamber of Deputies", url: "https://en.wikipedia.org/wiki/Argentine_Chamber_of_Deputies" }, parties: [
{ short: "FIT-U", spectrum: -3, name: "Workers’ Left Front – Unity", seats: 4, color: "#d7263d", ideology: "Far left: Trotskyist alliance" },
{ short: "FP", spectrum: -1, name: "Homeland Force", seats: 93, color: "#2aa7e0", ideology: "Centre-left: the Peronist-led main opposition" },
{ short: "CC", spectrum: 0, name: "Civic Coalition ARI", seats: 2, color: "#6fb53e", ideology: "Centre, anti-corruption" },
{ short: "UCR", spectrum: 0, name: "Radical Civic Union", seats: 6, color: "#e10019", ideology: "Centre, the oldest major party" },
{ short: "PU", spectrum: 0, name: "United Provinces", seats: 18, color: "#fc4c0c", ideology: "Centre, led by provincial governors" },
{ short: "EF", spectrum: 0, name: "Federal Encounter", seats: 2, color: "#8d6e97", ideology: "Centre" },
{ short: "Fed", spectrum: 0, name: "Federal Innovation", seats: 7, color: "#0a1172", ideology: "Provincial parties" },
{ short: "Ind", spectrum: 0, name: "Independence bloc", seats: 3, color: "#255fcf", ideology: "Provincial Peronists from Tucumán" },
{ short: "Otros", spectrum: 0, name: "Other provincial blocs", seats: 13, color: "#9a9a9a", ideology: "Small local groups" },
{ short: "MID", spectrum: 1, name: "Integration and Development Movement", seats: 2, color: "#0f2b3d", ideology: "Developmentalist, allied with the government" },
{ short: "PRO", spectrum: 1, name: "Republican Proposal", seats: 12, color: "#e9b400", ideology: "Centre-right, often votes with the government" },
{ short: "LLA", spectrum: 3, name: "La Libertad Avanza", seats: 95, color: "#6c4c99", ideology: "Right: libertarian, the President’s party", inGovernment: true },
] }, ideas: [
{ title: "Inflation", text: "Bringing down very high inflation is the government’s central promise." },
{ title: "Austerity", text: "Deep spending cuts produced budget surpluses, at a cost to pensions, universities and public works." },
{ title: "The peso", text: "How fast to free the exchange rate, and how to build reserves, remains a sore point." },
{ title: "Smaller state", text: "Deregulation and sales of state firms divide Congress." },
{ title: "Poverty and jobs", text: "Informal work and poverty remain high." },
{ title: "The Falklands", text: "Argentina maintains its claim to the islands run by Britain." },
], laws: [
{ topic: "Same-sex marriage", status: "legal", since: "2010", summary: "Legal nationwide with full adoption rights, the first such law in Latin America.", confidence: "official" },
{ topic: "Abortion", status: "legal", since: "2020", summary: "On request up to 14 weeks; later in cases of rape or danger to life or health.", confidence: "official" },
{ topic: "Women's rights", status: "legal", since: "1994", summary: "The constitution and treaties guarantee equality. A 2009 law targets violence against women.", confidence: "official" },
{ topic: "Gender self-identification", status: "legal", since: "2012", summary: "Adults may change name and sex on records by simple declaration, without surgery or a court.", confidence: "official" },
{ topic: "Assisted dying", status: "banned", summary: "Euthanasia and assisted suicide are crimes. Since 2012 patients may refuse treatment that only prolongs dying.", confidence: "official" },
{ topic: "Drug possession", status: "restricted", since: "2009", summary: "Possession is an offence, though a 2009 Supreme Court ruling shields private adult use. Medical cannabis is legal.", confidence: "official" },
{ topic: "Face coverings", status: "legal", summary: "No national ban on religious face veils.", confidence: "estimate" },
{ topic: "Citizenship", status: "legal", summary: "Anyone born in Argentina is a citizen, except children of foreign diplomats. Naturalisation needs two years of uninterrupted residence, tightened by a 2025 decree.", confidence: "official" },
{ topic: "Family reunification", status: "legal", since: "2004", summary: "The migration law recognises the right of residents to be joined by partners, children and parents.", confidence: "official" },
{ topic: "Death penalty", status: "banned", since: "2008", summary: "Abolished for all crimes when military justice was reformed.", confidence: "official" },
], lawSources: [
{ name: "Constitution of Argentina", url: "https://www.argentina.gob.ar/normativa/nacional/ley-24430-804/texto" },
{ name: "Wikipedia: Abortion in Argentina", url: "https://en.wikipedia.org/wiki/Abortion_in_Argentina" },
{ name: "Wikipedia: LGBTQ rights in Argentina", url: "https://en.wikipedia.org/wiki/LGBTQ_rights_in_Argentina" },
{ name: "Wikipedia: Cannabis in Argentina", url: "https://en.wikipedia.org/wiki/Cannabis_in_Argentina" },
{ name: "Wikipedia: Argentine nationality law", url: "https://en.wikipedia.org/wiki/Argentine_nationality_law" },
] };
