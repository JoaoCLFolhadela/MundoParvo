import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import pano from './dress/pano.jpg';
import batuku from './dress/batuku.jpg';
import sanjon from './dress/sanjon.jpg';

export const dress: Dress[] = [
{ name: 'Pano de terra', region: 'Santiago', image: pano, imageCredit: 'CREDIT_pano', imagePage: 'PAGE_pano', detail: 'A narrow-strip woven cloth, often in dark blue or black and white, worn over the shoulders or at the waist.' },
{ name: 'Batuku dress', region: 'Santiago', image: batuku, imageCredit: 'Jennifer Jane Smith - http://www.jennifer-jane-smith.com/, CC BY-SA 2.0 de', imagePage: 'https://commons.wikimedia.org/wiki/File:Batukaderas_deltacultura.jpg', detail: 'Women tie a cloth low on the hips to mark the swaying dance, often with a headscarf.' },
{ name: 'Kola San Jon costume', region: 'Santo Antão and São Vicente', image: sanjon, imageCredit: 'CREDIT_sanjon', imagePage: 'PAGE_sanjon', detail: 'For the feast of Saint John, dancers move to drums, some wearing a model sailing ship around the body.' },
];
