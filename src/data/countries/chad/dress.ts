import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import boubou from './dress/boubou.jpg';
import lafai from './dress/lafai.jpg';
import turban from './dress/turban.jpg';

export const dress: Dress[] = [
{ name: 'Boubou', region: 'North and centre', image: boubou, imageCredit: '', imagePage: '', detail: 'A long, wide robe worn by men with trousers and a cap, at its finest for feasts and Friday prayer.' },
{ name: 'Lafai', region: 'North, centre and east', image: lafai, imageCredit: '', imagePage: '', detail: 'A very long length of light, bright cloth that women wrap around the body and over the head.' },
{ name: 'Desert turban', region: 'Saharan north', image: turban, imageCredit: 'Vincent van Zeijst, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Niger,_Toubou_people_at_Koul%C3%A9l%C3%A9_(04).jpg', detail: 'Metres of cloth wound round the head and drawn across the face against sun and sand.' },
];
