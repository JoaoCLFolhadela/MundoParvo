import type { Dress } from '../../types';
import chitenje from './dress/chitenje.jpg';
import ingoma from './dress/ingoma.jpg';
import gule from './dress/gule.jpg';

export const dress: Dress[] = [
{ name: 'Chitenje', region: 'Countrywide', image: chitenje, imageCredit: 'Fanny Schertzer, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Kitenge.jpg', detail: 'A bright printed cloth that women wrap at the waist, also used to carry babies.' },
{ name: 'Ingoma dance dress', region: 'Ngoni areas', image: ingoma, imageCredit: '', imagePage: '', detail: 'Skins, feathers, shields and sticks recall the warriors who came north from southern Africa.' },
{ name: 'Gule Wamkulu regalia', region: 'Chewa heartland', image: gule, imageCredit: '', imagePage: '', detail: 'Masks and costumes of wood, straw and rags worn by members of a secret society in the Great Dance.' },
];
