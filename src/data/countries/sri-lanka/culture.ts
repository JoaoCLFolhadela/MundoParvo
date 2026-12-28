import type { Culture } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
import issowade from './dishes/issowade.jpg';
import riceandcurry from './dishes/riceandcurry.jpg';
import watalappam from './dishes/watalappam.jpg';
import ceylontea from './drinks/ceylontea.jpg';
import thambili from './drinks/thambili.jpg';
import arrack from './drinks/arrack.jpg';

// No published Hofstede or trust-survey score was found for Sri Lanka: all seven scores below are estimates.
const behaviour: Culture['behaviour'] = { source: { name: "Hofstede 6-D model of national culture", url: "https://geerthofstede.com/research-and-vsm/dimension-data-matrix/" }, dimensions: [
{ id: "powerDistance", name: "Power distance", score: 80, low: "Flat, equal", high: "Hierarchical", example: "Elders, monks and officials are treated with marked respect." },
{ id: "individualism", name: "Individualism", score: 35, low: "Group & family first", high: "Self first", example: "Family has a large say in work and marriage." },
{ id: "achievement", name: "Achievement drive", score: 10, low: "Consensus, quality of life", high: "Competition, success", example: "Modesty and getting along are preferred to open rivalry." },
{ id: "uncertainty", name: "Uncertainty avoidance", score: 45, low: "Relaxed with risk", high: "Needs rules & security", example: "Plans bend easily to circumstance." },
{ id: "longTerm", name: "Long-term orientation", score: 45, low: "Tradition, quick results", high: "Pragmatic, saves", example: "Old customs guide life while families save for schooling." },
{ id: "indulgence", name: "Indulgence", score: 35, low: "Restrained", high: "Enjoys life freely", example: "Public behaviour is fairly reserved." },
{ id: "trust", name: "Trust in strangers", score: 15, low: "Careful with strangers", high: "Most people can be trusted", example: "Trust rests mostly on family and acquaintance." },
], traits: [
{ title: "Hospitality", text: "Guests are offered tea and food before business." },
{ title: "Ayubowan", text: "Palms pressed together and a wish for long life greet a visitor." },
{ title: "Cricket", text: "A national passion; the men won the World Cup in 1996." },
{ title: "Full moon days", text: "Each full moon is a holiday, with temple visits and no alcohol sales." },
{ title: "New Year", text: "Sinhalese and Tamils welcome the new year in April with games and sweets." },
{ title: "Eating by hand", text: "Rice and curry is mixed and eaten with the right hand." },
] };

export const culture: Culture = { customs: { title: "Customs", stats: [
{ label: "Languages", value: "Sinhala, Tamil", note: "Both are official. English is the link language.", confidence: "official", source: { name: "CIA World Factbook: Sri Lanka", url: "https://raw.githubusercontent.com/factbook/factbook.json/master/south-asia/ce.json" } },
{ label: "National day", value: "4 February", note: "Independence from Britain in 1948.", confidence: "official", source: { name: "CIA World Factbook: Sri Lanka", url: "https://raw.githubusercontent.com/factbook/factbook.json/master/south-asia/ce.json" } },
{ label: "UNESCO World Heritage sites", value: "8", year: "2026", note: "Six cultural and two natural.", confidence: "official", source: { name: "Wikipedia: List of World Heritage Sites in Sri Lanka", url: "https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Sri_Lanka" } },
] }, heritage: heritage, dress: dress, gastronomy: { about: "Rice, coconut, chilli and spices, with Sinhalese, Tamil, Muslim and Dutch Burgher threads.", ranking: { rank: 50, of: 100, score: 4.0, edition: "2026/27", hidden: true, source: { name: "TasteAtlas (rank and score not read; placeholder kept hidden)", url: "https://www.tasteatlas.com/best/cuisines" } }, dishes: [
{ course: "starter", name: "Isso wade", detail: "Crisp lentil fritters topped with whole prawns, sold by the sea.", image: issowade, imageCredit: '' },
{ course: "main", name: "Rice and curry", detail: "Rice ringed by small curries, sambol and crisp papadam.", image: riceandcurry, imageCredit: 'Lankan Foodie, CC BY-SA 4.0' },
{ course: "dessert", name: "Watalappam", detail: "A spiced coconut custard sweetened with palm jaggery.", image: watalappam, imageCredit: 'Ji-Elle, CC BY-SA 3.0' },
], drinks: [
{ name: "Ceylon tea", kind: "Hot drink", detail: "Black tea from the hill estates, often taken with milk and sugar.", image: ceylontea, imageCredit: 'Miya, CC BY-SA 4.0' },
{ name: "Thambili", kind: "Fresh juice", detail: "Water drunk straight from the orange king coconut.", image: thambili, imageCredit: 'Singhalawap, CC BY-SA 3.0' },
{ name: "Arrack", kind: "Spirit", detail: "Distilled from the sap of coconut flowers.", image: arrack, imageCredit: 'SilentBobxy2, CC BY-SA 3.0' },
] }, music: [
{ name: "Baila", detail: "Lively dance songs with Portuguese roots." },
{ name: "Kandyan drumming", detail: "The geta bera drum drives temple dances and processions." },
{ name: "Sinhala film song", detail: "Melodies long popular on radio and screen." },
{ name: "Sarala gee", detail: "Light classical songs, with W. D. Amaradeva the great voice." },
{ name: "Carnatic music", detail: "The South Indian classical tradition of Tamil communities." },
{ name: "Nurthi", detail: "Songs from the old musical theatre." },
], history: [
{ year: "c. 250 BC", event: "Buddhism arrives from India and takes root at Anuradhapura." },
{ year: "993", event: "Chola invaders from south India take Anuradhapura; Polonnaruwa later rises." },
{ year: "1505", event: "The Portuguese arrive; the Dutch later drive them out." },
{ year: "1815", event: "The Kingdom of Kandy falls, putting the whole island under British rule." },
{ year: "1948", event: "Ceylon becomes independent." },
{ year: "1972", event: "The country becomes a republic named Sri Lanka." },
{ year: "1983", event: "Civil war begins between the government and Tamil Tiger rebels; it ends in 2009." },
{ year: "2022", event: "Economic collapse and mass protests force President Rajapaksa to flee and resign." },
], behaviour: behaviour };
