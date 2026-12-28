import type { Politics } from '../../types';
// Portraits from Wikimedia Commons
import hassansheikh from './portraits/hassansheikh.jpg';
import barre from './portraits/barre.jpg';

export const politics: Politics = {
system: 'Federal parliamentary republic',
systemDefinition: 'Parliament elects the President, who names a Prime Minister to run the government with parliament’s approval. Federal member states have their own presidents and assemblies.',
headOfState: { title: "President", portrait: hassansheikh, portraitCredit: 'Villa Somalia, Public domain', "name": "Hassan Sheikh Mohamud", "since": "23 May 2022", "bio": "Born in 1955 in central Somalia, he was an academic and civil society organiser and co-founded a university in Mogadishu. He was president from 2012 to 2017 and returned in 2022.", "wiki": "https://en.wikipedia.org/wiki/Hassan_Sheikh_Mohamud" },
headOfGovernment: { title: "Prime Minister", party: 'No confirmed party', portrait: barre, portraitCredit: 'Government of Somalia, Public domain', "name": "Hamza Abdi Barre", "since": "25 June 2022", "bio": "Born in 1974, he worked in education and chaired the electoral commission of Jubaland before entering the federal parliament. He became prime minister in 2022.", "wiki": "https://en.wikipedia.org/wiki/Hamza_Abdi_Barre" },
power: { holders: [
{ name: 'President', role: 'Head of state', detail: 'Elected by parliament. Names the prime minister and heads the armed forces.' },
{ name: 'Prime Minister', role: 'Runs the government', detail: 'Chooses the cabinet.' },
{ name: 'Federal member states', role: 'Govern the regions', detail: 'Their presidents command their own forces and often challenge Mogadishu.' },
{ name: 'Clan elders', role: 'Settle disputes and pick delegates', detail: 'Customary law and clan ties shape who gets office.' },
{ name: 'Al-Shabaab', role: 'Armed insurgency', detail: 'Rules and taxes parts of the countryside by force.' },
], source: {"name": "CIA World Factbook: Somalia", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/africa/so.json"} },
compassRuler: { short: 'Hassan', name: 'Hassan Sheikh Mohamud', ideology: 'The President’s federal government', color: '#2f6b8a' },
parliament: { name: 'House of the People', seats: 275, lastElection: 'Late 2021 to May 2022, indirect', nextElection: 'Set for April 2027',
source: {"name": "Wikipedia: Federal Parliament of Somalia", "url": "https://en.wikipedia.org/wiki/Federal_Parliament_of_Somalia"},
parties: [
{"short": "Darod", "name": "Darod clan family", "seats": 61, "color": "#2f6b5a", "ideology": "A clan share of seats, not a party", "spectrum": 0},
{"short": "Hawiye", "name": "Hawiye clan family", "seats": 61, "color": "#8c3b2e", "ideology": "A clan share of seats, not a party", "spectrum": 0},
{"short": "Dir", "name": "Dir clan family", "seats": 61, "color": "#4f6b7a", "ideology": "A clan share of seats, not a party", "spectrum": 0},
{"short": "D-M", "name": "Digil and Mirifle clans", "seats": 61, "color": "#c98b3a", "ideology": "A clan share of seats, not a party", "spectrum": 0},
{"short": "Others", "name": "Smaller clans and minorities", "seats": 31, "color": "#9a7f6a", "ideology": "A clan share of seats, not a party", "spectrum": 0},
] },
ideas: [
{"title": "The term dispute", "text": "The terms of parliament and president were extended to five years in 2026. The opposition rejects it, and the Supreme Court ruled against it in November, then annulled its own ruling in December."},
{"title": "One person, one vote", "text": "The government plans to elect the lower house directly in April 2027, ending selection by clan delegates."},
{"title": "War with al-Shabaab", "text": "The group, linked to al-Qaeda, holds large rural areas and attacks towns. African Union troops support the army."},
{"title": "Federal strains", "text": "Puntland and Jubaland reject the constitutional changes and have suspended cooperation with Mogadishu."},
{"title": "Somaliland", "text": "It declared independence in 1991. Israel recognised it in December 2025; Somalia and the African Union reject this."},
{"title": "Drought and hunger", "text": "Failed rains repeatedly push millions towards hunger and force families to move."},
],
laws: [
{"topic": "Same-sex marriage", "status": "banned", "since": "1964", "summary": "Not recognised. Sex between men is a crime, punishable with up to three years in prison, and areas under strict religious rule impose death.", "confidence": "official"},
{"topic": "Abortion", "status": "restricted", "since": "2012", "summary": "Banned by the constitution except in cases of necessity, above all to save the woman’s life.", "confidence": "official"},
{"topic": "Women's rights", "status": "restricted", "since": "2012", "summary": "The constitution promises equality and bans female genital cutting, but the practice remains nearly universal and family law favours men.", "confidence": "official"},
{"topic": "Gender self-identification", "status": "banned", "summary": "No legal way to change the recorded sex.", "confidence": "estimate"},
{"topic": "Assisted dying", "status": "banned", "summary": "Euthanasia and helping a suicide are crimes.", "confidence": "estimate"},
{"topic": "Drug possession", "status": "banned", "summary": "Drugs are illegal. Khat, a chewed leaf, is legal and widely used.", "confidence": "estimate"},
{"topic": "Face coverings", "status": "legal", "summary": "No national ban. Many women cover, and al-Shabaab forces strict dress where it rules.", "confidence": "estimate"},
{"topic": "Citizenship", "status": "restricted", "summary": "Passed mainly by descent from a Somali father. Birth on Somali soil alone does not give it.", "confidence": "official"},
{"topic": "Family reunification", "status": "restricted", "summary": "No developed scheme for foreigners to bring relatives.", "confidence": "estimate"},
{"topic": "Death penalty", "status": "legal", "summary": "Carried out, including by firing squad after military court trials.", "confidence": "official"},
],
lawSources: [
{"name": "CIA World Factbook: Somalia", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/africa/so.json"},
{"name": "Wikipedia: Constitution of Somalia", "url": "https://en.wikipedia.org/wiki/Constitution_of_Somalia"},
{"name": "Wikipedia: LGBTQ rights in Somalia", "url": "https://en.wikipedia.org/wiki/LGBTQ_rights_in_Somalia"},
{"name": "Wikipedia: Abortion in Somalia", "url": "https://en.wikipedia.org/wiki/Abortion_in_Somalia"},
{"name": "Wikipedia: Somali nationality law", "url": "https://en.wikipedia.org/wiki/Somali_nationality_law"},
{"name": "Wikipedia: Capital punishment in Somalia", "url": "https://en.wikipedia.org/wiki/Capital_punishment_in_Somalia"},
],
};
