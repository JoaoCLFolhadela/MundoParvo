import type { Culture } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish and drink photos: Wikimedia Commons, credited on each
import sate from './dishes/sate.jpg';
import rendang from './dishes/rendang.jpg';
import klepon from './dishes/klepon.jpg';
import jamu from './drinks/jamu.jpg';
import kopitubruk from './drinks/kopitubruk.jpg';
import cendol from './drinks/cendol.jpg';
import tuak from './drinks/tuak.jpg';

export const culture: Culture = {
customs: { title: 'Customs', stats: [
{"label": "Languages", "value": "Indonesian", "note": "The national language, shared by people who speak more than 700 others, Javanese most of all.", "confidence": "official", "source": {"name": "CIA World Factbook: Indonesia", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/id.json"}},
{"label": "National day", "value": "17 August", "note": "The declaration of independence in 1945.", "confidence": "official", "source": {"name": "CIA World Factbook: Indonesia", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/id.json"}},
{"label": "UNESCO World Heritage sites", "value": "10", "year": "2026", "note": "Six cultural and four natural.", "confidence": "official", "source": {"name": "CIA World Factbook: Indonesia", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/id.json"}},
] },
heritage,
dress,
gastronomy: {
about: 'Rice at the centre, with chilli pastes, coconut, peanuts and spices, and very different cooking from island to island.',
ranking: { rank: 50, of: 100, score: 4.0, edition: '2026/27', hidden: true, source: { name: 'TasteAtlas (rank and score not read; placeholder kept hidden)', url: 'https://www.tasteatlas.com/best/cuisines' } },
dishes: [
{ course: 'starter', name: "Sate", detail: "Small skewers of grilled meat, often with peanut sauce.", image: sate, imageCredit: 'Gunawan Kartapranata, CC BY-SA 4.0' },
{ course: 'main', name: "Rendang", detail: "Beef slowly cooked in coconut milk and spices until dark, from the Minangkabau of Sumatra.", image: rendang, imageCredit: 'Midori, CC BY 3.0' },
{ course: 'dessert', name: "Klepon", detail: "Green rice-flour balls filled with palm sugar and rolled in coconut.", image: klepon, imageCredit: 'Robijuniarta, CC BY-SA 4.0' },
],
drinks: [
{ name: "Jamu", kind: "Herbal drink", detail: "A traditional tonic of turmeric, ginger and other plants.", image: jamu, imageCredit: 'dpinpin, CC BY 2.0' },
{ name: "Kopi tubruk", kind: "Hot drink", detail: "Coffee grounds boiled or steeped straight in the glass with sugar.", image: kopitubruk, imageCredit: 'Gunawan Kartapranata, CC BY-SA 3.0' },
{ name: "Es cendol", kind: "Soft drink", detail: "Iced coconut milk with palm sugar and green rice-flour jelly.", image: cendol, imageCredit: 'Wiki Farazi, CC0' },
{ name: "Tuak", kind: "Palm wine", detail: "A lightly fermented drink of palm sap or rice.", image: tuak, imageCredit: 'Jpatokal, CC BY-SA 4.0' },
],
},
music: [{"name": "Gamelan", "detail": "Orchestras of bronze gongs and metal keys from Java and Bali."}, {"name": "Angklung", "detail": "Shaken bamboo tubes, from West Java."}, {"name": "Dangdut", "detail": "Hugely popular dance music with Indian, Malay and Arab touches."}, {"name": "Kroncong", "detail": "Gentle songs on small guitars with Portuguese roots."}, {"name": "Sasando", "detail": "A string instrument in a palm-leaf resonator, from Rote."}, {"name": "Pop Indonesia", "detail": "Ballads and bands with a large home audience."}],
history: [{"year": "7th century", "event": "The maritime kingdom of Srivijaya rises on Sumatra."}, {"year": "About 800", "event": "Borobudur is built on Java."}, {"year": "1293", "event": "The Majapahit kingdom is founded on Java."}, {"year": "15th century", "event": "Islam spreads through the trading ports."}, {"year": "1602", "event": "The Dutch East India Company is formed to control the spice trade."}, {"year": "1815", "event": "Mount Tambora erupts, one of the largest eruptions on record."}, {"year": "1883", "event": "Krakatoa explodes."}, {"year": "1928", "event": "The Youth Pledge declares one homeland, nation and language."}, {"year": "1942", "event": "Japan occupies the islands."}, {"year": "1945", "event": "Sukarno and Hatta declare independence."}, {"year": "1949", "event": "The Netherlands recognises sovereignty."}, {"year": "1955", "event": "The Bandung Conference brings together Asian and African states."}, {"year": "1965", "event": "After a failed coup, hundreds of thousands are killed in anti-communist purges."}, {"year": "1967", "event": "Suharto takes over and rules for three decades."}, {"year": "1998", "event": "Suharto resigns amid economic crisis and protest."}, {"year": "2004", "event": "The Indian Ocean tsunami devastates Aceh; the first direct presidential election is held."}, {"year": "2014", "event": "Joko Widodo becomes president."}, {"year": "2024", "event": "Prabowo Subianto is elected president."}],
behaviour: {"source": {"name": "Geert Hofstede, dimension data matrix (6 dimensions)", "url": "https://geerthofstede.com/research-and-vsm/dimension-data-matrix/"}, "dimensions": [{"id": "powerDistance", "name": "Power distance", "score": 78, "low": "Flat, equal", "high": "Hierarchical", "example": "Age and rank are shown clear respect."}, {"id": "individualism", "name": "Individualism", "score": 14, "low": "Group & family first", "high": "Self first", "example": "Family and neighbourhood come before the individual."}, {"id": "achievement", "name": "Achievement drive", "score": 46, "low": "Consensus, quality of life", "high": "Competition, success", "example": "Status matters, but open rivalry is avoided."}, {"id": "uncertainty", "name": "Uncertainty avoidance", "score": 48, "low": "Relaxed with risk", "high": "Needs rules & security", "example": "Plans stay flexible and harmony is prized."}, {"id": "longTerm", "name": "Long-term orientation", "score": 62, "low": "Tradition, quick results", "high": "Pragmatic, saves", "example": "People adapt and persist."}, {"id": "indulgence", "name": "Indulgence", "score": 38, "low": "Restrained", "high": "Enjoys life freely", "example": "Modesty and self-restraint are expected."}, {"id": "trust", "name": "Trust in strangers", "score": 5, "low": "Careful with strangers", "high": "Most people can be trusted", "example": "Few say most people can be trusted.", "year": "2018", "note": "Share saying \"most people can be trusted\" (Integrated Values Surveys).", "source": {"name": "Our World in Data: self-reported trust attitudes", "url": "https://ourworldindata.org/grapher/self-reported-trust-attitudes"}}], "traits": [{"title": "Gotong royong", "text": "Neighbours share work and help each other."}, {"title": "Harmony", "text": "Open conflict is avoided and a smile softens disagreement."}, {"title": "Musyawarah", "text": "Talking until there is agreement is an ideal."}, {"title": "Faith", "text": "Religion is a visible part of daily life."}, {"title": "Homecoming", "text": "At the end of Ramadan millions travel home to family."}, {"title": "Badminton", "text": "A national passion with many world champions."}]},
};
