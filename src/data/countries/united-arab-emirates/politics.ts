import type { Politics } from '../../types';
// Portraits from Wikimedia Commons
import mbz from './portraits/mbz.jpg';
import mbr from './portraits/mbr.jpg';

export const politics: Politics = { system: "Federation of monarchies", systemDefinition: "Seven emirates, each ruled by its own hereditary ruler, share a federal government. The seven rulers form the Supreme Council, the highest authority, which chooses the President. There are no political parties and no direct popular elections.", headOfState: { title: "President", name: "Mohamed bin Zayed Al Nahyan", since: "14 May 2022", portrait: mbz, portraitCredit: 'Press Service of the President of the Republic of Azerbaijan, CC BY 4.0', bio: "Born in 1961, he is the Ruler of Abu Dhabi and a son of the federation’s founder, Sheikh Zayed. He was crown prince from 2004 and became President in 2022.", wiki: "https://en.wikipedia.org/wiki/Mohamed_bin_Zayed_Al_Nahyan" }, headOfGovernment: { title: "Prime Minister and Vice President", party: "No party", name: "Mohammed bin Rashid Al Maktoum", since: "January 2006", portrait: mbr, portraitCredit: 'http://www.president.gov.ua/, CC BY 4.0', bio: "Born in 1949, he has ruled Dubai since 2006 and leads the federal cabinet. He is closely linked with Dubai’s rapid growth as a centre of trade, travel and finance.", wiki: "https://en.wikipedia.org/wiki/Mohammed_bin_Rashid_Al_Maktoum" }, power: { holders: [
{"name": "Supreme Council", "role": "The seven rulers", "detail": "Sets general policy, approves federal laws and elects the President. Abu Dhabi and Dubai carry the most weight."},
{"name": "President", "role": "Ruler of Abu Dhabi", "detail": "Commands the armed forces, appoints the Prime Minister and issues laws and decrees."},
{"name": "Prime Minister", "role": "Ruler of Dubai", "detail": "Leads the federal Council of Ministers."},
{"name": "Emirate rulers", "role": "Local government", "detail": "Each emirate keeps wide powers, including over its own oil and much of its courts and economy."},
{"name": "State investment funds", "role": "Ruling families and government", "detail": "Funds such as ADIA and Mubadala invest oil wealth at home and abroad."},
], source: { name: 'CIA World Factbook: government', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/ae.json' } }, compassRuler: { short: 'Rulers', name: 'Ruling families of the emirates', ideology: 'Hereditary rule with an open, trade-friendly economy and tight limits on political dissent', color: '#2f6b5a' }, parliament: { name: 'Federal National Council (advisory)', seats: 40, lastElection: 'October 2023: 20 chosen by limited electoral colleges, 20 appointed by the rulers', nextElection: 'October 2027', source: { name: 'Wikipedia: Federal National Council', url: 'https://en.wikipedia.org/wiki/Federal_National_Council' }, parties: [
{"short": "Abu Dhabi", "spectrum": 0, "name": "Abu Dhabi seats", "seats": 8, "color": "#2f6b5a", "ideology": "Members for this emirate, half chosen by electoral college and half appointed by its ruler. There are no parties."},
{"short": "Dubai", "spectrum": 0, "name": "Dubai seats", "seats": 8, "color": "#4f6b7a", "ideology": "Members for this emirate, half chosen by electoral college and half appointed by its ruler. There are no parties."},
{"short": "Sharjah", "spectrum": 0, "name": "Sharjah seats", "seats": 6, "color": "#8c3b2e", "ideology": "Members for this emirate, half chosen by electoral college and half appointed by its ruler. There are no parties."},
{"short": "R. Khaimah", "spectrum": 0, "name": "Ras Al Khaimah seats", "seats": 6, "color": "#a8854b", "ideology": "Members for this emirate, half chosen by electoral college and half appointed by its ruler. There are no parties."},
{"short": "Ajman", "spectrum": 0, "name": "Ajman seats", "seats": 4, "color": "#6b4f2a", "ideology": "Members for this emirate, half chosen by electoral college and half appointed by its ruler. There are no parties."},
{"short": "Fujairah", "spectrum": 0, "name": "Fujairah seats", "seats": 4, "color": "#6f7a5a", "ideology": "Members for this emirate, half chosen by electoral college and half appointed by its ruler. There are no parties."},
{"short": "U. Quwain", "spectrum": 0, "name": "Umm Al Quwain seats", "seats": 4, "color": "#9a7f6a", "ideology": "Members for this emirate, half chosen by electoral college and half appointed by its ruler. There are no parties."},
] }, ideas: [
{"title": "Beyond oil", "text": "Trade, tourism, finance, aviation and technology are pushed so that the economy depends less on oil."},
{"title": "Own oil policy", "text": "The country left OPEC on 1 May 2026 to set its own output."},
{"title": "War with Iran", "text": "In 2026 Iran struck the country with missiles and drones during its war with the United States and Israel; most were intercepted."},
{"title": "Tolerance and control", "text": "The government promotes religious coexistence and social openness. Rights groups report that criticism of the authorities is severely punished."},
{"title": "Jobs for citizens", "text": "Quotas require private firms to hire more Emiratis."},
{"title": "Migrant workers", "text": "Rights groups report abuses of foreign workers tied to their sponsors; the government points to labour reforms."},
{"title": "Reach abroad", "text": "It is an active player from Yemen to Africa. It denies accusations of arming a side in Sudan’s war."},
], laws: [
{"topic": "Same-sex marriage", "status": "banned", "summary": "Not recognised, and sex between people of the same sex can be prosecuted.", "confidence": "estimate"},
{"topic": "Abortion", "status": "restricted", "summary": "Allowed to save the woman’s life, for severe foetal conditions and, since 2024, after rape or incest, within time limits.", "since": "2024", "confidence": "official"},
{"topic": "Women's rights", "status": "restricted", "summary": "Half the Federal National Council is women, and women study and work widely. Family law still treats men and women differently, including in marriage and inheritance for Muslims.", "confidence": "estimate"},
{"topic": "Gender self-identification", "status": "banned", "summary": "There is no way to change one’s recorded sex by self-declaration.", "confidence": "estimate"},
{"topic": "Assisted dying", "status": "banned", "summary": "Euthanasia and assisted suicide are forbidden.", "confidence": "estimate"},
{"topic": "Drug possession", "status": "banned", "summary": "A crime with prison or ordered treatment, and deportation for many foreigners. Trafficking can carry the death penalty.", "since": "2021", "confidence": "estimate"},
{"topic": "Face coverings", "status": "legal", "summary": "The face veil and the traditional face mask are allowed and not required.", "confidence": "estimate"},
{"topic": "Citizenship", "status": "restricted", "summary": "Passed on mainly by an Emirati father. Birth in the country does not give it, and naturalisation is rare.", "confidence": "official"},
{"topic": "Family reunification", "status": "restricted", "summary": "Foreign residents may bring close family only if their pay and housing meet set conditions.", "confidence": "estimate"},
{"topic": "Death penalty", "status": "legal", "summary": "Kept for murder, drug trafficking, terrorism and other crimes. Executions are carried out from time to time.", "confidence": "estimate"},
], lawSources: [
{"name": "CIA World Factbook: United Arab Emirates", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/ae.json"},
{"name": "The National: abortion allowed in rape and incest cases", "url": "https://thenationalnews.com/news/uae/2024/06/20/uae-to-permit-abortions-in-rape-and-incest-cases-in-landmark-legal-reform"},
{"name": "Wikipedia: Emirati nationality law", "url": "https://en.wikipedia.org/wiki/Emirati_nationality_law"},
{"name": "Wikipedia: Human rights in the United Arab Emirates", "url": "https://en.wikipedia.org/wiki/Human_rights_in_the_United_Arab_Emirates"},
{"name": "NPR: changes to laws on sex, alcohol and business", "url": "https://www.npr.org/2022/01/11/1071880009/uae-laws-business-sex-marriage-alcohol-cbd"},
] };
