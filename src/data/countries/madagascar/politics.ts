import type { Politics, Leader } from '../../types';
// Portraits from Wikimedia Commons
import randrianirina from './portraits/randrianirina.jpg';
import rajaonarison from './portraits/rajaonarison.jpg';

const PRESIDENT: Leader = { title: 'President', name: 'Michael Randrianirina', since: '17 October 2025', portrait: randrianirina, portraitCredit: 'Presidential Executive Office of Russia, CC BY 4.0', bio: 'An army colonel born in 1974 in the southern Androy region, he was governor there from 2016 to 2018. He commanded the CAPSAT unit, which joined the 2025 protests, and took power after President Rajoelina left the country.', wiki: 'https://en.wikipedia.org/wiki/Michael_Randrianirina' };

export const politics: Politics = {
system: 'Military-led transition',
systemDefinition: 'Since October 2025 an army-led council headed by the President has held power, with a civilian government under a Prime Minister. The National Assembly still sits and the Senate is suspended. The authorities plan a referendum on a new constitution before a presidential election.',
headOfState: PRESIDENT,
headOfGovernment: { title: 'Prime Minister', name: 'Mamitiana Rajaonarison', party: 'No party', since: '15 March 2026', portrait: rajaonarison, portraitCredit: 'Aizawaiza ; crop by SenseiAC ., CC BY-SA 4.0', bio: 'A gendarmerie officer trained in Madagascar and France, he spent years at the anti-corruption bureau and headed the financial intelligence unit from 2021.', wiki: 'https://en.wikipedia.org/wiki/Mamitiana_Rajaonarison' },
power: { holders: [
{ name: 'President', role: 'Head of state', detail: 'Leads the transition, names the Prime Minister and dismissed a whole cabinet in March 2026.' },
{ name: 'Presidential council', role: 'Council for the Re-Foundation', detail: 'Army and gendarmerie officers who sit with the President at the head of the state.' },
{ name: 'Government', role: 'Runs daily affairs', detail: 'Ministers under the Prime Minister.' },
{ name: 'National Assembly', role: 'Makes the laws', detail: 'Elected in 2024. It impeached President Rajoelina in October 2025 and replaced its own president in November 2026.' },
{ name: 'High Constitutional Court', role: 'Rules on the constitution', detail: 'It recognised the new President and advises on the planned referendum.' },
{ name: 'Council of churches', role: 'Runs the national consultation', detail: 'The FFKM, an alliance of the main churches, gathers views on the future system of government.' },
], source: { name: 'Wikipedia: Michael Randrianirina', url: 'https://en.wikipedia.org/wiki/Michael_Randrianirina' } },
compassRuler: { short: 'Randrianirina', name: 'President Michael Randrianirina', ideology: 'Army-backed rule since the 2025 protests', color: '#4f6b4a' },
parliament: { name: 'National Assembly', seats: 163, lastElection: 'May 2024', nextElection: 'No date set',
source: { name: 'Wikipedia: 2024 Malagasy parliamentary election', url: 'https://en.wikipedia.org/wiki/2024_Malagasy_parliamentary_election' },
parties: [
{ short: 'IRMAR', spectrum: 0, name: 'Together with President Andry Rajoelina', seats: 84, color: '#f28c28', ideology: 'Coalition formed around the former President; many of its members have since joined a new platform backing the government' },
{ short: 'Ind', spectrum: 0, name: 'Independents', seats: 50, color: '#9a9a9a', ideology: 'No shared programme' },
{ short: 'Firaisankina', spectrum: 0, name: 'Firaisankina', seats: 22, color: '#2a6f97', ideology: 'Alliance that opposed Rajoelina and now supports the government', inGovernment: true },
{ short: 'FIVOI', spectrum: 0, name: 'Fiovana Ivoaran’ny eny Ifotony', seats: 4, color: '#6a4c93', ideology: 'Small party' },
{ short: 'Kolektifa', spectrum: 0, name: 'Kôlektifa an’ny Malagasy', seats: 1, color: '#8c3b2e', ideology: 'Small party' },
{ short: 'Greens', spectrum: -1, name: 'Madagascar Green Party', seats: 1, color: '#3d9b35', ideology: 'Environment' },
{ short: 'GJMP', spectrum: 0, name: 'Young Malagasy Patriots', seats: 1, color: '#c9a400', ideology: 'Small party' },
] },
ideas: [
{ title: 'Change of power', text: 'Protests over power and water cuts in September 2025 ended with the army unit CAPSAT backing them, Rajoelina leaving and Randrianirina taking office. He rejects the word coup.' },
{ title: 'The road to a vote', text: 'A referendum on a new constitution is planned first, then a presidential election. The authorities aim for 2027, but no dates were fixed by December 2026.' },
{ title: 'Water and electricity', text: 'Frequent cuts and the troubles of the state company Jirama sparked the protests and remain a test.' },
{ title: 'Corruption', text: 'The government has promised to pursue graft and said would-be ministers must take lie detector tests.' },
{ title: 'Poverty and food', text: 'Most people live on very little, and drought in the south brings hunger.' },
{ title: 'Cyclones', text: 'Cyclone Gezani badly damaged Toamasina, the main port, in February 2026.' },
],
laws: [
{ topic: 'Same-sex marriage', status: 'banned', since: '2007', summary: 'The 2007 marriage law forbids marriage between two people of the same sex. Same-sex relations are legal from age 21.', confidence: 'official' },
{ topic: 'Abortion', status: 'banned', summary: 'A crime in all circumstances under the penal code, with prison for women and helpers. Care after an abortion is allowed.', confidence: 'official' },
{ topic: "Women's rights", status: 'legal', since: '2019', summary: 'The constitution gives equal rights and a 2019 law targets gender-based violence. Custom can still put women at a disadvantage, for instance in inheritance.', confidence: 'official' },
{ topic: 'Gender self-identification', status: 'banned', summary: 'No procedure to change legal sex on records was found.', confidence: 'estimate' },
{ topic: 'Assisted dying', status: 'banned', summary: 'Euthanasia and assisted suicide are not permitted.', confidence: 'estimate' },
{ topic: 'Drug possession', status: 'banned', since: '1997', summary: 'Possessing drugs, cannabis included, is a crime, though cannabis is widely grown and used.', confidence: 'official' },
{ topic: 'Face coverings', status: 'legal', summary: 'No national ban on religious face veils was found.', confidence: 'estimate' },
{ topic: 'Citizenship', status: 'restricted', since: '2017', summary: 'Passed on by descent, from mother or father since 2017. Birth on the island alone does not give it, and dual citizenship is not recognised.', confidence: 'official' },
{ topic: 'Family reunification', status: 'restricted', summary: 'Close family of foreign residents may apply for visas, at the discretion of the authorities.', confidence: 'estimate' },
{ topic: 'Death penalty', status: 'banned', since: '2015', summary: 'Abolished by law. The last execution was in 1958.', confidence: 'official' },
],
lawSources: [
{ name: 'Law 2014-035 abolishing the death penalty', url: 'https://www.assemblee-nationale.mg/wp-content/uploads/2020/11/Loi-n°-2014-035-peine-de-mort-doc.pdf' },
{ name: 'Wikipedia: LGBTQ rights in Madagascar', url: 'https://en.wikipedia.org/wiki/LGBTQ_rights_in_Madagascar' },
{ name: 'Wikipedia: Abortion in Madagascar', url: 'https://en.wikipedia.org/wiki/Abortion_in_Madagascar' },
{ name: 'Wikipedia: Cannabis in Madagascar', url: 'https://en.wikipedia.org/wiki/Cannabis_in_Madagascar' },
{ name: 'CIA World Factbook: Madagascar', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/ma.json' },
],
};
