import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import regent from './dress/regent.jpg';
import rockGuard from './dress/rock-guard.jpg';
import sentry from './dress/sentry.jpg';
import militia from './dress/militia.jpg';
import band from './dress/band.jpg';

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

// San Marino's distinctive dress is that of its offices and ceremonial corps.
export const dress: Dress[] = [
  { name: 'Captain Regent’s robes', region: 'Heads of state', image: regent, imageCredit: 'New York Public Library scan, public domain', imagePage: commons('Capitano_Reggente.jpg'), detail: 'An old plate of the official garb: a dark cloak and cap, with the collar of the Order of San Marino on a blue and white sash.', wiki: 'https://en.wikipedia.org/wiki/Captains_Regent' },
  { name: 'Guard of the Rock', region: 'Palazzo Pubblico', image: rockGuard, imageCredit: 'Nickel Chromo, public domain', imagePage: commons('Guardia_di_Rocca_al_Palazzo_Pubblico_San_Marino.jpg'), detail: 'Green jackets and red trousers. The guards stand watch at the seat of government and on the borders.' },
  { name: 'Guard of the Council', region: 'State ceremonies', image: sentry, imageCredit: 'Guardia del Consiglio (guardiadelconsiglio.sm), GFDL', imagePage: commons('San_marino_wache.jpg'), detail: 'A tall blue and white plume, gold epaulettes and a dark coat, worn to attend the Captains Regent and the Council.' },
  { name: 'Uniformed Militia', region: 'The whole republic', image: militia, imageCredit: 'MilitaryRSM, public domain', imagePage: commons('MiliziaSanMarino.JPG'), detail: 'The volunteer successor of the old duty of every family to bear arms. Today it marches on national days.' },
  { name: 'Military band', region: 'National holidays', image: band, imageCredit: 'RuggeroToccaceli, CC BY-SA 4.0', imagePage: commons('Banda_militare_.jpg'), detail: 'The band in parade dress plays at investitures and on the feast of the republic on 3 September.' },
];
