import type { Culture } from '../../types';
import goree from './heritage/goree.jpg';
import djoudj from './heritage/djoudj.jpg';
import niokolo from './heritage/niokolo.jpg';
import saintlouis from './heritage/saintlouis.jpg';
import stonecircles from './heritage/stonecircles.jpg';
import saloum from './heritage/saloum.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 7, source: { name: 'Wikipedia: List of World Heritage Sites in Senegal', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Senegal' }, sites: [
{ name: "Island of Gorée", place: "Dakar", inscribed: '1978', image: goree, imageCredit: 'Gregor Rom, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Ile-de-goree.jpg', detail: "Colourful colonial houses and the House of Slaves on a small island that remembers the slave trade.", wiki: 'https://en.wikipedia.org/wiki/Gor%C3%A9e' },
{ name: "Djoudj National Bird Sanctuary", place: "Saint-Louis region", inscribed: '1981', image: djoudj, imageCredit: 'Ji-Elle, Public domain', imagePage: 'https://commons.wikimedia.org/wiki/File:CormoransDjoudj.JPG', detail: "Wetlands in the river delta where pelicans and millions of migrating birds gather.", wiki: 'https://en.wikipedia.org/wiki/Djoudj_National_Bird_Sanctuary' },
{ name: "Niokolo-Koba National Park", place: "Southeast", inscribed: '1981', image: niokolo, imageCredit: 'COD photographer, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Parc_de_Niokolo-Koba,_S%C3%A9n%C3%A9gal_-_COD260725-011.jpg', detail: "Savanna and riverside forest along the Gambia River, home to large wildlife.", wiki: 'https://en.wikipedia.org/wiki/Niokolo-Koba_National_Park' },
{ name: "Island of Saint-Louis", place: "Saint-Louis", inscribed: '2000', image: saintlouis, imageCredit: 'Jim Williams, CC BY-SA 3.0 igo', imagePage: 'https://commons.wikimedia.org/wiki/File:Island_of_Saint-Louis-113799.jpg', detail: "The old colonial capital on an island in the Senegal River, with balconied houses and a long iron bridge.", wiki: 'https://en.wikipedia.org/wiki/Saint-Louis,_Senegal' },
{ name: "Stone Circles of Senegambia", place: "Central Senegal and The Gambia", inscribed: '2006', image: stonecircles, imageCredit: 'Niels Broekzitter https://www.flickr.com/people/nbroekzitter, CC BY 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Wassu_Stone_Circle.jpg', detail: "Rings of carved laterite pillars raised over ancient burials.", wiki: 'https://en.wikipedia.org/wiki/Senegambian_stone_circles' },
{ name: "Saloum Delta", place: "Fatick region", inscribed: '2011', image: saloum, imageCredit: 'Ourytima, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Arbre_dans_les_eaux_aux_%C3%AEles_du_Saloum.jpg', detail: "Mangrove channels and islands built up from shells left by generations of fishers.", wiki: 'https://en.wikipedia.org/wiki/Saloum_Delta_National_Park' },
] };
