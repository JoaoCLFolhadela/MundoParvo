import type { Culture } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish and drink photos: Wikimedia Commons, credited on each
import momo from './dishes/momo.jpg';
import dalbhat from './dishes/dalbhat.jpg';
import yomari from './dishes/yomari.jpg';
import raksi from './drinks/raksi.jpg';
import tongba from './drinks/tongba.jpg';
import chiya from './drinks/chiya.jpg';

export const culture: Culture = {
customs: {"title": "Customs", "stats": [{"label": "Languages", "value": "Nepali", "note": "The official language, first language of 45% of people. Maithili, Bhojpuri, Tharu, Tamang and many others are widely spoken, and provinces may adopt more.", "confidence": "official", "source": {"name": "CIA World Factbook: Nepal", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/south-asia/np.json"}}, {"label": "National day", "value": "20 September", "note": "Constitution Day, marking the 2015 constitution. The date can shift with the Nepali calendar.", "confidence": "official", "source": {"name": "CIA World Factbook: Nepal", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/south-asia/np.json"}}, {"label": "UNESCO World Heritage sites", "value": "4", "year": "2026", "note": "Two cultural and two natural.", "confidence": "official", "source": {"name": "Wikipedia: List of World Heritage Sites in Nepal", "url": "https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Nepal"}}]},
heritage,
dress,
gastronomy: {"about": "Rice, lentils and pickles at the centre, with Newar, hill, Tharu and Tibetan traditions around them.", "ranking": {"rank": 50, "of": 100, "score": 4.0, "edition": "2026/27", "hidden": true, "source": {"name": "TasteAtlas (rank and score not read; placeholder kept hidden)", "url": "https://www.tasteatlas.com/best/cuisines"}}, dishes: [
{"course": "starter", "name": "Momo", "detail": "Steamed dumplings filled with meat or vegetables, with a spicy tomato dip.", "imageCredit": 'Ritesh Man Tamrakar, CC BY-SA 2.0', image: momo },
{"course": "main", "name": "Dal bhat", "detail": "Rice with lentil soup, vegetable curry and pickle, eaten twice a day by many.", "imageCredit": 'Subhashish Panigrahi, CC BY-SA 4.0', image: dalbhat },
{"course": "dessert", "name": "Yomari", "detail": "A Newar rice-flour dumpling with a sweet filling of molasses and sesame.", "imageCredit": 'Ritesh Man Tamrakar, CC BY 2.0', image: yomari },
], drinks: [
{"name": "Tongba", "kind": "Millet beer", "detail": "Fermented millet topped with hot water and sipped through a straw.", "imageCredit": 'Bhattaraibinod3, CC BY-SA 4.0', image: tongba },
{"name": "Raksi", "kind": "Spirit", "detail": "A clear home-distilled liquor made from rice or millet.", "imageCredit": 'Gaurav Dhwaj Khadka, CC BY-SA 4.0', image: raksi },
{"name": "Chiya", "kind": "Hot drink", "detail": "Milk tea boiled with sugar and spices.", "imageCredit": 'Dadhichbittu007, CC BY-SA 4.0', image: chiya },
] },
music: [
{"name": "Lok geet", "detail": "Folk songs of village life, love and longing."},
{"name": "Dohori", "detail": "A sung duel where two sides answer each other in verse."},
{"name": "Madal", "detail": "The hand drum at the heart of hill music."},
{"name": "Panche baja", "detail": "A band of five kinds of instrument that plays at weddings."},
{"name": "Sarangi", "detail": "A small fiddle of the Gandharva wandering singers."},
{"name": "Newar music", "detail": "Drums, cymbals and flutes in Kathmandu Valley festivals."},
{"name": "Nephop", "detail": "Nepali rap, the scene that made Balen Shah known."},
],
history: [
{"year": "c. 563 BC", "event": "Siddhartha Gautama, the Buddha, is born at Lumbini by traditional dating."},
{"year": "1768", "event": "Prithvi Narayan Shah takes Kathmandu and unites the country."},
{"year": "1816", "event": "The Sugauli Treaty ends war with Britain, and Nepal loses territory."},
{"year": "1846", "event": "The Rana family seizes power and rules for about a century."},
{"year": "1951", "event": "Rana rule ends and the king’s power returns."},
{"year": "1990", "event": "A people’s movement brings multiparty democracy."},
{"year": "2008", "event": "After a civil war, the monarchy is abolished and a republic declared."},
{"year": "2015", "event": "A great earthquake strikes, and a federal constitution is adopted."},
],
// No trust survey for Nepal was found: the trust score is an estimate. Long-term orientation and indulgence have
// no published Hofstede score and are estimates; the other four are from memory of the Hofstede matrix.
behaviour: {"source": {"name": "Geert Hofstede, dimension data matrix (6 dimensions)", "url": "https://geerthofstede.com/research-and-vsm/dimension-data-matrix/"}, "dimensions": [{"id": "powerDistance", "name": "Power distance", "score": 65, "low": "Flat, equal", "high": "Hierarchical", "example": "Age, caste and rank still shape who speaks first."}, {"id": "individualism", "name": "Individualism", "score": 30, "low": "Group & family first", "high": "Self first", "example": "Big decisions are usually made with the family."}, {"id": "achievement", "name": "Achievement drive", "score": 40, "low": "Consensus, quality of life", "high": "Competition, success", "example": "Getting along often matters more than standing out."}, {"id": "uncertainty", "name": "Uncertainty avoidance", "score": 40, "low": "Relaxed with risk", "high": "Needs rules & security", "example": "People improvise readily when plans fail."}, {"id": "longTerm", "name": "Long-term orientation", "score": 45, "low": "Tradition, quick results", "high": "Pragmatic, saves", "example": "Old rites are kept while families invest in study and work abroad."}, {"id": "indulgence", "name": "Indulgence", "score": 35, "low": "Restrained", "high": "Enjoys life freely", "example": "Festivals are joyful, but daily life values restraint."}, {"id": "trust", "name": "Trust in strangers", "score": 17, "low": "Careful with strangers", "high": "Most people can be trusted", "example": "Trust is strongest among family, neighbours and one’s own community."}], "traits": [{"title": "Namaste", "text": "Greeting with palms together instead of a handshake."}, {"title": "Guests", "text": "A visitor is treated with great honour and fed well."}, {"title": "Festivals", "text": "Dashain and Tihar bring families home from far away."}, {"title": "Shared faiths", "text": "Hindus and Buddhists often worship at the same shrines."}, {"title": "Hardiness", "text": "Porters, farmers and guides are used to steep ground."}, {"title": "Right hand", "text": "Food and gifts are offered with the right hand or both."}]},
};
