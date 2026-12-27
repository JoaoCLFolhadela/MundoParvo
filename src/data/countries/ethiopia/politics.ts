import type { Politics } from '../../types';
// Portraits from Wikimedia Commons
import taye from './portraits/taye.jpg';
import abiy from './portraits/abiy.jpg';

export const politics: Politics = {
system: 'Federal parliamentary republic',
systemDefinition: 'Parliament chooses a largely ceremonial President, while the Prime Minister governs. The regions are drawn largely along ethnic lines. An amendment of December 2026 replaces this with a presidential system from April 2027.',
headOfState: { title: 'President', name: 'Taye Atske Selassie', since: '7 October 2024', portrait: taye, portraitCredit: 'Ministry of Foreign Affairs of Ethiopia, Public domain', bio: 'Born in 1956 in Debarq, near Gondar, he is a career diplomat who served as ambassador to Egypt and to the United Nations, and then as foreign minister.', wiki: 'https://en.wikipedia.org/wiki/Taye_Atske_Selassie' },
headOfGovernment: { title: 'Prime Minister', party: 'Prosperity Party', name: 'Abiy Ahmed', since: '2 April 2018', portrait: abiy, portraitCredit: 'Ethiopia Prime Minister\'s Office, Public domain', bio: 'Born in 1976 in Beshasha, he was an army intelligence officer and later minister of science. He won the Nobel Peace Prize in 2019 and is due to become executive president in April 2027.', wiki: 'https://en.wikipedia.org/wiki/Abiy_Ahmed' },
power: { holders: [
{ name: 'Prime Minister', role: 'Runs the government', detail: 'Leads the cabinet and commands the armed forces.' },
{ name: 'House of Peoples’ Representatives', role: 'Makes the laws', detail: 'The lower house, where the ruling party holds nearly every seat.' },
{ name: 'House of the Federation', role: 'Reads the constitution', detail: 'The upper house represents the peoples and settles constitutional disputes.' },
{ name: 'Regional states', role: 'Run their regions', detail: 'They have their own councils, presidents and police.' },
{ name: 'President', role: 'Head of state', detail: 'Mainly ceremonial until the new system starts.' },
], source: { name: 'Constitution of Ethiopia (1995)', url: 'https://www.wipo.int/wipolex/en/legislation/details/7523' } },
parliament: { name: 'House of Peoples’ Representatives', seats: 547, lastElection: 'June 2026', nextElection: '2031',
source: { name: 'Wikipedia: 2026 Ethiopian general election', url: 'https://en.wikipedia.org/wiki/2026_Ethiopian_general_election' },
parties: [
{ short: 'Medrek', spectrum: -1, name: 'Medrek', seats: 3, color: '#2a9d8f', ideology: 'Opposition alliance, federalist' },
{ short: 'EZEMA', spectrum: 0, name: 'Ethiopian Citizens for Social Justice', seats: 13, color: '#203ff2', ideology: 'Citizenship-based politics, not ethnic' },
{ short: 'Small', spectrum: 0, name: 'Ten small parties', seats: 10, color: '#8d8d8d', ideology: 'One seat each, mostly regional' },
{ short: 'Ind', spectrum: 0, name: 'Independents', seats: 8, color: '#c4c4c4', ideology: 'No party' },
{ short: 'CUD', spectrum: 0, name: 'Coalition for Unity and Democracy', seats: 2, color: '#d14d8c', ideology: 'Opposition' },
{ short: 'FEP', spectrum: 0, name: 'Freedom and Equality Party', seats: 3, color: '#6cbf4b', ideology: 'Opposition' },
{ short: 'PP', spectrum: 1, name: 'Prosperity Party', seats: 438, color: '#e9b400', ideology: 'Ruling party: national unity and economic reform', inGovernment: true },
{ short: 'NaMA', spectrum: 2, name: 'National Movement of Amhara', seats: 6, color: '#b97433', ideology: 'Amhara nationalism' },
{ short: 'ADFM', spectrum: 1, name: 'Amhara Democratic Force Movement', seats: 3, color: '#7a5230', ideology: 'Amhara regional party' },
] },
ideas: [
{ title: 'A new constitution', text: 'The switch to a presidential system would let Abiy Ahmed serve two six-year terms from 2027.' },
{ title: 'Armed conflict', text: 'Fighting continues in Amhara and Oromia, and Tigray did not vote in 2026.' },
{ title: 'Ethnic federalism', text: 'Whether regions should follow ethnic lines is the deepest argument in politics.' },
{ title: 'Economic reform', text: 'Floating the currency and opening banking and telecoms came with high prices.' },
{ title: 'Access to the sea', text: 'The government wants a route to the Red Sea, straining ties with Eritrea.' },
{ title: 'The Nile', text: 'The great dam is a source of pride and of quarrel with Egypt.' },
],
laws: [
{ topic: 'Same-sex marriage', status: 'banned', summary: 'The constitution speaks of marriage between men and women, and same-sex acts are a crime.', confidence: 'official' },
{ topic: 'Abortion', status: 'restricted', since: '2005', summary: 'Allowed after rape or incest, to protect the woman’s life or health, for serious fetal deformity, or if she cannot raise the child.', confidence: 'official' },
{ topic: "Women's rights", status: 'restricted', since: '1995', summary: 'The constitution guarantees equality, but rape within marriage is not a crime and early marriage still happens.', confidence: 'estimate' },
{ topic: 'Gender self-identification', status: 'banned', summary: 'There is no way to change legal sex by declaration.', confidence: 'estimate' },
{ topic: 'Assisted dying', status: 'banned', summary: 'Helping someone to die is a crime.', confidence: 'estimate' },
{ topic: 'Drug possession', status: 'banned', summary: 'Possessing narcotics such as cannabis is a crime. Khat is legal and widely chewed.', confidence: 'estimate' },
{ topic: 'Face coverings', status: 'legal', summary: 'No national ban on religious face veils was found.', confidence: 'estimate' },
{ topic: 'Citizenship', status: 'restricted', summary: 'Passed on by an Ethiopian parent, not by birth on the soil. Naturalisation takes four years, and dual citizenship is not recognised.', confidence: 'official' },
{ topic: 'Family reunification', status: 'restricted', summary: 'No clear general right for foreigners to bring relatives; residence is granted case by case.', confidence: 'estimate' },
{ topic: 'Death penalty', status: 'legal', summary: 'Still in law for grave crimes. The last known execution was in 2007.', confidence: 'official' },
],
lawSources: [
{ name: 'Constitution of Ethiopia (1995)', url: 'https://www.wipo.int/wipolex/en/legislation/details/7523' },
{ name: 'Center for Reproductive Rights: Ethiopia', url: 'https://reproductiverights.org/maps/abortion-laws-by-country/ethiopia/' },
{ name: 'Human Dignity Trust: Ethiopia', url: 'https://humandignitytrust.org/country-profile/ethiopia' },
{ name: 'Wikipedia: Ethiopian nationality law', url: 'https://en.wikipedia.org/wiki/Ethiopian_nationality_law' },
{ name: 'Wikipedia: Capital punishment in Ethiopia', url: 'https://en.wikipedia.org/wiki/Capital_punishment_in_Ethiopia' },
],
};
