import type { Politics } from '../../types';
// Portraits from Wikimedia Commons
import burhan from './portraits/burhan.jpg';
import idris from './portraits/idris.jpg';

export const politics: Politics = {
system: 'Military-led government',
systemDefinition: 'The army chief chairs a Sovereignty Council that acts as head of state and appoints the prime minister. There is no parliament, no election is scheduled, and a rival armed force controls much of the west.',
headOfState: { title: 'Chairman of the Sovereignty Council', name: 'Abdel Fattah al-Burhan', since: '21 August 2019', portrait: burhan, portraitCredit: 'Press Service of the President of the Republic of Azerbaijan, CC BY 4.0', bio: 'Born in 1960 in northern Sudan, he is a career army officer. He has headed the state since the 2019 uprising, led the 2021 coup against the civilian partners in the transition, and commands the army in the war.', wiki: 'https://en.wikipedia.org/wiki/Abdel_Fattah_al-Burhan' },
headOfGovernment: { title: 'Prime Minister', party: 'Independent', name: 'Kamil Idris', since: '31 May 2025', portrait: idris, portraitCredit: 'Press Information Department, Public domain', bio: 'Born in 1954, he is a lawyer and former diplomat who headed the World Intellectual Property Organization from 1997 to 2008. He ran for president in 2010.', wiki: 'https://en.wikipedia.org/wiki/Kamil_Idris' },
power: { holders: [
{"name": "Chairman of the Sovereignty Council", "role": "Head of state and army chief", "detail": "Abdel Fattah al-Burhan, who also commands the Sudanese Armed Forces."},
{"name": "Sovereignty Council", "role": "Collective head of state", "detail": "Generals, leaders of former rebel movements and civilians; the military holds the upper hand."},
{"name": "Prime Minister and cabinet", "role": "Run the civil government", "detail": "Kamil Idris, appointed by the Council in 2025."},
{"name": "Armed Forces", "role": "Fight the war", "detail": "Hold the capital, the north and the east, with allied militias and former rebels."},
{"name": "Rapid Support Forces", "role": "Rival armed force", "detail": "Hold most of Darfur and parts of Kordofan, and have set up a rival government."},
], source: {"name": "Wikipedia: Transitional Sovereignty Council", "url": "https://en.wikipedia.org/wiki/Transitional_Sovereignty_Council"} },
compassRuler: { short: 'Army', name: 'Army-led Sovereignty Council', ideology: 'Military rule with allied former rebel movements and appointed civilians', color: '#4f6b3a' },
parliament: { name: 'No parliament (Sovereignty Council)', seats: 9, lastElection: 'April 2015, under the government overthrown in 2019', nextElection: 'None scheduled', source: {"name": "Wikipedia: Transitional Sovereignty Council", "url": "https://en.wikipedia.org/wiki/Transitional_Sovereignty_Council"}, parties: [
{"short": "Chair", "spectrum": 0, "name": "Chairman of the Council", "seats": 1, "color": "#6b4f2a", "ideology": "The army commander. These groups are roles, not political parties.", "inGovernment": true},
{"short": "Generals", "spectrum": 0, "name": "Other military members", "seats": 3, "color": "#4f6b3a", "ideology": "Senior officers of the Sudanese Armed Forces.", "inGovernment": true},
{"short": "Movements", "spectrum": 0, "name": "Former rebel movements", "seats": 3, "color": "#8c3b2e", "ideology": "Leaders of groups that signed the 2020 Juba peace agreement.", "inGovernment": true},
{"short": "Civilians", "spectrum": 0, "name": "Civilian members", "seats": 2, "color": "#4f6b7a", "ideology": "Appointed under the military-led arrangement.", "inGovernment": true},
] },
ideas: [
{"title": "War", "text": "Since April 2023 the army and the Rapid Support Forces have been at war. Tens of thousands or more have been killed, and both sides are accused of grave abuses."},
{"title": "Ceasefire talks", "text": "Outside powers have pushed for a truce. In December 2026 Burhan again ruled out talks unless the Rapid Support Forces disarm."},
{"title": "A divided country", "text": "The army holds the north, east and centre; its rival holds most of the west and has declared its own government."},
{"title": "Hunger and displacement", "text": "Millions have fled their homes, many abroad, and parts of the country have suffered famine."},
{"title": "Return to Khartoum", "text": "After the army retook the capital in 2025, the government began moving back and rebuilding."},
{"title": "Gold and war money", "text": "Gold is a key source of income for those fighting, and much leaves the country unrecorded."},
{"title": "Civilian rule", "text": "The transition that followed the 2019 uprising stalled with the 2021 coup, and no election is scheduled."},
],
laws: [
{"topic": "Same-sex marriage", "status": "banned", "summary": "Not recognised. Sex between people of the same sex is a crime, with up to life in prison for a third offence; death and flogging were removed in 2020.", "confidence": "official"},
{"topic": "Abortion", "status": "restricted", "summary": "Allowed to save the woman’s life, or after rape within 90 days with a police report. A 2024 directive addressed wartime sexual violence.", "confidence": "official"},
{"topic": "Women's rights", "status": "restricted", "summary": "The 1990s public order law was repealed in 2019 and female genital cutting was made a crime in 2020. Family law remains unequal, and war has brought widespread sexual violence.", "confidence": "estimate"},
{"topic": "Gender self-identification", "status": "banned", "summary": "There is no legal way to change one’s recorded sex by self-declaration.", "confidence": "estimate"},
{"topic": "Assisted dying", "status": "banned", "summary": "Euthanasia and assisted suicide are not permitted.", "confidence": "estimate"},
{"topic": "Drug possession", "status": "banned", "summary": "A crime that can bring prison; trafficking carries heavy penalties.", "confidence": "estimate"},
{"topic": "Face coverings", "status": "legal", "summary": "No national ban or requirement.", "confidence": "estimate"},
{"topic": "Citizenship", "status": "restricted", "summary": "Passed on by a Sudanese parent under the 1994 Nationality Act as amended; birth in the country does not by itself give it.", "confidence": "estimate"},
{"topic": "Family reunification", "status": "restricted", "summary": "Foreigners need residence permits and sponsorship to bring relatives.", "confidence": "estimate"},
{"topic": "Death penalty", "status": "legal", "summary": "Kept for murder, treason and other crimes. Courts have also sentenced leaders of the rival armed force to death in their absence.", "confidence": "official"},
],
lawSources: [{"name": "Wikipedia: LGBT rights in Sudan", "url": "https://en.wikipedia.org/wiki/LGBT_rights_in_Sudan"}, {"name": "Wikipedia: Abortion in Sudan", "url": "https://en.wikipedia.org/wiki/Abortion_in_Sudan"}, {"name": "Wikipedia: Capital punishment in Sudan", "url": "https://en.wikipedia.org/wiki/Capital_punishment_in_Sudan"}, {"name": "Sudanese Nationality Act, via Refworld", "url": "https://webarchive.archive.unhcr.org/20230524230120oe_/https://www.refworld.org/docid/503492892.html"}],
};
