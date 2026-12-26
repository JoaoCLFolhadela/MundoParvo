import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import cowboy from './dress/cowboy.jpg';
import powwow from './dress/powwow.jpg';
import mardi from './dress/mardi.jpg';

export const dress: Dress[] = [
{ name: 'Western wear', region: 'The West and Southwest', image: cowboy, imageCredit: 'Unknown photographer, CC0', imagePage: 'https://commons.wikimedia.org/wiki/File:Photographic_postcard_portrait_of_an_early_20th_century_cowboy.jpg', detail: 'Cowboy hat, boots, jeans and a shirt with snap buttons, born of cattle ranching and still worn for rodeos and daily work.', wiki: 'https://en.wikipedia.org/wiki/Western_wear' },
{ name: 'Powwow regalia', region: 'Native American nations', image: powwow, imageCredit: 'Daderot, CC0', imagePage: 'https://commons.wikimedia.org/wiki/File:Jingle_dress,_Ojibwe,_view_1,_undated_-_Wisconsin_Historical_Museum_-_DSC02919.JPG', detail: 'Dance dress with beadwork, feathers or metal cones, made for each dancer and worn at powwows. Designs differ by nation and dance style.', wiki: 'https://en.wikipedia.org/wiki/Regalia' },
{ name: 'Mardi Gras Indian suits', region: 'New Orleans', image: mardi, imageCredit: 'Mark Gstohl, CC BY 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Mardi_Gras_Indians_at_Algiers_Riverfest_New_Orleans_2009_24.jpg', detail: 'Huge hand-beaded and feathered suits sewn over a year by Black New Orleans "tribes", worn at Carnival and other parades.', wiki: 'https://en.wikipedia.org/wiki/Mardi_Gras_Indians' },
];
