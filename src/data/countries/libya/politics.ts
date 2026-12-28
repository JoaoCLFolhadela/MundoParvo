import type { Politics } from '../../types';
// Portraits from Wikimedia Commons
import menfi from './portraits/menfi.jpg';
import dbeibeh from './portraits/dbeibeh.jpg';

export const politics: Politics = {
system: 'Divided transitional government',
systemDefinition: 'An interim arrangement without a permanent constitution. A Presidential Council acts as head of state, and two rival governments, in Tripoli and in the east, each claim to run the country.',
headOfState: { title: "President of the Presidential Council", name: "Mohamed al-Menfi", since: "15 March 2021", portraitCredit: 'Press Service of the President of the Republic of Azerbaijan, CC BY 4.0', bio: "Born in Tobruk in 1976, he is a diplomat who served as ambassador to Greece. A UN-backed forum chose him in February 2021 to chair the Presidential Council.", wiki: "https://en.wikipedia.org/wiki/Mohamed_al-Menfi", portrait: menfi },
headOfGovernment: { title: "Prime Minister (Tripoli)", party: "Libya Future", name: "Abdul Hamid Dbeibeh", since: "15 March 2021", portraitCredit: '© European Union, 2024, CC BY 4.0', bio: "A businessman born in Misrata in 1959, he ran a large state construction company under Gaddafi. He was chosen in 2021 to govern until elections that have not been held.", wiki: "https://en.wikipedia.org/wiki/Abdul_Hamid_Dbeibeh", portrait: dbeibeh },
power: { holders: [
{"name": "Presidential Council", "role": "Collective head of state", "detail": "Three members, one from each historic region."},
{"name": "Government of National Unity", "role": "Governs from Tripoli", "detail": "Led by Abdul Hamid Dbeibeh and recognised by the UN."},
{"name": "Eastern government", "role": "Rival cabinet", "detail": "Led by Osama Hammad and backed by the House and the eastern army."},
{"name": "Libyan National Army", "role": "Rules much of the east and south", "detail": "Commanded by Saddam Haftar, named in December 2026 to succeed his father Khalifa."},
{"name": "House of Representatives", "role": "Parliament", "detail": "Elected in 2014 and sitting mainly in the east."},
{"name": "High Council of State", "role": "Advisory chamber", "detail": "Sits in Tripoli, chaired by Mohammed Takala."},
], source: {"name": "Wikipedia: Government of National Stability", "url": "https://en.wikipedia.org/wiki/Government_of_National_Stability"} },
compassRuler: { short: 'GNU', name: 'Government of National Unity', ideology: 'Interim cabinet in Tripoli', color: '#4f6b7a' },
parliament: {"name": "House of Representatives", "seats": 200, "lastElection": "June 2014", "nextElection": "Not set; a deal of August 2026 promises elections within two years", "source": {"name": "Wikipedia: House of Representatives (Libya)", "url": "https://en.wikipedia.org/wiki/House_of_Representatives_(Libya)"}, "parties": [{"short": "Speaker", "spectrum": 0, "name": "Speaker", "seats": 1, "color": "#6b4f2a", "ideology": "Al-Salhin El-Obeidi, chosen in October 2026. Members were elected as individuals: these groups are roles, not political blocs."}, {"short": "Deputies", "spectrum": 0, "name": "Deputy speakers", "seats": 2, "color": "#a8854b", "ideology": "Help the Speaker lead the House."}, {"short": "Rapporteur", "spectrum": 0, "name": "Rapporteur", "seats": 1, "color": "#8c3b2e", "ideology": "Records and reports the business of the House."}, {"short": "Members", "spectrum": 0, "name": "Other seats", "seats": 196, "color": "#4f6b7a", "ideology": "Independents. Some seats are vacant, and 32 of the 200 are reserved for women."}]},
ideas: [
{"title": "A divided state", "text": "Two governments, one in Tripoli and one in the east, each with armed backers, dispute who rules."},
{"title": "Elections still waiting", "text": "The vote planned for December 2021 was never held. A UN-backed deal of August 2026 aims at elections within two years."},
{"title": "Oil money", "text": "Control of oil revenue and the central bank lies behind much of the conflict."},
{"title": "Prices and power cuts", "text": "A weaker dinar and failing electricity brought protests in Tripoli in 2026."},
{"title": "Armed groups", "text": "Militias hold real power in many places, and clashes break out."},
{"title": "Migration", "text": "Many cross towards Europe from this coast. Rights groups report grave abuse of migrants."},
],
laws: [
{"topic": "Same-sex marriage", "status": "banned", "summary": "Not recognised. Sex between people of the same sex can bring up to five years in prison.", "confidence": "estimate"},
{"topic": "Abortion", "status": "restricted", "summary": "A crime except to save the woman’s life.", "confidence": "estimate"},
{"topic": "Women's rights", "status": "restricted", "summary": "Women vote, stand for office and work, but family law treats them unequally in marriage, divorce and inheritance.", "confidence": "estimate"},
{"topic": "Gender self-identification", "status": "banned", "summary": "There is no way to change one’s recorded sex by self-declaration.", "confidence": "estimate"},
{"topic": "Assisted dying", "status": "banned", "summary": "Euthanasia and assisted suicide are forbidden.", "confidence": "estimate"},
{"topic": "Drug possession", "status": "banned", "summary": "A crime with prison terms. Alcohol is banned too.", "confidence": "estimate"},
{"topic": "Face coverings", "status": "legal", "summary": "The face veil is allowed and not required.", "confidence": "estimate"},
{"topic": "Citizenship", "status": "restricted", "summary": "Passed on mainly by a Libyan father. Naturalisation is difficult, and many long-settled people lack papers.", "confidence": "estimate"},
{"topic": "Family reunification", "status": "restricted", "summary": "Foreign residents have no clear general right to bring relatives.", "confidence": "estimate"},
{"topic": "Death penalty", "status": "legal", "summary": "Kept for many crimes, and courts still pass death sentences. No official executions have been reported since 2010, though unlawful killings occur.", "confidence": "estimate"},
],
lawSources: [
{"name": "CIA World Factbook: Libya", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/africa/ly.json"},
{"name": "Wikipedia: Abortion in Libya", "url": "https://en.wikipedia.org/wiki/Abortion_in_Libya"},
{"name": "Wikipedia: Capital punishment in Libya", "url": "https://en.wikipedia.org/wiki/Capital_punishment_in_Libya"},
{"name": "Human Dignity Trust: Libya", "url": "https://www.humandignitytrust.org/country-profile/libya"},
{"name": "Wikipedia: Libyan nationality law", "url": "https://en.wikipedia.org/wiki/Libyan_nationality_law"},
],
};
