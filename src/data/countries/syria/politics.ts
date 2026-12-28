import type { Politics, Leader } from '../../types';
import sharaa from './portraits/sharaa.jpg';

const SHARAA: Omit<Leader, 'title'> = { name: 'Ahmed al-Sharaa', since: '29 January 2025', portrait: sharaa, portraitCredit: 'Original photo by Foreign, Commonwealth & Development Office, CC BY 4.0', bio: 'Born in Riyadh in 1982, he led the Islamist group Hayat Tahrir al-Sham, earlier tied to al-Qaeda before breaking with it. His forces led the offensive that ended Assad rule in December 2024, and he became transitional president the next month.', wiki: 'https://en.wikipedia.org/wiki/Ahmed_al-Sharaa' };

export const politics: Politics = {
system: 'Transitional presidential republic',
systemDefinition: 'A temporary constitution of March 2025 gives a transition of up to five years. The President leads both state and government, with no prime minister, and an Assembly chosen indirectly makes the laws.',
headOfState: { title: 'President', ...SHARAA },
headOfGovernment: { title: 'President', party: 'No party', ...SHARAA },
power: { holders: [
{ name: 'President', role: 'Heads state and government', detail: 'Appoints ministers, a third of the Assembly and the judges of the constitutional court, and commands the army.' },
{ name: 'Cabinet', role: 'Runs the ministries', detail: 'Ministers answer to the President.' },
{ name: 'People’s Assembly', role: 'Makes the laws', detail: 'Passes laws and the budget during the transition. It cannot remove the President.' },
{ name: 'Army and security forces', role: 'Hold the ground', detail: 'Former rebel groups have been folded into the new army, unevenly in places.' },
{ name: 'Local powers', role: 'Keep their own forces', detail: 'Suwayda’s Druze leadership stays outside government control. The Kurdish-led forces agreed in 2026 to join the state.' },
], source: { name: 'Constitutional declaration of March 2025', url: 'https://en.wikipedia.org/wiki/Constitutional_Declaration_of_the_Syrian_Arab_Republic' } },
compassRuler: { short: 'Sharaa', name: 'President al-Sharaa’s transitional leadership', ideology: 'Strong presidential rule by former Islamists, opening the economy to private business', color: '#2f6b4a' },
parliament: { name: 'People’s Assembly', seats: 210, lastElection: 'Indirect votes from October 2025; appointees named July 2026', nextElection: 'No date set; the Assembly sits for 30 months, renewable',
source: { name: 'Wikipedia: 2025 Syrian parliamentary election', url: 'https://en.wikipedia.org/wiki/2025_Syrian_parliamentary_election' },
parties: [
{ short: 'Oct 2025', spectrum: 0, name: 'Chosen in October 2025', seats: 119, color: '#2f6b4a', ideology: 'Picked by local electoral colleges. Parties did not stand: these groups show how members got their seats.' },
{ short: 'Later', spectrum: 0, name: 'Chosen in later rounds', seats: 18, color: '#7da64a', ideology: 'Picked by colleges in areas of the north and east that voted afterwards.' },
{ short: 'Appointed', spectrum: 0, name: 'Named by the President', seats: 70, color: '#8c3b2e', ideology: 'A third of the seats, filled by presidential decree.' },
{ short: 'Vacant', spectrum: 0, name: 'Vacant seats', seats: 3, color: '#a8a29a', ideology: 'Suwayda province did not vote.' },
] },
ideas: [
{ title: 'A transition', text: 'After more than fifty years of Assad family rule, a temporary constitution runs while a permanent one is to be written.' },
{ title: 'One state', text: 'Bringing all armed forces and regions under Damascus is a central and disputed task.' },
{ title: 'Communities', text: 'Deadly violence on the coast and in Suwayda in 2025 raised fears among Alawites, Druze and others.' },
{ title: 'Rebuilding', text: 'Much of the country’s housing, power and water was damaged in the war.' },
{ title: 'Sanctions lifted', text: 'Western states eased or ended most sanctions, opening the way to investment.' },
{ title: 'Return of refugees', text: 'Many Syrians who fled have come home, while millions remain abroad or displaced.' },
{ title: 'Israel', text: 'Israeli forces hold the Golan Heights and moved further into the south after 2024.' },
],
laws: [
{ topic: 'Same-sex marriage', status: 'banned', summary: 'Not recognised, and the penal code can punish sex between people of the same sex.', confidence: 'estimate' },
{ topic: 'Abortion', status: 'restricted', summary: 'A crime except to save the woman’s life.', confidence: 'estimate' },
{ topic: "Women's rights", status: 'restricted', summary: 'Women vote and work, but family law based on religion treats them unequally in marriage, divorce and inheritance.', confidence: 'estimate' },
{ topic: 'Gender self-identification', status: 'banned', summary: 'There is no way to change one’s recorded sex by self-declaration.', confidence: 'estimate' },
{ topic: 'Assisted dying', status: 'banned', summary: 'Euthanasia and assisted suicide are not allowed.', confidence: 'estimate' },
{ topic: 'Drug possession', status: 'banned', summary: 'A crime, with prison or compulsory treatment.', confidence: 'estimate' },
{ topic: 'Face coverings', status: 'legal', summary: 'No national ban on the face veil, and no requirement to wear it.', confidence: 'estimate' },
{ topic: 'Citizenship', status: 'restricted', summary: 'Passed on mainly by the father. A change for children of Syrian mothers was under discussion in 2026.', confidence: 'estimate' },
{ topic: 'Family reunification', status: 'restricted', summary: 'Foreigners need sponsorship and permits to bring relatives.', confidence: 'estimate' },
{ topic: 'Death penalty', status: 'legal', summary: 'Kept in law. In August 2026 a Damascus court sentenced Bashar al-Assad and others to death, Assad in his absence.', confidence: 'official' },
],
lawSources: [
{ name: 'CIA World Factbook: Syria', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/sy.json' },
{ name: 'Human Rights Watch: submission on Syria, July 2026', url: 'https://www.hrw.org/news/2026/07/16/submission-to-the-universal-periodic-review-of-syrian-arab-republic' },
{ name: 'Al Jazeera: death sentences, August 2026', url: 'https://aljazeera.com/news/2026/8/11/bashar-al-assad-atef-najib-sentenced-to-death-in-landmark-syria-trial' },
{ name: 'Wikipedia: Human rights in Syria', url: 'https://en.wikipedia.org/wiki/Human_rights_in_Syria' },
],
};
