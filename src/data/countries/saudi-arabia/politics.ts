import type { Politics } from '../../types';
// Portraits from Wikimedia Commons
import salman from './portraits/salman.jpg';
import mbs from './portraits/mbs.jpg';

export const politics: Politics = { system: "Absolute monarchy", systemDefinition: "The King holds final authority over laws, government and courts. The Basic Law of 1992 makes the Quran and the Sunna the constitution. There are no national elections and no political parties; a Consultative Council appointed by the King advises and reviews laws.", headOfState: { title: "King", name: "Salman bin Abdulaziz Al Saud", since: "23 January 2015", portrait: salman, portraitCredit: 'Ron Przysucha / U.S. Department of State, Public domain', bio: "Born in Riyadh in 1935, a son of the kingdom’s founder, he governed Riyadh Province for about half a century. He became king in 2015. Day-to-day government is led by his son, the Crown Prince.", wiki: "https://en.wikipedia.org/wiki/Salman_of_Saudi_Arabia" }, headOfGovernment: { title: "Crown Prince and Prime Minister", party: "No party", name: "Mohammed bin Salman Al Saud", since: "27 September 2022", portrait: mbs, portraitCredit: 'وكالة الأنباء السعودية, CC BY-SA 4.0', bio: "Born in Riyadh in 1985, he has been crown prince since 2017 and leads the Vision 2030 programme of economic and social change. A 2021 US intelligence report assessed that he approved the operation in which the journalist Jamal Khashoggi was killed in 2018; he denies ordering it.", wiki: "https://en.wikipedia.org/wiki/Mohammed_bin_Salman" }, power: { holders: [
{ name: "King", role: "Head of state", detail: "Issues royal decrees, appoints ministers, judges and the Consultative Council." },
{ name: "Crown Prince", role: "Prime Minister and heir", detail: "Chairs the Council of Ministers and directs economic, defence and foreign policy." },
{ name: "Royal family", role: "House of Saud", detail: "Princes hold key posts; an Allegiance Council of senior members has a role in the succession." },
{ name: "Religious scholars", role: "Interpret Islamic law", detail: "The Council of Senior Scholars advises the state. Its public role has narrowed in recent years." },
{ name: "Public Investment Fund", role: "State wealth fund", detail: "Chaired by the Crown Prince; it pays for many of the largest projects." },
], source: { name: "Basic Law of Governance (1992)", url: "https://www.constituteproject.org/constitution/Saudi_Arabia_2013" } }, compassRuler: { short: "Al Saud", name: "House of Saud", ideology: "Absolute monarchy under Islamic law; a state-led oil economy opening to private business", color: "#2f7d4f" }, parliament: { name: "Consultative Council (appointed)", seats: 151, lastElection: "Not elected: members are appointed by the King, last on 2 September 2024", nextElection: "No election; next appointment expected in 2028", source: { name: "Wikipedia: Consultative Assembly of Saudi Arabia", url: "https://en.wikipedia.org/wiki/Consultative_Assembly_of_Saudi_Arabia" }, parties: [
{ short: "Chair", spectrum: 0, name: "Speaker", seats: 1, color: "#6b4f2a", ideology: "Appointed by the King. There are no parties: these groups are roles, not political blocs." },
{ short: "Deputies", spectrum: 0, name: "Vice-speaker and assistant speaker", seats: 2, color: "#a8854b", ideology: "Appointed officers of the Council." },
{ short: "Women", spectrum: 0, name: "Other women members", seats: 29, color: "#8c3b2e", ideology: "Appointed. Women have held at least a fifth of seats since 2013." },
{ short: "Men", spectrum: 0, name: "Other men members", seats: 119, color: "#4f6b7a", ideology: "Appointed, often academics, former officials and business people." },
] }, ideas: [
{ title: "Vision 2030", text: "The government’s plan to rely less on oil, with tourism, industry and very large building projects. Several projects have been scaled back or delayed." },
{ title: "War in the region", text: "In 2026 Iran struck Saudi oil and military sites during its war with the United States and Israel, and Yemen’s Houthis attacked oil facilities and Red Sea shipping." },
{ title: "Social change", text: "Cinemas, concerts, mixed events and women at work have spread quickly since 2016." },
{ title: "Human rights", text: "The government presents its reforms as major progress. Rights groups report record executions and long prison terms for critics, including for online posts." },
{ title: "Jobs for citizens", text: "Quotas push firms to hire Saudis in work long done by foreigners." },
{ title: "Migrant workers", text: "Reforms have eased job changes, but rights groups say abuses under employer sponsorship persist." },
], laws: [
{ topic: "Same-sex marriage", status: "banned", summary: "Not recognised. Sex between people of the same sex is a crime under judges’ reading of Islamic law, with punishments that can be severe.", confidence: "estimate" },
{ topic: "Abortion", status: "restricted", summary: "Allowed mainly to protect the woman’s life or health, under medical approval; otherwise a crime.", confidence: "estimate" },
{ topic: "Women's rights", status: "restricted", summary: "Women may drive since 2018 and since 2019 adults may get a passport and travel without a male guardian. The 2022 Personal Status Law keeps guardianship in marriage and unequal rights in family matters, according to rights groups; the government says it protects women.", since: "2019", confidence: "official" },
{ topic: "Gender self-identification", status: "banned", summary: "There is no legal way to change one’s recorded sex by self-declaration.", confidence: "estimate" },
{ topic: "Assisted dying", status: "banned", summary: "Euthanasia and assisted suicide are forbidden.", confidence: "estimate" },
{ topic: "Drug possession", status: "banned", summary: "A crime with prison and, for foreigners, deportation. Trafficking can carry the death penalty.", confidence: "official" },
{ topic: "Face coverings", status: "legal", summary: "Face veils are common and not banned. The full covering is not required by law, and since 2019 officials have said women need not wear an abaya, though modest dress is expected.", confidence: "estimate" },
{ topic: "Citizenship", status: "restricted", summary: "Passed on mainly by a Saudi father. Birth in the country does not by itself give it, and naturalisation is rare.", confidence: "official" },
{ topic: "Family reunification", status: "restricted", summary: "Foreign workers may bring close family only if their job title and pay meet the conditions.", confidence: "estimate" },
{ topic: "Death penalty", status: "legal", summary: "Applied for murder, terrorism, drug trafficking and other crimes. Rights groups counted at least 356 executions in 2025, a record; the government says sentences follow due process.", confidence: "official" },
], lawSources: [
{ name: "Basic Law of Governance (1992)", url: "https://www.constituteproject.org/constitution/Saudi_Arabia_2013" },
{ name: "Human Rights Watch: record number of executions in 2025", url: "https://www.hrw.org/news/2026/01/13/saudi-arabia-record-number-of-executions-in-2025" },
{ name: "Wikipedia: Women’s rights in Saudi Arabia", url: "https://en.wikipedia.org/wiki/Women%27s_rights_in_Saudi_Arabia" },
{ name: "Wikipedia: LGBTQ rights in Saudi Arabia", url: "https://en.wikipedia.org/wiki/LGBTQ_rights_in_Saudi_Arabia" },
{ name: "Wikipedia: Saudi Arabian nationality law", url: "https://en.wikipedia.org/wiki/Saudi_Arabian_nationality_law" },
] };
