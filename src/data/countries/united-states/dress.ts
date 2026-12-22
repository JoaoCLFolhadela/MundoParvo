import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import cowboy from './dress/cowboy.jpg';
import powwow from './dress/powwow.jpg';
import aloha from './dress/aloha.jpg';
import amish from './dress/amish.jpg';
import mardi from './dress/mardi.jpg';

export const dress: Dress[] = [
{ name: 'Western wear', region: 'The West and Southwest', image: cowboy, imageCredit: 'Unknown photographer, CC0', imagePage: 'https://commons.wikimedia.org/wiki/File:Photographic_postcard_portrait_of_an_early_20th_century_cowboy.jpg', detail: 'Cowboy hat, boots, jeans and a shirt with snap buttons, born of cattle ranching and still worn for rodeos and daily work.', wiki: 'https://en.wikipedia.org/wiki/Western_wear' },
{ name: 'Powwow regalia', region: 'Native American nations', image: powwow, imageCredit: 'Daderot, CC0', imagePage: 'https://commons.wikimedia.org/wiki/File:Jingle_dress,_Ojibwe,_view_1,_undated_-_Wisconsin_Historical_Museum_-_DSC02919.JPG', detail: 'Dance dress with beadwork, feathers or metal cones, made for each dancer and worn at powwows. Designs differ by nation and dance style.', wiki: 'https://en.wikipedia.org/wiki/Regalia' },
{ name: 'Aloha shirt', region: 'Hawaii', image: aloha, imageCredit: 'Tori Richard, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Tori_Richard_Aloha_Shirts_in_a_Store.JPG', detail: 'The photo shows a Honolulu maker’s shop. A loose printed shirt that grew up in 1930s Honolulu, now accepted as business wear in the islands.', wiki: 'https://en.wikipedia.org/wiki/Aloha_shirt' },
{ name: 'Amish plain dress', region: 'Pennsylvania, Ohio and Indiana', image: amish, imageCredit: 'Gadjoboy, CC BY 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Amish_On_the_way_to_school_by_Gadjoboy2.jpg', detail: 'Plain solid colours, broad hats for men and head coverings for women, as a mark of humility.', wiki: 'https://en.wikipedia.org/wiki/Amish' },
{ name: 'Mardi Gras Indian suits', region: 'New Orleans', image: mardi, imageCredit: 'Mark Gstohl, CC BY 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Mardi_Gras_Indians_at_Algiers_Riverfest_New_Orleans_2009_24.jpg', detail: 'Huge hand-beaded and feathered suits sewn over a year by Black New Orleans "tribes", worn at Carnival and other parades.', wiki: 'https://en.wikipedia.org/wiki/Mardi_Gras_Indians' },
];
