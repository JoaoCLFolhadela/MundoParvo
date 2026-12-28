import type { Politics, Leader } from '../../types';
// Portraits from Wikimedia Commons
import japarov from './portraits/japarov.jpg';
import kasymaliev from './portraits/kasymaliev.jpg';

const JAPAROV: Omit<Leader, 'title'> = { name: "Sadyr Japarov", since: "28 January 2021", portrait: japarov, portraitCredit: 'Ermek Sydykov https://president.kg/president/biography, CC BY-SA 4.0', bio: "Born in 1968 in the Issyk-Kul region, he sat in parliament and was in prison when protesters freed him in October 2020. He became prime minister and acting president, then won the January 2021 election, and is standing again in January 2027.", wiki: "https://en.wikipedia.org/wiki/Sadyr_Japarov" };
const KASYMALIEV: Omit<Leader, 'title'> = { name: "Adylbek Kasymaliev", since: "18 December 2024", portrait: kasymaliev, portraitCredit: 'Марсель Бадыкшин, CC BY 4.0', bio: "Born in 1960, he is an economist who was minister of economy and finance from 2015 to 2018. He was first deputy head of the cabinet before taking the top post.", wiki: "https://en.wikipedia.org/wiki/Adylbek_Kasymaliev" };

export const politics: Politics = {
system: 'Presidential republic',
systemDefinition: 'The President is elected by the people, leads the executive and names the Cabinet. Parliament has a single house, the Supreme Council or Jogorku Kenesh.',
headOfState: { title: 'President', ...JAPAROV },
headOfGovernment: { title: 'Chairman of the Cabinet', party: 'Independent', ...KASYMALIEV },
power: { holders: [
{"name": "President", "role": "Heads state and executive", "detail": "Names and directs the cabinet and holds the strongest powers since the 2021 constitution."},
{"name": "Cabinet of Ministers", "role": "Runs the government", "detail": "Its chairman also heads the president’s office."},
{"name": "Supreme Council", "role": "Makes the laws", "detail": "One house of 90 members, with less power than before 2021."},
{"name": "Security services", "role": "Guard the state", "detail": "The national security committee carries great political weight."},
{"name": "People’s Kurultai", "role": "National assembly of delegates", "detail": "A gathering given a place in law that advises the authorities."},
], source: {"name": "Constitution of Kyrgyzstan (2021), via Wikipedia", "url": "https://en.wikipedia.org/wiki/Constitution_of_Kyrgyzstan"} },
compassRuler: { short: 'Japarov', name: 'President Sadyr Japarov', ideology: 'Strong presidential rule with a nationalist line and state control of key resources', color: '#b23a2e' },
parliament: { name: 'Supreme Council (Jogorku Kenesh)', seats: 90, lastElection: 'November 2025', nextElection: 'By 2030',
source: {"name": "Wikipedia: Supreme Council (Kyrgyzstan), deputy groups", "url": "https://en.wikipedia.org/wiki/Supreme_Council_(Kyrgyzstan)"},
parties: [
{"short": "Mekenchil", "spectrum": 0, "name": "Mekenchil group", "seats": 19, "color": "#b23a2e", "ideology": "Deputy group, broadly loyal to the president"},
{"short": "Ata-Jurt", "spectrum": 1, "name": "Ata-Jurt group", "seats": 18, "color": "#2e5c8a", "ideology": "Deputy group with a national-patriotic name"},
{"short": "Eldik", "spectrum": 0, "name": "Eldik group", "seats": 17, "color": "#c98b3a", "ideology": "Deputy group"},
{"short": "Ala-Too", "spectrum": 0, "name": "Ala-Too group", "seats": 15, "color": "#203b66", "ideology": "Deputy group"},
{"short": "Ishenim", "spectrum": 0, "name": "Ishenim group", "seats": 14, "color": "#019096", "ideology": "Deputy group, first called Adilet Kyrgyzstan"},
{"short": "Others", "spectrum": 0, "name": "Not in a group", "seats": 7, "color": "#9a9a9a", "ideology": "Deputies outside the groups, including three elected in February 2026"},
] },
ideas: [
{"title": "A stronger presidency", "text": "The 2021 constitution moved power from parliament to the president."},
{"title": "Gold and the state", "text": "The government took over the Kumtor mine in 2021 and counts it as a national success."},
{"title": "Borders", "text": "A 2025 agreement with Tajikistan settled a border that had seen deadly fighting."},
{"title": "Work abroad", "text": "Money sent home, mostly from Russia, keeps many families going."},
{"title": "Press and protest", "text": "Rights groups report growing pressure on journalists and critics."},
{"title": "Election ahead", "text": "The presidential vote is set for 27 January 2027."},
],
laws: [
{"topic": "Same-sex marriage", "status": "banned", "since": "2016", "summary": "The constitution has defined marriage as between a man and a woman since 2016. Civil unions are not recognised.", "confidence": "official"},
{"topic": "Abortion", "status": "legal", "summary": "On request up to 12 weeks, to 22 weeks for listed social reasons, and later for medical need.", "confidence": "official"},
{"topic": "Women's rights", "status": "legal", "summary": "Equal rights are guaranteed and bride kidnapping and domestic violence are offences, but enforcement is often weak.", "confidence": "official"},
{"topic": "Gender self-identification", "status": "banned", "since": "2020", "summary": "Legal change of gender, allowed from 2017, was removed in 2020.", "confidence": "official"},
{"topic": "Assisted dying", "status": "banned", "summary": "Euthanasia and assisted suicide are not allowed.", "confidence": "estimate"},
{"topic": "Drug possession", "status": "restricted", "summary": "Illegal, including cannabis. Small amounts for own use are treated more lightly than dealing.", "confidence": "estimate"},
{"topic": "Face coverings", "status": "restricted", "since": "2025", "summary": "Face veils such as the niqab have been barred in public places since 2025.", "confidence": "estimate"},
{"topic": "Citizenship", "status": "restricted", "summary": "Passed on by descent; birth on the soil alone is usually not enough. Naturalisation normally takes five years of residence.", "confidence": "official"},
{"topic": "Family reunification", "status": "legal", "summary": "Close relatives of citizens and residents may apply for residence permits.", "confidence": "estimate"},
{"topic": "Death penalty", "status": "banned", "since": "2007", "summary": "Abolished in law in 2007; a 2025 attempt to restore it was ruled unconstitutional.", "confidence": "official"},
],
lawSources: [
{"name": "Wikipedia: Constitution of Kyrgyzstan", "url": "https://en.wikipedia.org/wiki/Constitution_of_Kyrgyzstan"},
{"name": "Wikipedia: LGBT rights in Kyrgyzstan", "url": "https://en.wikipedia.org/wiki/LGBT_rights_in_Kyrgyzstan"},
{"name": "Wikipedia: Abortion in Kyrgyzstan", "url": "https://en.wikipedia.org/wiki/Abortion_in_Kyrgyzstan"},
{"name": "Wikipedia: Women in Kyrgyzstan", "url": "https://en.wikipedia.org/wiki/Women_in_Kyrgyzstan"},
{"name": "Wikipedia: Cannabis in Kyrgyzstan", "url": "https://en.wikipedia.org/wiki/Cannabis_in_Kyrgyzstan"},
{"name": "Wikipedia: Kyrgyz nationality law", "url": "https://en.wikipedia.org/wiki/Kyrgyz_nationality_law"},
{"name": "Wikipedia: Capital punishment in Kyrgyzstan", "url": "https://en.wikipedia.org/wiki/Capital_punishment_in_Kyrgyzstan"},
{"name": "CIA World Factbook: Kyrgyzstan", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/central-asia/kg.json"},
],
};
