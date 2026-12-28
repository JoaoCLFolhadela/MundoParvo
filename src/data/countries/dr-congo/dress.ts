import type { Dress } from '../../types';
import pagne from './dress/pagne.jpg';
import raffia from './dress/raffia.jpg';
import abacost from './dress/abacost.jpg';

export const dress: Dress[] = [
{ "name": "Liputa", "region": "Across the country", "imageCredit": 'Josué kanda batakila, CC BY-SA 4.0', "imagePage": 'https://commons.wikimedia.org/wiki/File:Deux_magnifiques_congolaises_%C3%A0_Kinshasa.jpg', "detail": "Bright printed wax cloth worn as wrap skirts, fitted tops and head ties.", "image": pagne },
{ "name": "Kuba raffia cloth", "region": "Kasai", "imageCredit": 'Hiart, CC0', "imagePage": 'https://commons.wikimedia.org/wiki/File:Woman%27s_ceremonial_overskirt,_Kuba_kingdom,_mid-20th_century,_raffia_palm_fiber,_plain_weave,_cut-pile_and_openwork_embroidery,_HMA.JPG', "detail": "Woven palm fibre with cut-pile and appliqué patterns, worn as long skirts at ceremonies.", "image": raffia },
{ "name": "Abacost", "region": "Kinshasa", "imageCredit": 'Frank Hall, Public domain', "imagePage": 'https://commons.wikimedia.org/wiki/File:Mobutu1.jpg', "detail": "A collarless men’s suit promoted under Mobutu in place of the Western suit and tie.", "image": abacost },
];
