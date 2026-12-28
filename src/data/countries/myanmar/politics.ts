import type { Politics, Leader } from '../../types';
// Portrait from Wikimedia Commons
import portrait from './portraits/minaunghlaing.jpg';

const PRESIDENT: Omit<Leader, 'title'> = { portrait, ...{"name": "Min Aung Hlaing", "since": "10 April 2026", "portraitCredit": "Zawzawaungthwin, CC BY-SA 4.0", "bio": "Born in 1956, he commanded the armed forces from 2011 to 2026 and led the 2021 coup that removed the elected government. The new parliament elected him President in April 2026.", "wiki": "https://en.wikipedia.org/wiki/Min_Aung_Hlaing"} };

export const politics: Politics = {
system: 'Military-dominated presidential republic',
systemDefinition: 'Under the 2008 constitution the parliament elects the President, who heads state and government. The army keeps a quarter of the seats, key ministries and a veto over constitutional change.',
headOfState: { title: 'President', ...PRESIDENT },
headOfGovernment: { title: 'President', party: 'No party; backed by the USDP', ...PRESIDENT },
power: { holders: [
{"name": "President", "role": "Heads state and government", "detail": "Min Aung Hlaing, the former army chief. There is no prime minister."},
{"name": "Commander-in-Chief", "role": "Commands the armed forces", "detail": "Ye Win Oo since March 2026. The army runs key ministries and fills a quarter of parliament."},
{"name": "National Defence and Security Council", "role": "Holds emergency powers", "detail": "Led by the President, with military chiefs prominent. It can hand power to the army."},
{"name": "Pyidaungsu Hluttaw", "role": "Makes the laws", "detail": "Two houses, dominated by the army’s party and its appointees."},
{"name": "Armed opposition", "role": "Holds large areas", "detail": "Ethnic armies and resistance forces control much of the borderlands."},
], source: { name: 'Constitution of Myanmar (2008)', url: 'https://www.constituteproject.org/constitution/Myanmar_2008' } },
parliament: { name: 'Pyidaungsu Hluttaw (both houses)', seats: 586, lastElection: 'December 2025 to January 2026', nextElection: 'Due around 2031',
source: { name: 'Wikipedia: Pyithu and Amyotha Hluttaw', url: 'https://en.wikipedia.org/wiki/Pyithu_Hluttaw' },
parties: [
{"short": "USDP", "spectrum": 1, "name": "Union Solidarity and Development Party", "seats": 339, "color": "#3d8c40", "ideology": "Conservative, nationalist; backed by the military", "inGovernment": true},
{"short": "Military", "spectrum": 2, "name": "Appointed military members", "seats": 166, "color": "#2f2b28", "ideology": "A quarter of seats, chosen by the commander-in-chief", "inGovernment": true},
{"short": "NUP", "spectrum": 1, "name": "National Unity Party", "seats": 20, "color": "#c9a400", "ideology": "Successor of the former ruling socialist party"},
{"short": "SNDP", "spectrum": 0, "name": "Shan Nationalities Democratic Party", "seats": 8, "color": "#d7cd8a", "ideology": "Shan interests"},
{"short": "MUP", "spectrum": 0, "name": "Mon Unity Party", "seats": 10, "color": "#b23a2e", "ideology": "Mon interests"},
{"short": "PNO", "spectrum": 0, "name": "Pa-O National Organisation", "seats": 7, "color": "#4f6b7a", "ideology": "Pa-O interests"},
{"short": "NNP", "spectrum": 0, "name": "Naga National Party", "seats": 5, "color": "#ed1e26", "ideology": "Naga interests"},
{"short": "PP", "spectrum": 0, "name": "People’s Party", "seats": 5, "color": "#e86e25", "ideology": "Led by veterans of the 1988 democracy movement"},
{"short": "KNDP", "spectrum": 0, "name": "Karen National Democratic Party", "seats": 4, "color": "#4b83b2", "ideology": "Karen interests"},
{"short": "AFP", "spectrum": 0, "name": "Arakan Front Party", "seats": 3, "color": "#8b0000", "ideology": "Rakhine interests"},
{"short": "ZNP", "spectrum": 0, "name": "Zomi National Party", "seats": 3, "color": "#a89f5a", "ideology": "Zomi interests"},
{"short": "Others", "spectrum": 0, "name": "Small parties and one independent", "seats": 16, "color": "#9a9a9a", "ideology": "Mostly regional and ethnic parties"},
] },
ideas: [
{"title": "Civil war", "text": "Since the 2021 coup, the army has fought ethnic armies and new resistance forces. More than three million people are displaced."},
{"title": "A disputed election", "text": "Voting in 2025–26 skipped 67 townships and leading opposition parties. Many governments and UN officials rejected it."},
{"title": "Aung San Suu Kyi", "text": "The ousted leader has been held since the coup. In April 2026 her sentence was cut and moved to house arrest."},
{"title": "The Rohingya", "text": "More than 700,000 fled a 2017 army campaign. A genocide case is before the International Court of Justice."},
{"title": "Conscription", "text": "A 2024 law began calling up young people, and many left the country."},
{"title": "Powerful neighbours", "text": "China, Russia and India deal with the government, while ASEAN has kept its distance."},
],
laws: [
{"topic": "Same-sex marriage", "status": "banned", "summary": "Not recognised, and same-sex relations remain a crime under a colonial-era law.", "confidence": "official"},
{"topic": "Abortion", "status": "restricted", "summary": "A crime except to save the woman’s life.", "confidence": "estimate"},
{"topic": "Women's rights", "status": "restricted", "since": "2008", "summary": "The constitution bars sex discrimination, but 2015 laws limit some marriage choices of Buddhist women, and abuse in the war is widely reported.", "confidence": "estimate"},
{"topic": "Gender self-identification", "status": "banned", "summary": "People cannot change the gender recorded at birth.", "confidence": "official"},
{"topic": "Assisted dying", "status": "banned", "summary": "Not allowed.", "confidence": "estimate"},
{"topic": "Drug possession", "status": "banned", "since": "1993", "summary": "Possession is a crime, and users who do not register for treatment face prison.", "confidence": "official"},
{"topic": "Face coverings", "status": "legal", "summary": "No national ban on face veils was found.", "confidence": "estimate"},
{"topic": "Citizenship", "status": "restricted", "since": "1982", "summary": "Based on descent and ethnicity, in tiers. Most Rohingya are left without citizenship.", "confidence": "official"},
{"topic": "Family reunification", "status": "restricted", "summary": "Foreigners have few routes to bring family for long stays.", "confidence": "estimate"},
{"topic": "Death penalty", "status": "legal", "summary": "Executions resumed in 2022 after more than three decades, with four activists.", "confidence": "official"},
],
lawSources: [
{"name": "Wikipedia: LGBT rights in Myanmar", "url": "https://en.wikipedia.org/wiki/LGBT_rights_in_Myanmar"},
{"name": "Wikipedia: Abortion in Myanmar", "url": "https://en.wikipedia.org/wiki/Abortion_in_Myanmar"},
{"name": "DVB: drug possession law", "url": "https://english.dvb.no/upper-house-moves-decriminalise-drug-offences/"},
{"name": "Wikipedia: Myanmar nationality law", "url": "https://en.wikipedia.org/wiki/Myanmar_nationality_law"},
{"name": "Wikipedia: Capital punishment in Myanmar", "url": "https://en.wikipedia.org/wiki/Capital_punishment_in_Myanmar"},
],
};
