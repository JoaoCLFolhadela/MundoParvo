import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import sash from './dress/sash.jpg';
import amauti from './dress/amauti.jpg';
import button from './dress/button.jpg';
import capote from './dress/capote.jpg';
import jingle from './dress/jingle.jpg';
import mukluk from './dress/mukluk.jpg';

export const dress: Dress[] = [
{ name: 'Arrow sash', region: 'Quebec and the Métis', image: sash, imageCredit: 'Ceinture fléchée, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Ceintureflechee_Arrowsash.jpg', detail: 'A long finger-woven belt with arrow patterns, worn by fur traders and now a symbol of French Canadian and Métis identity.', wiki: 'https://en.wikipedia.org/wiki/Ceinture_fl%C3%A9ch%C3%A9e' },
{ name: 'Amauti', region: 'Inuit, the eastern Arctic', image: amauti, imageCredit: 'Ansgar Walk, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Iglulik_Clothing_3_1999-07-18.jpg', detail: 'A woman’s parka with a large pouch behind the neck for carrying a baby against her back.', wiki: 'https://en.wikipedia.org/wiki/Amauti' },
{ name: 'Button blanket', region: 'First Nations of the Northwest Coast', image: button, imageCredit: 'Wikimedia Commons, CC0', imagePage: 'https://commons.wikimedia.org/wiki/File:Button_Blanket_MET_DT261799.jpg', detail: 'A wool robe with crest figures outlined in shell buttons, worn at dances and potlatch ceremonies.', wiki: 'https://en.wikipedia.org/wiki/Button_blanket' },
{ name: 'Capote', region: 'The fur trade country', image: capote, imageCredit: 'Cornelius Krieghoff, Public domain', imagePage: 'https://commons.wikimedia.org/wiki/File:%27The_River_Road%27,_oil_on_canvas_painting_by_Cornelius_Krieghoff,_1855,_National_Gallery_of_Canada.jpg', detail: 'A hooded coat cut from a wool trade blanket, worn by voyageurs and Indigenous people against the cold.', wiki: 'https://en.wikipedia.org/wiki/Capote_(garment)' },
{ name: 'Jingle dress', region: 'Ojibwe and other nations', image: jingle, imageCredit: 'Daderot, CC0', imagePage: 'https://commons.wikimedia.org/wiki/File:Jingle_dress,_Ojibwe,_view_1,_undated_-_Wisconsin_Historical_Museum_-_DSC02919.JPG', detail: 'A dance dress hung with rows of metal cones that ring with each step, worn at powwows.', wiki: 'https://en.wikipedia.org/wiki/Jingle_dress' },
{ name: 'Mukluks', region: 'The North', image: mukluk, imageCredit: 'Rachel Uyarasuk (Iglulik, Nunavut, Canada), CC BY-SA 2.5', imagePage: 'https://commons.wikimedia.org/wiki/File:Inuit-Stiefel.jpg', detail: 'Soft, high boots of hide and fur, made by Inuit and First Nations for dry, deep cold.', wiki: 'https://en.wikipedia.org/wiki/Mukluk' },
];
