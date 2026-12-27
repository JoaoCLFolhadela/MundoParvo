import type { Politics, Leader } from '../../types';
// Portrait from Wikimedia Commons
import tinubu from './portraits/tinubu.jpg';

const TINUBU: Omit<Leader, 'title'> = { name: 'Bola Ahmed Tinubu', since: '29 May 2023', portrait: tinubu, portraitCredit: 'Nosa Asemota, CC BY-SA 4.0', bio: 'Born in 1952, he worked as an accountant, became a senator and then governed Lagos State from 1999 to 2007. He helped found the All Progressives Congress and won the presidency in 2023. He is standing again in 2027.', wiki: 'https://en.wikipedia.org/wiki/Bola_Tinubu' };

export const politics: Politics = {
system: 'Federal presidential republic',
systemDefinition: 'The President is elected by the people and is both head of state and head of government. The National Assembly has two houses, the Senate and the House of Representatives. The 36 states have their own governors and legislatures.',
headOfState: { title: 'President', ...TINUBU },
headOfGovernment: { title: 'President', party: 'All Progressives Congress', ...TINUBU },
power: { holders: [
{ name: 'President', role: 'Heads state and government', detail: 'Commands the forces, appoints ministers and may serve two four-year terms.' },
{ name: 'National Assembly', role: 'Makes the laws', detail: 'Passes the budget and confirms appointments.' },
{ name: 'State governors', role: 'Run the 36 states', detail: 'They control large budgets and weigh heavily inside the parties.' },
{ name: 'Supreme Court', role: 'Final court', detail: 'Also settles disputed presidential elections.' },
{ name: 'Traditional rulers', role: 'Customary authority', detail: 'Figures such as the Sultan of Sokoto and the Ooni of Ife have no formal power but much influence.' },
], source: { name: 'Constitution of the Federal Republic of Nigeria (1999)', url: 'https://en.wikipedia.org/wiki/Constitution_of_Nigeria' } },
parliament: { name: 'Senate', seats: 109, lastElection: 'February 2023', nextElection: '16 January 2027',
source: { name: 'Wikipedia: Senate of Nigeria, current seats', url: 'https://en.wikipedia.org/wiki/Senate_of_Nigeria' },
parties: [
{ short: 'PDP', spectrum: 0, name: 'Peoples Democratic Party', seats: 4, color: '#006903', ideology: 'Centre to centre-right; governed from 1999 to 2015' },
{ short: 'NDC', spectrum: 0, name: 'Nigeria Democratic Congress', seats: 3, color: '#3e4095', ideology: 'A new opposition party' },
{ short: 'ADC', spectrum: 0, name: 'African Democratic Congress', seats: 8, color: '#12a551', ideology: 'Centrist; the largest opposition bloc' },
{ short: 'Accord', spectrum: 0, name: 'Accord', seats: 1, color: '#9ee181', ideology: 'Small centrist party' },
{ short: 'APGA', spectrum: 1, name: 'All Progressives Grand Alliance', seats: 1, color: '#d9b23d', ideology: 'Regional party of the southeast' },
{ short: 'APC', spectrum: 1, name: 'All Progressives Congress', seats: 88, color: '#4a9fd8', ideology: 'Centre-right, broad; the President’s party', inGovernment: true },
{ short: 'Other', spectrum: 0, name: 'Vacant or not listed', seats: 4, color: '#c9b99a', ideology: 'Empty seats' },
] },
ideas: [
{ title: 'Painful reforms', text: 'Ending the petrol subsidy and freeing the naira in 2023 sent prices soaring.' },
{ title: 'Insecurity', text: 'Jihadist groups, armed bandits and kidnappers trouble large areas.' },
{ title: 'Drift to the ruling party', text: 'Waves of defections have left the opposition much smaller in the National Assembly.' },
{ title: 'North and south', text: 'Parties balance offices between regions and faiths.' },
{ title: 'Oil and the Delta', text: 'Oil pays the state, while theft and spills damage the Niger Delta.' },
{ title: 'State police', text: 'Whether states should run their own police forces is widely argued.' },
],
laws: [
{ topic: 'Same-sex marriage', status: 'banned', since: '2014', summary: 'Banned by law, with prison terms. Same-sex relations are crimes, and some northern states allow the death penalty for them.', confidence: 'official' },
{ topic: 'Abortion', status: 'restricted', summary: 'A crime except to save the woman’s life.', confidence: 'official' },
{ topic: "Women's rights", status: 'restricted', summary: 'The constitution forbids sex discrimination, but customary and religious rules still treat women unequally. A 2015 law targets violence.', confidence: 'official' },
{ topic: 'Gender self-identification', status: 'banned', summary: 'No law allows a change of legal sex.', confidence: 'estimate' },
{ topic: 'Assisted dying', status: 'banned', summary: 'Euthanasia and assisted suicide are crimes.', confidence: 'estimate' },
{ topic: 'Drug possession', status: 'banned', summary: 'Possessing drugs, cannabis included, is a crime that can bring prison.', confidence: 'official' },
{ topic: 'Face coverings', status: 'legal', summary: 'No national ban on face veils.', confidence: 'estimate' },
{ topic: 'Citizenship', status: 'restricted', summary: 'Passed on by parents and grandparents, not by birth on the soil alone. Naturalisation takes 15 years of residence.', confidence: 'official' },
{ topic: 'Family reunification', status: 'restricted', summary: 'Permit holders may bring close family. The constitution lets foreign wives of citizens register, but not foreign husbands.', confidence: 'estimate' },
{ topic: 'Death penalty', status: 'legal', summary: 'In force for crimes such as murder and armed robbery. Sentences are common, executions rare.', confidence: 'official' },
],
lawSources: [
{ name: 'Wikipedia: LGBTQ rights in Nigeria', url: 'https://en.wikipedia.org/wiki/LGBTQ_rights_in_Nigeria' },
{ name: 'Wikipedia: Abortion in Nigeria', url: 'https://en.wikipedia.org/wiki/Abortion_in_Nigeria' },
{ name: 'Wikipedia: Capital punishment in Nigeria', url: 'https://en.wikipedia.org/wiki/Capital_punishment_in_Nigeria' },
{ name: 'Wikipedia: Cannabis in Nigeria', url: 'https://en.wikipedia.org/wiki/Cannabis_in_Nigeria' },
{ name: 'Wikipedia: Nigerian nationality law', url: 'https://en.wikipedia.org/wiki/Nigerian_nationality_law' },
],
};
